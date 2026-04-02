import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PossibilitiesDisplayProps {
  likelyCount: number;
  unlikelyCount: number;
  likelyWords: string[];
  unlikelyWords: string[];
  className?: string;
}

export const PossibilitiesDisplay: React.FC<PossibilitiesDisplayProps> = ({
  likelyCount,
  unlikelyCount,
  likelyWords,
  unlikelyWords,
  className,
}) => {
  const [showWords, setShowWords] = useState(false);
  const totalCount = likelyCount + unlikelyCount;

  if (totalCount === 0) {
    return (
      <div className={cn('p-4 bg-red-50 border border-red-200 rounded-lg', className)}>
        <p className="text-red-600 font-medium flex items-center gap-2">
          <HelpCircle className="w-5 h-5" />
          No words match your criteria. Double-check your clues.
        </p>
      </div>
    );
  }

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold text-lg">{totalCount.toLocaleString()}</span>
        <span className="text-muted-foreground">possibilities</span>
        
        {likelyCount > 0 && (
          <>
            <span className="text-muted-foreground">(</span>
            <span className="font-medium text-green-600">{likelyCount.toLocaleString()}</span>
            <span className="text-muted-foreground">likely</span>
            {unlikelyCount > 0 && (
              <>
                <span className="text-muted-foreground">,</span>
                <span className="font-medium text-gray-500">{unlikelyCount.toLocaleString()}</span>
                <span className="text-muted-foreground">unlikely</span>
              </>
            )}
            <span className="text-muted-foreground">)</span>
          </>
        )}
      </div>

      {likelyCount <= 2 && likelyCount > 0 && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-medium">
            The word is almost certainly{' '}
            {likelyWords.slice(0, 2).map((word, i) => (
              <React.Fragment key={word}>
                <span className="font-bold uppercase">{word}</span>
                {i === 0 && likelyCount === 2 && ' or '}
              </React.Fragment>
            ))}
            .
          </p>
        </div>
      )}

      {unlikelyCount > 0 && likelyCount <= 2 && (
        <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-sm text-gray-600">
            Unlikely, but it might be:{' '}
            {unlikelyWords.slice(0, 5).map((word, i) => (
              <React.Fragment key={word}>
                <span className="font-medium uppercase">{word}</span>
                {i < Math.min(unlikelyWords.length, 5) - 1 && ', '}
              </React.Fragment>
            ))}
            {unlikelyWords.length > 5 && '...'}
          </p>
        </div>
      )}

      {totalCount > 2 && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowWords(!showWords)}
          className="flex items-center gap-2"
        >
          {showWords ? (
            <>
              <ChevronUp className="w-4 h-4" />
              Hide all possibilities
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              Show all {totalCount.toLocaleString()} possibilities
            </>
          )}
        </Button>
      )}

      {showWords && (
        <div className="p-4 bg-muted rounded-lg max-h-64 overflow-y-auto">
          {likelyCount > 0 && (
            <div className="mb-3">
              <p className="text-xs font-medium text-green-600 mb-2">Likely answers:</p>
              <div className="flex flex-wrap gap-1">
                {likelyWords.map((word) => (
                  <span
                    key={word}
                    className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium uppercase rounded"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {unlikelyCount > 0 && (
            <div>
              <p className="text-xs font-medium text-gray-500 mb-2">Unlikely answers:</p>
              <div className="flex flex-wrap gap-1">
                {unlikelyWords.map((word) => (
                  <span
                    key={word}
                    className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium uppercase rounded"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PossibilitiesDisplay;
