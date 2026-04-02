
// WordleBot Solver for 3-letter words
// Optimized with embedded wordlists - Improved Algorithm

const ALL_WORDS = ["AAH", "AAL", "AAS", "ABA", "ABO", "ABS", "ABY", "ACE", "ACT", "ADD", "ADO", "ADS", "ADZ", "AFF", "AFT", "AGA", "AGE", "AGO", "AGS", "AHA", "AHI", "AHS", "AID", "AIL", "AIM", "AIN", "AIR", "AIS", "AIT", "ALA", "ALB", "ALE", "ALL", "ALP", "ALS", "ALT", "AMA", "AMI", "AMP", "AMU", "ANA", "AND", "ANE", "ANI", "ANT", "ANY", "APE", "APO", "APP", "APT", "ARB", "ARC", "ARE", "ARF", "ARK", "ARM", "ARS", "ART", "ASH", "ASK", "ASP", "ASS", "ATE", "ATT", "AUK", "AVA", "AVE", "AVO", "AWA", "AWE", "AWL", "AWN", "AXE", "AYE", "AYS", "AZO", "BAA", "BAD", "BAG", "BAH", "BAL", "BAM", "BAN", "BAP", "BAR", "BAS", "BAT", "BAY", "BED", "BEE", "BEG", "BEL", "BEN", "BES", "BET", "BEY", "BIB", "BID", "BIG", "BIN", "BIO", "BIS", "BIT", "BIZ", "BOA", "BOB", "BOD", "BOG", "BOO", "BOP", "BOS", "BOT", "BOW", "BOX", "BOY", "BRA", "BRO", "BRR", "BUB", "BUD", "BUG", "BUM", "BUN", "BUR", "BUS", "BUT", "BUY", "BYE", "BYS", "CAB", "CAD", "CAM", "CAN", "CAP", "CAR", "CAT", "CAW", "CAY", "CEE", "CEL", "CEP", "CHI", "CIG", "CIS", "COB", "COD", "COG", "COL", "CON", "COO", "COP", "COR", "COS", "COT", "COW", "COX", "COY", "COZ", "CRU", "CRY", "CUB", "CUD", "CUE", "CUM", "CUP", "CUR", "CUT", "CWM", "DAB", "DAD", "DAG", "DAH", "DAK", "DAL", "DAM", "DAN", "DAP", "DAW", "DAY", "DEB", "DEE", "DEF", "DEL", "DEN", "DEV", "DEW", "DEX", "DEY", "DIB", "DID", "DIE", "DIF", "DIG", "DIM", "DIN", "DIP", "DIS", "DIT", "DOC", "DOE", "DOG", "DOL", "DOM", "DON", "DOR", "DOS", "DOT", "DOW", "DRY", "DUB", "DUD", "DUE", "DUG", "DUH", "DUI", "DUN", "DUO", "DUP", "DYE", "EAR", "EAT", "EAU", "EBB", "ECU", "EDH", "EDS", "EEK", "EEL", "EFF", "EFS", "EFT", "EGG", "EGO", "EKE", "ELD", "ELF", "ELK", "ELL", "ELM", "ELS", "EME", "EMS", "EMU", "END", "ENG", "ENS", "EON", "ERA", "ERE", "ERG", "ERN", "ERR", "ERS", "ESS", "ETA", "ETH", "EVE", "EWE", "EYE", "FAB", "FAD", "FAG", "FAN", "FAR", "FAS", "FAT", "FAX", "FAY", "FED", "FEE", "FEH", "FEM", "FEN", "FER", "FES", "FET", "FEU", "FEW", "FEY", "FEZ", "FIB", "FID", "FIE", "FIG", "FIL", "FIN", "FIR", "FIT", "FIX", "FIZ", "FLU", "FLY", "FOB", "FOE", "FOG", "FOH", "FON", "FOP", "FOR", "FOU", "FOX", "FOY", "FRO", "FRY", "FUB", "FUD", "FUG", "FUN", "FUR", "GAB", "GAD", "GAE", "GAG", "GAL", "GAM", "GAN", "GAP", "GAR", "GAS", "GAT", "GAY", "GED", "GEE", "GEL", "GEM", "GEN", "GET", "GEY", "GHI", "GIB", "GID", "GIE", "GIG", "GIN", "GIP", "GIT", "GNU", "GOA", "GOB", "GOD", "GOO", "GOR", "GOS", "GOT", "GOX", "GOY", "GUL", "GUM", "GUN", "GUT", "GUV", "GUY", "GYM", "GYP", "HAD", "HAE", "HAG", "HAH", "HAJ", "HAM", "HAO", "HAP", "HAS", "HAT", "HAW", "HAY", "HEH", "HEM", "HEN", "HEP", "HER", "HES", "HET", "HEW", "HEX", "HEY", "HIC", "HID", "HIE", "HIM", "HIN", "HIP", "HIS", "HIT", "HMM", "HOB", "HOD", "HOE", "HOG", "HON", "HOP", "HOS", "HOT", "HOW", "HOY", "HUB", "HUE", "HUG", "HUH", "HUM", "HUN", "HUP", "HUT", "HYP", "ICE", "ICH", "ICK", "ICY", "IDS", "IFF", "IFS", "IGG", "ILK", "ILL", "IMP", "INK", "INN", "INS", "ION", "IRE", "IRK", "ISM", "ITS", "IVY", "JAB", "JAG", "JAM", "JAR", "JAW", "JAY", "JEE", "JET", "JEU", "JEW", "JIB", "JIG", "JIN", "JOB", "JOE", "JOG", "JOT", "JOW", "JOY", "JUG", "JUN", "JUS", "JUT", "KAB", "KAE", "KAF", "KAS", "KAT", "KAY", "KEA", "KEF", "KEG", "KEN", "KEP", "KEX", "KEY", "KHI", "KID", "KIF", "KIN", "KIP", "KIR", "KIS", "KIT", "KOA", "KOB", "KOI", "KOP", "KOR", "KOS", "KUE", "KYE", "LAB", "LAC", "LAD", "LAG", "LAM", "LAP", "LAR", "LAS", "LAT", "LAV", "LAW", "LAX", "LAY", "LEA", "LED", "LEE", "LEG", "LEI", "LEK", "LES", "LET", "LEU", "LEV", "LEX", "LEY", "LEZ", "LIB", "LID", "LIE", "LIN", "LIP", "LIS", "LIT", "LOB", "LOG", "LOO", "LOP", "LOT", "LOW", "LOX", "LUG", "LUM", "LUV", "LUX", "LYE", "MAC", "MAD", "MAE", "MAG", "MAN", "MAP", "MAR", "MAS", "MAT", "MAW", "MAX", "MAY", "MED", "MEG", "MEL", "MEM", "MEN", "MET", "MEW", "MHO", "MIB", "MIC", "MID", "MIG", "MIL", "MIM", "MIR", "MIS", "MIX", "MOA", "MOB", "MOC", "MOD", "MOG", "MOL", "MOM", "MON", "MOO", "MOP", "MOR", "MOS", "MOT", "MOW", "MUD", "MUG", "MUM", "MUN", "MUS", "MUT", "MYC", "NAB", "NAE", "NAG", "NAH", "NAM", "NAN", "NAP", "NAW", "NAY", "NEB", "NEE", "NEG", "NET", "NEW", "NIB", "NIL", "NIM", "NIP", "NIT", "NIX", "NOB", "NOD", "NOG", "NOH", "NOM", "NOO", "NOR", "NOS", "NOT", "NOW", "NTH", "NUB", "NUN", "NUS", "NUT", "OAF", "OAK", "OAR", "OAT", "OBA", "OBE", "OBI", "OCA", "ODA", "ODD", "ODE", "ODS", "OES", "OFF", "OFT", "OHM", "OHO", "OHS", "OIL", "OKA", "OKE", "OLD", "OLE", "OMS", "ONE", "ONO", "ONS", "OOH", "OOT", "OPE", "OPS", "OPT", "ORA", "ORB", "ORC", "ORE", "ORS", "ORT", "OSE", "OUD", "OUR", "OUT", "OVA", "OWE", "OWL", "OWN", "OXO", "OXY", "PAC", "PAD", "PAH", "PAL", "PAM", "PAN", "PAP", "PAR", "PAS", "PAT", "PAW", "PAX", "PAY", "PEA", "PEC", "PED", "PEE", "PEG", "PEH", "PEN", "PEP", "PER", "PES", "PET", "PEW", "PHI", "PHT", "PIA", "PIC", "PIE", "PIG", "PIN", "PIP", "PIS", "PIT", "PIU", "PIX", "PLY", "POD", "POH", "POI", "POL", "POM", "POO", "POP", "POT", "POW", "POX", "PRO", "PRY", "PSI", "PST", "PUB", "PUD", "PUG", "PUL", "PUN", "PUP", "PUR", "PUS", "PUT", "PYA", "PYE", "PYX", "QAT", "QIS", "QUA", "RAD", "RAG", "RAH", "RAI", "RAJ", "RAM", "RAN", "RAP", "RAS", "RAT", "RAW", "RAX", "RAY", "REB", "REC", "RED", "REE", "REF", "REG", "REI", "REM", "REP", "RES", "RET", "REV", "REX", "RHO", "RIA", "RIB", "RID", "RIF", "RIG", "RIM", "RIN", "RIP", "ROB", "ROC", "ROD", "ROE", "ROM", "ROT", "ROW", "RUB", "RUE", "RUG", "RUM", "RUN", "RUT", "RYA", "RYE", "SAB", "SAC", "SAD", "SAE", "SAG", "SAL", "SAP", "SAT", "SAU", "SAW", "SAX", "SAY", "SEA", "SEC", "SEE", "SEG", "SEI", "SEL", "SEN", "SER", "SET", "SEW", "SEX", "SHA", "SHE", "SHH", "SHY", "SIB", "SIC", "SIM", "SIN", "SIP", "SIR", "SIS", "SIT", "SIX", "SKA", "SKI", "SKY", "SLY", "SOB", "SOD", "SOL", "SOM", "SON", "SOP", "SOS", "SOT", "SOU", "SOW", "SOX", "SOY", "SPA", "SPY", "SRI", "STY", "SUB", "SUE", "SUK", "SUM", "SUN", "SUP", "SUQ", "SYN", "TAB", "TAD", "TAE", "TAG", "TAJ", "TAM", "TAN", "TAO", "TAP", "TAR", "TAS", "TAT", "TAU", "TAV", "TAW", "TAX", "TEA", "TED", "TEE", "TEG", "TEL", "TEN", "TET", "TEW", "THE", "THO", "THY", "TIC", "TIE", "TIL", "TIN", "TIP", "TIS", "TIT", "TOD", "TOE", "TOG", "TOM", "TON", "TOO", "TOP", "TOR", "TOT", "TOW", "TOY", "TRY", "TSK", "TUB", "TUG", "TUI", "TUN", "TUP", "TUT", "TUX", "TWA", "TWO", "TYE", "UDO", "UGH", "UKE", "ULU", "UMM", "UMP", "UNS", "UPO", "UPS", "URB", "URD", "URN", "URP", "USE", "UTA", "UTE", "UTS", "VAC", "VAN", "VAR", "VAS", "VAT", "VAU", "VAV", "VAW", "VEE", "VEG", "VET", "VEX", "VIA", "VID", "VIE", "VIG", "VIM", "VIS", "VOE", "VOW", "VOX", "VUG", "VUM", "WAB", "WAD", "WAE", "WAG", "WAN", "WAP", "WAR", "WAS", "WAT", "WAW", "WAX", "WAY", "WEB", "WED", "WEE", "WEN", "WET", "WHA", "WHO", "WHY", "WIG", "WIN", "WIS", "WIT", "WIZ", "WOE", "WOG", "WOK", "WON", "WOO", "WOP", "WOS", "WOT", "WOW", "WRY", "WUD", "WYE", "WYN", "XIS", "YAG", "YAH", "YAK", "YAM", "YAP", "YAR", "YAW", "YAY", "YEA", "YEH", "YEN", "YEP", "YES", "YET", "YEW", "YID", "YIN", "YIP", "YOB", "YOD", "YOK", "YOM", "YON", "YOU", "YOW", "YUK", "YUM", "YUP", "ZAG", "ZAP", "ZAS", "ZAX", "ZED", "ZEE", "ZEK", "ZEP", "ZIG", "ZIN", "ZIP", "ZIT", "ZOA", "ZOO", "ZUZ", "ZZZ"];
const COMMON_WORDS = ["EWE", "WEE", "EME", "MEW", "MEM", "NEE", "NEW", "OWE", "WEN", "WOE", "WOW", "MEN", "MOW", "EON", "MOM", "NOW", "ONE", "OWN", "WON", "WOO", "MIM", "MON", "MOO", "NOM", "WIN", "NIM", "NOO", "ONO", "EYE", "INN", "ION", "WYE", "YEW", "CEE", "CWM", "HEW", "WYN", "YEN", "YOW", "COW", "FEE", "FEW", "HEM", "YOM", "FEM", "HEN", "HMM", "HOE", "HOW", "ICE", "MOC", "WHO", "YON", "ZEE", "CON", "COO", "FEN", "FOE", "HIE", "MHO", "MIC", "OHM", "TEE", "TEW", "WET", "YIN", "EEL", "FIE", "HIM", "HON", "LEE", "MET", "NOH", "OHO", "OOH", "BEE", "ELM", "FON", "HIN", "MEL", "NET", "TEN", "TOE", "TOW", "TWO", "WEB", "WIZ", "WOT", "DEE", "DEW", "FIN", "LOW", "MOT", "OLE", "OWL", "TIE", "TOM", "WED", "WIT", "ZOO", "BEN", "BOW", "GEE", "HEY", "LEI", "LIE", "MED", "MOL", "MYC", "NEB", "NOT", "OBE", "OOT", "TON", "TOO", "WHY", "YEH", "ZIN", "AWE", "COY", "DEN", "DOE", "DOW", "EMU", "END", "EVE", "FEY", "GEM", "LOO", "MEG", "MIL", "MOB", "NIT", "ODE", "TIN", "VEE", "WAE", "WAW", "BOO", "DIE", "DOM", "EEK", "EGO", "EKE", "ENG", "GEN", "HEH", "HOY", "ICY", "LIN", "MAE", "MAW", "MIB", "MOD", "MUM", "NEG", "NIL", "NOB", "OIL", "UMM", "WOG", "ANE", "AWN", "BIN", "BIO", "DIM", "DON", "FEH", "FOY", "GIE", "MID", "MOG", "MUN", "NAE", "NAW", "NIB", "NOD", "OBI", "TYE", "VOE", "VOW", "WAN", "WIG", "YET", "CHI", "DIN", "EFF", "GOO", "HIC", "ICH", "KEN", "LEY", "LYE", "MAN", "MIG", "MOA", "NAM", "NOG", "NUN", "OKE", "VIE", "WOK", "AIM", "AMI", "BEY", "BYE", "CEL", "COZ", "ETH", "FEZ", "FOH", "GIN", "HET", "NAN", "PEE", "PEW", "THE", "TOY", "VIM", "AIN", "ANI", "COT", "DEY", "DYE", "EFT", "FET", "OFF", "BOY", "COL", "ELF", "ERE", "GEY", "HOT", "IFF", "INK", "KIN", "KOI", "NTH", "OPE", "PEN", "POW", "REE", "THO", "TIC", "WOP", "YOB", "AYE", "COB", "CUE", "ECU", "EDH", "FIZ", "GYM", "HIT", "JEE", "JEW", "LEZ", "MOP", "OFT", "PIE", "POM", "REM", "TET", "WAY", "YAW", "YEA", "YOD", "YUM", "ACE", "CAW", "COD", "CUM", "DEF", "DOC", "ERN", "FED", "FIT", "GOY", "HOB", "HUE", "IMP", "KEY", "KYE", "LET", "MAY", "ORE", "POO", "ROE", "ROW", "SEE", "SEW", "TEL", "YAM", "YID", "YOU", "ANY", "BET", "CAM", "COG", "ELL", "EMS", "FEU", "FIL", "FOB", "HAE", "HAW", "HOD", "HUM", "IRE", "JOE", "JOW", "MAC", "MIX", "MOR", "NAY", "NIP", "OXO", "PIN", "POI", "REI", "ROM", "TOT", "WHA", "ZED", "ZIT", "BEL", "CAN", "CIG", "ENS", "FIB", "HAM", "HID", "HOG", "HUN", "IVY", "LOT", "MIR", "NIX", "NOR", "OCA", "OES", "OSE", "RIM", "SEN", "SOW", "TED", "TIT", "WOS", "YOK", "BIZ", "BOT", "DEL", "DIF", "EBB", "ELD", "FID", "FOG", "FOU", "FUN", "GET", "GHI", "HAO", "KEF", "LED", "LIT", "MOS", "NAH", "OMS", "PYE", "RIN", "SEI", "SOM", "TEG", "THY", "TIL", "UTE", "WIS", "YEP", "AHI", "ATE", "BED", "BIT", "CEP", "DEB", "DOT", "EAT", "ETA", "FAN", "FIG", "GEL", "ICK", "ILL", "ISM", "JIN", "LEG", "LEU", "LOB", "MIS", "MUT", "NOS", "OAF", "ONS", "PEC", "SIM", "SON", "TAE", "TAW", "TEA", "TOD", "TWA", "VET", "WAT", "ZEK", "ALE", "AWL", "AZO", "BEG", "BOB", "DIT", "DOL", "FLY", "GOT", "HEP", "INS", "KHI", "LAW", "LEA", "LEV", "LIB", "LUM", "MAT", "NUT", "OLD", "OUT", "PEH", "RYE", "SIN", "TAM", "TOG", "TUN", "WRY", "ZIG", "ZOA", "ANT", "BIB", "BOD", "BUM", "COP", "DUE", "ELK", "GED", "GIT", "HEX", "KIF", "LAM", "LEK", "LID", "LOG", "OAT", "OXY", "REC", "TAN", "TAO", "TUI", "WAB", "WUD", "YAY", "YIP", "AIT", "BAM", "BID", "BOG", "BUN", "CAY", "COX", "DAW", "DEV", "DIB", "EGG", "GOB", "HER", "HOP", "MUD", "NUB", "ODD", "PIC", "POH", "QIS", "WAD", "YES", "ZEP", "ABO", "AGE", "AIL", "BAN", "BIG", "BOA", "COR", "DAM", "DID"];
const WORD_LENGTH = 3;

