import { useState, useCallback, useMemo } from 'react';
import type { SolverSettings, GuessResult } from '@/types';
import { useSolver } from './useSolver';

export interface Guess {
  word: string;
  pattern: string;
}

export function useGameState(settings: SolverSettings) {
  const [guesses, setGuesses] = useState<Guess[]>([]);
  const [bestGuesses, setBestGuesses] = useState<GuessResult[]>([]);
  const [calculating, setCalculating] = useState(false);
  
  const solver = useSolver(settings.wordLength);

  const possibleAnswers = useMemo(() => {
    if (!solver.solver) return [];
    
    let answers = settings.answerType === 'restricted' 
      ? [...solver.getCommonWords()] 
      : [...solver.getAllWords()];
    
    // Apply filters from previous guesses
    for (const guess of guesses) {
      answers = answers.filter(word => solver.matchesPattern(word, guess.word, guess.pattern));
    }
    
    return answers;
  }, [solver.solver, settings.answerType, guesses, solver]);

  const unlikelyAnswers = useMemo(() => {
    if (!solver.solver || settings.answerType === 'complete') return [];
    
    const commonWords = solver.getCommonWords();
    let answers = solver.getAllWords().filter(w => !commonWords.includes(w));
    
    // Apply filters from previous guesses
    for (const guess of guesses) {
      answers = answers.filter(word => solver.matchesPattern(word, guess.word, guess.pattern));
    }
    
    return answers;
  }, [solver.solver, settings.answerType, guesses, solver]);

  const addGuess = useCallback((word: string, pattern: string) => {
    setGuesses(prev => [...prev, { word: word.toUpperCase(), pattern }]);
  }, []);

  const removeLastGuess = useCallback(() => {
    setGuesses(prev => prev.slice(0, -1));
    setBestGuesses([]);
  }, []);

  const resetGuesses = useCallback(() => {
    setGuesses([]);
    setBestGuesses([]);
  }, []);

  const calculateBestGuesses = useCallback(async () => {
    if (!solver.solver || possibleAnswers.length === 0) return;
    
    setCalculating(true);
    
    // Use setTimeout to allow UI to update
    setTimeout(() => {
      const results = solver.getBestGuesses(possibleAnswers, guesses.length);
      setBestGuesses(results);
      setCalculating(false);
    }, 10);
  }, [solver, possibleAnswers, guesses.length]);

  const getTileColor = useCallback((guessIndex: number, tileIndex: number): string => {
    if (guessIndex >= guesses.length) return 'X';
    const pattern = guesses[guessIndex].pattern;
    if (tileIndex >= pattern.length) return 'X';
    return pattern[tileIndex];
  }, [guesses]);

  return {
    guesses,
    possibleAnswers,
    unlikelyAnswers,
    bestGuesses,
    calculating,
    solverLoading: solver.loading,
    solverReady: !!solver.solver,
    addGuess,
    removeLastGuess,
    resetGuesses,
    calculateBestGuesses,
    getTileColor,
    isValidGuess: solver.isValidWord,
  };
}
