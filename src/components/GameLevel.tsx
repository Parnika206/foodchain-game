import React, { useState, useEffect } from 'react';
import { Level, Organism } from '../data/levelsData';
import OrganismCard from './OrganismCard';
import DropZone from './DropZone';

interface GameLevelProps {
  level: Level;
  onComplete: () => void;
  onShowQuiz: () => void;
}

const GameLevel: React.FC<GameLevelProps> = ({ level, onComplete, onShowQuiz }) => {
  const [draggedOrganism, setDraggedOrganism] = useState<Organism | null>(null);
  const [placedOrganisms, setPlacedOrganisms] = useState<(Organism | null)[]>([null, null, null]);
  const [feedback, setFeedback] = useState<string>('');
  const [isCorrect, setIsCorrect] = useState<(boolean | null)[]>([null, null, null]);
  const [showHint, setShowHint] = useState<string>('');
  const [completedPositions, setCompletedPositions] = useState<boolean[]>([false, false, false]);

  const handleDragStart = (organism: Organism) => {
    setDraggedOrganism(organism);
    // Store the organism data in the dataTransfer
    document.addEventListener('dragstart', (e: any) => {
      e.dataTransfer.setData('organism', JSON.stringify(organism));
    });
  };

  const handleDrop = (organism: Organism, position: number) => {
    const correctOrganism = level.organisms.find(org => org.position === position);
    const newPlacedOrganisms = [...placedOrganisms];
    const newIsCorrect = [...isCorrect];
    const newCompletedPositions = [...completedPositions];
    
    if (organism.id === correctOrganism?.id) {
      // Correct placement
      newPlacedOrganisms[position - 1] = organism;
      newIsCorrect[position - 1] = true;
      newCompletedPositions[position - 1] = true;
      setFeedback(level.facts[position - 1]);
      setTimeout(() => setFeedback(''), 3000);
    } else {
      // Incorrect placement
      newPlacedOrganisms[position - 1] = organism;
      newIsCorrect[position - 1] = false;
      
      // Show hint
      const hints = {
        1: `${correctOrganism?.name} should go first - they are producers!`,
        2: `${correctOrganism?.name} eat ${level.organisms[0].name.toLowerCase()} - they are primary consumers!`,
        3: `${correctOrganism?.name} hunt ${level.organisms[1].name.toLowerCase()} - they are secondary consumers!`
      };
      setShowHint(hints[position as keyof typeof hints] || 'Try again!');
      
      // Remove after 2 seconds
      setTimeout(() => {
        const resetPlaced = [...newPlacedOrganisms];
        const resetCorrect = [...newIsCorrect];
        resetPlaced[position - 1] = null;
        resetCorrect[position - 1] = null;
        setPlacedOrganisms(resetPlaced);
        setIsCorrect(resetCorrect);
        setShowHint('');
      }, 2000);
    }
    
    setPlacedOrganisms(newPlacedOrganisms);
    setIsCorrect(newIsCorrect);
    setCompletedPositions(newCompletedPositions);
    setDraggedOrganism(null);
  };

  // Check if level is complete
  useEffect(() => {
    if (completedPositions.every(pos => pos)) {
      setTimeout(() => {
        onShowQuiz();
      }, 2000);
    }
  }, [completedPositions, onShowQuiz]);

  const getAvailableOrganisms = () => {
    return level.organisms.filter(org => 
      !placedOrganisms.some(placed => placed?.id === org.id)
    );
  };

  const backgroundElements = {
    grassland: ['🌾', '🦋', '☀️', '🌼'],
    forest: ['🌲', '🍃', '🦅', '🌰'],
    ocean: ['🌊', '🐠', '⭐', '🪸'],
    desert: ['🌵', '☀️', '🪨', '🦂']
  };

  const currentElements = backgroundElements[level.ecosystem as keyof typeof backgroundElements] || [];

  return (
    <div className={`min-h-screen bg-gradient-to-b ${level.background} p-4 relative overflow-hidden`}>
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        {currentElements.map((element, index) => (
          <div
            key={index}
            className={`absolute text-2xl opacity-30 animate-pulse`}
            style={{
              top: `${20 + (index * 20)}%`,
              left: `${10 + (index * 20)}%`,
              animationDelay: `${index * 0.5}s`
            }}
          >
            {element}
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg mb-2">
          {level.name}
        </h1>
        <p className="text-xl text-white/90 drop-shadow">
          Build the correct food chain!
        </p>
      </div>

      {/* Game Area */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Available Organisms */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              🧬 Available Organisms
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {getAvailableOrganisms().map(organism => (
                <OrganismCard
                  key={organism.id}
                  organism={organism}
                  isPlaced={false}
                  onDragStart={handleDragStart}
                />
              ))}
            </div>
          </div>

          {/* Drop Zones */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              🔗 Build the Food Chain
            </h2>
            <div className="flex justify-center items-center flex-wrap gap-4">
              {[1, 2, 3].map(position => (
                <DropZone
                  key={position}
                  position={position}
                  organism={placedOrganisms[position - 1]}
                  onDrop={handleDrop}
                  isCorrect={isCorrect[position - 1]}
                  totalPositions={3}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Feedback Area */}
        {feedback && (
          <div className="mt-6 bg-green-100 border-4 border-green-400 rounded-2xl p-4 max-w-2xl mx-auto animate-bounce">
            <p className="text-green-800 font-bold text-center text-lg">
              ✨ {feedback}
            </p>
          </div>
        )}

        {showHint && (
          <div className="mt-6 bg-orange-100 border-4 border-orange-400 rounded-2xl p-4 max-w-2xl mx-auto animate-pulse">
            <p className="text-orange-800 font-bold text-center text-lg">
              💡 {showHint}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameLevel;