"use client";

import { useEffect, useState } from "react";

export default function Typewriter({ lines }: { lines: string[] }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    if (lineIndex >= lines.length) return;
    const line = lines[lineIndex];
    if (charIndex < line.length) {
      const timeout = setTimeout(() => setCharIndex((c) => c + 1), 35);
      return () => clearTimeout(timeout);
    }
    const timeout = setTimeout(() => {
      setDone((d) => [...d, line]);
      setLineIndex((i) => i + 1);
      setCharIndex(0);
    }, 600);
    return () => clearTimeout(timeout);
  }, [lineIndex, charIndex, lines]);

  useEffect(() => {
    if (lineIndex < lines.length) return;
    const timeout = setTimeout(() => {
      setDone([]);
      setLineIndex(0);
      setCharIndex(0);
    }, 3500);
    return () => clearTimeout(timeout);
  }, [lineIndex, lines]);

  const current =
    lineIndex < lines.length ? lines[lineIndex].slice(0, charIndex) : "";

  return (
    <>
      {done.map((line, i) => (
        <div
          key={i}
          className={
            line.startsWith("✓")
              ? "text-emerald-400"
              : "text-zinc-300"
          }
        >
          {line}
        </div>
      ))}
      {current && (
        <div className={current.startsWith("✓") ? "text-emerald-400" : "text-zinc-300"}>
          {current}
        </div>
      )}
    </>
  );
}
