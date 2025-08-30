import React from 'react';
import { RotateCcw } from 'lucide-react';

interface GameOverModalProps {
  isOpen: boolean;
  isWon: boolean;
  targetWord: string;
  currentRow: number;
  onPlayAgain: () => void;
  isDark: boolean;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  isOpen,
  isWon,
  targetWord,
  currentRow,
  onPlayAgain,
  isDark
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`
        max-w-md w-full p-6 rounded-lg shadow-xl text-center transform transition-all duration-300
        ${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}
      `}>
        <h2 className={`text-2xl font-bold mb-4 ${isWon ? 'text-orange-600' : 'text-red-500'}`}>
          {isWon ? '🎉 Congratulations!' : '😔 Game Over'}
        </h2>
        
        <p className="mb-2 text-lg">
          {isWon ? `You solved it in ${currentRow} ${currentRow === 1 ? 'guess' : 'guesses'}!` : 'Better luck next time!'}
        </p>
        
        <p className="mb-6">
          The word was: <span className="font-bold text-orange-600 text-xl">{targetWord}</span>
        </p>
        
        <button
          onClick={onPlayAgain}
          className="flex items-center gap-2 mx-auto bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors duration-200 font-semibold"
        >
          <RotateCcw size={20} />
          Play Again
        </button>
      </div>
    </div>
  );
};