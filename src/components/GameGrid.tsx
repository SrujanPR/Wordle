import React from 'react';
import { GuessRow, LetterStatus } from '../types/game';

interface GameGridProps {
  guesses: GuessRow[];
  invalidWord: boolean;
  currentRow: number;
  isDark: boolean;
}

const getLetterClasses = (status: LetterStatus, isDark: boolean): string => {
  const baseClasses = 'w-14 h-14 border-2 flex items-center justify-center text-2xl font-bold rounded transition-all duration-300';
  
  switch (status) {
    case 'correct':
      return `${baseClasses} bg-orange-600 border-orange-600 text-white`;
    case 'present':
      return `${baseClasses} bg-amber-500 border-amber-500 text-white`;
    case 'absent':
      return `${baseClasses} ${isDark ? 'bg-gray-700 border-gray-700 text-white' : 'bg-gray-400 border-gray-400 text-white'}`;
    case 'empty':
    default:
      if (isDark) {
        return `${baseClasses} bg-gray-800 border-gray-600 text-white`;
      }
      return `${baseClasses} bg-white border-gray-300 text-gray-900`;
  }
};

export const GameGrid: React.FC<GameGridProps> = ({ guesses, invalidWord, currentRow, isDark }) => {
  return (
    <div className="grid grid-cols-5 gap-2 mb-8">
      {guesses.map((row, rowIndex) => (
        row.letters.map((letter, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            className={`
              ${getLetterClasses(letter.status, isDark)}
              ${invalidWord && rowIndex === currentRow ? 'animate-pulse border-red-500' : ''}
              ${letter.value && letter.status === 'empty' ? 'border-orange-400 scale-105' : ''}
            `}
          >
            {letter.value}
          </div>
        ))
      ))}
    </div>
  );
};