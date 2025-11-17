
import React, { useState } from 'react';
import MenuScreen from './components/MenuScreen';
import GameScreen from './components/GameScreen';
import SummaryScreen from './components/SummaryScreen';
import { GameState, Level } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [timeLimit, setTimeLimit] = useState<number>(0);
  const [finalScore, setFinalScore] = useState({ correct: 0, wrong: 0 });

  const handleStartGame = (level: Level, time: number) => {
    setCurrentLevel(level);
    setTimeLimit(time);
    setGameState('PLAYING');
  };

  const handleGameEnd = (score: { correct: number; wrong: number }) => {
    setFinalScore(score);
    setGameState('SUMMARY');
  };

  const handlePlayAgain = () => {
    if (currentLevel) {
      setGameState('PLAYING');
    }
  };

  const handleBackToMenu = () => {
    setCurrentLevel(null);
    setGameState('MENU');
  };

  const renderScreen = () => {
    switch (gameState) {
      case 'PLAYING':
        return currentLevel && (
          <GameScreen 
            level={currentLevel} 
            timeLimit={timeLimit} 
            onGameEnd={handleGameEnd} 
          />
        );
      case 'SUMMARY':
        return (
          <SummaryScreen 
            score={finalScore} 
            levelTitle={currentLevel?.title || ''}
            onPlayAgain={handlePlayAgain}
            onBackToMenu={handleBackToMenu}
          />
        );
      case 'MENU':
      default:
        return <MenuScreen onStartGame={handleStartGame} />;
    }
  };

  return <div className="App">{renderScreen()}</div>;
};

export default App;
