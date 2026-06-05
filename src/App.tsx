/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Sparkles, Trophy, Star, BookOpen, Volume2, UserCheck, RefreshCw, Flame } from "lucide-react";
import { UserState, UserRank } from "./types";
import Dashboard from "./components/Dashboard";
import GrammarHero from "./components/GrammarHero";
import PronunciationMaster from "./components/PronunciationMaster";
import VocabularyTest from "./components/VocabularyTest";
import { soundEffects } from "./utils/sound";
import { RANKS_INFO } from "./data/curriculum";

const LOCAL_STORAGE_KEY = "heros_path_brevet_student_progress";

export default function App() {
  // Gamified student state
  const [userState, setUserState] = useState<UserState>({
    xp: 0,
    level: 1,
    streak: 0,
    maxStreak: 0,
    unlockedRanks: [UserRank.GrammarRookie],
    completedLessons: [],
    badges: [],
    lastDailyCheck: null,
    leaderboardScores: {}
  });

  // Current view routing
  const [currentView, setCurrentView] = useState<"dashboard" | "grammar" | "pronunciation" | "vocabulary">("dashboard");
  
  // Audio state
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Level Up overlay trigger
  const [showLevelUpModal, setShowLevelUpModal] = useState<number | null>(null);

  // 1. Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setUserState(parsed);
      } catch (e) {
        console.error("Failed to parse progress:", e);
      }
    } else {
      // First boot: set a friendly starting point (e.g. 10 XP to welcome them)
      setUserState({
        xp: 0,
        level: 1,
        streak: 3, // start with a small friendly streak to show how the design feels!
        maxStreak: 3,
        unlockedRanks: [UserRank.GrammarRookie],
        completedLessons: [],
        badges: [],
        lastDailyCheck: new Date().toISOString().split('T')[0],
        leaderboardScores: {}
      });
    }
  }, []);

  // 2. Auto-save progress
  const saveProgress = (newState: UserState) => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newState));
  };

  // Sound sync
  useEffect(() => {
    soundEffects.enabled = soundEnabled;
  }, [soundEnabled]);

  // Handler to gain XP points and check for Level Up
  const handleGainXP = (amount: number) => {
    setUserState(prev => {
      const nextXp = prev.xp + amount;
      
      // Calculate level based on 100 XP per level up
      const oldLevel = prev.level;
      const nextLevel = Math.floor(nextXp / 100) + 1;
      
      // Compute correct ranks
      const unlockedRanks = [UserRank.GrammarRookie];
      RANKS_INFO.forEach(rank => {
        if (nextXp >= rank.xpRequired && !unlockedRanks.includes(rank.rank)) {
          unlockedRanks.push(rank.rank);
        }
      });

      // Daily streak increment safety
      const nextStreak = prev.streak + 1;
      const nextMax = Math.max(prev.maxStreak, nextStreak);

      const updatedState: UserState = {
        ...prev,
        xp: nextXp,
        level: nextLevel,
        streak: nextStreak,
        maxStreak: nextMax,
        unlockedRanks
      };

      // If levelled up, play heroic fanfare and show celebration modal
      if (nextLevel > oldLevel) {
        setTimeout(() => {
          soundEffects.playLevelUp();
          setShowLevelUpModal(nextLevel);
        }, 300);
      }

      saveProgress(updatedState);
      return updatedState;
    });
  };

  // Reset progress entirely (for debug)
  const handleResetProgress = () => {
    const fresh: UserState = {
      xp: 0,
      level: 1,
      streak: 0,
      maxStreak: 0,
      unlockedRanks: [UserRank.GrammarRookie],
      completedLessons: [],
      badges: [],
      lastDailyCheck: null,
      leaderboardScores: {}
    };
    setUserState(fresh);
    saveProgress(fresh);
    setCurrentView("dashboard");
    soundEffects.playIncorrect();
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center py-0 sm:py-8 font-sans antialiased text-slate-800 selection:bg-indigo-500 selection:text-white">
      {/* simulated mobile frame for premium gaming feels */}
      <div className="w-full max-w-sm min-h-screen sm:min-h-[812px] sm:max-h-[850px] bg-slate-50 relative overflow-y-auto sm:rounded-[40px] sm:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] border-0 sm:border-8 border-slate-900 flex flex-col justify-between scrollbar-hide">
        
        {/* Dynamic Router View */}
        <div className="flex-1 w-full flex flex-col">
          {currentView === "dashboard" && (
            <Dashboard 
              userState={userState}
              onSelectGrammar={() => setCurrentView("grammar")}
              onSelectPronunciation={() => setCurrentView("pronunciation")}
              onSelectVocabulary={() => setCurrentView("vocabulary")}
              soundEnabled={soundEnabled}
              setSoundEnabled={setSoundEnabled}
            />
          )}

          {currentView === "grammar" && (
            <GrammarHero 
              userState={userState}
              onGainXP={handleGainXP}
              onGoBack={() => setCurrentView("dashboard")}
            />
          )}

          {currentView === "pronunciation" && (
            <PronunciationMaster 
              userState={userState}
              onGainXP={handleGainXP}
              onGoBack={() => setCurrentView("dashboard")}
            />
          )}

          {currentView === "vocabulary" && (
            <VocabularyTest 
              userState={userState}
              onGainXP={handleGainXP}
              onGoBack={() => setCurrentView("dashboard")}
            />
          )}
        </div>

        {/* Small bottom administration tools inside the mobile wrapper */}
        <div className="bg-white border-t border-slate-100 py-3 px-4 text-center text-slate-400 text-[10px] flex justify-between items-center bg-slate-50 rounded-b-3xl">
          <span>مسار البطل • 2026</span>
          <button 
            id="reset-progress-btn"
            onClick={() => {
              if (window.confirm("هل أنت متأكد من رغبتك في إعادة ضبط صفر التقدم والخبرة؟")) {
                handleResetProgress();
              }
            }}
            className="text-red-500 font-extrabold hover:underline flex items-center gap-1 active:scale-95 transition-all text-[9px] uppercase tracking-wide cursor-pointer"
          >
            <RefreshCw className="h-2.5 w-2.5" />
            إعادة الضبط
          </button>
        </div>

        {/* Level Up Glorious Fanfare Celebration Overlay Modal */}
        {showLevelUpModal !== null && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in text-center" dir="rtl">
            <div className="bg-gradient-to-b from-indigo-900 to-slate-900 border-2 border-yellow-400 text-white rounded-3xl p-6 max-w-xs w-full shadow-2xl relative overflow-hidden flex flex-col items-center">
              
              {/* Confetti simulation glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-yellow-300/10 via-transparent to-transparent pointer-events-none" />
              
              <div className="text-6xl my-4 animate-bounce">🎇🏅</div>
              
              <h2 className="text-xl font-extrabold text-yellow-400 tracking-tight font-sans">عمل بطولي! ترقية!</h2>
              <p className="text-xs text-indigo-200 mt-1 uppercase font-semibold">Level Up Celebration!</p>
              
              <div className="my-5 p-4 rounded-2xl bg-white/5 border border-white/10 w-full text-center">
                <p className="text-xs text-slate-300">لقد وصلت رسمياً إلى المستوى</p>
                <p className="text-4xl font-extrabold text-yellow-400 font-serif tracking-tight mt-1 animate-pulse">
                  {showLevelUpModal}
                </p>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed max-w-xs py-2">
                سيرتك في القواعد واللفظ تسير برتم الأبطال المنجزين! واصل الحل لترقية رتبتك وهالتك!
              </p>

              <button 
                id="close-level-up-btn"
                onClick={() => setShowLevelUpModal(null)}
                className="mt-6 w-full py-3 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-black font-extrabold text-xs rounded-xl shadow-lg active:scale-95 transition-all"
              >
                استمر يا بطل (Keep Going!)
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