const CORRECT = 'G';
const INCORRECT = 'B';
const WRONG_SPOT = 'Y';

// Calculate difference pattern between guess and answer
function calculateDifference(guess, answer) {
  guess = guess.toUpperCase();
  answer = answer.toUpperCase();

  if (guess.length !== WORD_LENGTH || answer.length !== WORD_LENGTH) {
    return '';
  }

  let result = Array(WORD_LENGTH).fill(INCORRECT);
  let answerUsed = Array(WORD_LENGTH).fill(false);

  // First pass: mark correct positions (green)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === answer[i]) {
      result[i] = CORRECT;
      answerUsed[i] = true;
    }
  }

  // Second pass: mark wrong positions (yellow)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === CORRECT) continue;

    for (let j = 0; j < WORD_LENGTH; j++) {
      if (!answerUsed[j] && guess[i] === answer[j]) {
        result[i] = WRONG_SPOT;
        answerUsed[j] = true;
        break;
      }
    }
  }

  return result.join('');
}

// Check if word matches pattern
function matchesPattern(word, guess, pattern) {
  return calculateDifference(guess, word) === pattern.toUpperCase();
}

// Filter words by pattern
function filterWords(words, guess, pattern) {
  return words.filter(w => matchesPattern(w, guess, pattern));
}

