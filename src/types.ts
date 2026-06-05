/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserState {
  xp: number;
  level: number;
  streak: number;
  maxStreak: number;
  unlockedRanks: string[];
  completedLessons: string[]; // key format: 'grammar:topic_id', 'pron:sound_id', 'vocab:unit_num'
  badges: string[]; // active badge IDs
  lastDailyCheck: string | null;
  leaderboardScores: { [key: string]: number }; // bot simulation scores
}

export enum UserRank {
  GrammarRookie = "Grammar Rookie",     // 0 - 500
  GrammarExplorer = "Grammar Explorer", // 501 - 1500
  GrammarFighter = "Grammar Fighter",   // 1501 - 3000
  GrammarMaster = "Grammar Master",     // 3001 - 5000
  EnglishHero = "English Hero"          // 5000+
}

export interface RankInfo {
  rank: UserRank;
  nameAr: string;
  nameEn: string;
  xpRequired: number;
  reward: string;
  color: string;
  badgeBg: string;
  aura: string;
}

export interface GrammarQuestion {
  question: string;
  options: string[];
  answer: number; // Index in options
}

export interface FixSentenceQuestion {
  sentence: string;
  words: string[]; // Splitted words
  wrongWordIndex: number;
  wrongWord: string;
  choices: string[]; // Options to replace the wrong word
  correctAnswer: string;
}

export interface SentenceBuilderQuestion {
  correctWords: string[];
  options: string[]; // Scrambled word bank
  hintAr: string;
}

export interface GrammarTopic {
  id: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  unit: number;
  mcq: GrammarQuestion[];
  fixer: FixSentenceQuestion[];
  builder: SentenceBuilderQuestion[];
}

export interface PronunciationQuestion {
  id: string;
  sound: string;
  instructionAr: string;
  instructionEn: string;
  questionText?: string;
  options: string[];
  answerIndex: number;
  explanationAr: string;
  explanationEn: string;
  // For sound hunter
  hunterTarget?: string;
  hunterGrid?: { word: string; hasSound: boolean }[];
}

export interface VocabWord {
  word: string;
  meaning: string;
  definition: string;
  unit: number;
  type: string; // "Textbook" or "Workbook"
}

export interface AchievementBadge {
  id: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  icon: string;
  metric: string; // 'streak_5', 'xp_1000', 'completed_grammar_all', 'completed_pron_all', 'completed_vocab_all'
}
