"use client";
import { useState } from "react";


/** Number box you can type freely in; the value is limited when you leave the box (or press Enter). */
export function NumField({ value, min, max, fallback, onCommit }: { value: number; min: number; max: number; fallback: number; onCommit: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft === null) return;
    const n = Number(draft);
    onCommit(Math.min(max, Math.max(min, Number.isFinite(n) && draft.trim() !== "" ? Math.round(n) : fallback)));
    setDraft(null);
  };
  return (
    <input
      type="number" inputMode="numeric" min={min} max={max} className="field !w-24"
      value={draft ?? String(value)}
      onChange={(e) => {
        setDraft(e.target.value);
        const n = Number(e.target.value);
        if (e.target.value.trim() !== "" && n >= min && n <= max) onCommit(Math.round(n));
      }}
      onBlur={commit}
      onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
    />
  );
}
