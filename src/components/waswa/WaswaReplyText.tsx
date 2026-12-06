/**
 * WaswaReplyText — shows a Waswa answer with the light formatting the model
 * writes: **bold**, "- " / "* " bullets, "1. " numbered steps and "#" headings.
 *
 * Without it the chat bubble showed the raw asterisks ("**Fence 1**: No go
 * zone"). Builds React elements only — never HTML from the reply — so a reply
 * can't inject markup. Anything else (links, tables) stays as plain text.
 */
import React from "react";

/** "a **b** c" -> ["a ", <strong>b</strong>, " c"]. An unpaired "**" is kept as text. */
function inline(text: string, key: string): React.ReactNode[] {
  const parts = text.split("**");
  // An odd number of "**" (an even number of parts): the last one has no
  // pair, so it goes back into the text it was cut from.
  if (parts.length % 2 === 0) {
    const tail = parts.pop() ?? "";
    parts[parts.length - 1] += "**" + tail;
  }
  if (parts.length < 3) return [parts.join("")];
  return parts.flatMap<React.ReactNode>((part, i) => {
    if (!part) return [];
    return i % 2 === 1
      ? [<strong key={`${key}-${i}`} className="font-extrabold">{part}</strong>]
      : [part];
  });
}

const BULLET = /^(\s*)[-*•]\s+(.*)$/;
const NUMBERED = /^(\s*)(\d{1,2})[.)]\s+(.*)$/;
const HEADING = /^#{1,4}\s+(.*)$/;

export function WaswaReplyText({ text }: { text: string }) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  return (
    <>
      {lines.map((line, i) => {
        const key = `l${i}`;
        const heading = HEADING.exec(line);
        if (heading) {
          return <div key={key} className="font-extrabold mt-1">{inline(heading[1], key)}</div>;
        }
        const bullet = BULLET.exec(line);
        if (bullet) {
          const indent = bullet[1].length >= 2;
          return (
            <div key={key} className={`flex gap-1.5 ${indent ? "pl-5" : "pl-1"}`}>
              <span aria-hidden>•</span>
              <span className="min-w-0">{inline(bullet[2], key)}</span>
            </div>
          );
        }
        const numbered = NUMBERED.exec(line);
        if (numbered) {
          return (
            <div key={key} className={`flex gap-1.5 ${numbered[1].length >= 2 ? "pl-5" : ""}`}>
              <span className="shrink-0 font-bold">{numbered[2]}.</span>
              <span className="min-w-0">{inline(numbered[3], key)}</span>
            </div>
          );
        }
        if (!line.trim()) return <div key={key} className="h-2" />;
        return <div key={key}>{inline(line, key)}</div>;
      })}
    </>
  );
}
