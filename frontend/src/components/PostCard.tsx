"use client";

import CopyButton from "./CopyButton";
import { SocialMediaPost } from "../types";

const PLATFORM_ICONS = {
  twitter: "𝕏",
  instagram: "📷",
  linkedin: "💼",
} as const;

interface PostCardProps {
  post: SocialMediaPost;
  imageUrl?: string;
}

export default function PostCard({ post, imageUrl }: PostCardProps) {
  return (
    <article className="rounded-xl border overflow-hidden">
      <header className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b">
        <span className="text-2xl">{PLATFORM_ICONS[post.platform]}</span>
        <span className="font-medium text-sm text-gray-700 capitalize">
          {post.platform}
        </span>
        <span className="text-xs text-gray-400">{post.content.length} chars</span>
        <div className="ml-auto">
          <CopyButton text={post.content} />
        </div>
      </header>
      {imageUrl && (
        <div className="w-full aspect-[16/9] bg-gray-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-4">
        <p className="text-gray-800 whitespace-pre-wrap">{post.content}</p>
      </div>
    </article>
  );
}


