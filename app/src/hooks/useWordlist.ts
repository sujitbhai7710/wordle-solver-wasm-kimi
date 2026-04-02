import { useState, useEffect, useCallback } from 'react';
import type { WordList } from '@/types';

const wordlistCache: Record<number, WordList> = {};

export function useWordlist(length: number) {
  const [wordlist, setWordlist] = useState<WordList | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (wordlistCache[length]) {
      setWordlist(wordlistCache[length]);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`/wordlists/words_${length}.json`)
      .then(res => {
        if (!res.ok) throw new Error(`Failed to load wordlist for length ${length}`);
        return res.json();
      })
      .then((data: WordList) => {
        wordlistCache[length] = data;
        setWordlist(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [length]);

  const getPossibleAnswers = useCallback((answerType: 'restricted' | 'complete'): string[] => {
    if (!wordlist) return [];
    return answerType === 'restricted' ? wordlist.common : wordlist.all;
  }, [wordlist]);

  const getAllGuesses = useCallback((): string[] => {
    if (!wordlist) return [];
    return wordlist.all;
  }, [wordlist]);

  const isValidGuess = useCallback((word: string): boolean => {
    if (!wordlist) return false;
    return wordlist.all.includes(word.toUpperCase());
  }, [wordlist]);

  return {
    wordlist,
    loading,
    error,
    getPossibleAnswers,
    getAllGuesses,
    isValidGuess,
  };
}
