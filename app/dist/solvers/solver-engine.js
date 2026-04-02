// WordleBot Pro - Solver Engine (wordlist-agnostic)
// This engine works with any wordlist loaded dynamically

const CORRECT = 'G';
const INCORRECT = 'B';
const WRONG_SPOT = 'Y';

const SolverEngine = {
  calculateDifference(guess, answer) {
    guess = guess.toUpperCase();
    answer = answer.toUpperCase();
    const wordLength = guess.length;
    
    if (answer.length !== wordLength) return '';
    
    let result = Array(wordLength).fill(INCORRECT);
    let answerUsed = Array(wordLength).fill(false);
    
    for (let i = 0; i < wordLength; i++) {
      if (guess[i] === answer[i]) {
        result[i] = CORRECT;
        answerUsed[i] = true;
      }
    }
    
    for (let i = 0; i < wordLength; i++) {
      if (result[i] === CORRECT) continue;
      
      for (let j = 0; j < wordLength; j++) {
        if (!answerUsed[j] && guess[i] === answer[j]) {
          result[i] = WRONG_SPOT;
          answerUsed[j] = true;
          break;
        }
      }
    }
    
    return result.join('');
  },

  matchesPattern(word, guess, pattern) {
    return this.calculateDifference(guess, word) === pattern.toUpperCase();
  },

  filterWords(words, guess, pattern) {
    return words.filter(w => this.matchesPattern(w, guess, pattern));
  },

  expectedRemaining(guess, possibleAnswers) {
    const patternCounts = new Map();
    
    for (const answer of possibleAnswers) {
      const pattern = this.calculateDifference(guess, answer);
      patternCounts.set(pattern, (patternCounts.get(pattern) || 0) + 1);
    }
    
    const total = possibleAnswers.length;
    let expected = 0;
    
    for (const count of patternCounts.values()) {
      const probability = count / total;
      expected += probability * count;
    }
    
    return expected;
  },

  getLetterScores(words, wordLength) {
    const scores = new Map();
    
    for (let c = 'A'.charCodeAt(0); c <= 'Z'.charCodeAt(0); c++) {
      scores.set(String.fromCharCode(c), Array(wordLength + 1).fill(0));
    }
    
    for (const word of words) {
      const chars = word.toUpperCase().split('');
      const seen = new Set();
      
      for (let i = 0; i < chars.length && i < wordLength; i++) {
        const counts = scores.get(chars[i]);
        if (counts) {
          counts[i]++;
          if (!seen.has(chars[i])) {
            counts[wordLength]++;
            seen.add(chars[i]);
          }
        }
      }
    }
    
    return scores;
  },

  scoreWordByLetters(word, letterScores, wordLength) {
    const chars = word.toUpperCase().split('');
    let score = 0;
    const usedLetters = new Set();
    
    for (let i = 0; i < chars.length && i < wordLength; i++) {
      const counts = letterScores.get(chars[i]);
      if (counts && !usedLetters.has(chars[i])) {
        score += counts[i] * 3;
        score += counts[wordLength] * 2;
        usedLetters.add(chars[i]);
      }
    }
    
    return score;
  },

  sortByLetterFrequency(words, letterScores, wordLength) {
    const scored = words.map(w => ({ 
      word: w, 
      score: this.scoreWordByLetters(w, letterScores, wordLength) 
    }));
    scored.sort((a, b) => b.score - a.score);
    return scored.map(s => s.word);
  },

  getBestGuesses(allWords, possibleAnswers, guessesMade = 0) {
    if (possibleAnswers.length === 0) return [];
    
    if (possibleAnswers.length <= 2) {
      return possibleAnswers.map(word => ({
        word: word,
        average: guessesMade + possibleAnswers.length / 2,
        wrong: 0
      }));
    }
    
    const wordLength = possibleAnswers[0]?.length || 5;
    const letterScores = this.getLetterScores(possibleAnswers, wordLength);
    const sortedCandidates = this.sortByLetterFrequency(allWords, letterScores, wordLength);
    
    const results = [];
    const numCandidates = Math.min(100, sortedCandidates.length);
    
    for (let i = 0; i < numCandidates; i++) {
      const guess = sortedCandidates[i];
      const expected = this.expectedRemaining(guess, possibleAnswers);
      const avgGuesses = guessesMade + 1 + (expected / possibleAnswers.length);
      
      results.push({
        word: guess,
        average: avgGuesses,
        wrong: 0
      });
    }
    
    results.sort((a, b) => a.average - b.average);
    return results.slice(0, 10);
  },

  filterWordsMulti(words, guesses) {
    let filtered = [...words];
    
    for (const { word, pattern } of guesses) {
      filtered = this.filterWords(filtered, word, pattern);
    }
    
    return filtered;
  },

  isValidWord(word, allWords) {
    return allWords.includes(word.toUpperCase());
  }
};

// Export
window.SolverEngine = SolverEngine;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SolverEngine;
}
