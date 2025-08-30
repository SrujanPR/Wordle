import React, { useState, useEffect, useCallback } from 'react';
import { GameGrid } from './components/GameGrid';
import { Keyboard } from './components/Keyboard';
import { ThemeToggle } from './components/ThemeToggle';
import { GameOverModal } from './components/GameOverModal';
import { ColorLegend } from './components/ColorLegend';
import { useWordle } from './hooks/useWordle';

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('wordle-theme');
    return saved ? JSON.parse(saved) : false;
  });

  const { gameState, addLetter, removeLetter, submitGuess, resetGame, invalidWord, isValidating } = useWordle();


  // Save theme preference
  useEffect(() => {
    localStorage.setItem('wordle-theme', JSON.stringify(isDark));
  }, [isDark]);

  // Keyboard event handling
  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    if (gameState.gameStatus !== 'playing') return;
    
    const key = event.key.toUpperCase();
    
    if (key === 'ENTER') {
      submitGuess();
    } else if (key === 'BACKSPACE') {
      removeLetter();
    } else if (key.match(/^[A-Z]$/) && key.length === 1) {
      addLetter(key);
    }
  }, [gameState.gameStatus, submitGuess, removeLetter, addLetter]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  const toggleTheme = () => setIsDark(!isDark);

  const isGameOver = gameState.gameStatus === 'won' || gameState.gameStatus === 'lost';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
      
      <div className="container mx-auto px-4 py-8 max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-orange-600 mb-2">Wordle</h1>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Guess the 5-letter word in 6 tries
          </p>
        </div>

        {/* Invalid word notification */}
        {invalidWord && (
          <div className="text-center mb-4">
            <p className="text-red-500 font-semibold animate-bounce">
              Not a valid word!
            </p>
          </div>
        )}
        
        {/* Validating word notification */}
        {isValidating && (
          <div className="text-center mb-4">
            <p className="text-orange-500 font-semibold">
              Checking word...
            </p>
          </div>
        )}

        {/* Game Grid */}
        <div className="flex justify-center mb-8">
          <GameGrid 
            guesses={gameState.guesses}
            invalidWord={invalidWord}
            currentRow={gameState.currentRow}
            isDark={isDark}
          />
        </div>

        {/* Keyboard */}
        <Keyboard
          onLetterClick={addLetter}
          onEnterClick={submitGuess}
          onDeleteClick={removeLetter}
          guesses={gameState.guesses}
          isDark={isDark}
        />

        {/* Color Legend */}
        <ColorLegend isDark={isDark} />

        {/* Game Over Modal */}
        <GameOverModal
          isOpen={isGameOver}
          isWon={gameState.gameStatus === 'won'}
          targetWord={gameState.targetWord}
          currentRow={gameState.currentRow}
          onPlayAgain={resetGame}
          isDark={isDark}
        />
      </div>
    </div>
  );
}

export default App;