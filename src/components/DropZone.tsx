import React from 'react';
import { Organism } from '../data/levelsData';

interface DropZoneProps {
  position: number;
  organism: Organism | null;
  onDrop: (organism: Organism, position: number) => void;
  isCorrect: boolean | null;
  totalPositions: number;
}

const DropZone: React.FC<DropZoneProps> = ({ 
  position, 
  organism, 
  onDrop, 
  isCorrect,
  totalPositions 
}) => {
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const organismData = JSON.parse(e.dataTransfer.getData('organism'));
    onDrop(organismData, position);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="flex items-center">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={`
          w-32 h-40 border-4 border-dashed rounded-2xl flex flex-col items-center justify-center
          transition-all duration-300 relative
          ${organism ? 
            (isCorrect ? 'border-green-400 bg-green-50 shadow-green-200 shadow-lg' : 
             isCorrect === false ? 'border-red-400 bg-red-50 animate-pulse' : 
             'border-blue-400 bg-blue-50') : 
            'border-gray-400 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'}
        `}
      >
        {organism ? (
          <div className="text-center">
            <div className={`text-4xl mb-2 ${isCorrect ? 'animate-bounce' : ''}`}>
              {organism.emoji}
            </div>
            <div className="text-sm font-bold text-gray-700">
              {organism.name}
            </div>
            {isCorrect && (
              <div className="absolute -top-2 -right-2 text-2xl animate-spin">
                ✨
              </div>
            )}
          </div>
        ) : (
          <div className="text-center">
            <div className="text-2xl mb-2 opacity-50">📦</div>
            <div className="text-xs text-gray-500 font-medium">
              Drop {position === 1 ? 'Producer' : position === 2 ? 'Primary' : 'Secondary'}
            </div>
          </div>
        )}
      </div>
      
      {position < totalPositions && (
        <div className="mx-4">
          <div className={`
            text-2xl font-bold transition-all duration-500
            ${isCorrect ? 'text-green-500 animate-pulse' : 'text-gray-400'}
          `}>
            →
          </div>
        </div>
      )}
    </div>
  );
};

export default DropZone;