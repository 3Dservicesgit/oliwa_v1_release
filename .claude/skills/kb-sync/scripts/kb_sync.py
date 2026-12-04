#!/usr/bin/env python3
"""
kb_sync.py -- the mechanical half of the /kb-sync skill.

Keeps docs/user-guide/articles (the OLIWA web console guide) in step with
the console, and publishes it into Waswa AI's knowledge base. Standard library only,
so it runs anywhere Python 3.9+ does, including CI.

Commands
  validate              check every article against the format in
                        docs/user-guide/README.md. Exit 1 on any error.
  changed [--since SHA] which articles may be out of date: their `screens`
                        changed since SHA (default: the last published
                        commit), plus screens no article covers yet.
  publish [--dry-run] [--publish] [--prune]
                        send the whole guide to the Waswa API. --dry-run
                        shows what would change and writes nothing.
                        --publish approves the new versions in the same step
                        (needs an administrator account); without it they
                        wait for review in the AI Console. --prune removes
                        articles that were deleted here.
  status                what is live in Waswa right now.

Configuration (environment only -- never a file in the repo):
  NAVAS_API_BASE        default https://narvas.3dservices.co.ug
  NAVAS_KB_TOKEN        an access token for a staff account with
                        waswa.review (and waswa.approve + admin to publish), or
  NAVAS_KB_USERNAME / NAVAS_KB_PASSWORD
                        to sign in and get one.

State: docs/user-guide/.sync-state.json records the app commit last
published, so `changed` knows where to look from. It is updated only after a
successful, non-dry-run publish.
"""

import argparse
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request

APP = 'oliwa-web'
GUIDE_DIR = os.path.join('docs', 'user-guide')
ARTICLES_DIR = os.path.join(GUIDE_DIR, 'articles')
STATE_FILE = os.path.join(GUIDE_DIR, '.sync-state.json')
UNDOCUMENTED = os.path.join(GUIDE_DIR, 'undocumented-screens.txt')
DEFAULT_API = 'https://narvas.3dservices.co.ug'

REQUIRED = ('slug', 'title', 'summary', 'screens', 'verified', 'checked_commit')
VERIFIED = ('device', 'code')
SLUG = re.compile(r'^[a-z0-9][a-z0-9-]{1,118}[a-z0-9]$')

# Body checks. An article is customer-facing text: Waswa quotes it.
_MONEY = re.compile(r'\b(?:ugx|kes|usd|tzs|rwf|shs?)\b\.?\s*\d|\d[\d,]*\s*'
                    r'(?:ugx|kes|usd|tzs|rwf|shs?)\b|\$\s*\d', re.I)
_INTERNAL = re.compile(r'(/(?:geozones|events|devices|tokens|payments|users|'
                       r'assistant|data-stream|subscriptions|pause|veba)/)|'
                       r'\bsrc/\w|\.tsx?\b|\b[A-Z][a-z]+(?:Page|Modal)\b|'
                       r'\bapi\b|\bendpoint', re.I)
_COMING_SOON = re.compile(r'\b(will be|is planned|soon available|in a future '
                          r'(?:update|release))\b', re.I)
# A "screen" of the web console: a page or a component a page is built from.
_SCREEN_FILES = re.compile(r'^src/features/[A-Za-z0-9_/-]+\.tsx$')


def repo_root():
    out = subprocess.run(['git', 'rev-parse', '--show-toplevel'],
                         capture_output=True, text=True, check=True)
    return out.stdout.strip()


def git(*args):
    out = subprocess.run(['git', *args], capture_output=True, text=True)
    if out.returncode != 0:
        raise SystemExit('git %s failed: %s' % (' '.join(args), out.stderr.strip()))
    return out.stdout.strip()


# ── Articles ───────────────────────────────────────────────────────────────

def _scalar(value):
    value = value.strip()
    if value.startswith('[') and value.endswith(']'):
        return [v.strip().strip('"\'') for v in value[1:-1].split(',') if v.strip()]
    if value.startswith(('"', "'")) and value.endswith(value[0]):
        return value[1:-1]
    return value


