/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Award, ArrowLeft, Trophy, Flame, HelpCircle, Star, 
  MapPin, CheckCircle, XCircle, Info, ChevronRight 
} from "lucide-react";
import { UserState, VocabWord } from "../types";
import { VOCABULARY_CURRICULUM, ENCOURAGING_REWARDS } from "../data/curriculum";
import { soundEffects } from "../utils/sound";

interface VocabularyTestProps {
  userState: UserState;
  onGainXP: (amount: number) => void;
  onGoBack: () => void;
}

export default function VocabularyTest({
  userState,
  onGainXP,
  onGoBack
}: VocabularyTestProps) {
  // Navigation
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);

  // Challenge states
  const [currentPool, setCurrentPool] = useState<VocabWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isEvaluated, setIsEvaluated] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Encouraging modal
  const [glowingMessage, setGlowingMessage] = useState<string | null>(null);

  // Setup Unit Challenge
  const handleSelectUnit = (unitNum: number) => {
    setSelectedUnit(unitNum);
    const pool = VOCABULARY_CURRICULUM.filter(word => word.unit === unitNum);
    
    // Shuffle pool
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setCurrentPool(shuffled);
    setCurrentIndex(0);
    resetQuestion();
  };

  const resetQuestion = () => {
    setSelectedAnswer(null);
    setIsEvaluated(false);
    setIsCorrect(false);
  };

  // Generate 4 randomized options (1 correct, 3 wrong from general vocabulary pool)
  const getOptionsForQuestion = (correctWord: VocabWord) => {
    // Correct word is the answer
    const correctVal = correctWord.word;
    
    // Get wrong distractors
    const distractors = VOCABULARY_CURRICULUM
      .filter(w => w.word !== correctVal)
      .map(w => w.word);

    // Shuffle and pick 3
    const shuffledWrong = distractors.sort(() => Math.random() - 0.5).slice(0, 3);
    const combined = [correctVal, ...shuffledWrong];
    
    // Shuffle options so correct answer is at a random position
    return combined.sort(() => Math.random() - 0.5);
  };

  // Handle choice selection
  const handleChoiceClick = (choice: string, correctWord: VocabWord) => {
    if (isEvaluated) return;
    setSelectedAnswer(choice);
    
    const correct = choice === correctWord.word;
    setIsCorrect(correct);
    setIsEvaluated(true);

    if (correct) {
      soundEffects.playCorrect();
      onGainXP(10);
      
      const encouragement = ENCOURAGING_REWARDS[Math.floor(Math.random() * ENCOURAGING_REWARDS.length)];
      setGlowingMessage(encouragement.ar);
      setTimeout(() => setGlowingMessage(null), 2200);

      if (userState.streak >= 4) {
        soundEffects.playStreakBonus();
        onGainXP(10);
      }
    } else {
      soundEffects.playIncorrect();
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 pb-12" dir="rtl">
      {/* Top Bar Navigation */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 shadow-sm flex items-center justify-between sticky top-0 z-50">
        <button 
          onClick={() => {
            if (selectedUnit !== null) {
              setSelectedUnit(null);
            } else {
              onGoBack();
            }
          }}
          className="flex items-center gap-1 text-slate-600 hover:text-slate-900 font-bold text-sm bg-slate-55 hover:bg-slate-100 py-1.5 px-3 rounded-lg transition-colors active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>رجوع</span>
        </button>

        <h2 className="text-md font-extrabold text-slate-800 flex items-center gap-2">
          <Award className="h-5 w-5 text-indigo-600 animate-bounce" />
          {selectedUnit ? `الوحدة ${selectedUnit}: اختبار الكلمات` : "اختبار المفردات المنهجية (Vocab)"}
        </h2>

        <div className="flex items-center gap-1.5 text-xs font-mono font-bold bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg border border-amber-200">
          <Trophy className="h-4 w-4 text-orange-500 fill-orange-500" />
          <span>{userState.xp} XP</span>
        </div>
      </div>

      {/* Spacing Banner message overlay */}
      {glowingMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-3 rounded-full shadow-2xl z-50 flex items-center gap-2 animate-pulse border-2 border-white">
          <Star className="h-5 w-5 fill-white" />
          <span className="font-extrabold text-xs">{glowingMessage}</span>
        </div>
      )}

      {/* Standard Unit Selection list */}
      {selectedUnit === null && (
        <div className="max-w-md mx-auto px-4 mt-6">
          <div className="bg-gradient-to-bl from-blue-500 to-indigo-600 text-white p-5 rounded-2xl shadow-md mb-6">
            <h3 className="text-lg font-bold">اختبار مفردات الأستاذ لؤي محمود 🇸🇾</h3>
            <p className="text-xs text-blue-50 mt-1 leading-relaxed">
              اختر أي وحدة دراسية للتدريب على المعاني والتعاريف المطابقة والترجمة العربية (مفردات Textbook + Workbook).
            </p>
          </div>

          <h3 className="text-sm font-extrabold text-slate-705 mb-4 mr-1">اختر الوحدة المستهدفة (Units)</h3>

          <div className="grid grid-cols-2 gap-3.5">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((unitNum) => {
              const count = VOCABULARY_CURRICULUM.filter(w => w.unit === unitNum).length;

              return (
                <button 
                  key={unitNum}
                  onClick={() => handleSelectUnit(unitNum)}
                  className="p-4 bg-white hover:bg-slate-50 border border-slate-100 hover:border-indigo-300 shadow-sm rounded-2xl text-right transition-all transform active:scale-95 flex items-center gap-2"
                >
                  <div className="h-9 w-9 bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center font-extrabold rounded-xl">
                    {unitNum}
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-800">الوحدة الدراسية {unitNum}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">{count} كلمات مقررة</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected Unit Challenge Mode */}
      {selectedUnit !== null && (
        <div className="max-w-md mx-auto px-4 mt-6">
          {currentIndex < currentPool.length ? (
            <div className="space-y-4">
              
              {/* Question card */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">السؤال {currentIndex + 1} من {currentPool.length}</span>
                  <span className="text-xs text-slate-400">التصنيف: {currentPool[currentIndex].type}</span>
                </div>

                {/* Question containing Definition or Arab core */}
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">التعريف بالإنجليزية (Definition):</span>
                <p className="text-sm font-extrabold leading-relaxed text-slate-800 font-sans leading-relaxed text-left" dir="ltr">
                  "{currentPool[currentIndex].definition}"
                </p>

                {/* Syrian assistance cue in Arab */}
                <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100 flex items-center gap-2">
                  <Info className="h-4.5 w-4.5 text-blue-600 flex-shrink-0" />
                  <p className="text-xs text-blue-900 leading-relaxed font-sans">
                     مساندة عربية: ما هي الكلمة التي تعني باللغة العربية: <strong className="font-extrabold text-sm underline text-blue-950">({currentPool[currentIndex].meaning})</strong>؟
                  </p>
                </div>
              </div>

              {/* Choices Buttons list (4 options) */}
              <div className="space-y-2">
                {getOptionsForQuestion(currentPool[currentIndex]).map((opt, oIdx) => {
                  let btnStyle = "bg-white border-slate-200 text-slate-800";
                  if (isEvaluated) {
                    const isRight = opt === currentPool[currentIndex].word;
                    if (isRight) {
                      btnStyle = "bg-green-100 border-green-400 text-green-950 font-extrabold shadow-sm";
                    } else if (selectedAnswer === opt) {
                      btnStyle = "bg-red-100 border-red-400 text-red-950";
                    } else {
                      btnStyle = "bg-white border-slate-100 text-slate-400 opacity-60";
                    }
                  }

                  return (
                    <button 
                      key={oIdx}
                      onClick={() => handleChoiceClick(opt, currentPool[currentIndex])}
                      disabled={isEvaluated}
                      className={`w-full text-left p-4 rounded-xl border-2 font-mono font-bold tracking-tight text-sm active:scale-98 transition-all flex items-center justify-between ${btnStyle}`}
                      dir="ltr"
                    >
                      <span>{opt}</span>
                      {isEvaluated && opt === currentPool[currentIndex].word && <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />}
                      {isEvaluated && selectedAnswer === opt && opt !== currentPool[currentIndex].word && <XCircle className="h-5 w-5 text-red-650 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Evaluation Explanation Board */}
              {isEvaluated && (
                <div className={`p-4 rounded-xl border ${isCorrect ? "bg-green-50 border-green-200 text-green-950 text-right" : "bg-red-50 border-red-200 text-red-950 text-right"}`} dir="rtl">
                  <h4 className="text-sm font-extrabold">{isCorrect ? "صحيح جداً!" : "الجواب خطأ!"}</h4>
                  <p className="text-xs mt-2 leading-relaxed leading-relaxed font-sans">
                    الكلمة المطابقة هي <strong className="font-mono text-xs">{currentPool[currentIndex].word}</strong> والتي تعني 
                     <strong> ({currentPool[currentIndex].meaning})</strong>. وتعمل في المنهاج السوري بشق {currentPool[currentIndex].type}.
                  </p>

                  <button 
                    onClick={() => {
                      if (currentIndex + 1 < currentPool.length) {
                        setCurrentIndex(prev => prev + 1);
                        resetQuestion();
                      } else {
                        // Completed all words in pool
                        setSelectedUnit(null);
                      }
                    }}
                    className="mt-4 w-full py-2.5 rounded-lg bg-slate-800 text-white font-bold text-xs"
                  >
                    {currentIndex + 1 < currentPool.length ? "المفردة التالية" : "إنهاء الاختبار والانطلاق"}
                  </button>
                </div>
              )}

            </div>
          ) : (
            <div className="text-center bg-white p-6 rounded-2xl border border-slate-100 mt-6 shadow-sm">
               <Trophy className="h-12 w-12 text-yellow-500 mx-auto animate-bounce" />
               <h3 className="text-md font-bold text-slate-800 mt-3">انتهى معجم الوحدة {selectedUnit}!</h3>
               <p className="text-xs text-slate-500 mt-1">
                 لقد اختبرت جميع كلمات هذه الوحدة بنجاح فخر! واصل الدراسة للحصول على هالة البطل!
               </p>

               <button 
                 onClick={() => setSelectedUnit(null)}
                 className="mt-6 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg"
               >
                 قائمة الوحدات
               </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
