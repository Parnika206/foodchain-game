import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import EyeDiagram from './EyeDiagram';
import DraggableLens from './DraggableLens';
import KnowledgeBox from './KnowledgeBox';
import { Level, LensType } from '../types/game';
import { RotateCcw } from 'lucide-react';

interface GameLevelProps {
  level: Level;
  onSuccess: () => void;
  onScoreUpdate: (points: number) => void;
}

const GameLevel: React.FC<GameLevelProps> = ({ level, onSuccess, onScoreUpdate }) => {
  const [placedLens, setPlacedLens] = useState<LensType | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showKnowledge, setShowKnowledge] = useState(false);
  const [lightLaunched, setLightLaunched] = useState(false);
  const [showLensMessage, setShowLensMessage] = useState(false);
  const [availableLenses] = useState<LensType[]>(['concave', 'convex', 'cylindrical']);

  const handleLensDrop = (lensType: LensType) => {
    if (level.condition === 'normal') {
      setShowLensMessage(true);
      setTimeout(() => setShowLensMessage(false), 3000);
      return;
    }
    
    setPlacedLens(lensType);
    setLightLaunched(false); // Reset light when lens changes
  };

  const handleLaunchLight = () => {
    setLightLaunched(true);
    
    setTimeout(() => {
      if (level.condition === 'normal') {
        // Normal vision is always correct
        setIsCorrect(true);
        onScoreUpdate(200);
        setTimeout(() => setShowKnowledge(true), 500);
      } else if (placedLens) {
        const correct = placedLens === level.correctLens;
        setIsCorrect(correct);
        
        if (correct) {
          onScoreUpdate(200);
          setTimeout(() => setShowKnowledge(true), 500);
        }
      }
    }, 1000);
  };

  const handleReset = () => {
    setPlacedLens(null);
    setIsCorrect(null);
    setLightLaunched(false);
    setShowLensMessage(false);
  };

  const handleKnowledgeClose = () => {
    setShowKnowledge(false);
    onSuccess();
  };

  return (
    <motion.div 
      className="w-full max-w-6xl mx-auto p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Level Header */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-3xl font-bold text-white mb-2">Level {level.id}: {level.title}</h2>
        <p className="text-slate-300 text-lg">{level.description}</p>
      </motion.div>

      {/* Game Area */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Available Lenses - only show for non-normal vision */}
        {level.condition !== 'normal' && (
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold text-white mb-4">Available Lenses</h3>
            {availableLenses.map((lensType) => (
              <DraggableLens
                key={lensType}
                type={lensType}
                disabled={placedLens === lensType && isCorrect === true}
              />
            ))}
            
            {/* Reset Button */}
            {(placedLens || lightLaunched) && (
              <motion.button
                onClick={handleReset}
                className="w-full p-3 bg-slate-600 hover:bg-slate-500 text-white rounded-lg font-medium
                  flex items-center justify-center space-x-2 transition-colors"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </motion.button>
            )}
          </motion.div>
        )}

        {/* Eye Diagram */}
        <motion.div 
          className={level.condition === 'normal' ? 'lg:col-span-3' : 'lg:col-span-2'}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <EyeDiagram
            condition={level.condition}
            correctLens={level.correctLens}
            onLensDrop={handleLensDrop}
            onLaunchLight={handleLaunchLight}
            placedLens={placedLens}
            isCorrect={isCorrect}
            lightLaunched={lightLaunched}
            showLensMessage={showLensMessage}
          />
        </motion.div>
      </div>

      {/* Knowledge Box */}
      <KnowledgeBox
        level={level}
        isOpen={showKnowledge}
        onClose={handleKnowledgeClose}
      />
    </motion.div>
  );
};

export default GameLevel;