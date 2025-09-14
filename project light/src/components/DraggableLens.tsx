import React from 'react';
import { motion } from 'framer-motion';
import { LensType } from '../types/game';

interface DraggableLensProps {
  type: LensType;
  disabled?: boolean;
}

const DraggableLens: React.FC<DraggableLensProps> = ({ type, disabled }) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('lensType', type);
  };

  const getLensInfo = (type: LensType) => {
    switch (type) {
      case 'concave':
        return { name: 'Concave Lens', symbol: '( )', color: 'from-blue-400 to-blue-600' };
      case 'convex':
        return { name: 'Convex Lens', symbol: ') (', color: 'from-green-400 to-green-600' };
      case 'cylindrical':
        return { name: 'Cylindrical Lens', symbol: '| |', color: 'from-purple-400 to-purple-600' };
    }
  };

  const lensInfo = getLensInfo(type);

  return (
    <motion.div
      draggable={!disabled}
      onDragStart={handleDragStart}
      className={`relative p-6 border-2 border-opacity-30 rounded-xl cursor-grab bg-gradient-to-br ${lensInfo.color} 
        text-white text-center shadow-lg transform transition-all duration-200 ${
        disabled 
          ? 'opacity-50 cursor-not-allowed' 
          : 'hover:scale-105 hover:shadow-xl active:scale-95'
      }`}
      whileHover={!disabled ? { y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-3xl font-bold mb-2">{lensInfo.symbol}</div>
      <div className="text-sm font-medium">{lensInfo.name}</div>
      {!disabled && (
        <div className="absolute inset-0 bg-white bg-opacity-10 rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-200" />
      )}
    </motion.div>
  );
};

export default DraggableLens;