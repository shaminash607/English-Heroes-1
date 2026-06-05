/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  BookOpen, ChevronLeft, ArrowLeft, RotateCcw, 
  CheckCircle, XCircle, Award, Star, ShieldAlert, Zap, Timer, HelpCircle, Flame
} from "lucide-react";
import { GrammarTopic, UserState } from "../types";
import { GRAMMAR_CURRICULUM, ENCOURAGING_REWARDS } from "../data/curriculum";
import { soundEffects } from "../utils/sound";

interface GrammarHeroProps {
  userState: UserState;
  onGainXP: (amount: number) => void;
  onGoBack: () => void;
}

export default function GrammarHero({
  userState,
  onGainXP,
  onGoBack
}: GrammarHeroProps) {
  // Navigation states
  const [selectedTopic, setSelectedTopic] = useState<GrammarTopic | null>(null);
  const [activeMode, setActiveMode] = useState<1 | 2 | 3 | 4 | null>(null); // modes: MCQ, Fix, Builder, Boss

  // Game/Answer controllers
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerEvaluated, setAnswerEvaluated] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Mode 2 specific
  const [tappedWordIndex, setTappedWordIndex] = useState<number | null>(null);
  const [selectedFixOption, setSelectedFixOption] = useState<string | null>(null);

  // Mode 3 specific (Sentence Builder)
  const [placedWords, setPlacedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);

  // Mode 4 specific (Boss Battle)
  const [bossHP, setBossHP] = useState(100);
  const [playerHP, setPlayerHP] = useState(3);
  const [bossBattleActive, setBossBattleActive] = useState(false);
  const [bossQuestionIndex, setBossQuestionIndex] = useState(0);
  const [bossTimer, setBossTimer] = useState(30);

  // Combined rewards modal
  const [showEncourageMessage, setShowEncourageMessage] = useState<string | null>(null);

  // Setup / Reset Topic states
  const handleSelectTopic = (topic: GrammarTopic) => {
    setSelectedTopic(topic);
    setActiveMode(null);
    setCurrentQuestionIndex(0);
    resetQuestionState();
  };

  const resetQuestionState = () => {
    setSelectedAnswer(null);
    setAnswerEvaluated(false);
    setIsCorrect(false);
    setTappedWordIndex(null);
    setSelectedFixOption(null);
    setPlacedWords([]);
  };

  const handleSelectMode = (mode: 1 | 2 | 3 | 4) => {
    setActiveMode(mode);
    resetQuestionState();
    setCurrentQuestionIndex(0);

    if (mode === 3 && selectedTopic) {
      // Initialize sentence builder word banks
      const q = selectedTopic.builder[0];
      setAvailableWords([...q.options]);
      setPlacedWords([]);
    }

    if (mode === 4) {
      // Initialize Boss Battle values
      setBossHP(100);
      setPlayerHP(3);
      setBossQuestionIndex(0);
      setBossTimer(30);
      setBossBattleActive(true);
    } else {
      setBossBattleActive(false);
    }
  };

  // Timer simulation for Boss Battle
  useEffect(() => {
    let timerId: NodeJS.Timeout;
    if (bossBattleActive && bossTimer > 0 && playerHP > 0 && bossHP > 0) {
      timerId = setTimeout(() => {
        setBossTimer(prev => prev - 1);
      }, 1000);
    } else if (bossBattleActive && bossTimer === 0 && playerHP > 0 && bossHP > 0) {
      // Time is up! Treat as incorrect
      handleBossTimerExpire();
    }
    return () => clearTimeout(timerId);
  }, [bossTimer, bossBattleActive]);

  const handleBossTimerExpire = () => {
    soundEffects.playIncorrect();
    setPlayerHP(prev => Math.max(0, prev - 1));
    setBossTimer(30);
    setBossQuestionIndex(prev => prev + 1);
    if (playerHP <= 1) {
      setBossBattleActive(false);
    }
  };

  // Sound and action feedback functions
  const triggerEncouragement = () => {
    const idx = Math.floor(Math.random() * ENCOURAGING_REWARDS.length);
    setShowEncourageMessage(ENCOURAGING_REWARDS[idx].ar);
    setTimeout(() => setShowEncourageMessage(null), 2500);
  };

  // Evaluate normal Multiple Choice
  const handleSelectMCQOption = (optionIndex: number) => {
    if (answerEvaluated) return;
    setSelectedAnswer(optionIndex);
    const correctIndex = selectedTopic!.mcq[currentQuestionIndex].answer;
    const correct = optionIndex === correctIndex;
    
    setIsCorrect(correct);
    setAnswerEvaluated(true);

    if (correct) {
      soundEffects.playCorrect();
      onGainXP(10);
      // Give additional streak bonuses
      if (userState.streak >= 4) {
        soundEffects.playStreakBonus();
        onGainXP(10); // +10 XP bonus
      }
      triggerEncouragement();
    } else {
      soundEffects.playIncorrect();
    }
  };

  // Mode 2: Fix Sentence Word Tap
  const handleWordTap = (wordIndex: number) => {
    if (answerEvaluated) return;
    setTappedWordIndex(wordIndex);
    setSelectedFixOption(null);
  };

  // Evaluate Fix Sentence option selection
  const handleSelectFixOption = (option: string) => {
    if (answerEvaluated || tappedWordIndex === null) return;
    setSelectedFixOption(option);
    
    const question = selectedTopic!.fixer[currentQuestionIndex];
    const isCorrectWordTapped = tappedWordIndex === question.wrongWordIndex;
    const isCorrectOptionTaped = option === question.correctAnswer;

    const correct = isCorrectWordTapped && isCorrectOptionTaped;

    setIsCorrect(correct);
    setAnswerEvaluated(true);

    if (correct) {
      soundEffects.playCorrect();
      onGainXP(15);
      triggerEncouragement();
    } else {
      soundEffects.playIncorrect();
    }
  };

  // Mode 3: Sentence Builder tap scrambled blocks
  const handleToggleWord = (word: string, isPlaced: boolean) => {
    if (answerEvaluated) return;
    if (isPlaced) {
      // Remove from placed, return to bank
      setPlacedWords(prev => prev.filter(w => w !== word));
      setAvailableWords(prev => [...prev, word]);
    } else {
      // Add to placed, remove from bank
      setPlacedWords(prev => [...prev, word]);
      setAvailableWords(prev => prev.filter(w => w !== word));
    }
  };

  const handleVerifySentence = () => {
    if (answerEvaluated || !selectedTopic) return;
    const q = selectedTopic.builder[currentQuestionIndex];
    const userSentenceStr = placedWords.join(" ");
    const correctSentenceStr = q.correctWords.join(" ");

    const correct = userSentenceStr.toLowerCase() === correctSentenceStr.toLowerCase();
    setIsCorrect(correct);
    setAnswerEvaluated(true);

    if (correct) {
      soundEffects.playCorrect();
      onGainXP(15);
      triggerEncouragement();
    } else {
      soundEffects.playIncorrect();
    }
  };

  // Evaluate Boss Battle Answers
  const handleBossSubmitAnswer = (choiceIndex: number) => {
    if (!selectedTopic) return;
    
    // Boss Questions can pool from MCQ, Fixer elements
    const correctIndex = selectedTopic.mcq[0].answer;
    const correct = choiceIndex === correctIndex;

    if (correct) {
      soundEffects.playBossHit();
      setBossHP(prev => {
        const next = Math.max(0, prev - 35);
        if (next <= 0) {
          // Mission succeeded! Defeated the boss!
          soundEffects.playLevelUp();
          onGainXP(50);
        }
        return next;
      });
    } else {
      soundEffects.playIncorrect();
      setPlayerHP(prev => Math.max(0, prev - 1));
    }

    // Advance
    if (bossHP - 35 > 0 && playerHP > 0) {
      setBossTimer(30);
      setBossQuestionIndex(prev => prev + 1);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 pb-12" dir="rtl">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 shadow-sm flex items-center justify-between sticky top-0 z-50">
        <button 
          onClick={() => {
            if (activeMode !== null) {
              setActiveMode(null);
              resetQuestionState();
            } else if (selectedTopic !== null) {
              setSelectedTopic(null);
            } else {
              onGoBack();
            }
          }}
          className="flex items-center gap-1 text-slate-600 hover:text-slate-900 font-bold text-sm bg-slate-50 hover:bg-slate-100 py-1.5 px-3 rounded-lg transition-colors active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>رجوع</span>
        </button>

        <h2 className="text-md font-extrabold text-slate-800 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-emerald-600" />
          {selectedTopic ? selectedTopic.titleAr : "بطل القواعد (Grammar Hero)"}
        </h2>

        <div className="flex items-center gap-1.5 text-xs font-mono font-bold bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg border border-amber-200">
          <Flame className="h-4 w-4 text-orange-500 fill-orange-500 animate-pulse" />
          <span>{userState.xp} XP</span>
        </div>
      </div>

      {/* Encouragement Sparkle Alert Overlay */}
      {showEncourageMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-6 py-3 rounded-full shadow-2xl z-50 flex items-center gap-2 animate-bounce border-2 border-white">
          <Star className="h-5 w-5 animate-spin fill-white" />
          <span className="font-extrabold text-sm">{showEncourageMessage}</span>
        </div>
      )}

      {/* Hub of Chapters List */}
      {!selectedTopic && (
        <div className="max-w-md mx-auto px-4 mt-6">
          <div className="bg-gradient-to-bl from-emerald-500 to-green-600 text-white p-5 rounded-2xl shadow-md mb-6 relative overflow-hidden">
            <h3 className="text-lg font-bold">بطل القواعد النحوية 🇸🇾</h3>
            <p className="text-xs text-emerald-50 mt-1 leading-relaxed">
              تحدي قواعد الكتاب المقرر للتاسع الأساسي (البريفيه). حدد الموضوع النحوي الذي تود دراسته والبدء في حل مستوياته!
            </p>
            <div className="absolute top-1/2 left-2 -translate-y-1/2 text-white/5 font-extrabold font-sans text-8xl pointer-events-none">
              V1
            </div>
          </div>

          <div className="space-y-3">
            {GRAMMAR_CURRICULUM.map((topic) => (
              <button 
                key={topic.id}
                id={`chapter-${topic.id}`}
                onClick={() => handleSelectTopic(topic)}
                className="w-full text-right p-4 bg-white hover:bg-slate-50 rounded-2xl shadow-sm border border-slate-100 hover:border-emerald-300 transition-all flex justify-between items-center group active:scale-98"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">W{topic.unit}</span>
                    <h4 className="text-sm font-extrabold text-slate-800 group-hover:text-emerald-700 transition-colors font-sans">{topic.titleAr}</h4>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono mt-1">{topic.titleEn} • {topic.descAr}</p>
                </div>
                <ChevronLeft className="h-5 w-5 text-slate-300 group-hover:text-emerald-500 transform group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Topic Hub - Choose Mode */}
      {selectedTopic && activeMode === null && (
        <div className="max-w-md mx-auto px-4 mt-6">
          <div className="bg-white border border-slate-100 shadow-md rounded-2xl p-5 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                <BookOpen className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-800">{selectedTopic.titleAr}</h3>
                <p className="text-xs text-slate-400 font-mono font-semibold">{selectedTopic.titleEn}</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-dashed border-slate-200 mt-4">
              {selectedTopic.descAr}
            </p>
          </div>

          <h3 className="text-sm font-extrabold text-slate-700 mb-4 mr-1">اختر التحدي (Choose Game Mode)</h3>

          <div className="grid grid-cols-1 gap-3.5">
            {/* Mode 1 */}
            <button 
              id="mode-mcq"
              onClick={() => handleSelectMode(1)}
              className="w-full text-right p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 shadow-sm active:scale-95 transition-all flex items-center justify-between"
            >
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">1</div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800">التحدي الأكبر (Multiple Choice)</h4>
                  <p className="text-xs text-slate-400">تحدي الخيارات المتعددة الأربعة</p>
                </div>
              </div>
              <ChevronLeft className="h-5 w-5 text-slate-400" />
            </button>

            {/* Mode 2 */}
            <button 
              id="mode-fixer"
              onClick={() => handleSelectMode(2)}
              className="w-full text-right p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 shadow-sm active:scale-95 transition-all flex items-center justify-between"
            >
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">2</div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800">صلح الخطأ (Fix The Sentence)</h4>
                  <p className="text-xs text-slate-400 font-sans">حدد الكلمة الخاطئة في الجملة الإنجليزية واستبدلها</p>
                </div>
              </div>
              <ChevronLeft className="h-5 w-5 text-slate-400" />
            </button>

            {/* Mode 3 */}
            <button 
              id="mode-builder"
              onClick={() => handleSelectMode(3)}
              className="w-full text-right p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 shadow-sm active:scale-95 transition-all flex items-center justify-between"
            >
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center font-bold">3</div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800">بناء الجملة (Sentence Builder)</h4>
                  <p className="text-xs text-slate-400">رتب أجزاء الجملة المبعثرة بالقرع واللمس</p>
                </div>
              </div>
              <ChevronLeft className="h-5 w-5 text-slate-400" />
            </button>

            {/* Mode 4 */}
            <button 
              id="mode-boss"
              onClick={() => handleSelectMode(4)}
              className="w-full text-right p-4 rounded-xl bg-gradient-to-r from-red-500 to-amber-600 hover:from-red-600 hover:to-amber-700 text-white shadow-md active:scale-95 transition-all flex items-center justify-between border-b-4 border-red-800 font-sans relative overflow-hidden"
            >
              <div className="flex gap-3 items-center">
                <div className="h-10 w-10 rounded-lg bg-white/20 text-white flex items-center justify-center font-extrabold text-lg animate-pulse">🔥</div>
                <div>
                  <h4 className="text-sm font-extrabold">معركة الوحش النحوي (Boss Battle)</h4>
                  <p className="text-xs text-red-100">مواجهة ملحمية موقوتة ومضاعفة النقاط (+50 XP)!</p>
                </div>
              </div>
              <ShieldAlert className="h-6 w-6 text-white animate-bounce" />
            </button>
          </div>
        </div>
      )}

      {/* GAME MODE 1: Multiple Choice Challenge */}
      {selectedTopic && activeMode === 1 && (
        <div className="max-w-md mx-auto px-4 mt-6">
          {/* Question card */}
          {currentQuestionIndex < selectedTopic.mcq.length ? (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">السؤال {currentQuestionIndex + 1} من {selectedTopic.mcq.length}</span>
                  <span className="text-xs text-slate-400">قيمة النجاح: +10 XP</span>
                </div>

                <p className="text-md font-bold text-slate-800 leading-relaxed font-sans select-all my-2">
                  {selectedTopic.mcq[currentQuestionIndex].question}
                </p>
              </div>

              {/* Choices list */}
              <div className="space-y-2">
                {selectedTopic.mcq[currentQuestionIndex].options.map((opt, oIdx) => {
                  let btnStyle = "bg-white border-slate-200 text-slate-800";
                  if (answerEvaluated) {
                    const isCore = oIdx === selectedTopic.mcq[currentQuestionIndex].answer;
                    if (isCore) {
                      btnStyle = "bg-green-100 border-green-400 text-green-900 font-bold";
                    } else if (selectedAnswer === oIdx) {
                      btnStyle = "bg-red-100 border-red-400 text-red-900";
                    } else {
                      btnStyle = "bg-white border-slate-100 text-slate-400 opacity-60";
                    }
                  } else if (selectedAnswer === oIdx) {
                    btnStyle = "bg-indigo-50 border-indigo-400 text-indigo-900";
                  }

                  return (
                    <button 
                      key={oIdx}
                      id={`mcq-option-${oIdx}`}
                      onClick={() => handleSelectMCQOption(oIdx)}
                      disabled={answerEvaluated}
                      className={`w-full text-right p-4 rounded-xl border-2 hover:bg-slate-50 transition-all font-sans font-bold flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {answerEvaluated && oIdx === selectedTopic.mcq[currentQuestionIndex].answer && <CheckCircle className="h-5 w-5 text-green-600" />}
                      {answerEvaluated && selectedAnswer === oIdx && oIdx !== selectedTopic.mcq[currentQuestionIndex].answer && <XCircle className="h-5 w-5 text-red-600" />}
                    </button>
                  );
                })}
              </div>

              {/* Success / Error Explanation Card */}
              {answerEvaluated && (
                <div className={`p-4 rounded-xl border ${isCorrect ? "bg-green-50 border-green-200 text-green-950" : "bg-red-50 border-red-200 text-red-950"} transition-all`}>
                  <div className="flex items-center gap-2">
                    <HelpCircle className="h-5 w-5" />
                    <span className="font-extrabold text-sm">{isCorrect ? "إجابة ممتازة ومثالية!" : "الجواب غير دقيق!"}</span>
                  </div>
                  <p className="text-xs mt-2 leading-relaxed">
                    الخيار الصحيح هو <strong className="font-bold font-mono">{selectedTopic.mcq[currentQuestionIndex].options[selectedTopic.mcq[currentQuestionIndex].answer]}</strong>. 
                     يعود ذلك لتوافق الزمن في القواعد الوزارية المتبعة.
                  </p>

                  <button 
                    id="btn-next"
                    onClick={() => {
                      if (currentQuestionIndex + 1 < selectedTopic.mcq.length) {
                        setCurrentQuestionIndex(prev => prev + 1);
                        resetQuestionState();
                      } else {
                        // Topic complete
                        setActiveMode(null);
                        setSelectedTopic(null);
                      }
                    }}
                    className="mt-4 w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs active:scale-95 transition-all text-center"
                  >
                    {currentQuestionIndex + 1 < selectedTopic.mcq.length ? "السؤال التالي" : "عرض النتائج والعودة"}
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </div>
      )}

      {/* GAME MODE 2: Fix Sentence */}
      {selectedTopic && activeMode === 2 && (
        <div className="max-w-md mx-auto px-4 mt-6">
          {currentQuestionIndex < selectedTopic.fixer.length ? (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md block w-fit mb-3">التحدي 2: صلح الخطأ</span>
                <p className="text-xs text-slate-500 mb-4リード text-right">
                  انقر على الكلمة التي تظن أنها خاطئة نحوياً ومن ثم استبدلها بالكلمة الصحيحة الملائمة:
                </p>

                {/* Splitted words clickable blocks */}
                <div className="flex flex-wrap gap-2 justify-start my-4" dir="ltr">
                  {selectedTopic.fixer[currentQuestionIndex].words.map((w, wIdx) => {
                    const isTapped = tappedWordIndex === wIdx;
                    let blockStyle = "bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200";
                    if (answerEvaluated) {
                      const isWrongWord = wIdx === selectedTopic.fixer[currentQuestionIndex].wrongWordIndex;
                      if (isWrongWord) {
                        blockStyle = "bg-red-100 border-red-300 text-red-900 font-bold";
                      }
                    } else if (isTapped) {
                      blockStyle = "bg-indigo-600 border-indigo-700 text-white font-semibold";
                    }

                    return (
                      <button 
                        key={wIdx}
                        onClick={() => handleWordTap(wIdx)}
                        className={`px-3 py-1.5 rounded-lg border-b-2 text-sm transition-all active:scale-95 ${blockStyle}`}
                      >
                        {w}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Choices dropdown for substitute */}
              {tappedWordIndex !== null && (
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 space-y-3">
                  <h4 className="text-xs font-extrabold text-slate-600">
                    استبدل الكلمة حددها بـ (Substitute with):
                  </h4>

                  <div className="grid grid-cols-2 gap-2">
                    {selectedTopic.fixer[currentQuestionIndex].choices.map((choice, cIdx) => {
                      let choiceStyle = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100";
                      if (answerEvaluated) {
                        const correctFix = selectedTopic!.fixer[currentQuestionIndex].correctAnswer;
                        if (choice === correctFix) {
                          choiceStyle = "bg-green-100 border-green-300 text-green-900 font-bold";
                        } else if (selectedFixOption === choice) {
                          choiceStyle = "bg-red-100 border-red-300 text-red-900";
                        }
                      } else if (selectedFixOption === choice) {
                        choiceStyle = "bg-indigo-50 border-indigo-300 text-indigo-900";
                      }

                      return (
                        <button 
                          key={cIdx}
                          onClick={() => handleSelectFixOption(choice)}
                          disabled={answerEvaluated}
                          className={`p-3 rounded-lg border text-xs font-bold text-center transition-all ${choiceStyle}`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Feedback evaluation block */}
              {answerEvaluated && (
                <div className={`p-4 rounded-xl border ${isCorrect ? "bg-green-50 border-green-200 text-green-950" : "bg-red-50 border-red-200 text-red-950"}`}>
                  <h4 className="text-sm font-extrabold">{isCorrect ? "رائع! صلح صحيح!" : "التركيب النحوي خاطئ!"}</h4>
                  <p className="text-xs mt-2 leading-relaxed font-sans text-right" dir="rtl">
                    الكلمة غير الصحيحة هي <strong>"{selectedTopic.fixer[currentQuestionIndex].wrongWord}"</strong> والبديل المظفر هو 
                     <strong> "{selectedTopic.fixer[currentQuestionIndex].correctAnswer}"</strong>.
                  </p>

                  <button 
                    onClick={() => {
                      if (currentQuestionIndex + 1 < selectedTopic.fixer.length) {
                        setCurrentQuestionIndex(prev => prev + 1);
                        resetQuestionState();
                      } else {
                        // Done
                        setActiveMode(null);
                        setSelectedTopic(null);
                      }
                    }}
                    className="mt-4 w-full py-2 rounded-lg bg-slate-800 text-white text-xs font-bold active:scale-95 transition-all text-center"
                  >
                    {currentQuestionIndex + 1 < selectedTopic.fixer.length ? "متابعة" : "تمت العملية"}
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </div>
      )}

      {/* GAME MODE 3: Sentence Builder */}
      {selectedTopic && activeMode === 3 && (
        <div className="max-w-md mx-auto px-4 mt-6">
          {currentQuestionIndex < selectedTopic.builder.length ? (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-4">
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md block w-fit">التحدي 3: هرم الكلمات</span>
                
                {/* Translating helper cue */}
                <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-100 text-xs text-amber-800 font-semibold leading-relaxed">
                  الترجمة المستهدفة: {selectedTopic.builder[currentQuestionIndex].hintAr}
                </div>

                {/* Slots where words are dropped */}
                <div className="min-h-[50px] p-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 flex flex-wrap gap-2 justify-start" dir="ltr">
                  {placedWords.length === 0 && (
                    <span className="text-xs text-slate-400 self-center mx-auto block font-sans">انقر الكلمات بالترتيب أدناه لتعبئة الجملة...</span>
                  )}
                  {placedWords.map((word, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleToggleWord(word, true)}
                      disabled={answerEvaluated}
                      className="px-2.5 py-1.5 rounded-md bg-white border border-slate-200 text-xs text-slate-800 font-bold active:scale-95 transition-all shadow-sm"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrambled Bank words */}
              {!answerEvaluated && (
                <div className="bg-white p-4 rounded-xl border border-slate-100">
                  <h4 className="text-xs font-bold text-slate-400 mb-3 block">بنك الكلمات المبعثرة (Tap to place):</h4>
                  <div className="flex flex-wrap gap-2 justify-start" dir="ltr">
                    {availableWords.map((word, idx) => (
                      <button 
                        key={idx}
                        onClick={() => handleToggleWord(word, false)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-50 border-b-2 border-indigo-200 hover:bg-indigo-100 text-xs text-indigo-900 font-extrabold active:scale-95 transition-all"
                      >
                        {word}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Check answer trigger */}
              {!answerEvaluated && (
                <button 
                  onClick={handleVerifySentence}
                  disabled={placedWords.length === 0}
                  className="w-full py-3.5 rounded-xl bg-indigo-650 hover:bg-slate-800 text-white font-extrabold text-xs active:scale-95 transition-all text-center shadow-md bg-indigo-600 disabled:opacity-40"
                >
                  تحقق من التركيب النحوي
                </button>
              )}

              {/* Builder feedback evaluation */}
              {answerEvaluated && (
                <div className={`p-4 rounded-xl border ${isCorrect ? "bg-green-50 border-green-200 text-green-950" : "bg-red-50 border-red-200 text-red-950"}`}>
                  <h4 className="text-sm font-extrabold">{isCorrect ? "مذهل! الترتيب النحوي ملائم وصحيح!" : "خطأ مبعثر!"}</h4>
                  <p className="text-xs mt-2 leading-relaxed text-right" dir="rtl">
                    الجملة الصحيحة السليمة هي: <br />
                    <strong className="block text-left underline font-semibold font-mono text-xs text-indigo-900 my-1.5" dir="ltr">
                      {selectedTopic.builder[currentQuestionIndex].correctWords.join(" ")}
                    </strong>
                  </p>

                  <button 
                    onClick={() => {
                      setActiveMode(null);
                      setSelectedTopic(null);
                    }}
                    className="mt-4 w-full py-2 rounded-lg bg-slate-800 text-white text-xs font-bold active:scale-95 transition-all text-center"
                  >
                    أنه التحدي
                  </button>
                </div>
              )}

            </div>
          ) : null}
        </div>
      )}

      {/* GAME MODE 4: Boss Battle */}
      {selectedTopic && activeMode === 4 && (
        <div className="max-w-md mx-auto px-4 mt-6">
          <div className="bg-slate-900 text-white rounded-2xl shadow-xl overflow-hidden border-2 border-red-650">
            {/* Top status */}
            <div className="bg-red-650 text-white py-2 px-4 flex justify-between items-center bg-red-600 relative overflow-hidden">
              <span className="text-xs font-extrabold tracking-wider flex items-center gap-1">
                <ShieldAlert className="h-4.5 w-4.5 text-white animate-bounce" />
                مواجهة وحش: {selectedTopic.titleAr}
              </span>
              <div className="flex items-center gap-1 font-mono text-xs font-bold">
                <Timer className="h-4.5 w-4.5" />
                <span>{bossTimer}ث</span>
              </div>
            </div>

            <div className="p-5 space-y-6">
              {/* Battle Arena visual representation */}
              <div className="flex items-center justify-between gap-4 py-2 border-b border-white/10">
                {/* Robot Monster */}
                <div className="text-center flex-1">
                  <div className="text-4xl animate-bounce">🦖</div>
                  <h4 className="text-xs font-bold text-red-300 mt-2 font-mono">العملاق النحوي</h4>
                  <div className="relative w-full h-2.5 bg-white/10 rounded-full mt-1.5 overflow-hidden">
                    <div 
                      className="h-full bg-red-500 rounded-full transition-all duration-350"
                      style={{ width: `${bossHP}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-red-200 mt-0.5 block font-mono">{bossHP} / 100 HP</span>
                </div>

                {/* VS Indicator */}
                <div className="text-md font-extrabold text-yellow-500 font-sans italic">ضد</div>

                {/* Student Hero */}
                <div className="text-center flex-1">
                  <div className="text-4xl">⚔️</div>
                  <h4 className="text-xs font-bold text-indigo-300 mt-2 font-mono">البطل (أنت)</h4>
                  {/* Hearts counter HP */}
                  <div className="flex justify-center gap-1.5 mt-2">
                    {[1, 2, 3].map((heart) => (
                      <span key={heart} className={`text-sm ${heart <= playerHP ? "text-red-500" : "text-white/20 filter grayscale"}`}>❤️</span>
                    ))}
                  </div>
                  <span className="text-[10px] text-indigo-200 mt-0.5 block font-mono">{playerHP} / 3 قلوب</span>
                </div>
              </div>

              {/* Game evaluation or status */}
              {bossHP > 0 && playerHP > 0 ? (
                <div className="space-y-4">
                  <div className="bg-slate-800 p-4 rounded-xl border border-white/5 space-y-2">
                    <span className="text-[10px] font-bold text-yellow-400 font-sans">تحدي المواجهة النارية:</span>
                    <p className="text-xs font-semibold leading-relaxed font-sans block text-left" dir="ltr">
                      {selectedTopic.mcq[currentQuestionIndex].question}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {selectedTopic.mcq[currentQuestionIndex].options.map((opt, oIdx) => (
                      <button 
                        key={oIdx}
                        onClick={() => handleBossSubmitAnswer(oIdx)}
                        className="w-full text-right p-3.5 rounded-xl border border-white/10 hover:bg-white/10 bg-slate-800/50 text-white font-bold text-xs"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-4 space-y-4">
                  {bossHP <= 0 ? (
                    <>
                      <div className="text-5xl animate-bounce">👑🏆</div>
                      <h3 className="text-lg font-extrabold text-green-400">النصر المحقق!</h3>
                      <p className="text-xs text-slate-300">
                        لقد هدمت العملاق النحوي بنجاح فائق! كسبت **+50 نقطة خبرة (XP)** بطل اليوم!
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="text-5xl">💀</div>
                      <h3 className="text-lg font-extrabold text-red-400 font-sans">محاولة بطولية!</h3>
                      <p className="text-xs text-slate-300">
                        للاسف نفذت القلوب. القواعد بحاجة لتدقيق ومراجعة إضافيين لتحدي هذا الغول المتين!
                      </p>
                    </>
                  )}

                  <button 
                    onClick={() => {
                      setActiveMode(null);
                      setSelectedTopic(null);
                    }}
                    className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs active:scale-95 transition-all text-center shadow-lg"
                  >
                    الخروج للرئيسية
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
