import OpenAI from "openai";
import { SocialMediaPost } from "./types";
import { config } from "./config";
import { env } from "./env";

let client: OpenAI | null = null;

function getClient(): OpenAI {
  if (!client) {
    client = new OpenAI({
      apiKey: env.OPENAI_API_KEY,
      timeout: config.api.timeout, // 30 second timeout
      maxRetries: config.api.retries,
    });
  }

  return client;
}

export async function callOpenAI(prompt: string): Promise<SocialMediaPost[]> {
  const client = getClient();

  const response = await client.chat.completions.create({
    model: config.generation.model,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;

  if (content) {
    return JSON.parse(content).posts;
  }

  return [];
}
