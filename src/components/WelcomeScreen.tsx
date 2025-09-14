import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-green-400 to-green-500 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 text-4xl animate-bounce">🌳</div>
        <div className="absolute top-32 right-20 text-3xl animate-pulse">🦋</div>
        <div className="absolute bottom-40 left-20 text-3xl animate-bounce delay-300">🌻</div>
        <div className="absolute bottom-20 right-10 text-4xl animate-pulse delay-500">🐝</div>
        <div className="absolute top-1/2 left-5 text-2xl animate-bounce delay-700">🍃</div>
        <div className="absolute top-1/3 right-5 text-2xl animate-pulse delay-1000">☀️</div>
      </div>

      {/* Main content */}
      <div className="text-center z-10 bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-4 border-green-300 max-w-lg mx-auto">
        <div className="mb-6">
          <h1 className="text-5xl font-bold text-green-800 mb-2 drop-shadow-lg">
            🌱 Food Chain Climb 🦊
          </h1>
          <p className="text-xl text-green-700 font-medium">
            Learn how energy flows in nature!
          </p>
        </div>

        <div className="mb-6 p-4 bg-yellow-100 rounded-2xl border-2 border-yellow-300">
          <p className="text-green-800 font-medium mb-2">🎯 Your Mission:</p>
          <p className="text-green-700 text-sm">
            Drag and drop organisms to build the correct food chains. 
            Discover how plants, herbivores, and carnivores are connected!
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-6 text-2xl">
          <span className="animate-bounce">🌱</span>
          <span className="text-green-600 font-bold">→</span>
          <span className="animate-bounce delay-300">🐇</span>
          <span className="text-green-600 font-bold">→</span>  
          <span className="animate-bounce delay-500">🦊</span>
        </div>

        <button
          onClick={onStart}
          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-xl px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 border-4 border-green-400 hover:border-green-500"
        >
          🚀 Start Adventure!
        </button>
      </div>

      {/* Floating animation elements */}
      <div className="absolute bottom-0 left-0 w-full">
        <div className="flex justify-between text-4xl opacity-60">
          <span className="animate-bounce delay-1000">🌿</span>
          <span className="animate-pulse delay-1200">🌸</span>
          <span className="animate-bounce delay-1400">🌿</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;