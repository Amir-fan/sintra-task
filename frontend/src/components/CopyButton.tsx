"use client";

import { useState } from "react";

interface CopyButtonProps {
  text: string;
}

export default function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      // noop: best-effort clipboard
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="text-xs px-2 py-1 border rounded hover:bg-gray-50"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}


