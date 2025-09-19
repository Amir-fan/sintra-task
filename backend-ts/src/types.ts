export interface Product {
  name: string;
  description: string;
  price: number;
  category?: string;
  imageUrl?: string;
  tone?: 'professional' | 'funny' | 'casual';
}

export type Platform = 'twitter' | 'instagram' | 'linkedin';

export interface SocialMediaPost {
  platform: Platform;
  content: string;
}