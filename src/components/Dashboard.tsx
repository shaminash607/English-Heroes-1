/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Trophy, Medal, Star, Flame, Award, BookOpen, 
  Volume2, VolumeX, Users, Compass, Sparkles, ChevronRight, Play
} from "lucide-react";
import { UserState, UserRank } from "../types";
import { RANKS_INFO, ACHIEVEMENT_BADGES } from "../data/curriculum";

interface DashboardProps {
  userState: UserState;
  onSelectGrammar: (topicId?: string) => void;
  onSelectPronunciation: () => void;
  onSelectVocabulary: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (value: boolean) => void;
}

export default function Dashboard({
  userState,
  onSelectGrammar,
  onSelectPronunciation,
  onSelectVocabulary,
  soundEnabled,
  setSoundEnabled
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<"map" | "leaderboard" | "achievements">("map");

  // Get current rank information
  const getRankInfo = (xp: number) => {
    let currentRank = RANKS_INFO[0];
    for (const rank of RANKS_INFO) {
      if (xp >= rank.xpRequired) {
        currentRank = rank;
      }
    }
    return currentRank;
  };

  const currentRankInfo = getRankInfo(userState.xp);

  // Compute percentage towards next level (100 XP per level)
  const xpInCurrentLevel = userState.xp % 100;
  const levelProgressPercent = Math.min(100, Math.max(0, xpInCurrentLevel));

  // Determine standard encouragement tag based on XP
  const getEncouragement = () => {
    if (userState.streak >= 5) return "مذهل! لديك مكافأة حماس مستمرة! 5+";
    if (userState.xp === 0) return "مرحباً بك يا بطل! ابدأ رحلتك الآن نحو القمة! 🚀";
    if (userState.xp > 2000) return "رائع جداً! أنت تقترب من رتبة أبطال الإنجليزية! 🌟";
    return "واصل إجاباتك الصحيحة لترقية مستواك وكسب الميداليات! 💪";
  };

  // Bot competitors for Leaderboard
  const getLeaderboard = () => {
    const bots = [
      { name: "منى البرغش", xp: 3200, level: 32, avatar: "👩‍🎓", isUser: false },
      { name: "أحمد الحموي", xp: 2150, level: 22, avatar: "👨‍🎓", isUser: false },
      { name: "رغد الشام", xp: 1420, level: 15, avatar: "👩‍🏫", isUser: false },
      { name: "سامي حلبي", xp: 850, level: 9, avatar: "🧑‍💻", isUser: false },
      { name: "طارق ديركي", xp: 480, level: 5, avatar: "👦", isUser: false },
    ];

    const userEntry = {
      name: "أنت (بطل القواعد)",
      xp: userState.xp,
      level: userState.level,
      avatar: "👑",
      isUser: true
    };

    const combinedList = [...bots, userEntry].sort((a, b) => b.xp - a.xp);
    return combinedList;
  };

  return (
    <div className="w-full flex flex-col min-h-screen bg-slate-55" dir="rtl">
      {/* Top Header Card */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-800 text-white pb-6 pt-5 px-4 shadow-[0_4px_15px_rgba(30,27,75,0.2)] rounded-b-3xl">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🇸🇾</div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight font-sans">مسار البطل</h1>
              <p className="text-xs text-indigo-200">المنهج السوري - التاسع الأساسي</p>
            </div>
          </div>

          <button 
            id="toggle-sound-btn"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all text-white active:scale-95"
            title={soundEnabled ? "كتم الصوت" : "تشغيل الصوت"}
          >
            {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </button>
        </div>

        {/* Hero Level & XP Progression Status */}
        <div className="max-w-md mx-auto mt-5 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-inner">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold bg-yellow-500 text-black px-2 py-0.5 rounded-full font-mono">Lvl {userState.level}</span>
              <span className={`text-xs px-2.5 py-0.5 rounded-md font-bold ${currentRankInfo.badgeBg} ${currentRankInfo.aura}`}>
                {currentRankInfo.nameAr}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-yellow-300">
              <Trophy className="h-4 w-4" />
              <span>{userState.xp} XP</span>
            </div>
          </div>

          {/* Level Progress Bar */}
          <div className="relative w-full h-3.5 bg-black/20 rounded-full overflow-hidden border border-white/5">
            <div 
              id="progress-bar-fill"
              className="h-full bg-gradient-to-r from-yellow-400 to-amber-400 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${levelProgressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-indigo-200 mt-1.5 font-mono">
            <span>{xpInCurrentLevel} XP</span>
            <span>الترقية التالية: {100 - xpInCurrentLevel} XP</span>
          </div>

          {/* Streak & Achievements Counter Row */}
          <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-white/10">
            <div className="flex items-center gap-2 justify-center bg-white/5 rounded-xl py-1.5 px-3">
              <Flame className="h-4.5 w-4.5 text-orange-400 animate-bounce" />
              <div className="text-right">
                <p className="text-[10px] text-indigo-200">الضربات المتتالية</p>
                <p className="text-xs font-bold font-mono">{userState.streak} أيام / إجابات</p>
              </div>
            </div>
            <div className="flex items-center gap-2 justify-center bg-white/5 rounded-xl py-1.5 px-3">
              <Award className="h-4.5 w-4.5 text-yellow-400" />
              <div className="text-right">
                <p className="text-[10px] text-indigo-200">الأوسمة المغتصبة</p>
                <p className="text-xs font-bold font-mono">
                  {ACHIEVEMENT_BADGES.filter(badge => userState.xp > (badge.metric.includes('xp_') ? parseInt(badge.metric.split('_')[1]) : 0)).length} / 6
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Encouraging Banner */}
      <div className="max-w-md w-full mx-auto px-4 mt-4">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-900 flex items-center gap-3 shadow-sm">
          <Sparkles className="h-5 w-5 text-amber-500 flex-shrink-0" />
          <p className="font-semibold">{getEncouragement()}</p>
        </div>
      </div>

      {/* Main Mode Launch Buttons */}
      <div className="max-w-md w-full mx-auto px-4 mt-5 grid grid-cols-3 gap-3">
        <button 
          id="btn-grammar"
          onClick={() => onSelectGrammar()}
          className="flex flex-col items-center justify-between p-3.5 rounded-2xl bg-white border-b-4 border-emerald-500 shadow-md hover:scale-105 active:scale-95 transition-all text-center group"
        >
          <div className="p-3 rounded-full bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100 transition-colors">
            <BookOpen className="h-7 w-7" />
          </div>
          <span className="text-sm font-bold text-slate-800 mt-2">بطل القواعد</span>
          <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded-full mt-1">12 موضوعاً</span>
        </button>

        <button 
          id="btn-pronunciation"
          onClick={onSelectPronunciation}
          className="flex flex-col items-center justify-between p-3.5 rounded-2xl bg-white border-b-4 border-orange-500 shadow-md hover:scale-105 active:scale-95 transition-all text-center group"
        >
          <div className="p-3 rounded-full bg-orange-50 text-orange-600 group-hover:bg-orange-100 transition-colors">
            <Volume2 className="h-7 w-7" />
          </div>
          <span className="text-sm font-bold text-slate-800 mt-2">بارع اللفظ</span>
          <span className="text-[10px] text-orange-600 font-semibold bg-orange-50 px-1.5 py-0.5 rounded-full mt-1">9 أصوات مستهدفة</span>
        </button>

        <button 
          id="btn-vocabulary"
          onClick={onSelectVocabulary}
          className="flex flex-col items-center justify-between p-3.5 rounded-2xl bg-white border-b-4 border-blue-500 shadow-md hover:scale-105 active:scale-95 transition-all text-center group"
        >
          <div className="p-3 rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
            <Award className="h-7 w-7" />
          </div>
          <span className="text-sm font-bold text-slate-800 mt-2">اختبار المفردات</span>
          <span className="text-[10px] text-blue-600 font-semibold bg-blue-50 px-1.5 py-0.5 rounded-full mt-1">12 وحدة دراسية</span>
        </button>
      </div>

      {/* Tabs Navigation */}
      <div className="max-w-md w-full mx-auto px-4 mt-6">
        <div className="flex border-b border-slate-200 bg-white rounded-t-xl overflow-hidden shadow-sm">
          <button 
            id="tab-map"
            onClick={() => setActiveTab("map")}
            className={`flex-1 py-3 text-center text-sm font-bold transition-all border-b-3 flex items-center justify-center gap-1.5 ${activeTab === "map" ? "border-indigo-600 text-indigo-700 bg-indigo-50/50" : "border-transparent text-slate-500 hover:text-slate-800"}`}
          >
            <Compass className="h-4 w-4" />
            خريطة الوحدات
          </button>
          <button 
            id="tab-leaderboard"
            onClick={() => setActiveTab("leaderboard")}
            className={`flex-1 py-3 text-center text-sm font-bold transition-all border-b-3 flex items-center justify-center gap-1.5 ${activeTab === "leaderboard" ? "border-indigo-600 text-indigo-700 bg-indigo-50/50" : "border-transparent text-slate-500 hover:text-slate-800"}`}
          >
            <Users className="h-4 w-4" />
            لوحة الشرف
          </button>
          <button 
            id="tab-achievements"
            onClick={() => setActiveTab("achievements")}
            className={`flex-1 py-3 text-center text-sm font-bold transition-all border-b-3 flex items-center justify-center gap-1.5 ${activeTab === "achievements" ? "border-indigo-600 text-indigo-700 bg-indigo-50/50" : "border-transparent text-slate-500 hover:text-slate-800"}`}
          >
            <Medal className="h-4 w-4" />
            أوسمتي
          </button>
        </div>
      </div>

      {/* Dynamic Content Body */}
      <div className="max-w-md w-full mx-auto px-4 pb-12 flex-1">
        <div className="bg-white rounded-b-xl shadow-md border-x border-b border-slate-100 p-4 min-h-[300px]">
          
          {/* MAP TAB - Show curriculum roadmap units */}
          {activeTab === "map" && (
            <div className="space-y-4">
              <h2 className="text-base font-extrabold text-slate-800 mb-2 flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500 fill-yellow-500 animate-pulse" />
                المسيرة التعليمية
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                تنقسم الخريطة إلى 12 وحدة تعليمية تفاعلية. اضغط على أي وحدة للبدء في حل القواعد والمفردات واللفظ لتلك الوحدة!
              </p>

              {/* Grid of units */}
              <div className="space-y-3">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((unitNum) => {
                  // Determine topics or vocabulary belonging to this unit
                  const unitTitleAr = [
                    "التفاهم والعمل المشترك", // 1
                    "مبادرات ومساعدة المكفوفين", // 2
                    "حقائق ونبوءات المستقبل", // 3
                    "التنمية ومشاريع البيئة", // 4
                    "مواجهة الصعوبات الطرقية", // 5
                    "خفايا العبقرية والتفوق", // 6
                    "مغامرات البحار والنجاة", // 7
                    "العلاج الجراحي والمعجزات", // 8
                    "تصفيق حار ومساعدة الأيتام", // 9
                    "خزائن الكنوز والمجوهرات", // 10
                    "حضارات وعالم من المتطوعين", // 11
                    "لغة الجسد والأوامر الفكرية" // 12
                  ][unitNum - 1];

                  return (
                    <div 
                      key={unitNum}
                      id={`unit-card-${unitNum}`}
                      className="border border-slate-100 rounded-xl p-3.5 hover:border-indigo-300 transition-all flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-extrabold text-sm border-2 border-indigo-200">
                          {unitNum}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-800">الوحدة {unitNum}: {unitTitleAr}</h3>
                          <p className="text-[11px] text-slate-500">مفردات Textbook + Workbook • قواعد وبناء جمل</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => onSelectGrammar()}
                        className="h-8 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1 shadow-sm active:scale-95 transition-all"
                      >
                        دخول
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* LEADERBOARD TAB - Syrian student bots */}
          {activeTab === "leaderboard" && (
            <div className="space-y-4">
              <div className="text-center py-2">
                <Trophy className="h-12 w-12 text-yellow-500 mx-auto fill-yellow-500 animate-bounce" />
                <h2 className="text-md font-extrabold text-slate-800 mt-2">قائمة طلاب سوريا المتفوقين</h2>
                <p className="text-xs text-slate-500">لوحة شرف افتراضية لتحفيز المنافسة (Brevet 2026)</p>
              </div>

              <div className="space-y-2 mt-4">
                {getLeaderboard().map((player, index) => {
                  const isGold = index === 0;
                  const isSilver = index === 1;
                  const isBronze = index === 2;

                  return (
                    <div 
                      key={index}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all ${player.isUser ? "bg-indigo-50 border-indigo-300 shadow-sm" : "bg-white border-slate-100"}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-6 text-center text-sm font-extrabold font-mono ${isGold ? "text-yellow-600" : isSilver ? "text-slate-400" : isBronze ? "text-amber-700" : "text-slate-400"}`}>
                          {index + 1}
                        </span>
                        <span className="text-2xl">{player.avatar}</span>
                        <div>
                          <span className={`text-sm font-bold block ${player.isUser ? "text-indigo-900" : "text-slate-800"}`}>
                            {player.name}
                          </span>
                          <span className="text-[10px] text-slate-400 block font-mono">مستوى {player.level}</span>
                        </div>
                      </div>

                      <div className="text-left font-mono text-xs font-bold text-slate-600">
                        {player.xp} XP
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ACHIEVEMENTS TAB - Shows trophies and unlocked statuses */}
          {activeTab === "achievements" && (
            <div className="space-y-4">
              <h2 className="text-base font-extrabold text-slate-800 mb-2 flex items-center gap-2">
                <Medal className="h-5 w-5 text-indigo-600" />
                الأوسمة والميداليات المحققة
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                كلما قمت بحل المزيد من الكلمات والتدريبات، قمت بإلغاء قفل الميداليات التالية:
              </p>

              <div className="grid grid-cols-1 gap-3">
                {ACHIEVEMENT_BADGES.map((badge) => {
                  // Figure out if unlocked
                  let isUnlocked = false;
                  if (badge.metric.startsWith("xp_")) {
                    const reqXp = parseInt(badge.metric.split("_")[1]);
                    isUnlocked = userState.xp >= reqXp;
                  } else if (badge.metric.startsWith("streak_")) {
                    isUnlocked = userState.maxStreak >= 5 || userState.streak >= 5;
                  } else if (badge.metric.startsWith("grammar_")) {
                    isUnlocked = userState.xp >= 1500; // mapped to xp
                  } else if (badge.metric.startsWith("boss_")) {
                    isUnlocked = userState.xp >= 500; // bot unlocks
                  } else {
                    isUnlocked = userState.xp >= 1000;
                  }

                  return (
                    <div 
                      key={badge.id}
                      id={`badge-card-${badge.id}`}
                      className={`flex items-center gap-3.5 p-3.5 border rounded-xl transition-all ${isUnlocked ? "bg-gradient-to-l from-yellow-50/50 to-white border-yellow-200" : "bg-slate-50/50 border-slate-100 opacity-60"}`}
                    >
                      <div className={`h-11 w-11 rounded-full flex items-center justify-center border-2 ${isUnlocked ? "bg-amber-100 text-amber-600 border-yellow-400 shadow-sm" : "bg-slate-100 text-slate-400 border-slate-300"}`}>
                        <Trophy className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <h4 className="text-sm font-bold text-slate-800">{badge.titleAr}</h4>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wide font-sans ${isUnlocked ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-500"}`}>
                            {isUnlocked ? "مكتمل" : "مقفل"}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{badge.descAr}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
