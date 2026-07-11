"use client";

import { useMemo, useState } from "react";

export default function WordCounterClient() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed.length === 0 ? 0 : trimmed.split(/\s+/).length;
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, "").length;
    const sentences =
      trimmed.length === 0
        ? 0
        : (trimmed.match(/[.!?]+(\s|$)/g) || []).length || 1;
    const paragraphs =
      trimmed.length === 0
        ? 0
        : trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length;
    const readingTime = Math.max(1, Math.ceil(words / 200));

    return { words, characters, charactersNoSpaces, sentences, paragraphs, readingTime };
  }, [text]);

  return (
    <div className="mx-auto max-w-2xl rounded-none border border-ink/15 bg-white p-6 ">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start typing or paste your text here..."
        rows={10}
        className="w-full resize-y rounded-none border-2 border-ink/15 p-4 text-base outline-none focus:border-brand"
      />

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Stat label="Words" value={stats.words} />
        <Stat label="Characters" value={stats.characters} />
        <Stat label="Characters (no spaces)" value={stats.charactersNoSpaces} />
        <Stat label="Sentences" value={stats.sentences} />
        <Stat label="Paragraphs" value={stats.paragraphs} />
        <Stat label="Reading Time" value={`${stats.readingTime} min`} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-none border-l-2 border-brand bg-ink/[0.04] p-4 text-center">
      <div className="text-2xl font-extrabold text-brand">{value}</div>
      <div className="text-xs font-medium text-ink/50">{label}</div>
    </div>
  );
}
