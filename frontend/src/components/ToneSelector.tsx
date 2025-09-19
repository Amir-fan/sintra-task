"use client";

import { Tone } from "../types";

interface ToneSelectorProps {
  value?: Tone;
  onChange: (tone: Tone) => void;
}

const TONES: { key: Tone; label: string }[] = [
  { key: "professional", label: "Professional" },
  { key: "funny", label: "Funny" },
  { key: "casual", label: "Casual" },
];

export default function ToneSelector({ value, onChange }: ToneSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">Tone</label>
      <div className="flex gap-2">
        {TONES.map((t) => (
          <button
            key={t.key}
            type="button"
            className={`px-3 py-1 rounded border text-sm ${
              value === t.key ? "bg-blue-600 text-white border-blue-600" : "bg-white"
            }`}
            onClick={() => onChange(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}