def parse_article(path):
    """(front_matter: dict, body: str). Front matter is the small YAML subset
    the README documents: key: value, key: [a, b], and key: + '- item' lines.
    Comments after # are ignored."""
    with open(path, encoding='utf-8') as handle:
        text = handle.read()
    if not text.startswith('---\n'):
        raise ValueError('does not start with a --- front matter block')
    end = text.find('\n---\n', 4)
    if end == -1:
        raise ValueError('front matter is not closed with ---')
    meta, key = {}, None
    for raw in text[4:end].splitlines():
        line = re.sub(r'\s+#.*$', '', raw)
        if not line.strip():
            continue
        item = re.match(r'^\s+-\s+(.*)$', line)
        if item and key:
            if not isinstance(meta.get(key), list):
                meta[key] = []
            meta[key].append(_scalar(item.group(1)))
            continue
        pair = re.match(r'^([a-z_]+):\s*(.*)$', line)
        if not pair:
            raise ValueError('cannot read front matter line: %r' % raw)
        key, value = pair.group(1), pair.group(2)
        meta[key] = _scalar(value) if value else []
    return meta, text[end + 5:].strip() + '\n'


def load_articles(root):
    folder = os.path.join(root, ARTICLES_DIR)
    articles, errors = [], []
    for name in sorted(os.listdir(folder)):
        if not name.endswith('.md'):
            continue
        path = os.path.join(folder, name)
        try:
            meta, body = parse_article(path)
        except ValueError as error:
            errors.append('%s: %s' % (name, error))
            continue
        articles.append({'file': name, 'path': path, 'meta': meta, 'body': body})
    return articles, errors


def validate(root, articles):
    errors, warnings, seen = [], [], set()
    for article in articles:
        name, meta, body = article['file'], article['meta'], article['body']

        def bad(message):
            errors.append('%s: %s' % (name, message))

        for key in REQUIRED:
            if not meta.get(key):
                bad('front matter is missing %r' % key)
        slug = meta.get('slug') or ''
        if slug and not SLUG.match(slug):
            bad('slug %r must be lowercase letters, digits and hyphens' % slug)
        if slug and name != slug + '.md':
            bad('file name must be %s.md' % slug)
        if slug in seen:
            bad('slug %r is used twice' % slug)
        seen.add(slug)
        if len(str(meta.get('title') or '')) > 120:
            bad('title is longer than 120 characters')
        if meta.get('verified') and meta['verified'] not in VERIFIED:
            bad('verified must be one of %s' % ', '.join(VERIFIED))
        screens = meta.get('screens') or []
        if not isinstance(screens, list):
            bad('screens must be a list')
            screens = []
        for screen in screens:
            if not os.path.isfile(os.path.join(root, screen)):
                bad('screens lists %s, which does not exist' % screen)
        asked = meta.get('asked_as', [])
        if not isinstance(asked, list) or len(asked) > 12 or any(
                not str(a).strip() or len(str(a)) > 100 for a in asked):
            bad('asked_as must be a list of up to 12 short phrases')
        commit = str(meta.get('checked_commit') or '')
        if commit and not re.match(r'^[0-9a-f]{7,40}$', commit):
            bad('checked_commit %r is not a commit hash' % commit)

        if not body.strip():
            bad('the article has no body')
        if len(body) > 60000:
            bad('the article is longer than 60,000 characters')
        if re.search(r'^#\s', body, re.M):
            bad('do not use a level-1 heading; the title comes from front matter')
        for match in _MONEY.finditer(body):
            bad('contains a currency amount (%r); Waswa never quotes prices'
                % match.group(0))
        for match in _INTERNAL.finditer(body):
            bad('contains an internal name (%r); keep endpoints, files and '
                'class names out of the body' % match.group(0))
        for match in _COMING_SOON.finditer(body):
            warnings.append('%s: promises a future feature (%r); say what the '
                            'app does today' % (name, match.group(0)))
        if meta.get('verified') == 'code':
            warnings.append('%s: not yet walked on a device (verified: code)'
                            % name)
    return errors, warnings


# ── State ──────────────────────────────────────────────────────────────────

