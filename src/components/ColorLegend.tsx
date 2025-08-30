import React from 'react';

interface ColorLegendProps {
  isDark: boolean;
}

export const ColorLegend: React.FC<ColorLegendProps> = ({ isDark }) => {
  return (
    <div className={`
      mt-8 p-4 rounded-lg border transition-colors duration-300
      ${isDark 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-200'
      }
    `}>
      <h3 className={`text-sm font-semibold mb-3 text-center ${
        isDark ? 'text-gray-300' : 'text-gray-700'
      }`}>
        How to Play
      </h3>
      
      <div className="space-y-2 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center text-white font-bold">
            A
          </div>
          <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>
            <strong className="text-orange-600">Dark Orange:</strong> Letter is correct and in the right position
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center text-white font-bold">
            B
          </div>
          <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>
            <strong className="text-amber-500">Light Orange:</strong> Letter is in the word but wrong position
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded flex items-center justify-center text-white font-bold ${
            isDark ? 'bg-gray-700' : 'bg-gray-400'
          }`}>
            C
          </div>
          <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>
            <strong className={isDark ? 'text-gray-400' : 'text-gray-500'}>Gray:</strong> Letter is not in the word
          </span>
        </div>
      </div>
      
      <div className={`mt-3 pt-3 border-t text-center text-xs ${
        isDark ? 'border-gray-700 text-gray-400' : 'border-gray-200 text-gray-600'
      }`}>
        Guess the word in 6 tries. Each guess must be a valid 5-letter word.
      </div>
    </div>
  );
};