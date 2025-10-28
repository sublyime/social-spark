
import React, { useState, useCallback } from 'react';
import { generateSocialPosts, generateImage } from './services/geminiService';
import type { SocialPost, Tone } from './types';
import Header from './components/Header';
import IdeaInput from './components/IdeaInput';
import PostCard from './components/PostCard';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [idea, setIdea] = useState<string>('');
  const [tone, setTone] = useState<Tone>('Professional');
  const [posts, setPosts] = useState<SocialPost[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!idea.trim()) {
      setError('Please enter an idea.');
      return;
    }

    setIsLoading(true);
    setPosts(null);
    setError(null);

    try {
      setLoadingMessage('Sparking some creative ideas...');
      const textContent = await generateSocialPosts(idea, tone);
      
      setLoadingMessage('Crafting stunning visuals...');
      const imagePromises = [
        generateImage(textContent.imagePrompt, '16:9'), // LinkedIn
        generateImage(textContent.imagePrompt, '16:9'), // Twitter/X
        generateImage(textContent.imagePrompt, '1:1'),  // Instagram
      ];

      const images = await Promise.all(imagePromises);

      const generatedPosts: SocialPost[] = [
        {
          platform: 'LinkedIn',
          content: textContent.linkedinPost,
          imageUrl: images[0],
        },
        {
          platform: 'Twitter/X',
          content: textContent.twitterPost,
          imageUrl: images[1],
        },
        {
          platform: 'Instagram',
          content: textContent.instagramCaption,
          imageUrl: images[2],
        },
      ];

      setPosts(generatedPosts);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, [idea, tone]);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <main className="container mx-auto px-4 py-8 sm:py-12">
        <Header />
        <IdeaInput
          idea={idea}
          setIdea={setIdea}
          tone={tone}
          setTone={setTone}
          onSubmit={handleGenerate}
          isLoading={isLoading}
        />

        {error && (
          <div className="mt-8 text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg animate-fade-in" role="alert">
            <p>{error}</p>
          </div>
        )}

        {isLoading && (
          <div className="mt-12 text-center flex flex-col items-center justify-center">
            <Spinner />
            <p className="mt-4 text-lg text-gray-300">{loadingMessage}</p>
          </div>
        )}

        {posts && (
          <div className="mt-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">Your Generated Content</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
              {posts.map((post) => (
                <PostCard key={post.platform} post={post} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
