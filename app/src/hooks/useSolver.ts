import { useState, useEffect, useCallback, useRef } from 'react';
import type { GuessResult } from '@/types';

declare global {
  interface Window {
    SolverEngine: {
      calculateDifference: (guess: string, answer: string) => string;
      matchesPattern: (word: string, guess: string, pattern: string) => boolean;
      filterWords: (words: string[], guess: string, pattern: string) => string[];
      getBestGuesses: (allWords: string[], possibleAnswers: string[], guessesMade?: number) => GuessResult[];
      filterWordsMulti: (words: string[], guesses: { word: string; pattern: string }[]) => string[];
      isValidWord: (word: string, allWords: string[]) => boolean;
    };
  }
}

// Cache for loaded wordlists
const wordlistCache: Record<number, { all: string[]; common: string[] }> = {};

export function useSolver(wordLength: number) {
  const [wordlists, setWordlists] = useState<{ all: string[]; common: string[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const engineRef = useRef<typeof window.SolverEngine | null>(null);

  // Load solver engine
  useEffect(() => {
    if (window.SolverEngine) {
      engineRef.current = window.SolverEngine;
      return;
    }

    const script = document.createElement('script');
    script.src = '/solvers/solver-engine.js';
    script.async = true;
    script.onload = () => {
      engineRef.current = window.SolverEngine;
    };
    script.onerror = () => {
      setError('Failed to load solver engine');
    };
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  // Load wordlist for current word length
  useEffect(() => {
    // Check cache first
    if (wordlistCache[wordLength]) {
      setWordlists(wordlistCache[wordLength]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`/wordlists/words_${wordLength}.json`)
      .then(res => {
        if (!res.ok) throw new Error(`Failed to load wordlist for length ${wordLength}`);
        return res.json();
      })
      .then(data => {
        wordlistCache[wordLength] = { all: data.all, common: data.common };
        setWordlists({ all: data.all, common: data.common });
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [wordLength]);

  const calculateDifference = useCallback((guess: string, answer: string): string => {
    if (!engineRef.current) return '';
    return engineRef.current.calculateDifference(guess, answer);
  }, []);

  const matchesPattern = useCallback((word: string, guess: string, pattern: string): boolean => {
    if (!engineRef.current) return false;
    return engineRef.current.matchesPattern(word, guess, pattern);
  }, []);

  const filterWords = useCallback((words: string[], guess: string, pattern: string): string[] => {
    if (!engineRef.current) return words;
    return engineRef.current.filterWords(words, guess, pattern);
  }, []);

  const getBestGuesses = useCallback((possibleAnswers: string[], guessesMade: number = 0): GuessResult[] => {
    if (!engineRef.current || !wordlists || possibleAnswers.length === 0) return [];
    return engineRef.current.getBestGuesses(wordlists.all, possibleAnswers, guessesMade);
  }, [wordlists]);

  const filterWordsMulti = useCallback((words: string[], guesses: { word: string; pattern: string }[]): string[] => {
    if (!engineRef.current) return words;
    return engineRef.current.filterWordsMulti(words, guesses);
  }, []);

  const isValidWord = useCallback((word: string): boolean => {
    if (!engineRef.current || !wordlists) return false;
    return engineRef.current.isValidWord(word, wordlists.all);
  }, [wordlists]);

  const getAllWords = useCallback((): string[] => {
    return wordlists?.all || [];
  }, [wordlists]);

  const getCommonWords = useCallback((): string[] => {
    return wordlists?.common || [];
  }, [wordlists]);

  return {
    solver: engineRef.current && wordlists ? {
      calculateDifference,
      matchesPattern,
      filterWords,
      getBestGuesses,
      filterWordsMulti,
      isValidWord,
      getAllWords,
      getCommonWords,
      ALL_WORDS: wordlists.all,
      COMMON_WORDS: wordlists.common,
      WORD_LENGTH: wordLength,
    } : null,
    loading: loading || !engineRef.current,
    error,
    calculateDifference,
    matchesPattern,
    filterWords,
    getBestGuesses,
    filterWordsMulti,
    isValidWord,
    getAllWords,
    getCommonWords,
  };
}
