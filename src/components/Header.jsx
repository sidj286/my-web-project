import React, { useEffect, useState } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-3 shadow-lg">
                <span className="text-3xl">🧠</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-800 via-blue-600 to-indigo-600 bg-clip-text text-transparent animate-fade-in">
            Stress Level Predictor
          </h1>
          
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-3 animate-slide-up">
            AI-powered stress assessment based on your biometric data
          </p>
          
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <div className="flex items-center px-4 py-2 bg-green-50 rounded-full shadow-sm hover:shadow-md transition-all">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <span className="text-green-700 text-sm font-medium">Low Stress (0)</span>
            </div>
            <div className="flex items-center px-4 py-2 bg-yellow-50 rounded-full shadow-sm hover:shadow-md transition-all">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2 animate-pulse"></div>
              <span className="text-yellow-700 text-sm font-medium">Medium Stress (1)</span>
            </div>
            <div className="flex items-center px-4 py-2 bg-red-50 rounded-full shadow-sm hover:shadow-md transition-all">
              <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></div>
              <span className="text-red-700 text-sm font-medium">High Stress (2)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;