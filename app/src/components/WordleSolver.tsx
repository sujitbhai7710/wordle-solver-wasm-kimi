import { useEffect, useCallback } from 'react';
import type { SolverSettings } from '@/types';
import { useGameState } from '@/hooks/useGameState';
import { SettingsPanel } from './SettingsPanel';
import { GuessInput } from './GuessInput';
import { GuessRow } from './GuessRow';
import { BestGuesses } from './BestGuesses';
import { PossibilitiesDisplay } from './PossibilitiesDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator, RotateCcw, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WordleSolverProps {
  settings: SolverSettings;
  onSettingsChange: (settings: SolverSettings) => void;
  className?: string;
}

export const WordleSolver: React.FC<WordleSolverProps> = ({
  settings,
  onSettingsChange,
  className,
}) => {
  const {
    guesses,
    possibleAnswers,
    unlikelyAnswers,
    bestGuesses,
    calculating,
    solverLoading,
    solverReady,
    addGuess,
    removeLastGuess,
    resetGuesses,
    calculateBestGuesses,
    isValidGuess,
  } = useGameState(settings);

  const handleAddGuess = useCallback((word: string, pattern: string) => {
    addGuess(word, pattern);
  }, [addGuess]);

  // Auto-calculate when guesses change
  useEffect(() => {
    if (guesses.length > 0 && possibleAnswers.length > 0 && !calculating) {
      const timeout = setTimeout(() => {
        calculateBestGuesses();
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [guesses, possibleAnswers.length, calculating, calculateBestGuesses]);

  const isLoading = solverLoading || !solverReady;

  return (
    <div className={cn('space-y-6', className)}>
      {/* Settings Panel */}
      <SettingsPanel
        settings={settings}
        onSettingsChange={onSettingsChange}
      />

      {/* Loading State */}
      {isLoading && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="mt-4 text-muted-foreground">
              {solverLoading ? `Loading ${settings.wordLength}-letter solver...` : 'Initializing solver...'}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Main Solver */}
      {!isLoading && (
        <>
          {/* Previous Guesses */}
          {guesses.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center justify-between">
                  <span>Your Guesses</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={resetGuesses}
                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Clear All
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {guesses.map((guess, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <GuessRow
                      word={guess.word}
                      pattern={guess.pattern}
                      size="md"
                    />
                    {index === guesses.length - 1 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={removeLastGuess}
                        className="text-muted-foreground"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Possibilities Display */}
          <PossibilitiesDisplay
            likelyCount={possibleAnswers.length}
            unlikelyCount={unlikelyAnswers.length}
            likelyWords={possibleAnswers}
            unlikelyWords={unlikelyAnswers}
          />

          {/* Best Guesses */}
          {(bestGuesses.length > 0 || calculating) && (
            <Card>
              <CardContent className="pt-6">
                <BestGuesses
                  guesses={bestGuesses}
                  calculating={calculating}
                  guessesMade={guesses.length}
                />
              </CardContent>
            </Card>
          )}

          {/* Guess Input */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Enter Your Guess</CardTitle>
            </CardHeader>
            <CardContent>
              <GuessInput
                wordLength={settings.wordLength}
                onSubmit={handleAddGuess}
                isValidGuess={isValidGuess}
                disabled={calculating}
              />
            </CardContent>
          </Card>

          {/* Manual Calculate Button */}
          {guesses.length > 0 && possibleAnswers.length > 2 && (
            <Button
              onClick={calculateBestGuesses}
              disabled={calculating}
              className="w-full flex items-center justify-center gap-2"
              size="lg"
            >
              <Calculator className="w-5 h-5" />
              {calculating ? 'Calculating...' : 'Calculate Best Guesses'}
            </Button>
          )}
        </>
      )}
    </div>
  );
};

export default WordleSolver;
