"use client";

import { useMemo, useState } from "react";
import { generatePosts } from "../api";
import ToneSelector from "../components/ToneSelector";
import CopyButton from "../components/CopyButton";
import { Product, SocialMediaPost } from "../types";
import PostCard from "../components/PostCard";
import ImageUploader from "../components/ImageUploader";

 

const PLATFORM_ICONS = {
  twitter: "𝕏",
  instagram: "📷",
  linkedin: "💼",
};

export default function Home() {
  const [product, setProduct] = useState<Product>({
    name: "",
    description: "",
    price: 0,
    category: "",
  });
  const [posts, setPosts] = useState<SocialMediaPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isValid = useMemo(() => {
    return (
      product.name.trim().length >= 2 &&
      product.description.trim().length >= 10 &&
      product.price >= 0
    );
  }, [product]);

  const handleGeneratePosts = async () => {
    setError(null);
    setIsLoading(true);
    try {
      const result = await generatePosts(product);
      setPosts(result.posts);
    } catch (e: any) {
      setError(e.message || "Failed to generate posts");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Social Media Post Generator</h1>

      <div className="space-y-4 mb-8">
        <div>
          <label htmlFor="product-name" className="block text-sm font-medium mb-2">Product Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-md"
            id="product-name"
            value={product.name}
            onChange={(e) => setProduct({ ...product, name: e.target.value })}
            placeholder="EcoBottle Pro"
          />
        </div>

        <div>
          <label htmlFor="product-description" className="block text-sm font-medium mb-2">Description</label>
          <textarea
            className="w-full px-3 py-2 border rounded-md"
            rows={4}
            id="product-description"
            value={product.description}
            onChange={(e) =>
              setProduct({ ...product, description: e.target.value })
            }
            placeholder="Revolutionary reusable water bottle with built-in UV purification..."
          />
        </div>

        <ToneSelector
          value={product.tone}
          onChange={(tone) => setProduct({ ...product, tone })}
        />

        <div>
          <label htmlFor="product-price" className="block text-sm font-medium mb-2">Price</label>
          <input
            type="number"
            className="w-full px-3 py-2 border rounded-md"
            id="product-price"
            value={product.price}
            onChange={(e) =>
              setProduct({ ...product, price: parseFloat(e.target.value) || 0 })
            }
            placeholder="49.99"
          />
        </div>

        <div>
          <label htmlFor="product-category" className="block text-sm font-medium mb-2">
            Category (optional)
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-md"
            id="product-category"
            value={product.category || ""}
            onChange={(e) =>
              setProduct({ ...product, category: e.target.value })
            }
            placeholder="Health & Wellness"
          />
        </div>

        <ImageUploader
          value={product.imageUrl}
          onChange={(imageUrl) => setProduct({ ...product, imageUrl })}
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleGeneratePosts}
          disabled={!isValid || isLoading}
          className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? "Generating..." : "Generate Posts"}
        </button>
        {!isValid && (
          <span className="text-sm text-red-600">Fill required fields correctly</span>
        )}
      </div>

      {error && (
        <div className="mt-4 p-3 rounded bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {posts.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-4">Generated Posts</h2>
          <div className="space-y-4">
            {posts.map((post, index) => (
              <PostCard key={index} post={post} imageUrl={product.imageUrl} />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
