use wasm_bindgen::prelude::*;
use serde::{Serialize, Deserialize};
use std::collections::HashMap;

const CORRECT: char = 'G';
const INCORRECT: char = 'B';
const WRONG_SPOT: char = 'Y';

#[derive(Serialize, Deserialize, Clone, Debug)]
pub struct GuessResult {
    pub word: String,
    pub average: f64,
    pub wrong: f64,
}

#[wasm_bindgen]
pub fn calculate_difference(guess: &str, answer: &str) -> String {
    let guess_chars: Vec<char> = guess.to_uppercase().chars().collect();
    let answer_chars: Vec<char> = answer.to_uppercase().chars().collect();
    let len = guess_chars.len();
    
    let mut result = vec![INCORRECT; len];
    let mut answer_used = vec![false; len];
    
    for i in 0..len {
        if guess_chars[i] == answer_chars[i] {
            result[i] = CORRECT;
            answer_used[i] = true;
        }
    }
    
    for i in 0..len {
        if result[i] == CORRECT {
            continue;
        }
        
        for j in 0..len {
            if !answer_used[j] && guess_chars[i] == answer_chars[j] {
                result[i] = WRONG_SPOT;
                answer_used[j] = true;
                break;
            }
        }
    }
    
    result.into_iter().collect()
}

#[wasm_bindgen]
pub fn matches_pattern(word: &str, guess: &str, pattern: &str) -> bool {
    calculate_difference(guess, word) == pattern.to_uppercase()
}

#[wasm_bindgen]
pub fn filter_words(words: Vec<String>, guess: &str, pattern: &str) -> Vec<String> {
    words.into_iter()
        .filter(|w| matches_pattern(w, guess, pattern))
        .collect()
}

pub fn calculate_entropy(guess: &str, possible_answers: &[String]) -> f64 {
    let mut pattern_counts: HashMap<String, usize> = HashMap::new();
    
    for answer in possible_answers {
        let pattern = calculate_difference(guess, answer);
        *pattern_counts.entry(pattern).or_insert(0) += 1;
    }
    
    let total = possible_answers.len() as f64;
    let mut entropy = 0.0;
    
    for count in pattern_counts.values() {
        let probability = *count as f64 / total;
        entropy -= probability * probability.log2();
    }
    
    entropy
}

pub fn expected_remaining(guess: &str, possible_answers: &[String]) -> f64 {
    let mut pattern_counts: HashMap<String, usize> = HashMap::new();
    
    for answer in possible_answers {
        let pattern = calculate_difference(guess, answer);
        *pattern_counts.entry(pattern).or_insert(0) += 1;
    }
    
    let total = possible_answers.len() as f64;
    let mut expected = 0.0;
    
    for count in pattern_counts.values() {
        let probability = *count as f64 / total;
        expected += probability * (*count as f64);
    }
    
    expected
}

pub fn get_letter_scores(words: &[String]) -> HashMap<char, Vec<usize>> {
    let mut scores: HashMap<char, Vec<usize>> = HashMap::new();
    
    for c in 'A'..='Z' {
        scores.insert(c, vec![0; 6]);
    }
    
    for word in words {
        let chars: Vec<char> = word.to_uppercase().chars().collect();
        for (i, c) in chars.iter().enumerate() {
            if let Some(counts) = scores.get_mut(c) {
                if i < 5 {
                    counts[i] += 1;
                }
                counts[5] += 1;
            }
        }
    }
    
    scores
}

pub fn score_word_by_letters(word: &str, letter_scores: &HashMap<char, Vec<usize>>) -> f64 {
    let chars: Vec<char> = word.to_uppercase().chars().collect();
    let mut score = 0.0;
    let mut used_letters = std::collections::HashSet::new();
    
    for (i, c) in chars.iter().enumerate() {
        if let Some(counts) = letter_scores.get(c) {
            if !used_letters.contains(c) {
                if i < 5 {
                    score += counts[i] as f64 * 2.0;
                }
                score += counts[5] as f64;
                used_letters.insert(c);
            }
        }
    }
    
    score
}

pub fn sort_by_letter_frequency(words: &[String], letter_scores: &HashMap<char, Vec<usize>>) -> Vec<String> {
    let mut scored: Vec<(String, f64)> = words.iter()
        .map(|w| (w.clone(), score_word_by_letters(w, letter_scores)))
        .collect();
    
    scored.sort_by(|a, b| b.1.partial_cmp(&a.1).unwrap());
    scored.into_iter().map(|(w, _)| w).collect()
}

