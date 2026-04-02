import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Check, RotateCcw } from 'lucide-react';

interface GuessInputProps {
  wordLength: number;
  onSubmit: (word: string, pattern: string) => void;
  isValidGuess: (word: string) => boolean;
  disabled?: boolean;
  className?: string;
}

export const GuessInput: React.FC<GuessInputProps> = ({
  wordLength,
  onSubmit,
  isValidGuess,
  disabled = false,
  className,
}) => {
  const [word, setWord] = useState('');
  const [pattern, setPattern] = useState<string[]>(Array(wordLength).fill('B'));
  const inputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, wordLength);
    setWord(value);
    if (value.length < wordLength) {
      setPattern(Array(wordLength).fill('B'));
    }
  }, [wordLength]);

  const handleTileClick = useCallback((index: number) => {
    setPattern(prev => {
      const newPattern = [...prev];
      const colors: ('B' | 'Y' | 'G')[] = ['B', 'Y', 'G'];
      const currentIndex = colors.indexOf(newPattern[index] as 'B' | 'Y' | 'G');
      newPattern[index] = colors[(currentIndex + 1) % 3];
      return newPattern;
    });
  }, []);

  const handleSubmit = useCallback(() => {
    if (word.length === wordLength && isValidGuess(word)) {
      onSubmit(word, pattern.join(''));
      setWord('');
      setPattern(Array(wordLength).fill('B'));
      inputRef.current?.focus();
    }
  }, [word, pattern, wordLength, isValidGuess, onSubmit]);

  const handleReset = useCallback(() => {
    setWord('');
    setPattern(Array(wordLength).fill('B'));
    inputRef.current?.focus();
  }, [wordLength]);

  const isValid = word.length === wordLength && isValidGuess(word);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="flex gap-2">
        <Input
          ref={inputRef}
          type="text"
          value={word}
          onChange={handleInputChange}
          placeholder={`Enter ${wordLength}-letter word`}
          className="flex-1 uppercase font-bold text-lg tracking-wider"
          disabled={disabled}
          maxLength={wordLength}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && isValid) {
              handleSubmit();
            }
          }}
        />
      </div>
      
      {word.length === wordLength && (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Click tiles to set colors:</p>
          <div className="flex gap-1 justify-center">
            {word.split('').map((letter, index) => (
              <button
                key={index}
                onClick={() => handleTileClick(index)}
                className={cn(
                  'w-12 h-12 flex items-center justify-center font-bold uppercase rounded-sm border-2 transition-all duration-150',
                  pattern[index] === 'G' && 'bg-green-500 text-white border-green-500',
                  pattern[index] === 'Y' && 'bg-yellow-500 text-white border-yellow-500',
                  pattern[index] === 'B' && 'bg-gray-500 text-white border-gray-500'
                )}
              >
                {letter}
              </button>
            ))}
          </div>
          
          <div className="flex gap-2 justify-center">
            <Button
              onClick={handleSubmit}
              disabled={!isValid || disabled}
              className="flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              Add Guess
            </Button>
            <Button
              variant="outline"
              onClick={handleReset}
              disabled={disabled}
              className="flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Clear
            </Button>
          </div>
          
          {!isValidGuess(word) && word.length === wordLength && (
            <p className="text-sm text-red-500 text-center">Not a valid word</p>
          )}
        </div>
      )}
    </div>
  );
};

export default GuessInput;
