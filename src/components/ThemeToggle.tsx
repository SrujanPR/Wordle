import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDark, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`
        fixed top-4 right-4 p-3 rounded-full transition-all duration-300 hover:scale-110 active:scale-95
        ${isDark 
          ? 'bg-orange-600 text-white hover:bg-orange-500' 
          : 'bg-orange-100 text-orange-600 hover:bg-orange-200'
        }
      `}
      aria-label="Toggle theme"
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};