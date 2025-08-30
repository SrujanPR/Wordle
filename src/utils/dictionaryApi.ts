// Dictionary API service for real-time word validation
const DICTIONARY_API_BASE = 'https://api.dictionaryapi.dev/api/v2/entries/en';

interface DictionaryResponse {
  word: string;
  meanings: Array<{
    partOfSpeech: string;
    definitions: Array<{
      definition: string;
    }>;
  }>;
}

// Cache for validated words to avoid repeated API calls
const wordCache = new Map<string, boolean>();

export const validateWordWithDictionary = async (word: string): Promise<boolean> => {
  const normalizedWord = word.toLowerCase().trim();
  
  // Check cache first
  if (wordCache.has(normalizedWord)) {
    return wordCache.get(normalizedWord)!;
  }
  
  try {
    const response = await fetch(`${DICTIONARY_API_BASE}/${normalizedWord}`);
    const isValid = response.ok;
    
    // Cache the result
    wordCache.set(normalizedWord, isValid);
    
    return isValid;
  } catch (error) {
    console.warn('Dictionary API error:', error);
    // Fallback to local word list if API fails
    return VALID_WORDS.has(word.toUpperCase());
  }
};

// Enhanced validation that combines local list with API
export const isValidWordEnhanced = async (word: string): Promise<boolean> => {
  // First check local list for common words (faster)
  if (VALID_WORDS.has(word.toUpperCase())) {
    return true;
  }
  
  // Then check with dictionary API for comprehensive validation
  return await validateWordWithDictionary(word);
};

// Import the local word list
import { VALID_WORDS } from './wordList';