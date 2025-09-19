export type Tone = 'professional' | 'funny' | 'casual';

export interface Product {
  name: string;
  description: string;
  price: number;
  category?: string;
  imageUrl?: string;
  tone?: Tone;
}

export type Platform = 'twitter' | 'instagram' | 'linkedin';

export interface SocialMediaPost {
  platform: Platform;
  content: string;
}

export interface GeneratePostsResponse {
  posts: SocialMediaPost[];
  generated_at: string;
  count: number;
}


