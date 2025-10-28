
import React from 'react';
import type { Tone } from '../types';

interface IdeaInputProps {
  idea: string;
  setIdea: (idea: string) => void;
  tone: Tone;
  setTone: (tone: Tone) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const tones: Tone[] = ['Professional', 'Witty', 'Urgent'];

const IdeaInput: React.FC<IdeaInputProps> = ({ idea, setIdea, tone, setTone, onSubmit, isLoading }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-gray-800/50 p-6 rounded-2xl border border-gray-700 shadow-lg">
      <div className="mb-6">
        <label htmlFor="idea-input" className="block text-lg font-medium text-gray-300 mb-2">
          What's your content idea?
        </label>
        <textarea
          id="idea-input"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="e.g., Launching a new sustainable coffee brand..."
          className="w-full h-32 p-3 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 resize-none"
          required
        />
      </div>
      
      <div className="mb-6">
        <label className="block text-lg font-medium text-gray-300 mb-3">
          Choose a tone
        </label>
        <div className="flex flex-wrap gap-3">
          {tones.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTone(t)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                tone === t
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          '✨ Spark Content'
        )}
      </button>
    </form>
  );
};

export default IdeaInput;
