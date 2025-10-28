
import React, { useState } from 'react';
import type { SocialPost } from '../types';
import { LinkedInIcon, TwitterIcon, InstagramIcon, CopyIcon, CheckIcon } from './icons/PlatformIcons';

interface PostCardProps {
  post: SocialPost;
}

const platformStyles = {
  'LinkedIn': {
    icon: <LinkedInIcon />,
    headerColor: 'bg-brand-linkedin',
  },
  'Twitter/X': {
    icon: <TwitterIcon />,
    headerColor: 'bg-brand-blue',
  },
  'Instagram': {
    icon: <InstagramIcon />,
    headerColor: 'bg-gradient-to-r from-brand-instagram-start to-brand-instagram-end',
  },
};

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [copied, setCopied] = useState(false);
  const styles = platformStyles[post.platform];

  const handleCopy = () => {
    navigator.clipboard.writeText(post.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-gray-700 flex flex-col h-full transform transition-transform duration-300 hover:-translate-y-2">
      <div className={`flex items-center justify-between p-4 text-white ${styles.headerColor}`}>
        <div className="flex items-center gap-3">
          {styles.icon}
          <h3 className="font-bold text-xl">{post.platform}</h3>
        </div>
      </div>
      
      {post.imageUrl ? (
        <img src={post.imageUrl} alt={`AI-generated for ${post.platform}`} className="w-full object-cover aspect-video bg-gray-700" />
      ) : (
        <div className="w-full aspect-video bg-gray-700 flex items-center justify-center">
            <p className="text-gray-400">Loading image...</p>
        </div>
      )}

      <div className="p-5 flex-grow flex flex-col">
        <p className="text-gray-300 whitespace-pre-wrap flex-grow">{post.content}</p>
        <button 
          onClick={handleCopy}
          className="mt-4 self-start flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-gray-200 font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? 'Copied!' : 'Copy Text'}
        </button>
      </div>
    </div>
  );
};

export default PostCard;
