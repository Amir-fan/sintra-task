import { z } from "zod";
import { Platform } from "./types";

export const ProductSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().min(10).max(4000),
  price: z.number().nonnegative().max(1000000),
  category: z.string().max(120).optional().default(""),
  imageUrl: z.string().url().optional(),
  tone: z.enum(["professional", "funny", "casual"]).optional(),
});

export const SocialPostSchema = z.object({
  platform: z.custom<Platform>((v) => v === "twitter" || v === "instagram" || v === "linkedin"),
  content: z.string().min(1),
});

export const GenerateRequestSchema = z.object({
  product: ProductSchema,
});

export type GenerateRequest = z.infer<typeof GenerateRequestSchema>;