// Calculate expected remaining possibilities (entropy-based)
function expectedRemaining(guess, possibleAnswers) {
  const patternCounts = new Map();

  for (const answer of possibleAnswers) {
    const pattern = calculateDifference(guess, answer);
    patternCounts.set(pattern, (patternCounts.get(pattern) || 0) + 1);
  }

  const total = possibleAnswers.length;
  let expected = 0;

  for (const count of patternCounts.values()) {
    const probability = count / total;
    expected += probability * count;
  }

  return expected;
}

// Get letter frequency scores for position and overall
function getLetterScores(words) {
  const scores = new Map();

  for (let c = 'A'.charCodeAt(0); c <= 'Z'.charCodeAt(0); c++) {
    scores.set(String.fromCharCode(c), Array(WORD_LENGTH + 1).fill(0));
  }

  for (const word of words) {
    const chars = word.toUpperCase().split('');
    const seen = new Set();

    for (let i = 0; i < chars.length; i++) {
      const counts = scores.get(chars[i]);
      if (counts) {
        counts[i]++;
        if (!seen.has(chars[i])) {
          counts[WORD_LENGTH]++;
          seen.add(chars[i]);
        }
      }
    }
  }

  return scores;
}

// Score word by letter frequency (prefer words with common letters)
function scoreWordByLetters(word, letterScores) {
  const chars = word.toUpperCase().split('');
  let score = 0;
  const usedLetters = new Set();

  for (let i = 0; i < chars.length; i++) {
    const counts = letterScores.get(chars[i]);
    if (counts) {
      if (!usedLetters.has(chars[i])) {
        score += counts[i] * 3;  // Position bonus
        score += counts[WORD_LENGTH] * 2;  // Overall frequency
        usedLetters.add(chars[i]);
      }
    }
  }

  return score;
}

