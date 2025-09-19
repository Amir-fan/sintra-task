import { Product, GeneratePostsResponse } from "./types";

export async function generatePosts(
  product: Product
): Promise<GeneratePostsResponse> {
  // Avoid sending blob: URLs to backend (used only for local preview)
  const sanitized: Product = { ...product };
  if (sanitized.imageUrl && !/^https?:\/\//i.test(sanitized.imageUrl)) {
    delete (sanitized as any).imageUrl;
  }
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/generate`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ product: sanitized }),
    }
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`API error (${response.status}): ${text}`);
  }

  return response.json();
}
