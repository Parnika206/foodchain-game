import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GameLevel from './GameLevel';
import { gameLevels } from '../data/levels';
import { GameState } from '../types/game';
import { Star, Trophy, RotateCcw, Play } from 'lucide-react';

const GameBoard: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentLevel: 0,
    score: 0,
    stars: 0,
    completedLevels: [],
    showKnowledge: false
  });
  
  const [gameStarted, setGameStarted] = useState(false);

  const handleLevelSuccess = () => {
    setGameState(prev => ({
      ...prev,
      stars: prev.stars + 1,
      completedLevels: [...prev.completedLevels, prev.currentLevel],
      currentLevel: prev.currentLevel + 1
    }));
  };

  const handleScoreUpdate = (points: number) => {
    setGameState(prev => ({
      ...prev,
      score: prev.score + points
    }));
  };

  const handleRestart = () => {
    setGameState({
      currentLevel: 0,
      score: 0,
      stars: 0,
      completedLevels: [],
      showKnowledge: false
    });
    setGameStarted(false);
  };

  const isGameComplete = gameState.currentLevel >= gameLevels.length;
  const currentLevel = gameLevels[gameState.currentLevel];

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-6">
        <motion.div
          className="text-center max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="mb-8"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4">
              Journey of Light
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">in the Eye</h2>
            <p className="text-slate-300 text-lg">An Interactive Vision Learning Adventure</p>
          </motion.div>

          <motion.div
            className="bg-slate-800 bg-opacity-50 rounded-2xl p-8 mb-8 border border-slate-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-slate-200 text-lg leading-relaxed mb-6">
              Launch light rays into the human eye and discover how vision works! Learn about 
              normal vision and how different corrective lenses fix vision problems. Master 
              the science of sight through hands-on experimentation!
            </p>
            
            <div className="grid md:grid-cols-3 gap-4 text-sm text-slate-300">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                <span>Launch light into the eye</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
                <span>Drag lenses to correct vision</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
                <span>Learn amazing vision facts</span>
              </div>
            </div>
          </motion.div>

          <motion.button
            onClick={() => setGameStarted(true)}
            className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xl font-bold 
              rounded-2xl shadow-lg hover:shadow-xl transform transition-all duration-200 flex items-center space-x-3 mx-auto"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Play className="w-6 h-6" />
            <span>Start Your Journey</span>
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <motion.header 
        className="p-6 border-b border-slate-700"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">Journey of Light</h1>
            <p className="text-slate-300">Interactive Vision Learning</p>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 bg-slate-800 px-4 py-2 rounded-lg">
              <Trophy className="w-5 h-5 text-yellow-400" />
              <span className="text-white font-bold">{gameState.score}</span>
            </div>
            
            <div className="flex items-center space-x-2 bg-slate-800 px-4 py-2 rounded-lg">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="text-white font-bold">{gameState.stars}</span>
            </div>

            <button
              onClick={handleRestart}
              className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
              title="Restart Game"
            >
              <RotateCcw className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Progress */}
      <motion.div 
        className="p-6 border-b border-slate-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-slate-300">Progress:</span>
            <span className="text-white font-bold">
              {gameState.currentLevel} / {gameLevels.length}
            </span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <motion.div 
              className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(gameState.currentLevel / gameLevels.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </motion.div>

      {/* Game Content */}
      <main className="p-6">
        <AnimatePresence mode="wait">
          {!isGameComplete ? (
            <GameLevel
              key={gameState.currentLevel}
              level={currentLevel}
              onSuccess={handleLevelSuccess}
              onScoreUpdate={handleScoreUpdate}
            />
          ) : (
            <motion.div
              className="text-center max-w-2xl mx-auto"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border-2 border-yellow-400">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                </motion.div>
                
                <h2 className="text-4xl font-bold text-white mb-4">Congratulations!</h2>
                <p className="text-xl text-slate-300 mb-6">
                  You've completed the Journey of Light and mastered vision correction!
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-700 rounded-xl p-4">
                    <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">{gameState.score}</div>
                    <div className="text-slate-300">Total Score</div>
                  </div>
                  <div className="bg-slate-700 rounded-xl p-4">
                    <Star className="w-8 h-8 text-yellow-400 fill-current mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white">{gameState.stars}</div>
                    <div className="text-slate-300">Stars Earned</div>
                  </div>
                </div>
                
                <motion.button
                  onClick={handleRestart}
                  className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold 
                    rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Play Again
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default GameBoard;