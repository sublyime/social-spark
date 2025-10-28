
import { GoogleGenAI, Type } from "@google/genai";
import type { Tone, GeneratedTextContent } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const textContentSchema = {
  type: Type.OBJECT,
  properties: {
    linkedinPost: {
      type: Type.STRING,
      description: "A detailed, professional post for LinkedIn, between 100-200 words.",
    },
    twitterPost: {
      type: Type.STRING,
      description: "A short, punchy, and engaging post for Twitter/X, under 280 characters.",
    },
    instagramCaption: {
      type: Type.STRING,
      description: "A visually-focused caption for Instagram, including 3-5 relevant hashtags.",
    },
    imagePrompt: {
        type: Type.STRING,
        description: "A highly detailed and imaginative prompt for an AI image generator to create a stunning, relevant visual. Describe the scene, style, lighting, and mood."
    }
  },
  required: ["linkedinPost", "twitterPost", "instagramCaption", "imagePrompt"],
};

export async function generateSocialPosts(idea: string, tone: Tone): Promise<GeneratedTextContent> {
  const prompt = `
    Based on the following idea, generate tailored social media content.
    Idea: "${idea}"
    Tone: "${tone}"

    Generate content for LinkedIn, Twitter/X, and Instagram.
    Also, create a single, detailed image prompt that can be used to generate a relevant visual for the content.
    Ensure the output strictly follows the provided JSON schema.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: textContentSchema,
      },
    });

    const text = response.text.trim();
    return JSON.parse(text) as GeneratedTextContent;

  } catch (error) {
    console.error("Error generating social posts:", error);
    throw new Error("Failed to generate content from Gemini API.");
  }
}

export async function generateImage(prompt: string, aspectRatio: "1:1" | "16:9"): Promise<string> {
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: aspectRatio,
        },
    });
    
    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;

  } catch (error) {
    console.error("Error generating image:", error);
    throw new Error("Failed to generate image from Imagen API.");
  }
}
