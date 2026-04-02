import { useEffect, useRef, useState, useCallback } from 'react';
import init, { 
  calculate_difference, 
  matches_pattern, 
  filter_words,
  get_quick_guesses,
  filter_words_multi,
  calculate_woodle_difference,
  calculate_peaks_difference,
  calculate_warmle_difference,
  calculate_multi_difference,
} from '../../public/wasm/wordle_solvers';
import type { GuessResult } from '@/types';

export function useWasm() {
  const initialized = useRef(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      init().then(() => setReady(true));
    }
  }, []);

  const calculateDifference = useCallback((guess: string, answer: string): string => {
    if (!ready) return '';
    return calculate_difference(guess, answer);
  }, [ready]);

  const matchesPattern = useCallback((word: string, guess: string, pattern: string): boolean => {
    if (!ready) return false;
    return matches_pattern(word, guess, pattern);
  }, [ready]);

  const filterWords = useCallback((words: string[], guess: string, pattern: string): string[] => {
    if (!ready) return words;
    return filter_words(words, guess, pattern);
  }, [ready]);

  const getBestGuesses = useCallback((possibleAnswers: string[], allGuesses: string[]): GuessResult[] => {
    if (!ready || possibleAnswers.length === 0 || allGuesses.length === 0) return [];
    try {
      const result = get_quick_guesses(
        JSON.stringify(possibleAnswers),
        JSON.stringify(allGuesses)
      );
      return JSON.parse(result);
    } catch (e) {
      console.error('Error getting best guesses:', e);
      return [];
    }
  }, [ready]);

  const filterWordsMulti = useCallback((words: string[], guesses: { word: string; pattern: string }[]): string[] => {
    if (!ready) return words;
    try {
      const result = filter_words_multi(
        JSON.stringify(words),
        JSON.stringify(guesses.map(g => [g.word, g.pattern]))
      );
      return JSON.parse(result);
    } catch (e) {
      console.error('Error filtering words:', e);
      return words;
    }
  }, [ready]);

  const calculateWoodleDifference = useCallback((guess: string, answer: string): string => {
    if (!ready) return '';
    return calculate_woodle_difference(guess, answer);
  }, [ready]);

  const calculatePeaksDifference = useCallback((guess: string, answer: string): string => {
    if (!ready) return '';
    return calculate_peaks_difference(guess, answer);
  }, [ready]);

  const calculateWarmleDifference = useCallback((guess: string, answer: string): string => {
    if (!ready) return '';
    return calculate_warmle_difference(guess, answer);
  }, [ready]);

  const calculateMultiDifference = useCallback((guess: string, answers: string[]): string => {
    if (!ready) return '';
    return calculate_multi_difference(guess, JSON.stringify(answers));
  }, [ready]);

  return {
    ready,
    calculateDifference,
    matchesPattern,
    filterWords,
    getBestGuesses,
    filterWordsMulti,
    calculateWoodleDifference,
    calculatePeaksDifference,
    calculateWarmleDifference,
    calculateMultiDifference,
  };
}
