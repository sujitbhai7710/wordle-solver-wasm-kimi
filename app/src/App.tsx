import { useState } from 'react';
import type { SolverSettings, GameMode } from '@/types';
import { DEFAULT_SETTINGS, WORD_LENGTHS } from '@/types';
import { WordleSolver } from '@/components/WordleSolver';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { 
  Brain, 
  Settings2, 
  Github, 
  Coffee, 
  HelpCircle,
  Gamepad2,
  Trophy,
  Calculator
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import './App.css';

// Game mode configurations
const GAME_MODES: { value: GameMode; label: string; description: string; maxGuesses: number }[] = [
  { value: 'wordle', label: 'Wordle', description: 'Classic Wordle game', maxGuesses: 6 },
  { value: 'dordle', label: 'Dordle', description: 'Two Wordle boards at once', maxGuesses: 7 },
  { value: 'quordle', label: 'Quordle', description: 'Four Wordle boards at once', maxGuesses: 9 },
  { value: 'octordle', label: 'Octordle', description: 'Eight Wordle boards at once', maxGuesses: 13 },
  { value: 'antiwordle', label: 'Antiwordle', description: 'Avoid guessing the word', maxGuesses: 6 },
  { value: 'xordle', label: 'Xordle', description: 'Two words with overlapping clues', maxGuesses: 8 },
  { value: 'fibble', label: 'Fibble', description: 'One clue is always a lie', maxGuesses: 6 },
  { value: 'warmle', label: 'Warmle', description: 'Hints within 3 letters', maxGuesses: 6 },
  { value: 'hardle', label: 'Hardle', description: 'Harder Wordle variant', maxGuesses: 6 },
  { value: 'woodle', label: 'Woodle', description: 'Count-based feedback only', maxGuesses: 8 },
  { value: 'wpeaks', label: 'W-Peaks', description: 'Alphabetical hints', maxGuesses: 6 },
  { value: 'thirdle', label: 'Thirdle', description: 'Three letter Wordle', maxGuesses: 6 },
  { value: 'spotle', label: 'Spotle', description: 'Find the spot', maxGuesses: 6 },
];

function App() {
  const [settings, setSettings] = useState<SolverSettings>(DEFAULT_SETTINGS);
  const [activeTab, setActiveTab] = useState('5');
  const [showSettings, setShowSettings] = useState(false);

  const handleWordLengthChange = (length: number) => {
    setSettings(prev => ({ ...prev, wordLength: length }));
    setActiveTab(length.toString());
  };

  const handleGameModeChange = (mode: GameMode) => {
    const gameMode = GAME_MODES.find(m => m.value === mode);
    if (gameMode) {
      setSettings(prev => ({ 
        ...prev, 
        gameMode: mode,
        maxGuesses: gameMode.maxGuesses,
        wordLength: mode === 'thirdle' ? 3 : prev.wordLength
      }));
      if (mode === 'thirdle') {
        setActiveTab('3');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">WordleBot Pro</h1>
              <p className="text-xs text-muted-foreground">Ultimate Wordle Solver</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon">
                  <HelpCircle className="w-5 h-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <HelpCircle className="w-5 h-5" />
                    How to Use WordleBot Pro
                  </DialogTitle>
                  <DialogDescription>
                    <div className="space-y-4 mt-4 text-left">
                      <div>
                        <h4 className="font-semibold flex items-center gap-2">
                          <Calculator className="w-4 h-4" />
                          1. Enter Your Guess
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Type the word you guessed and click on the tiles to set the colors 
                          (Gray = not in word, Yellow = wrong position, Green = correct position).
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold flex items-center gap-2">
                          <Brain className="w-4 h-4" />
                          2. Get Best Guesses
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          The bot will calculate the best possible guesses based on the remaining 
                          possible answers. Lower "guesses left" is better!
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold flex items-center gap-2">
                          <Trophy className="w-4 h-4" />
                          3. Keep Guessing
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Continue entering guesses until you solve the puzzle. The bot adapts 
                          after each guess to give you the most accurate recommendations.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold flex items-center gap-2">
                          <Gamepad2 className="w-4 h-4" />
                          Game Modes
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Switch between different Wordle variants like Dordle, Quordle, 
                          Antiwordle, and more in the settings.
                        </p>
                      </div>
                    </div>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSettings(!showSettings)}
              className={cn(showSettings && 'bg-muted')}
            >
              <Settings2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Quick Settings Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-6 p-4 bg-card rounded-lg border">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-4 h-4 text-muted-foreground" />
            <Select
              value={settings.gameMode}
              onValueChange={(value) => handleGameModeChange(value as GameMode)}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Game Mode" />
              </SelectTrigger>
              <SelectContent>
                {GAME_MODES.map((mode) => (
                  <SelectItem key={mode.value} value={mode.value}>
                    {mode.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Word Length:</span>
            <div className="flex gap-1">
              {WORD_LENGTHS.map((length) => (
                <Button
                  key={length}
                  variant={settings.wordLength === length ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleWordLengthChange(length)}
                  className="w-8 h-8 p-0"
                >
                  {length}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <Switch
              id="hard-mode"
              checked={settings.hardMode}
              onCheckedChange={(checked) => 
                setSettings(prev => ({ ...prev, hardMode: checked }))
              }
            />
            <Label htmlFor="hard-mode" className="text-sm cursor-pointer">
              Hard Mode
            </Label>
          </div>

          <div className="flex items-center gap-2">
            <Switch
              id="answer-type"
              checked={settings.answerType === 'complete'}
              onCheckedChange={(checked) => 
                setSettings(prev => ({ 
                  ...prev, 
                  answerType: checked ? 'complete' : 'restricted' 
                }))
              }
            />
            <Label htmlFor="answer-type" className="text-sm cursor-pointer">
              All Words
            </Label>
          </div>
        </div>

        {/* Word Length Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-9 w-full">
            {WORD_LENGTHS.map((length) => (
              <TabsTrigger 
                key={length} 
                value={length.toString()}
                onClick={() => handleWordLengthChange(length)}
              >
                {length}
              </TabsTrigger>
            ))}
          </TabsList>

          {WORD_LENGTHS.map((length) => (
            <TabsContent key={length} value={length.toString()} className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                  {length}-Letter Wordle Solver
                </h2>
                <span className="text-sm text-muted-foreground">
                  {settings.gameMode !== 'wordle' && GAME_MODES.find(m => m.value === settings.gameMode)?.label}
                </span>
              </div>
              
              <WordleSolver
                settings={{ ...settings, wordLength: length }}
                onSettingsChange={setSettings}
              />
            </TabsContent>
          ))}
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t mt-12 py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Brain className="w-4 h-4" />
              <span>WordleBot Pro - Powered by Rust WASM</span>
            </div>
            
            <div className="flex items-center gap-4">
              <a 
                href="https://github.com/ybenhayun/wordlebot" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="w-4 h-4" />
                Original by ybenhayun
              </a>
              <span className="text-muted-foreground">|</span>
              <a 
                href="#" 
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Coffee className="w-4 h-4" />
                Buy me a coffee
              </a>
            </div>
          </div>
          
          <p className="text-xs text-center text-muted-foreground mt-4">
            Built with React, TypeScript, Tailwind CSS, and Rust WASM. 
            Optimized for speed with live calculation in the browser.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
