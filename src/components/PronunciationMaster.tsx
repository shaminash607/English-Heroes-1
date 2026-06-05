/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Volume2, VolumeX, ArrowLeft, Star, Flame, Trophy, CheckCircle, 
  XCircle, Timer, Grid2X2, Compass, Award, MessageSquareQuote, Play, Radio
} from "lucide-react";
import { PronunciationQuestion, UserState } from "../types";
import { PRONUNCIATION_CHALLENGES, SOUND_HUNTER_LEVELS, ENCOURAGING_REWARDS } from "../data/curriculum";
import { soundEffects } from "../utils/sound";

interface PronunciationMasterProps {
  userState: UserState;
  onGainXP: (amount: number) => void;
  onGoBack: () => void;
}

export default function PronunciationMaster({
  userState,
  onGainXP,
  onGoBack
}: PronunciationMasterProps) {
  // Navigation
  const [activeActivity, setActiveActivity] = useState<"matching" | "odd-out" | "listen-choose" | "race" | "hunter" | null>(null);

  // Challenge Index
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isEvaluated, setIsEvaluated] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Sound Hunter Specific grid state
  const [hunterLevelIndex, setHunterLevelIndex] = useState(0);
  const [selectedWordIndexes, setSelectedWordIndexes] = useState<number[]>([]);
  const [hunterEvaluated, setHunterEvaluated] = useState(false);

  // Timer for Pronunciation Race
  const [raceTimer, setRaceTimer] = useState(15);
  const [raceActive, setRaceActive] = useState(false);

  // Audio browser TTS support status
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Sync Timer for Race Mode
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (raceActive && raceTimer > 0 && !isEvaluated) {
      intervalId = setInterval(() => {
        setRaceTimer(prev => prev - 1);
      }, 1000);
    } else if (raceActive && raceTimer === 0 && !isEvaluated) {
      // Race timeout
      handleRaceTimeout();
    }
    return () => clearInterval(intervalId);
  }, [raceTimer, raceActive, isEvaluated]);

  const handleRaceTimeout = () => {
    soundEffects.playIncorrect();
    setIsCorrect(false);
    setIsEvaluated(true);
    setSelectedOption(-1); // Timeout indicator
  };

  const currentLevel = SOUND_HUNTER_LEVELS[hunterLevelIndex];

  // Text to Speech Synthesizer using Web Speech API
  const playWordAudio = (text: string) => {
    if (!('speechSynthesis' in window)) {
      alert("TTS sound is not supported in this browser. Please view visual guidance!");
      return;
    }
    try {
      window.speechSynthesis.cancel(); // Stop playing ongoing voices
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.85; // slightly slower for Syrian student clarity
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("TTS Error triggered:", e);
    }
  };

  // Sound play phonetic representation clicks
  const playPhoneticClank = (sound: string) => {
    // play a soft customized tone corresponding to the visual sound
    if (sound.includes("u")) {
      soundEffects.playNote(300, "sine", 0.35, 0, 0.15);
    } else if (sound.includes("i")) {
      soundEffects.playNote(600, "sine", 0.35, 0, 0.15);
    } else if (sound.includes("ɔ")) {
      soundEffects.playNote(400, "sine", 0.4, 0, 0.15);
    } else {
      soundEffects.playNote(480, "sine", 0.35, 0, 0.15);
    }
  };

  // Solve Action Handler
  const solveQuestion = (optionIdx: number, correctIdx: number) => {
    if (isEvaluated) return;
    setSelectedOption(optionIdx);
    const correct = optionIdx === correctIdx;
    setIsCorrect(correct);
    setIsEvaluated(true);

    if (correct) {
      soundEffects.playCorrect();
      onGainXP(10);
      if (userState.streak >= 4) {
        soundEffects.playStreakBonus();
        onGainXP(10);
      }
    } else {
      soundEffects.playIncorrect();
    }
  };

  // Odd Sound Out specific
  const getOddSoundOptions = () => {
    // Cut, Mud, Put, Sun
    return [
      { text: "Cut", isOdd: false, sound: "/ʌ/" },
      { text: "Mud", isOdd: false, sound: "/ʌ/" },
      { text: "Put", isOdd: true, sound: "/u/" },
      { text: "Sun", isOdd: false, sound: "/ʌ/" },
    ];
  };

  // Odd Sound Out evaluate
  const solveOddSound = (selectedOptIdx: number) => {
    if (isEvaluated) return;
    setSelectedOption(selectedOptIdx);
    const options = getOddSoundOptions();
    const correct = options[selectedOptIdx].isOdd;
    setIsCorrect(correct);
    setIsEvaluated(true);

    if (correct) {
      soundEffects.playCorrect();
      onGainXP(15);
    } else {
      soundEffects.playIncorrect();
    }
  };

  // Sound Hunter: Toggle grid highlights
  const handleHunterToggleWord = (wIdx: number) => {
    if (hunterEvaluated) return;
    if (selectedWordIndexes.includes(wIdx)) {
      setSelectedWordIndexes(prev => prev.filter(idx => idx !== wIdx));
    } else {
      setSelectedWordIndexes(prev => [...prev, wIdx]);
    }
  };

  const handleHunterCheck = () => {
    if (hunterEvaluated) return;
    
    // Evaluate if user caught ALL correct words and skipped all bad ones
    const correctTargetIndexes = currentLevel.grid
      .map((item, idx) => item.hasSound ? idx : null)
      .filter(idx => idx !== null) as number[];

    // Check matches
    const correctClicks = selectedWordIndexes.filter(idx => correctTargetIndexes.includes(idx));
    const wrongClicks = selectedWordIndexes.filter(idx => !correctTargetIndexes.includes(idx));

    const totalTargetCount = correctTargetIndexes.length;
    const solvedFully = correctClicks.length === totalTargetCount && wrongClicks.length === 0;

    setHunterEvaluated(true);

    if (solvedFully) {
      soundEffects.playCorrect();
      onGainXP(25); // high reward for full hunt
    } else {
      soundEffects.playIncorrect();
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-55 pb-12" dir="rtl">
      {/* Native Head */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 shadow-sm flex items-center justify-between sticky top-0 z-50">
        <button 
          onClick={() => {
            if (activeActivity !== null) {
              setActiveActivity(null);
              setIsEvaluated(false);
              setSelectedOption(null);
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
          <Volume2 className="h-5 w-5 text-orange-600 animate-pulse" />
          {activeActivity ? "بارع اللفظ" : "بارع اللفظ (Pronunciation Master)"}
        </h2>

        <div className="flex items-center gap-1.5 text-xs font-mono font-bold bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg border border-amber-200">
          <Trophy className="h-4 w-4 text-orange-500 fill-orange-500" />
          <span>{userState.xp} XP</span>
        </div>
      </div>

      {/* Main activities grid menu */}
      {!activeActivity && (
        <div className="max-w-md mx-auto px-4 mt-6">
          <div className="bg-gradient-to-bl from-orange-500 to-amber-600 text-white p-5 rounded-2xl shadow-md mb-6">
            <h3 className="text-lg font-bold">مدرسة النطق الصوتي الفونيتيكس 🇸🇾</h3>
            <p className="text-xs text-orange-50 mt-1 leading-relaxed">
              تعلم نطق ونبر الأحرف الصوتية المقررة لشهادة التعليم الأساسي. ستتعرف على كيفية التمييز واللفظ بمثالية ناطقة!
            </p>
          </div>

          <h3 className="text-sm font-extrabold text-slate-700 mb-4 mr-1">جلسات التحدي الصوتي (Activities)</h3>

          <div className="space-y-3.5">
            {/* Act 1 */}
            <button 
              id="act-matching"
              onClick={() => {
                setActiveActivity("matching");
                setCurrentIndex(0);
                setIsEvaluated(false);
                setSelectedOption(null);
              }}
              className="w-full text-right p-4 bg-white rounded-2xl border border-slate-100 hover:border-orange-300 shadow-sm active:scale-98 transition-all flex items-center justify-between"
            >
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                  <Star className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800">مطابقة الرمز واللفظ (Sound Matching)</h4>
                  <p className="text-xs text-slate-400">طابق الرمز الفونيتيكي مع الكلمة المصاحبة</p>
                </div>
              </div>
            </button>

            {/* Act 2 */}
            <button 
              id="act-odd-out"
              onClick={() => {
                setActiveActivity("odd-out");
                setIsEvaluated(false);
                setSelectedOption(null);
              }}
              className="w-full text-right p-4 bg-white rounded-2xl border border-slate-100 hover:border-orange-300 shadow-sm active:scale-98 transition-all flex items-center justify-between"
            >
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <Play className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800">اللفظ الصوتي المختلف (Odd Sound Out)</h4>
                  <p className="text-xs text-slate-400">أي الكلمات لها نبر أو لفظ مختلف ومغاير؟</p>
                </div>
              </div>
            </button>

            {/* Act 3 */}
            <button 
              id="act-listen-choose"
              onClick={() => {
                setActiveActivity("listen-choose");
                setCurrentIndex(0);
                setIsEvaluated(false);
                setSelectedOption(null);
              }}
              className="w-full text-right p-4 bg-white rounded-2xl border border-slate-100 hover:border-orange-300 shadow-sm active:scale-98 transition-all flex items-center justify-between"
            >
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <Radio className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800">اسمع واختر الإملاء (Listen & Choose)</h4>
                  <p className="text-xs text-slate-400">اضغط للاستماع، ثم طابق اللفظ بالإملاء الصحيح</p>
                </div>
              </div>
            </button>

            {/* Act 4 */}
            <button 
              id="act-race"
              onClick={() => {
                setActiveActivity("race");
                setCurrentIndex(1); // different starting question
                setIsEvaluated(false);
                setSelectedOption(null);
                setRaceTimer(15);
                setRaceActive(true);
              }}
              className="w-full text-right p-4 bg-white rounded-2xl border border-slate-100 hover:border-orange-300 shadow-sm active:scale-98 transition-all flex items-center justify-between"
            >
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
                  <Timer className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800">سباق اللفظ السريع (Pronunciation Race)</h4>
                  <p className="text-xs text-slate-400 font-sans text-red-500">15 ثانية فقط للإجابة على الأسئلة!</p>
                </div>
              </div>
            </button>

            {/* Act 5 */}
            <button 
              id="act-hunter"
              onClick={() => {
                setActiveActivity("hunter");
                setHunterLevelIndex(0);
                setSelectedWordIndexes([]);
                setHunterEvaluated(false);
              }}
              className="w-full text-right p-4 bg-white rounded-2xl border border-slate-100 hover:border-orange-300 shadow-sm active:scale-98 transition-all flex items-center justify-between"
            >
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold">
                  <Grid2X2 className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800">صائد الأصوات المستهدفة (Sound Hunter)</h4>
                  <p className="text-xs text-slate-400">ابحث عن جميع الكلمات التي تحتوي على الصوت</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* ACTIVITY 1: Sound Matching */}
      {activeActivity === "matching" && (
        <div className="max-w-md mx-auto px-4 mt-6">
          {currentIndex < PRONUNCIATION_CHALLENGES.length ? (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm text-center">
                <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-md mb-3 block w-fit mx-auto">
                  اختر الكلمة المطابقة
                </span>
                
                <h3 className="text-lg font-bold text-slate-800 font-serif my-2">
                  الصوت الصوتي المستهدف:  
                  <span className="text-indigo-600 border border-indigo-200 px-3 py-1.5 rounded-xl ml-2 font-mono" onClick={() => playPhoneticClank(PRONUNCIATION_CHALLENGES[currentIndex].sound)}>
                    {PRONUNCIATION_CHALLENGES[currentIndex].sound}
                  </span>
                </h3>

                <p className="text-xs text-slate-500 mt-4 leading-relaxed font-sans">
                  {PRONUNCIATION_CHALLENGES[currentIndex].instructionAr}
                </p>
              </div>

              {/* Word choices */}
              <div className="grid grid-cols-2 gap-3.5">
                {PRONUNCIATION_CHALLENGES[currentIndex].options.map((opt, oIdx) => {
                  let optStyle = "bg-white border-slate-200 text-slate-800";
                  if (isEvaluated) {
                    const isRight = oIdx === PRONUNCIATION_CHALLENGES[currentIndex].answerIndex;
                    if (isRight) {
                      optStyle = "bg-green-100 border-green-400 text-green-950 font-extrabold";
                    } else if (selectedOption === oIdx) {
                      optStyle = "bg-red-100 border-red-400 text-red-950";
                    } else {
                      optStyle = "bg-slate-50 border-slate-100 text-slate-400 opacity-60";
                    }
                  }

                  return (
                    <button 
                      key={oIdx}
                      id={`matching-option-${oIdx}`}
                      onClick={() => {
                        solveQuestion(oIdx, PRONUNCIATION_CHALLENGES[currentIndex].answerIndex);
                        playWordAudio(opt);
                      }}
                      disabled={isEvaluated}
                      className={`p-4 rounded-xl border-2 text-center text-sm font-extrabold active:scale-95 transition-all outline-none ${optStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Feedback cards */}
              {isEvaluated && (
                <div className={`p-4 rounded-xl border ${isCorrect ? "bg-green-50 border-green-200 text-green-950" : "bg-red-50 border-red-200 text-red-950"}`}>
                  <h4 className="text-sm font-extrabold">{isCorrect ? "مذهل! نغمة مطابقة صحيحة!" : "اللفظ مغاير!"}</h4>
                  <p className="text-xs mt-2 leading-relaxed">
                    {PRONUNCIATION_CHALLENGES[currentIndex].explanationAr}
                  </p>

                  <button 
                    onClick={() => {
                      if (currentIndex + 1 < PRONUNCIATION_CHALLENGES.length) {
                        setCurrentIndex(prev => prev + 1);
                        setIsEvaluated(false);
                        setSelectedOption(null);
                      } else {
                        setActiveActivity(null);
                      }
                    }}
                    className="mt-4 w-full py-2.5 rounded-lg bg-slate-800 text-white text-xs font-bold active:scale-95 transition-all text-center"
                  >
                    {currentIndex + 1 < PRONUNCIATION_CHALLENGES.length ? "التحدي التالي" : "عرض النتائج والعودة"}
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </div>
      )}

      {/* ACTIVITY 2: Odd Sound Out */}
      {activeActivity === "odd-out" && (
        <div className="max-w-md mx-auto px-4 mt-6">
          <div className="bg-white rounded-2xl p-5 border border-slate-100 text-center mb-4">
            <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md block w-fit mx-auto mb-2">اللفظ المختلف</span>
            <h3 className="text-sm font-extrabold text-slate-800">
              اعثر على الكلمة الشاذة أو التي تختلف في الصوت الصوتي:
            </h3>
            <p className="text-[11px] text-slate-400 mt-2 font-mono">
              [Cut, Mud, Put, Sun]
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {getOddSoundOptions().map((opt, oIdx) => {
              let styleCls = "bg-white border-slate-200 text-slate-800";
              if (isEvaluated) {
                if (opt.isOdd) {
                  styleCls = "bg-green-100 border-green-400 text-green-950 font-bold";
                } else if (selectedOption === oIdx) {
                  styleCls = "bg-red-100 border-red-400 text-red-950";
                } else {
                  styleCls = "bg-slate-50 border-slate-100 text-slate-400 opacity-60";
                }
              }

              return (
                <button 
                  key={oIdx}
                  onClick={() => {
                    solveOddSound(oIdx);
                    playWordAudio(opt.text);
                  }}
                  disabled={isEvaluated}
                  className={`p-4 rounded-xl border-b-4 hover:bg-slate-50 transition-all font-extrabold text-sm ${styleCls}`}
                >
                  {opt.text}
                  <span className="block text-[11px] text-slate-400 font-mono mt-1">{opt.sound}</span>
                </button>
              );
            })}
          </div>

          {isEvaluated && (
            <div className={`p-4 rounded-xl border mt-5 ${isCorrect ? "bg-green-50 border-green-200 text-green-950" : "bg-red-50 border-red-200 text-red-950"}`}>
              <h4 className="text-sm font-extrabold">{isCorrect ? "إجابة ممتازة ومثالية!" : "الجواب خاطئ!"}</h4>
              <p className="text-xs mt-2 leading-relaxed leading-relaxed font-sans text-right" dir="rtl">
                كلمة <strong>'Put'</strong> تلفظ بصوت الضمة المرققة /u/، بينما بقية الكلمات 'Cut', 'Mud', 'Sun' تلفظ بصوت الفتحة المفخمة /ʌ/! هذا التمييز مستقر جداً في الامتحانات.
              </p>

              <button 
                onClick={() => {
                  setActiveActivity(null);
                }}
                className="mt-4 w-full py-2 rounded-lg bg-slate-800 text-white text-xs font-bold active:scale-95 transition-all text-center"
              >
                العودة للرئيسية
              </button>
            </div>
          )}
        </div>
      )}

      {/* ACTIVITY 3: Listen & Choose */}
      {activeActivity === "listen-choose" && (
        <div className="max-w-md mx-auto px-4 mt-6">
          <div className="bg-white rounded-2xl p-5 border border-slate-100 text-center mb-4 space-y-4">
            <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md block w-fit mx-auto">اسمع الإملاء الصوتي</span>
            <h3 className="text-sm font-extrabold text-slate-800 leading-relaxed font-sans">
              اضغط على مستخرج الصوت للاستماع للفظ الكلمة، ثم حدد الكلمة الناتجة الصحيحة:
            </h3>

            {/* Simulated Animated sound speaker button */}
            <button 
              id="speech-speaker-btn"
              onClick={() => playWordAudio(PRONUNCIATION_CHALLENGES[currentIndex].options[PRONUNCIATION_CHALLENGES[currentIndex].answerIndex])}
              className={`h-16 w-16 mx-auto rounded-full bg-orange-500 hover:bg-orange-600 transition-all flex items-center justify-center text-white shadow-md cursor-pointer hover:scale-105 active:scale-95 ${isSpeaking ? "animate-ping" : ""}`}
            >
              <Volume2 className="h-7 w-7" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {PRONUNCIATION_CHALLENGES[currentIndex].options.map((opt, oIdx) => {
              let optStyle = "bg-white border-slate-200 text-slate-800 hover:bg-slate-50";
              if (isEvaluated) {
                const isRight = oIdx === PRONUNCIATION_CHALLENGES[currentIndex].answerIndex;
                if (isRight) {
                  optStyle = "bg-green-100 border-green-400 text-green-950 font-bold";
                } else if (selectedOption === oIdx) {
                  optStyle = "bg-red-100 border-red-400 text-red-950";
                } else {
                  optStyle = "bg-slate-50 border-slate-100 text-slate-400 opacity-60";
                }
              }

              return (
                <button 
                  key={oIdx}
                  onClick={() => solveQuestion(oIdx, PRONUNCIATION_CHALLENGES[currentIndex].answerIndex)}
                  disabled={isEvaluated}
                  className={`p-4 rounded-xl border text-center text-xs font-bold tracking-tight transition-all font-mono ${optStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {isEvaluated && (
            <div className="bg-slate-50 p-4 border rounded-xl border-slate-200 shadow-inner mt-4">
              <h4 className="text-xs font-bold text-slate-600">التفسير والتعليق:</h4>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                الكلمة التي تم لفظها بصوت المتحدث الصوتي هي <strong className="font-mono text-xs">{PRONUNCIATION_CHALLENGES[currentIndex].options[PRONUNCIATION_CHALLENGES[currentIndex].answerIndex]}</strong>.
              </p>

              <button 
                onClick={() => {
                  if (currentIndex + 2 < PRONUNCIATION_CHALLENGES.length) {
                    setCurrentIndex(prev => prev + 1);
                    setIsEvaluated(false);
                    setSelectedOption(null);
                  } else {
                    setActiveActivity(null);
                  }
                }}
                className="mt-4 w-full py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs"
              >
                تحدي صوتي آخر
              </button>
            </div>
          )}
        </div>
      )}

      {/* ACTIVITY 4: Pronunciation Race */}
      {activeActivity === "race" && (
        <div className="max-w-md mx-auto px-4 mt-6">
          <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-xl overflow-hidden mb-6">
            <div className="bg-red-600 text-white font-bold text-xs px-4 py-2 flex justify-between items-center relative overflow-hidden">
              <span className="flex items-center gap-1.5 font-sans">
                <Timer className="h-4.5 w-4.5 animate-spin" />
                سباق اللفظ فائق السرعة!
              </span>
              <span className="font-mono font-bold text-yellow-300 rounded-full bg-black/30 px-2 py-0.5">{raceTimer}ث</span>
            </div>

            <div className="p-5 space-y-4">
              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-md text-red-200">موضوع الصوت: {PRONUNCIATION_CHALLENGES[currentIndex].sound}</span>
              <h3 className="text-sm font-bold leading-relaxed block text-right font-sans">
                {PRONUNCIATION_CHALLENGES[currentIndex].instructionAr}
              </h3>

              <div className="relative w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-4">
                <div 
                  className="h-full bg-red-500 rounded-full transition-all"
                  style={{ width: `${(raceTimer / 15) * 100}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {PRONUNCIATION_CHALLENGES[currentIndex].options.map((opt, oIdx) => {
                  let btnState = "bg-slate-800/50 border-white/10 text-white";
                  if (isEvaluated) {
                    const isRight = oIdx === PRONUNCIATION_CHALLENGES[currentIndex].answerIndex;
                    if (isRight) {
                      btnState = "bg-green-600 border-green-500 text-white font-bold";
                    } else if (selectedOption === oIdx) {
                      btnState = "bg-red-600 border-red-500 text-white";
                    } else {
                      btnState = "bg-slate-800/10 border-white/5 opacity-40 text-slate-200";
                    }
                  }

                  return (
                    <button 
                      key={oIdx}
                      onClick={() => {
                        solveQuestion(oIdx, PRONUNCIATION_CHALLENGES[currentIndex].answerIndex);
                        playWordAudio(opt);
                      }}
                      disabled={isEvaluated}
                      className={`p-4 rounded-xl border text-center text-xs font-bold ${btnState}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isEvaluated && (
                <div className="text-center pt-3 border-t border-white/10 space-y-3">
                  <h4 className="text-xs font-bold text-slate-300">
                    {selectedOption === -1 ? "انتهى الوقت للأسف! ⏱️" : isCorrect ? "تسديد فانتستك وسريع! 🚀" : "محاولة خاطئة!"}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    الصواب في {PRONUNCIATION_CHALLENGES[currentIndex].options[PRONUNCIATION_CHALLENGES[currentIndex].answerIndex]}.
                  </p>

                  <button 
                    onClick={() => {
                      if (currentIndex + 1 < PRONUNCIATION_CHALLENGES.length) {
                        setCurrentIndex(prev => prev + 1);
                        setIsEvaluated(false);
                        setSelectedOption(null);
                        setRaceTimer(15);
                      } else {
                        setActiveActivity(null);
                        setRaceActive(false);
                      }
                    }}
                    className="w-full py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs"
                  >
                    التالي
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ACTIVITY 5: Sound Hunter */}
      {activeActivity === "hunter" && (
        <div className="max-w-md mx-auto px-4 mt-6">
          <div className="bg-white rounded-2xl p-5 border border-slate-100 text-center mb-4 space-y-3">
            <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md block w-fit mx-auto">صائد الأصوات المستهدفة</span>
            <h3 className="text-sm font-extrabold text-slate-800 leading-relaxed font-sans">
              حدّد أو انقر على <strong className="text-orange-600 font-extrabold">{currentLevel.targetSound}</strong> الصوت في الفونيتكس:
            </h3>
            <p className="text-xs text-slate-500 font-sans">
              {currentLevel.instructionAr}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {currentLevel.grid.map((item, idx) => {
              const isSelected = selectedWordIndexes.includes(idx);
              let clrStyle = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100";
              
              if (hunterEvaluated) {
                if (item.hasSound) {
                  clrStyle = "bg-green-100 border-green-400 text-green-950 font-extrabold";
                } else if (isSelected) {
                  clrStyle = "bg-red-100 border-red-300 text-red-950";
                } else {
                  clrStyle = "bg-slate-50 border-slate-100 text-slate-400 opacity-60";
                }
              } else if (isSelected) {
                clrStyle = "bg-orange-500 border-orange-600 text-white font-bold shadow-md transform scale-102";
              }

              return (
                <button 
                  key={idx}
                  onClick={() => {
                    handleHunterToggleWord(idx);
                    playWordAudio(item.word);
                  }}
                  disabled={hunterEvaluated}
                  className={`p-4 rounded-xl border text-center text-sm font-extrabold tracking-wide transition-all ${clrStyle}`}
                >
                  {item.word}
                </button>
              );
            })}
          </div>

          {!hunterEvaluated && (
            <button 
              onClick={handleHunterCheck}
              disabled={selectedWordIndexes.length === 0}
              className="mt-6 w-full py-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm active:translate-y-0.5 active:shadow-sm transition-all text-center border-b-4 border-orange-700 disabled:opacity-40"
            >
              تأكيد الصيد والنتائج
            </button>
          )}

          {hunterEvaluated && (
            <div className="bg-white p-4 border rounded-xl border-slate-200 shadow-md mt-6 space-y-3">
              <h4 className="text-xs font-bold text-slate-705 text-orange-600">نتائج الصيد:</h4>
              <p className="text-[11px] text-slate-600 leading-relaxed font-sans text-right" dir="rtl">
                الكلمات الصحيحة التي تحتوي على الصوت المطلوب هي: <strong>{currentLevel.grid.filter(i => i.hasSound).map(i => i.word).join(" • ")}</strong>.
              </p>

              <button 
                onClick={() => {
                  if (hunterLevelIndex + 1 < SOUND_HUNTER_LEVELS.length) {
                    setHunterLevelIndex(prev => prev + 1);
                    setSelectedWordIndexes([]);
                    setHunterEvaluated(false);
                  } else {
                    setActiveActivity(null);
                  }
                }}
                className="w-full py-2.5 rounded-lg bg-slate-800 text-white font-bold text-xs"
              >
                {hunterLevelIndex + 1 < SOUND_HUNTER_LEVELS.length ? "المستوى التالي من حاصد الفونيتكس" : "تم الصيد"}
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
