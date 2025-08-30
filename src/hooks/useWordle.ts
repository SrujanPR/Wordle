import { useState, useCallback, useEffect } from 'react';
import { GameState, GuessRow, Letter, LetterStatus } from '../types/game';
import { getRandomWord } from '../utils/wordList';
import { isValidWordEnhanced } from '../utils/dictionaryApi';

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;

const createEmptyRow = (): GuessRow => ({
  letters: Array(WORD_LENGTH).fill(null).map(() => ({ value: '', status: 'empty' as LetterStatus }))
});

const createInitialState = (): GameState => ({
  guesses: Array(MAX_GUESSES).fill(null).map(() => createEmptyRow()),
  currentGuess: '',
  currentRow: 0,
  gameStatus: 'playing',
  targetWord: getRandomWord()
});

export const useWordle = () => {
  const [gameState, setGameState] = useState<GameState>(createInitialState);
  const [invalidWord, setInvalidWord] = useState(false);
  const [isValidating, setIsValidating] = useState(false);

  const evaluateGuess = useCallback((guess: string, target: string): Letter[] => {
    const targetArray = target.split('');
    const guessArray = guess.split('');
    const result: Letter[] = [];
    const targetLetterCount: { [key: string]: number } = {};

    // Count letters in target word
    targetArray.forEach(letter => {
      targetLetterCount[letter] = (targetLetterCount[letter] || 0) + 1;
    });

    // First pass: mark correct positions
    guessArray.forEach((letter, index) => {
      if (letter === targetArray[index]) {
        result[index] = { value: letter, status: 'correct' };
        targetLetterCount[letter]--;
      } else {
        result[index] = { value: letter, status: 'absent' };
      }
    });

    // Second pass: mark present letters
    result.forEach((letterObj, index) => {
      if (letterObj.status === 'absent') {
        const letter = letterObj.value;
        if (targetLetterCount[letter] > 0) {
          result[index] = { value: letter, status: 'present' };
          targetLetterCount[letter]--;
        }
      }
    });

    return result;
  }, []);

  const submitGuess = useCallback(async () => {
    if (gameState.currentGuess.length !== WORD_LENGTH) return;
    if (gameState.gameStatus !== 'playing') return;
    if (isValidating) return; // Prevent multiple submissions during validation
    
    setIsValidating(true);
    
    try {
      const isValid = await isValidWordEnhanced(gameState.currentGuess);
      
      if (!isValid) {
        setInvalidWord(true);
        setTimeout(() => setInvalidWord(false), 1000);
        setIsValidating(false);
        return;
      }
    } catch (error) {
      console.error('Word validation error:', error);
      setInvalidWord(true);
      setTimeout(() => setInvalidWord(false), 1000);
      setIsValidating(false);
      return;
    }

    const evaluatedLetters = evaluateGuess(gameState.currentGuess, gameState.targetWord);
    
    setGameState(prev => {
      const newGuesses = [...prev.guesses];
      newGuesses[prev.currentRow] = { letters: evaluatedLetters };
      
      const isWon = evaluatedLetters.every(letter => letter.status === 'correct');
      const isLost = prev.currentRow === MAX_GUESSES - 1 && !isWon;
      
      return {
        ...prev,
        guesses: newGuesses,
        currentGuess: '',
        currentRow: prev.currentRow + 1,
        gameStatus: isWon ? 'won' : isLost ? 'lost' : 'playing'
      };
    });
    
    setIsValidating(false);
  }, [gameState.currentGuess, gameState.gameStatus, gameState.targetWord, evaluateGuess, isValidating]);

  const addLetter = useCallback((letter: string) => {
    if (gameState.currentGuess.length < WORD_LENGTH && gameState.gameStatus === 'playing') {
      setGameState(prev => ({
        ...prev,
        currentGuess: prev.currentGuess + letter.toUpperCase()
      }));
    }
  }, [gameState.currentGuess.length, gameState.gameStatus]);

  const removeLetter = useCallback(() => {
    if (gameState.currentGuess.length > 0 && gameState.gameStatus === 'playing') {
      setGameState(prev => ({
        ...prev,
        currentGuess: prev.currentGuess.slice(0, -1)
      }));
    }
  }, [gameState.currentGuess.length, gameState.gameStatus]);

  const resetGame = useCallback(() => {
    setGameState(createInitialState());
    setInvalidWord(false);
    setIsValidating(false);
  }, []);

  // Update current row with current guess
  const displayGuesses = gameState.guesses.map((row, index) => {
    if (index === gameState.currentRow && gameState.gameStatus === 'playing') {
      const letters: Letter[] = Array(WORD_LENGTH).fill(null).map((_, i) => ({
        value: gameState.currentGuess[i] || '',
        status: 'empty' as LetterStatus
      }));
      return { letters };
    }
    return row;
  });

  return {
    gameState: { ...gameState, guesses: displayGuesses },
    addLetter,
    removeLetter,
    submitGuess,
    resetGame,
    invalidWord,
    isValidating
  };
};