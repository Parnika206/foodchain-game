import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LensType, VisionCondition } from '../types/game';
import { Zap } from 'lucide-react';

interface EyeDiagramProps {
  condition: VisionCondition;
  correctLens: LensType | null;
  onLensDrop: (lensType: LensType) => void;
  onLaunchLight: () => void;
  placedLens: LensType | null;
  isCorrect: boolean | null;
  lightLaunched: boolean;
  showLensMessage: boolean;
}

const EyeDiagram: React.FC<EyeDiagramProps> = ({ 
  condition, 
  correctLens, 
  onLensDrop, 
  onLaunchLight,
  placedLens, 
  isCorrect,
  lightLaunched,
  showLensMessage
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const lensType = e.dataTransfer.getData('lensType') as LensType;
    onLensDrop(lensType);
  };

  const getLightRayPath = () => {
    if (!lightLaunched) return '';
    
    switch (condition) {
      case 'normal':
        return 'M50 100 L200 120 L350 140 L500 140'; // Perfect focus on retina
      case 'myopia':
        return placedLens === 'concave' && isCorrect 
          ? 'M50 100 L200 120 L350 140 L500 140' // Corrected path
          : 'M50 100 L200 120 L350 120 L500 100'; // Focuses before retina
      case 'hyperopia':
        return placedLens === 'convex' && isCorrect
          ? 'M50 100 L200 120 L350 140 L500 140' // Corrected path
          : 'M50 100 L200 120 L350 140 L500 160'; // Focuses behind retina
      case 'astigmatism':
        return placedLens === 'cylindrical' && isCorrect
          ? 'M50 100 L200 120 L350 140 L500 140' // Corrected path
          : 'M50 100 L200 120 L350 130 L500 150'; // Blurred focus
      default:
        return 'M50 100 L200 120 L350 140 L500 140'; // Normal vision
    }
  };

  const getRayColor = () => {
    if (condition === 'normal') return '#10B981'; // Always green for normal vision
    return isCorrect === true ? '#10B981' : isCorrect === false ? '#EF4444' : '#FBBF24';
  };
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <motion.div
        className={`relative p-8 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border-2 transition-all duration-300 ${
          isDragOver ? 'border-yellow-400 bg-opacity-80' : 'border-slate-600'
        }`}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Eye SVG */}
        <svg width="100%" height="300" viewBox="0 0 600 300" className="mb-4">
          {/* Eye outline */}
          <ellipse cx="350" cy="150" rx="200" ry="80" fill="none" stroke="#E0E1DD" strokeWidth="3" />
          
          {/* Cornea */}
          <ellipse cx="200" cy="150" rx="40" ry="60" fill="none" stroke="#E0E1DD" strokeWidth="2" />
          
          {/* Lens area (drop zone) - only show for non-normal vision */}
          {condition !== 'normal' && (
            <rect
              x="240" y="120" width="60" height="60" rx="30"
              fill={isDragOver ? 'rgba(251, 191, 36, 0.3)' : 'rgba(255, 255, 255, 0.1)'}
              stroke={isDragOver ? '#FBBF24' : '#64748B'}
              strokeWidth="2"
              strokeDasharray={placedLens ? '0' : '5,5'}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            />
          )}
          
          {/* Retina */}
          <line x1="480" y1="100" x2="480" y2="200" stroke="#10B981" strokeWidth="4" />
          <text x="490" y="155" fill="#E0E1DD" fontSize="14" fontWeight="bold">Retina</text>
          
          {/* Light rays */}
          <AnimatePresence>
            {lightLaunched && (
            <motion.path
              d={getLightRayPath()}
              stroke={getRayColor()}
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            )}
          </AnimatePresence>
          
          {/* Placed lens visualization */}
          <AnimatePresence>
            {placedLens && condition !== 'normal' && (
              <motion.g
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.3 }}
              >
                {placedLens === 'concave' && (
                  <path d="M250 120 Q260 150 250 180 M280 120 Q270 150 280 180" stroke="#3B82F6" strokeWidth="3" fill="none" />
                )}
                {placedLens === 'convex' && (
                  <path d="M250 120 Q270 150 250 180 M280 120 Q260 150 280 180" stroke="#10B981" strokeWidth="3" fill="none" />
                )}
                {placedLens === 'cylindrical' && (
                  <>
                    <line x1="255" y1="120" x2="255" y2="180" stroke="#8B5CF6" strokeWidth="3" />
                    <line x1="275" y1="120" x2="275" y2="180" stroke="#8B5CF6" strokeWidth="3" />
                  </>
                )}
              </motion.g>
            )}
          </AnimatePresence>
        </svg>

        {/* Instructions and Launch Button */}
        <div className="text-center space-y-4">
          {condition === 'normal' ? (
            <div>
              <motion.button
                onClick={onLaunchLight}
                disabled={lightLaunched}
                className={`px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold rounded-xl
                  shadow-lg hover:shadow-xl transform transition-all duration-200 flex items-center space-x-2 mx-auto
                  ${lightLaunched ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
                whileHover={!lightLaunched ? { scale: 1.05 } : {}}
                whileTap={!lightLaunched ? { scale: 0.95 } : {}}
              >
                <Zap className="w-5 h-5" />
                <span>{lightLaunched ? 'Light Launched!' : 'Launch Light'}</span>
              </motion.button>
              {showLensMessage && (
                <motion.div
                  className="mt-4 p-3 bg-blue-500 bg-opacity-20 border border-blue-400 rounded-lg text-blue-200"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Normal vision doesn't need correction lenses. Light already focuses on the retina!
                </motion.div>
              )}
            </div>
          ) : (
            <div>
              <motion.div 
                className="text-slate-300 text-sm mb-4"
                animate={{ opacity: isDragOver ? 0.5 : 1 }}
              >
                {placedLens ? 'Lens placed!' : 'Drag a lens here to correct the vision'}
              </motion.div>
              <motion.button
                onClick={onLaunchLight}
                disabled={!placedLens || lightLaunched}
                className={`px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold rounded-xl
                  shadow-lg hover:shadow-xl transform transition-all duration-200 flex items-center space-x-2 mx-auto
                  ${(!placedLens || lightLaunched) ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
                whileHover={placedLens && !lightLaunched ? { scale: 1.05 } : {}}
                whileTap={placedLens && !lightLaunched ? { scale: 0.95 } : {}}
              >
                <Zap className="w-5 h-5" />
                <span>{lightLaunched ? 'Light Launched!' : 'Launch Light'}</span>
              </motion.button>
            </div>
          )}
        </div>

        {/* Feedback */}
        <AnimatePresence>
          {isCorrect === true && (
            <motion.div
              className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg font-bold"
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              ✨ Correct!
            </motion.div>
          )}
          {isCorrect === false && (
            <motion.div
              className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg font-bold"
              initial={{ opacity: 0, scale: 0, rotate: 10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              ❌ Try again
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default EyeDiagram;