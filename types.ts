
export type Tone = 'Professional' | 'Witty' | 'Urgent';

export interface SocialPost {
  platform: 'LinkedIn' | 'Twitter/X' | 'Instagram';
  content: string;
  imageUrl: string;
}

export interface GeneratedTextContent {
  linkedinPost: string;
  twitterPost: string;
  instagramCaption: string;
  imagePrompt: string;
}
