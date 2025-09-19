"use client";

import { ChangeEvent } from "react";

interface ImageUploaderProps {
  value?: string;
  onChange: (url?: string) => void;
}

export default function ImageUploader({ value, onChange }: ImageUploaderProps) {
  async function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // In a real product we'd upload to S3. For this trial use a local object URL.
    const url = URL.createObjectURL(file);
    onChange(url);
  }

  return (
    <div>
      <label htmlFor="product-image" className="block text-sm font-medium mb-2">Product Image (optional)</label>
      <input id="product-image" type="file" accept="image/*" onChange={handleFile} />
      {value && (
        <div className="mt-2 w-full max-w-sm aspect-video bg-gray-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Selected" className="w-full h-full object-cover rounded" />
        </div>
      )}
      {value && (
        <button
          type="button"
          className="mt-2 text-xs text-red-600 underline"
          onClick={() => onChange(undefined)}
        >
          Remove image
        </button>
      )}
    </div>
  );
}