def read_state(root):
    path = os.path.join(root, STATE_FILE)
    if not os.path.isfile(path):
        return {}
    with open(path, encoding='utf-8') as handle:
        return json.load(handle)


def write_state(root, state):
    path = os.path.join(root, STATE_FILE)
    with open(path, 'w', encoding='utf-8', newline='\n') as handle:
        json.dump(state, handle, indent=2, sort_keys=True)
        handle.write('\n')


# ── Commands ───────────────────────────────────────────────────────────────

def cmd_validate(root, _args):
    articles, errors = load_articles(root)
    more, warnings = validate(root, articles)
    errors += more
    for line in warnings:
        print('warning  ' + line)
    for line in errors:
        print('ERROR    ' + line)
    print('%d article(s), %d error(s), %d warning(s)'
          % (len(articles), len(errors), len(warnings)))
    return 1 if errors else 0


def cmd_changed(root, args):
    since = args.since or read_state(root).get('last_published_commit')
    articles, errors = load_articles(root)
    if errors:
        for line in errors:
            print('ERROR    ' + line)
        return 1
    covered = {s for a in articles for s in (a['meta'].get('screens') or [])}
    all_screens = sorted(p for p in git('ls-files', 'src/features').splitlines()
                         if _SCREEN_FILES.match(p))
    result = {'since': since, 'head': git('rev-parse', 'HEAD'),
              'stale_articles': [], 'uncovered_screens': [],
              'removed_screens': []}
    if since:
        changed = set(git('diff', '--name-only', since, 'HEAD', '--',
                          'src').splitlines())
        changed |= set(git('diff', '--name-only', '--', 'src').splitlines())
        for article in articles:
            hits = sorted(set(article['meta'].get('screens') or []) & changed)
            if hits:
                result['stale_articles'].append(
                    {'slug': article['meta']['slug'], 'file': article['file'],
                     'changed': hits})
        # Shared code no article names directly (widgets, services, models)
        # can still change what a screen does; listed for a human to judge.
        result['changed_other'] = sorted(
            p for p in changed if p.endswith('.tsx') and p not in covered)
    else:
        result['note'] = ('no previous publish recorded: every article is '
                          'treated as needing a check')
        result['stale_articles'] = [
            {'slug': a['meta']['slug'], 'file': a['file'], 'changed': []}
            for a in articles]
    skipped = _undocumented(root)
    result['uncovered_screens'] = [s for s in all_screens
                                   if s not in covered and s not in skipped]
    result['removed_screens'] = sorted(
        s for s in covered if s.startswith('src/')
        and not os.path.isfile(os.path.join(root, s)))
    print(json.dumps(result, indent=2))
    return 0


def _undocumented(root):
    """Screens listed in undocumented-screens.txt, each with a reason."""
    path = os.path.join(root, UNDOCUMENTED)
    if not os.path.isfile(path):
        return set()
    with open(path, encoding='utf-8') as handle:
        return {line.split('#', 1)[0].strip() for line in handle
                if line.split('#', 1)[0].strip()}


def _http(method, url, token=None, body=None):
    data = json.dumps(body).encode('utf-8') if body is not None else None
    request = urllib.request.Request(url, data=data, method=method)
    request.add_header('Content-Type', 'application/json')
    if token:
        request.add_header('Authorization', 'Bearer ' + token)
    try:
        with urllib.request.urlopen(request, timeout=300) as response:
            return response.status, json.loads(response.read() or b'{}')
    except urllib.error.HTTPError as error:
        try:
            return error.code, json.loads(error.read() or b'{}')
        except ValueError:
            return error.code, {'message': error.reason}


def _ssl_trust_os_store():
    # Machines whose antivirus or proxy re-signs HTTPS are only trusted
    # through the OS store. Optional: verification stays on either way.
    try:
        import truststore
        truststore.inject_into_ssl()
    except ImportError:
        pass


