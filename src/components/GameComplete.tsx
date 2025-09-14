import React from 'react';

interface GameCompleteProps {
  onRestart: () => void;
}

const GameComplete: React.FC<GameCompleteProps> = ({ onRestart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-400 via-pink-400 to-purple-600 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Celebration background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-4xl animate-bounce">🎉</div>
        <div className="absolute top-32 right-20 text-3xl animate-pulse">⭐</div>
        <div className="absolute bottom-40 left-20 text-3xl animate-bounce delay-300">🏆</div>
        <div className="absolute bottom-20 right-10 text-4xl animate-pulse delay-500">✨</div>
        <div className="absolute top-1/2 left-5 text-2xl animate-bounce delay-700">🌟</div>
        <div className="absolute top-1/3 right-5 text-2xl animate-pulse delay-1000">🎊</div>
      </div>

      <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl max-w-3xl w-full border-4 border-white/50 text-center">
        <div className="mb-6">
          <h1 className="text-5xl font-bold text-purple-800 mb-4 drop-shadow-lg">
            🎉 Congratulations! 🎉
          </h1>
          <p className="text-2xl text-purple-700 font-bold mb-2">
            You completed Food Chain Climb!
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-6 mb-6 border-2 border-purple-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            🧠 What You Learned
          </h2>
          
          <div className="text-left space-y-4 max-w-2xl mx-auto">
            <div className="flex items-start space-x-3">
              <span className="text-2xl">🌱</span>
              <div>
                <p className="font-bold text-green-800">Producers</p>
                <p className="text-green-700 text-sm">
                  Plants like grass, trees, and algae make their own food using sunlight through photosynthesis.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <span className="text-2xl">🐰</span>
              <div>
                <p className="font-bold text-yellow-800">Primary Consumers (Herbivores)</p>
                <p className="text-yellow-700 text-sm">
                  Animals like rabbits, deer, and small fish eat only plants and get their energy from producers.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <span className="text-2xl">🦊</span>
              <div>
                <p className="font-bold text-red-800">Secondary Consumers (Carnivores)</p>
                <p className="text-red-700 text-sm">
                  Predators like foxes, tigers, and sharks hunt other animals and control ecosystem balance.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <span className="text-2xl">⚡</span>
              <div>
                <p className="font-bold text-blue-800">Energy Flow</p>
                <p className="text-blue-700 text-sm">
                  Energy always flows from producers to primary consumers to secondary consumers in nature's food chains.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-yellow-100 rounded-2xl p-4 mb-6 border-2 border-yellow-300">
          <p className="text-yellow-800 font-medium">
            🌍 Remember: Every organism has an important role in keeping nature balanced! 
            Protecting all levels of the food chain helps our ecosystems stay healthy.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onRestart}
            className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 border-4 border-white/20"
          >
            🔄 Play Again
          </button>
          
          <button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200 border-4 border-white/20"
          >
            🏠 Main Menu
          </button>
        </div>

        <div className="mt-6 flex justify-center space-x-4 text-3xl">
          <span className="animate-bounce">🌱</span>
          <span className="animate-bounce delay-300">🐇</span>
          <span className="animate-bounce delay-500">🦊</span>
          <span className="animate-bounce delay-700">🌊</span>
          <span className="animate-bounce delay-1000">🦈</span>
        </div>
      </div>
    </div>
  );
};

export default GameComplete;