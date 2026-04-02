import React, { useState, useCallback } from 'react';
import { Tile } from './Tile';
import { cn } from '@/lib/utils';

interface GuessRowProps {
  word: string;
  pattern?: string;
  onPatternChange?: (pattern: string) => void;
  interactive?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const GuessRow: React.FC<GuessRowProps> = ({
  word,
  pattern = '',
  onPatternChange,
  interactive = false,
  size = 'md',
  className,
}) => {
  const [currentPattern, setCurrentPattern] = useState(pattern.padEnd(word.length, 'X'));

  const handleColorChange = useCallback((index: number, color: 'G' | 'Y' | 'B') => {
    const newPattern = currentPattern.split('');
    newPattern[index] = color;
    const newPatternStr = newPattern.join('');
    setCurrentPattern(newPatternStr);
    if (onPatternChange) {
      onPatternChange(newPatternStr);
    }
  }, [currentPattern, onPatternChange]);

  // Update internal state when prop changes
  React.useEffect(() => {
    setCurrentPattern(pattern.padEnd(word.length, 'X'));
  }, [pattern, word.length]);

  return (
    <div className={cn('flex gap-1', className)}>
      {word.split('').map((letter, index) => (
        <Tile
          key={index}
          letter={letter}
          color={currentPattern[index] as 'G' | 'Y' | 'B' | 'X'}
          onColorChange={interactive ? (color) => handleColorChange(index, color) : undefined}
          interactive={interactive}
          size={size}
        />
      ))}
    </div>
  );
};

export default GuessRow;
