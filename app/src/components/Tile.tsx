import React, { useState, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface TileProps {
  letter: string;
  color: 'G' | 'Y' | 'B' | 'X';
  onClick?: () => void;
  onColorChange?: (color: 'G' | 'Y' | 'B') => void;
  interactive?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const colorClasses = {
  G: 'bg-green-500 text-white border-green-500',
  Y: 'bg-yellow-500 text-white border-yellow-500',
  B: 'bg-gray-500 text-white border-gray-500',
  X: 'bg-white text-gray-900 border-gray-300',
};

const hoverClasses = {
  G: 'hover:bg-green-600',
  Y: 'hover:bg-yellow-600',
  B: 'hover:bg-gray-600',
  X: 'hover:bg-gray-100',
};

const sizeClasses = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-12 h-12 text-lg',
  lg: 'w-16 h-16 text-2xl',
};

export const Tile: React.FC<TileProps> = ({
  letter,
  color,
  onClick,
  onColorChange,
  interactive = false,
  size = 'md',
}) => {
  const [currentColor, setCurrentColor] = useState(color);

  const handleClick = useCallback(() => {
    if (interactive && onColorChange) {
      const colors: ('G' | 'Y' | 'B')[] = ['B', 'Y', 'G'];
      const nextIndex = (colors.indexOf(currentColor as 'G' | 'Y' | 'B') + 1) % 3;
      const nextColor = colors[nextIndex];
      setCurrentColor(nextColor);
      onColorChange(nextColor);
    } else if (onClick) {
      onClick();
    }
  }, [interactive, onColorChange, onClick, currentColor]);

  // Update internal state when prop changes
  React.useEffect(() => {
    setCurrentColor(color);
  }, [color]);

  return (
    <button
      onClick={handleClick}
      disabled={!interactive && !onClick}
      className={cn(
        'flex items-center justify-center font-bold uppercase rounded-sm border-2 transition-all duration-150',
        colorClasses[currentColor],
        interactive && hoverClasses[currentColor],
        sizeClasses[size],
        interactive && 'cursor-pointer',
        !interactive && !onClick && 'cursor-default'
      )}
    >
      {letter}
    </button>
  );
};

export default Tile;
