import React, { useState } from 'react';
import { Level } from '../data/levelsData';

interface QuizProps {
  level: Level;
  onComplete: () => void;
}

const Quiz: React.FC<QuizProps> = ({ level, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showExplanation) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    setShowExplanation(true);
    if (selectedAnswer === level.quiz[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion + 1 < level.quiz.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      onComplete();
    }
  };

  const currentQuiz = level.quiz[currentQuestion];
  const isCorrect = selectedAnswer === currentQuiz.correct;

  return (
    <div className={`min-h-screen bg-gradient-to-b ${level.background} flex items-center justify-center p-4`}>
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl max-w-2xl w-full border-4 border-white/50">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            🧠 Quiz Time!
          </h2>
          <div className="flex justify-center space-x-2 mb-4">
            {level.quiz.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === currentQuestion
                    ? 'bg-blue-500'
                    : index < currentQuestion
                    ? 'bg-green-500'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-gray-600">
            Question {currentQuestion + 1} of {level.quiz.length}
          </p>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
            {currentQuiz.question}
          </h3>
          
          <div className="space-y-3">
            {currentQuiz.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showExplanation}
                className={`
                  w-full p-4 text-left rounded-xl font-medium transition-all duration-200
                  ${selectedAnswer === index
                    ? showExplanation
                      ? index === currentQuiz.correct
                        ? 'bg-green-100 border-green-400 text-green-800 border-2'
                        : 'bg-red-100 border-red-400 text-red-800 border-2'
                      : 'bg-blue-100 border-blue-400 text-blue-800 border-2'
                    : showExplanation && index === currentQuiz.correct
                    ? 'bg-green-100 border-green-400 text-green-800 border-2'
                    : 'bg-gray-50 border-gray-200 text-gray-700 border-2 hover:bg-gray-100'
                  }
                  ${!showExplanation ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed'}
                `}
              >
                <span className="mr-2">
                  {showExplanation && index === currentQuiz.correct ? '✅' : 
                   showExplanation && selectedAnswer === index && index !== currentQuiz.correct ? '❌' : 
                   String.fromCharCode(65 + index) + '.'}
                </span>
                {option}
              </button>
            ))}
          </div>
        </div>

        {showExplanation && (
          <div className={`p-4 rounded-xl mb-6 border-2 ${
            isCorrect 
              ? 'bg-green-50 border-green-200' 
              : 'bg-orange-50 border-orange-200'
          }`}>
            <div className="flex items-start space-x-2">
              <span className="text-2xl">
                {isCorrect ? '🎉' : '💡'}
              </span>
              <div>
                <p className={`font-bold ${
                  isCorrect ? 'text-green-800' : 'text-orange-800'
                }`}>
                  {isCorrect ? 'Excellent!' : 'Good try!'}
                </p>
                <p className={`text-sm ${
                  isCorrect ? 'text-green-700' : 'text-orange-700'
                }`}>
                  {currentQuiz.explanation}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="text-center">
          {!showExplanation ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className={`
                px-8 py-3 rounded-full font-bold text-lg transition-all duration-200
                ${selectedAnswer !== null
                  ? 'bg-blue-500 hover:bg-blue-600 text-white cursor-pointer hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }
              `}
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-bold text-lg transition-all duration-200 hover:scale-105"
            >
              {currentQuestion + 1 < level.quiz.length ? 'Next Question →' : 'Complete Level! 🎉'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;