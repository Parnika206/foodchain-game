import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lightbulb, Star } from 'lucide-react';
import { Level } from '../types/game';

interface KnowledgeBoxProps {
  level: Level;
  isOpen: boolean;
  onClose: () => void;
}

const KnowledgeBox: React.FC<KnowledgeBoxProps> = ({ level, isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Centered Modal Wrapper */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              className="w-full max-w-2xl bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl 
              border-2 border-slate-600 shadow-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ type: "spring", duration: 0.6 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-600">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-yellow-500 rounded-lg">
                    <Lightbulb className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white capitalize">{level.condition}</h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-slate-400 hover:text-white" />
                </button>
              </div>

              {/* Content (scrollable if long) */}
              <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
                {/* Description */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">What is it?</h3>
                  <p className="text-slate-300 leading-relaxed">{level.description}</p>
                </div>

                {/* Explanation */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">How the lens helps</h3>
                  <p className="text-slate-300 leading-relaxed">{level.explanation}</p>
                </div>

                {/* Fun Fact */}
                <motion.div
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-4"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <Star className="w-5 h-5 text-white" />
                    <h3 className="text-lg font-semibold text-white">Fun Fact</h3>
                  </div>
                  <p className="text-white leading-relaxed">{level.funFact}</p>
                </motion.div>

                {/* Continue Button */}
                <motion.button
                  onClick={onClose}
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl
                  hover:from-green-600 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Continue Learning Journey ✨
                </motion.button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default KnowledgeBox;