// Sort words by letter frequency
function sortByLetterFrequency(words, letterScores) {
  const scored = words.map(w => ({ word: w, score: scoreWordByLetters(w, letterScores) }));
  scored.sort((a, b) => b.score - a.score);
  return scored.map(s => s.word);
}

// Get best guesses using entropy-based scoring
function getBestGuesses(possibleAnswers, guessesMade = 0) {
  if (possibleAnswers.length === 0) return [];

  // If only a few answers left, return them directly
  if (possibleAnswers.length <= 2) {
    return possibleAnswers.map(word => ({
      word: word,
      average: guessesMade + possibleAnswers.length / 2,
      wrong: 0
    }));
  }

  const letterScores = getLetterScores(possibleAnswers);

  // Candidate guesses: all words sorted by letter frequency
  const sortedCandidates = sortByLetterFrequency(ALL_WORDS, letterScores);

  // Score top candidates by expected remaining
  const results = [];
  const numCandidates = Math.min(100, sortedCandidates.length);

  for (let i = 0; i < numCandidates; i++) {
    const guess = sortedCandidates[i];
    const expected = expectedRemaining(guess, possibleAnswers);

    // Calculate average guesses estimate
    const avgGuesses = guessesMade + 1 + (expected / possibleAnswers.length);

    results.push({
      word: guess,
      average: avgGuesses,
      wrong: 0
    });
  }

  // Sort by expected remaining (lower is better)
  results.sort((a, b) => a.average - b.average);

  return results.slice(0, 10);
}

// Filter words with multiple constraints
function filterWordsMulti(words, guesses) {
  let filtered = [...words];

  for (const { word, pattern } of guesses) {
    filtered = filterWords(filtered, word, pattern);
  }

  return filtered;
}

// Check if word is valid
function isValidWord(word) {
  return ALL_WORDS.includes(word.toUpperCase());
}

// Get word length
function getWordLength() {
  return WORD_LENGTH;
}

// Get all words
function getAllWords() {
  return ALL_WORDS;
}

// Get common words
function getCommonWords() {
  return COMMON_WORDS;
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    calculateDifference,
    matchesPattern,
    filterWords,
    getBestGuesses,
    filterWordsMulti,
    isValidWord,
    getWordLength,
    getAllWords,
    getCommonWords,
    ALL_WORDS,
    COMMON_WORDS,
    WORD_LENGTH
  };
}

// Browser global
if (typeof window !== 'undefined') {
  window.WordleSolver3 = {
    calculateDifference,
    matchesPattern,
    filterWords,
    getBestGuesses,
    filterWordsMulti,
    isValidWord,
    getWordLength,
    getAllWords,
    getCommonWords,
    ALL_WORDS,
    COMMON_WORDS,
    WORD_LENGTH
  };
}
