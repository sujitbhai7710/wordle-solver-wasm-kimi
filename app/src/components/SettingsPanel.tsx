import type { SolverSettings } from '@/types';
import { GAME_MODES, WORD_LENGTHS, MAX_GUESSES_OPTIONS } from '@/types';
import { cn } from '@/lib/utils';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Settings2, ChevronDown } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

interface SettingsPanelProps {
  settings: SolverSettings;
  onSettingsChange: (settings: SolverSettings) => void;
  className?: string;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onSettingsChange,
  className,
}) => {
  const updateSetting = <K extends keyof SolverSettings>(
    key: K,
    value: SolverSettings[K]
  ) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <Collapsible className={cn('w-full', className)}>
      <CollapsibleTrigger className="flex items-center justify-between w-full p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
        <div className="flex items-center gap-2">
          <Settings2 className="w-5 h-5" />
          <span className="font-semibold">Settings</span>
        </div>
        <ChevronDown className="w-5 h-5 transition-transform data-[state=open]:rotate-180" />
      </CollapsibleTrigger>
      
      <CollapsibleContent className="p-4 space-y-6 bg-muted/50 rounded-b-lg">
        {/* Word Length */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Word Length</Label>
          <p className="text-xs text-muted-foreground">Choose the number of letters</p>
          <Select
            value={settings.wordLength.toString()}
            onValueChange={(value) => updateSetting('wordLength', parseInt(value))}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select length" />
            </SelectTrigger>
            <SelectContent>
              {WORD_LENGTHS.map((length) => (
                <SelectItem key={length} value={length.toString()}>
                  {length} letters
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Game Mode */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Game Mode</Label>
          <p className="text-xs text-muted-foreground">Which game are we playing?</p>
          <Select
            value={settings.gameMode}
            onValueChange={(value) => updateSetting('gameMode', value as SolverSettings['gameMode'])}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select game mode" />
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

        {/* Max Guesses */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Maximum Guesses</Label>
          <p className="text-xs text-muted-foreground">How many guesses allowed</p>
          <Select
            value={settings.maxGuesses.toString()}
            onValueChange={(value) => updateSetting('maxGuesses', parseInt(value))}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select max guesses" />
            </SelectTrigger>
            <SelectContent>
              {MAX_GUESSES_OPTIONS.map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} guesses
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Answer Type */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Answer Pool</Label>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="restricted" className="cursor-pointer">Most Likely Answers</Label>
                <p className="text-xs text-muted-foreground">Only official answer list words</p>
              </div>
              <Switch
                id="restricted"
                checked={settings.answerType === 'restricted'}
                onCheckedChange={(checked) => 
                  updateSetting('answerType', checked ? 'restricted' : 'complete')
                }
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="complete" className="cursor-pointer">All Possible Answers</Label>
                <p className="text-xs text-muted-foreground">All reasonable words</p>
              </div>
              <Switch
                id="complete"
                checked={settings.answerType === 'complete'}
                onCheckedChange={(checked) => 
                  updateSetting('answerType', checked ? 'complete' : 'restricted')
                }
              />
            </div>
          </div>
        </div>

        {/* Hard Mode */}
        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="hard-mode" className="cursor-pointer">Hard Mode</Label>
            <p className="text-xs text-muted-foreground">Must use revealed hints</p>
          </div>
          <Switch
            id="hard-mode"
            checked={settings.hardMode}
            onCheckedChange={(checked) => updateSetting('hardMode', checked)}
          />
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export default SettingsPanel;
