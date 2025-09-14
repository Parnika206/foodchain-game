import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import GameLevel from './components/GameLevel';
import Quiz from './components/Quiz';
import GameComplete from './components/GameComplete';
import { levels } from './data/levelsData';

type GameState = 'welcome' | 'playing' | 'quiz' | 'complete';

function App() {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [currentLevel, setCurrentLevel] = useState(0);

  const handleStartGame = () => {
    setGameState('playing');
    setCurrentLevel(0);
  };

  const handleLevelComplete = () => {
    setGameState('quiz');
  };

  const handleQuizComplete = () => {
    if (currentLevel + 1 < levels.length) {
      setCurrentLevel(currentLevel + 1);
      setGameState('playing');
    } else {
      setGameState('complete');
    }
  };

  const handleRestart = () => {
    setGameState('welcome');
    setCurrentLevel(0);
  };

  return (
    <div className="min-h-screen">
      {gameState === 'welcome' && (
        <WelcomeScreen onStart={handleStartGame} />
      )}
      
      {gameState === 'playing' && (
        <GameLevel
          level={levels[currentLevel]}
          onComplete={handleLevelComplete}
          onShowQuiz={handleLevelComplete}
        />
      )}
      
      {gameState === 'quiz' && (
        <Quiz
          level={levels[currentLevel]}
          onComplete={handleQuizComplete}
        />
      )}
      
      {gameState === 'complete' && (
        <GameComplete onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;