def _token(api):
    token = os.environ.get('NAVAS_KB_TOKEN')
    if token:
        return token
    username = os.environ.get('NAVAS_KB_USERNAME')
    password = os.environ.get('NAVAS_KB_PASSWORD')
    if not (username and password):
        raise SystemExit('Set NAVAS_KB_TOKEN, or NAVAS_KB_USERNAME and '
                         'NAVAS_KB_PASSWORD, in the environment.')
    status, payload = _http('POST', api + '/users/auth', body={
        'data': {'username': username, 'password': password}})
    data = payload.get('data') if isinstance(payload.get('data'), dict) else payload
    token = (data or {}).get('access_token')
    if status != 200 or not token:
        raise SystemExit('Sign-in failed (%s): %s'
                         % (status, payload.get('message') or 'no token'))
    return token


def cmd_publish(root, args):
    articles, errors = load_articles(root)
    more, _ = validate(root, articles)
    errors += more
    if errors:
        for line in errors:
            print('ERROR    ' + line)
        print('Not publishing: fix the errors above (run `validate`).')
        return 1
    dirty = git('status', '--porcelain', '--', GUIDE_DIR + '/articles')
    if dirty and not args.dry_run and not args.allow_dirty:
        print('Not publishing: these articles have uncommitted changes, so '
              'what is published would not match any commit:\n' + dirty)
        print('Commit them first (or pass --allow-dirty).')
        return 1

    commit = git('rev-parse', 'HEAD')
    payload = {
        'commit': commit,
        'articles': [{'slug': a['meta']['slug'], 'title': a['meta']['title'],
                      'summary': a['meta'].get('summary') or '',
                      'asked_as': a['meta'].get('asked_as') or [],
                      'body': a['body']} for a in articles],
        'publish': bool(args.publish),
        'prune': bool(args.prune),
        'dry_run': bool(args.dry_run),
    }
    _ssl_trust_os_store()
    api = os.environ.get('NAVAS_API_BASE', DEFAULT_API).rstrip('/')
    status, response = _http('POST', '%s/assistant/console/app-guide/%s/sync'
                             % (api, APP), token=_token(api), body=payload)
    if status != 200:
        print('Publish failed (%s): %s' % (status, response.get('message')))
        return 1
    result = response.get('data') or {}
    for step in result.get('steps', []):
        print('  %-10s %-40s %s' % (step['action'], step['slug'],
                                    step.get('review_status') or ''))
    print('%s at %s: %s' % ('Dry run' if result.get('dry_run') else 'Synced',
                            commit[:12], result.get('counts')))
    if not result.get('dry_run'):
        state = read_state(root)
        state.update(last_published_commit=commit,
                     published=bool(args.publish), app=APP)
        write_state(root, state)
        print('Recorded %s in %s -- commit it.' % (commit[:12], STATE_FILE))
        if not args.publish:
            print('New versions are awaiting review in the Waswa AI Console.')
    return 0


def cmd_status(root, _args):
    _ssl_trust_os_store()
    api = os.environ.get('NAVAS_API_BASE', DEFAULT_API).rstrip('/')
    status, response = _http('GET', '%s/assistant/console/app-guide/%s'
                             % (api, APP), token=_token(api))
    if status != 200:
        print('Status failed (%s): %s' % (status, response.get('message')))
        return 1
    data = response.get('data') or {}
    for item in data.get('articles', []):
        print('  %-5s %-40s %-9s %s' % ('live' if item['live'] else '-',
                                        item['slug'], item['review_status'],
                                        (item['app_commit'] or '')[:12]))
    print('%s live of %s' % (data.get('live'), data.get('count')))
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[1])
    sub = parser.add_subparsers(dest='command', required=True)
    sub.add_parser('validate')
    changed = sub.add_parser('changed')
    changed.add_argument('--since')
    publish = sub.add_parser('publish')
    publish.add_argument('--dry-run', action='store_true')
    publish.add_argument('--publish', action='store_true')
    publish.add_argument('--prune', action='store_true')
    publish.add_argument('--allow-dirty', action='store_true')
    sub.add_parser('status')
    args = parser.parse_args()

    root = repo_root()
    os.chdir(root)
    return {'validate': cmd_validate, 'changed': cmd_changed,
            'publish': cmd_publish, 'status': cmd_status}[args.command](root, args)


if __name__ == '__main__':
    sys.exit(main())
