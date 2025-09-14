import React from 'react';
import { Organism } from '../data/levelsData';

interface OrganismCardProps {
  organism: Organism;
  isPlaced: boolean;
  onDragStart: (organism: Organism) => void;
  showError?: boolean;
}

const OrganismCard: React.FC<OrganismCardProps> = ({ 
  organism, 
  isPlaced, 
  onDragStart,
  showError = false 
}) => {
  return (
    <div
      draggable={!isPlaced}
      onDragStart={() => onDragStart(organism)}
      className={`
        bg-white rounded-2xl p-4 shadow-lg border-3 cursor-pointer
        transition-all duration-300 transform select-none
        ${!isPlaced ? 'hover:scale-105 hover:shadow-xl border-blue-300' : 'border-gray-300 opacity-50'}
        ${showError ? 'animate-pulse border-red-400 bg-red-50' : ''}
      `}
    >
      <div className="text-center">
        <div className={`text-5xl mb-2 ${showError ? 'animate-bounce' : ''}`}>
          {organism.emoji}
        </div>
        <h3 className="font-bold text-lg text-gray-800 mb-2">
          {organism.name}
        </h3>
        <p className="text-sm text-gray-600 leading-tight">
          {organism.description}
        </p>
        <div className={`
          mt-2 px-3 py-1 rounded-full text-xs font-bold
          ${organism.type === 'producer' ? 'bg-green-100 text-green-800' :
            organism.type === 'primary-consumer' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'}
        `}>
          {organism.type === 'producer' ? '🌱 Producer' :
           organism.type === 'primary-consumer' ? '🐰 Primary Consumer' :
           '🦊 Secondary Consumer'}
        </div>
      </div>
    </div>
  );
};

export default OrganismCard;