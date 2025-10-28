
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 sm:mb-12">
      <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text">
        Social Spark AI
      </h1>
      <p className="mt-3 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
        Instantly generate tailored posts for all your social platforms, complete with stunning AI-generated images.
      </p>
    </header>
  );
};

export default Header;
