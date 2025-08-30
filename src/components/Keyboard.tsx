import React from 'react';
import { LetterStatus, GuessRow } from '../types/game';
import { Delete } from 'lucide-react';

interface KeyboardProps {
  onLetterClick: (letter: string) => void;
  onEnterClick: () => void;
  onDeleteClick: () => void;
  guesses: GuessRow[];
  isDark: boolean;
}

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'DELETE']
];

const getKeyStatus = (letter: string, guesses: GuessRow[]): LetterStatus => {
  let status: LetterStatus = 'empty';
  
  for (const row of guesses) {
    for (const letterObj of row.letters) {
      if (letterObj.value === letter) {
        if (letterObj.status === 'correct') return 'correct';
        if (letterObj.status === 'present') status = 'present';
        if (letterObj.status === 'absent' && status === 'empty') status = 'absent';
      }
    }
  }
  
  return status;
};

const getKeyClasses = (key: string, status: LetterStatus, isDark: boolean): string => {
  const baseClasses = 'flex items-center justify-center font-semibold rounded transition-all duration-200 hover:scale-105 active:scale-95';
  const sizeClasses = key.length > 1 ? 'px-3 py-4 text-sm min-w-16' : 'w-10 h-12 text-sm';
  
  switch (status) {
    case 'correct':
      return `${baseClasses} ${sizeClasses} bg-orange-600 text-white border-orange-600`;
    case 'present':
      return `${baseClasses} ${sizeClasses} bg-amber-500 text-white border-amber-500`;
    case 'absent':
      return `${baseClasses} ${sizeClasses} ${isDark ? 'bg-gray-700 text-white border-gray-700' : 'bg-gray-400 text-white border-gray-400'}`;
    case 'empty':
    default:
      if (isDark) {
        return `${baseClasses} ${sizeClasses} bg-gray-600 text-white border-gray-600 hover:bg-gray-500`;
      }
      return `${baseClasses} ${sizeClasses} bg-gray-200 text-gray-900 border-gray-300 hover:bg-gray-300`;
  }
};

export const Keyboard: React.FC<KeyboardProps> = ({ 
  onLetterClick, 
  onEnterClick, 
  onDeleteClick, 
  guesses,
  isDark 
}) => {
  const handleKeyClick = (key: string) => {
    if (key === 'ENTER') {
      onEnterClick();
    } else if (key === 'DELETE') {
      onDeleteClick();
    } else {
      onLetterClick(key);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1 mb-2">
          {row.map((key) => {
            const status = key.length === 1 ? getKeyStatus(key, guesses) : 'empty';
            return (
              <button
                key={key}
                onClick={() => handleKeyClick(key)}
                className={getKeyClasses(key, status, isDark)}
              >
                {key === 'DELETE' ? <Delete size={16} /> : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};