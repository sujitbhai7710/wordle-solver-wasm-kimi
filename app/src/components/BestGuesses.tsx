import type { GuessResult } from '@/types';
import { cn } from '@/lib/utils';
import { Trophy, TrendingDown, AlertTriangle } from 'lucide-react';

interface BestGuessesProps {
  guesses: GuessResult[];
  calculating: boolean;
  guessesMade: number;
  className?: string;
}

export const BestGuesses: React.FC<BestGuessesProps> = ({
  guesses,
  calculating,
  guessesMade,
  className,
}) => {
  if (calculating) {
    return (
      <div className={cn('flex flex-col items-center justify-center py-8', className)}>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        <p className="mt-4 text-muted-foreground">Calculating best guesses...</p>
      </div>
    );
  }

  if (guesses.length === 0) {
    return null;
  }

  return (
    <div className={cn('space-y-4', className)}>
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Trophy className="w-5 h-5 text-yellow-500" />
        Your best possible guesses are:
      </h3>
      
      <div className="space-y-2">
        {guesses.map((guess, index) => {
          const remainingGuesses = (guess.average - guessesMade).toFixed(3);
          const isTopPick = index === 0;
          
          return (
            <div
              key={guess.word}
              className={cn(
                'flex items-center justify-between p-3 rounded-lg border transition-all',
                isTopPick 
                  ? 'bg-green-50 border-green-200 shadow-sm' 
                  : 'bg-white border-gray-200 hover:border-gray-300'
              )}
            >
              <div className="flex items-center gap-3">
                <span className={cn(
                  'flex items-center justify-center w-6 h-6 rounded-full text-sm font-bold',
                  isTopPick ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'
                )}>
                  {index + 1}
                </span>
                <span className="font-mono text-lg font-bold uppercase tracking-wider">
                  {guess.word}
                </span>
              </div>
              
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <TrendingDown className="w-4 h-4" />
                  <span>{remainingGuesses} guesses left</span>
                </div>
                
                {guess.wrong > 0 && (
                  <div className="flex items-center gap-1 text-amber-600">
                    <AlertTriangle className="w-4 h-4" />
                    <span>{(guess.wrong * 100).toFixed(1)}% fail</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BestGuesses;