#[wasm_bindgen]
pub fn get_quick_guesses(
    possible_answers_json: &str,
    all_guesses_json: &str,
) -> String {
    let possible_answers: Vec<String> = serde_json::from_str(possible_answers_json).unwrap_or_default();
    let all_guesses: Vec<String> = serde_json::from_str(all_guesses_json).unwrap_or_default();
    
    if possible_answers.is_empty() || all_guesses.is_empty() {
        return serde_json::to_string(&Vec::<GuessResult>::new()).unwrap();
    }
    
    let letter_scores = get_letter_scores(&possible_answers);
    let sorted_guesses = sort_by_letter_frequency(&all_guesses, &letter_scores);
    
    let mut results: Vec<GuessResult> = Vec::new();
    let candidates: Vec<&String> = sorted_guesses.iter().take(50).collect();
    
    for guess in candidates {
        let expected = expected_remaining(guess, &possible_answers);
        
        results.push(GuessResult {
            word: guess.clone(),
            average: expected,
            wrong: 0.0,
        });
    }
    
    results.sort_by(|a, b| a.average.partial_cmp(&b.average).unwrap());
    
    results.truncate(10);
    serde_json::to_string(&results).unwrap()
}

#[wasm_bindgen]
pub fn filter_words_multi(
    words_json: &str,
    guesses_json: &str,
) -> String {
    let words: Vec<String> = serde_json::from_str(words_json).unwrap_or_default();
    let guesses: Vec<(String, String)> = serde_json::from_str(guesses_json).unwrap_or_default();
    
    let mut filtered = words;
    
    for (guess, pattern) in guesses {
        filtered = filter_words(filtered, &guess, &pattern);
    }
    
    serde_json::to_string(&filtered).unwrap()
}

#[wasm_bindgen]
pub fn calculate_woodle_difference(guess: &str, answer: &str) -> String {
    let guess_chars: Vec<char> = guess.to_uppercase().chars().collect();
    let answer_chars: Vec<char> = answer.to_uppercase().chars().collect();
    
    let mut correct_count = 0;
    let mut wrong_spot_count = 0;
    let mut answer_remaining: Vec<char> = answer_chars.clone();
    
    for i in 0..guess_chars.len().min(answer_chars.len()) {
        if guess_chars[i] == answer_chars[i] {
            correct_count += 1;
            if let Some(pos) = answer_remaining.iter().position(|&c| c == guess_chars[i]) {
                answer_remaining.remove(pos);
            }
        }
    }
    
    for i in 0..guess_chars.len().min(answer_chars.len()) {
        if guess_chars[i] != answer_chars[i] {
            if let Some(pos) = answer_remaining.iter().position(|&c| c == guess_chars[i]) {
                wrong_spot_count += 1;
                answer_remaining.remove(pos);
            }
        }
    }
    
    format!("{},{}", correct_count, wrong_spot_count)
}

#[wasm_bindgen]
pub fn calculate_peaks_difference(guess: &str, answer: &str) -> String {
    let guess_chars: Vec<char> = guess.to_uppercase().chars().collect();
    let answer_chars: Vec<char> = answer.to_uppercase().chars().collect();
    let mut result = String::new();
    
    for i in 0..guess_chars.len().min(answer_chars.len()) {
        let g = guess_chars[i] as u8;
        let a = answer_chars[i] as u8;
        
        if g == a {
            result.push(CORRECT);
        } else if g < a {
            result.push(WRONG_SPOT);
        } else {
            result.push(INCORRECT);
        }
    }
    
    result
}

#[wasm_bindgen]
pub fn calculate_warmle_difference(guess: &str, answer: &str) -> String {
    let guess_chars: Vec<char> = guess.to_uppercase().chars().collect();
    let answer_chars: Vec<char> = answer.to_uppercase().chars().collect();
    let mut result = String::new();
    
    for i in 0..guess_chars.len().min(answer_chars.len()) {
        let g = guess_chars[i] as u8;
        let a = answer_chars[i] as u8;
        let diff = (g as i16 - a as i16).abs();
        
        if g == a {
            result.push(CORRECT);
        } else if diff <= 3 {
            result.push(WRONG_SPOT);
        } else {
            result.push(INCORRECT);
        }
    }
    
    result
}

#[wasm_bindgen]
pub fn calculate_multi_difference(guess: &str, answers_json: &str) -> String {
    let answers: Vec<String> = serde_json::from_str(answers_json).unwrap_or_default();
    let mut result = String::new();
    
    for answer in answers {
        result.push_str(&calculate_difference(guess, &answer));
        result.push(',');
    }
    
    if !result.is_empty() {
        result.pop();
    }
    
    result
}
