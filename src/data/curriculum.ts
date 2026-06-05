/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GrammarTopic, PronunciationQuestion, VocabWord, AchievementBadge, UserRank, RankInfo } from "../types";

// Rank criteria & metadata
export const RANKS_INFO: RankInfo[] = [
  {
    rank: UserRank.GrammarRookie,
    nameAr: "مبتدئ القواعد",
    nameEn: "Grammar Rookie",
    xpRequired: 0,
    reward: "ألقاب نحوية برونزية + تصاميم برونزية",
    color: "from-amber-600 to-amber-800 text-amber-500",
    badgeBg: "bg-amber-100 border-amber-400 text-amber-800",
    aura: "border border-amber-400"
  },
  {
    rank: UserRank.GrammarExplorer,
    nameAr: "مستكشف القواعد",
    nameEn: "Grammar Explorer",
    xpRequired: 500,
    reward: "ألوان جديدة للخريطة + ألقاب فضية",
    color: "from-slate-400 to-slate-600 text-slate-300",
    badgeBg: "bg-slate-100 border-slate-300 text-slate-800",
    aura: "border-2 border-slate-300 shadow-[0_0_10px_#94a3b8]"
  },
  {
    rank: UserRank.GrammarFighter,
    nameAr: "مقاتل القواعد",
    nameEn: "Grammar Fighter",
    xpRequired: 1500,
    reward: "حزمة أوسمة الأبطال البرونزية + سمة نارية",
    color: "from-orange-500 to-red-600 text-orange-500",
    badgeBg: "bg-orange-100 border-orange-400 text-orange-800",
    aura: "border-2 border-orange-500 shadow-[0_0_15px_#f97316] animate-pulse"
  },
  {
    rank: UserRank.GrammarMaster,
    nameAr: "بارع القواعد",
    nameEn: "Grammar Master",
    xpRequired: 3000,
    reward: "الأوسمة الفضية اللامعة + هالة ذهبية غامضة",
    color: "from-yellow-500 to-amber-600 text-yellow-500",
    badgeBg: "bg-yellow-100 border-yellow-400 text-yellow-800",
    aura: "border-3 border-yellow-400 shadow-[0_0_20px_#facc15]"
  },
  {
    rank: UserRank.EnglishHero,
    nameAr: "بطل الإنجليزية",
    nameEn: "English Hero",
    xpRequired: 5000,
    reward: "قلادة التاج الذهبي + هالة البطل المنيرة",
    color: "from-indigo-500 via-purple-500 to-pink-500 text-indigo-400",
    badgeBg: "bg-indigo-100 border-purple-400 text-indigo-800",
    aura: "border-4 border-indigo-400 shadow-[0_0_30px_#818cf8] glow-rainbow"
  }
];

// 1. Vocabulary list strictly transcribed from Loay Mahmoud Krayyem PDFs
export const VOCABULARY_CURRICULUM: VocabWord[] = [
  // Unit 1
  { word: "committee", meaning: "لجنة", definition: "A group of people chosen to make decisions.", unit: 1, type: "Textbook" },
  { word: "praise", meaning: "يمدح / يثني", definition: "To express approval, love, or admiration for something.", unit: 1, type: "Textbook" },
  { word: "employ", meaning: "يستعمل / يوظف", definition: "To make use of something or hire someone.", unit: 1, type: "Textbook" },
  { word: "outfit", meaning: "زي / ملابس الكلباش", definition: "A set of clothes that you wear together.", unit: 1, type: "Textbook" },
  { word: "struggle", meaning: "صعوبة / كفاح", definition: "Something that is difficult for you to do or achieve.", unit: 1, type: "Textbook" },
  { word: "violence", meaning: "عنف", definition: "The use of physical force to harm someone.", unit: 1, type: "Textbook" },
  { word: "bulk", meaning: "كمية ضخمة / بالجملة", definition: "Goods bought and sold in large quantities or wholesale.", unit: 1, type: "Workbook" },
  { word: "profit", meaning: "ربح / مكسب", definition: "The money that you can make in business or by selling things.", unit: 1, type: "Workbook" },
  { word: "multiply", meaning: "يضاعف / يزيد", definition: "To increase significantly in number or frequency.", unit: 1, type: "Workbook" },
  { word: "cart", meaning: "عربة يجرها حصان", definition: "A vehicle with two or four wheels that is pulled by a horse.", unit: 1, type: "Workbook" },
  { word: "fleet", meaning: "أسطول سفن أو سيارات", definition: "A group of ships, trucks, or buses traveling together.", unit: 1, type: "Workbook" },
  { word: "former", meaning: "سابق / ماضي", definition: "Belonging to a past time; previous.", unit: 1, type: "Workbook" },

  // Unit 2
  { word: "initiative", meaning: "مبادرة", definition: "A new plan for dealing with a particular problem.", unit: 2, type: "Textbook" },
  { word: "visually impaired", meaning: "ضعيف البصر / كفيف", definition: "People with visual sight difficulties.", unit: 2, type: "Textbook" },
  { word: "reference", meaning: "مرجع", definition: "A source of information like books or articles.", unit: 2, type: "Textbook" },
  { word: "curriculum", meaning: "منهج دراسي", definition: "The subjects that are taught by a school, college or university syllabus.", unit: 2, type: "Textbook" },
  { word: "provide", meaning: "يزود / يقدم", definition: "To give somebody something that they need or to supply it.", unit: 2, type: "Textbook" },
  { word: "announce", meaning: "يعلن", definition: "To tell people something officially and publicly.", unit: 2, type: "Textbook" },
  { word: "absolutely", meaning: "كلياً / تماماً", definition: "Completely true or without certain exceptions.", unit: 2, type: "Textbook" },
  { word: "Braille", meaning: "طريقة برايل للمكفوفين", definition: "A system of printing for blind people with raised dots.", unit: 2, type: "Textbook" },
  { word: "pay forward", meaning: "يدفع مقدماً", definition: "To pay in advance for a future benefit.", unit: 2, type: "Workbook" },
  { word: "plumber", meaning: "سمكري / سباك", definition: "A person whose job is to repair water pipes and bathrooms.", unit: 2, type: "Workbook" },
  { word: "suspended", meaning: "معلق", definition: "Stopped or put on hold for a brief while.", unit: 2, type: "Workbook" },

  // Unit 3
  { word: "futurologist", meaning: "عالم المستقبل", definition: "Someone who forecasts the future based on existing conditions.", unit: 3, type: "Textbook" },
  { word: "predict", meaning: "يتنبأ", definition: "To say that something will happen in the future.", unit: 3, type: "Textbook" },
  { word: "aspects", meaning: "أوجه / جوانب", definition: "Features or characteristics of a situation or plan.", unit: 3, type: "Textbook" },
  { word: "replace", meaning: "يستبدل / يحل محل", definition: "To take the place of something or someone else.", unit: 3, type: "Textbook" },
  { word: "improve", meaning: "يحسن", definition: "To make something or a situation better than before.", unit: 3, type: "Textbook" },
  { word: "crops", meaning: "محاصيل زراعية", definition: "Plants grown by farmers as food or trade products.", unit: 3, type: "Textbook" },
  { word: "settlement", meaning: "مستوطنة / مكان سكن", definition: "A new place to live and establish a home.", unit: 3, type: "Workbook" },
  { word: "rocket", meaning: "صاروخ فضائي", definition: "A vehicle used for traveling or carrying astronauts into space.", unit: 3, type: "Workbook" },
  { word: "gigantic", meaning: "عملاق / كببر جداً", definition: "Extraordinarily large; huge or massive.", unit: 3, type: "Workbook" },

  // Unit 4
  { word: "efficient", meaning: "كفؤ / فعال", definition: "Working well without wasting time, cost, or energy.", unit: 4, type: "Textbook" },
  { word: "allow", meaning: "يسمح", definition: "To let someone do something; permit.", unit: 4, type: "Textbook" },
  { word: "delivery", meaning: "توصيل / جلب البضائع", definition: "The act of bringing goods, letters etc. to a person or place.", unit: 4, type: "Textbook" },
  { word: "insurance", meaning: "تأمين", definition: "Financial protection against future financial loss or accident.", unit: 4, type: "Textbook" },
  { word: "fine", meaning: "غرامة مالية عقابية", definition: "Money that you have to pay as a punishment.", unit: 4, type: "Textbook" },
  { word: "official", meaning: "مسؤول / موظف رسمي", definition: "A worker who holds an office or holds formal authority.", unit: 4, type: "Textbook" },
  { word: "ecological", meaning: "بيئي", definition: "Interested in preserving and mapping the natural environment.", unit: 4, type: "Workbook" },
  { word: "assume", meaning: "يفترض", definition: "To think that something is true without absolute proof.", unit: 4, type: "Workbook" },
  { word: "sustainability", meaning: "استدامة", definition: "The ability of continuing without causing environmental damage.", unit: 4, type: "Workbook" },

  // Unit 5
  { word: "stick", meaning: "يلتزم بـ / يستمر حازماً", definition: "To continue doing something in a determined way.", unit: 5, type: "Textbook" },
  { word: "ascertain", meaning: "يتحقق / يتأكد", definition: "To find out or make certain about something.", unit: 5, type: "Textbook" },
  { word: "beneficial", meaning: "مفيد / ذو نفع", definition: "Having a good, positive, or helpful effect.", unit: 5, type: "Textbook" },
  { word: "potholes", meaning: "حفر في الشارع", definition: "Minor road difficulties or holes in pavement.", unit: 5, type: "Textbook" },
  { word: "map out", meaning: "يخطط / يحدد بدقة", definition: "To plan carefully how something major will happen.", unit: 5, type: "Textbook" },
  { word: "alternative", meaning: "حل بديل", definition: "Something that can be used instead of something else.", unit: 5, type: "Textbook" },
  { word: "option", meaning: "خيار", definition: "A choice you can make in a particular situation.", unit: 5, type: "Workbook" },
  { word: "impatient", meaning: "قليل الصبر / ضجر", definition: "Annoyed because of delays, or because of mistakes.", unit: 5, type: "Workbook" },

  // Unit 6
  { word: "pretend", meaning: "يتظاهر / يدعي", definition: "Behave in a way to make people believe something is true.", unit: 6, type: "Textbook" },
  { word: "genius", meaning: "عبقري", definition: "Someone who is unusually intelligent or very smart.", unit: 6, type: "Textbook" },
  { word: "frustrate", meaning: "يحبط / يزعج", definition: "To make somebody feel annoyed or disappointed.", unit: 6, type: "Textbook" },
  { word: "quit", meaning: "يتوقف عن / يستقيل", definition: "To stop doing something or leave a job.", unit: 6, type: "Textbook" },
  { word: "enrol", meaning: "يلتحق بدورة أو جامعة", definition: "To arrange to join a school, university or educational course.", unit: 6, type: "Workbook" },
  { word: "garner", meaning: "يجمع / يحصل على معلومات", definition: "To take or collect something, especially core information.", unit: 6, type: "Workbook" },
  { word: "accomplishment", meaning: "إنجاز ناجح", definition: "Something successful that is achieved after hard work.", unit: 6, type: "Workbook" },

  // Unit 7
  { word: "iceberg", meaning: "جبل جليدي", definition: "A large mass of ice floating in the sea.", unit: 7, type: "Textbook" },
  { word: "lifeboat", meaning: "قارب نجاة", definition: "A small boat to save people on board if the ship sinks.", unit: 7, type: "Textbook" },
  { word: "survivor", meaning: "ناجي", definition: "A person who continues to live after a dangerous event.", unit: 7, type: "Textbook" },
  { word: "sink", meaning: "يغرق / يغوص", definition: "To go down beneath the surface of water.", unit: 7, type: "Textbook" },
  { word: "haystack", meaning: "كومة قش", definition: "A large pile of grass that has been cut and dried.", unit: 7, type: "Workbook" },
  { word: "to skid", meaning: "ينزلق", definition: "To suddenly move smoothly sideways or forwards in an uncontrolled way.", unit: 7, type: "Workbook" },
  { word: "plummet", meaning: "يهبط / ينحدر بسرعة", definition: "To fall suddenly and quickly from a high level or position.", unit: 7, type: "Workbook" },

  // Unit 8
  { word: "shoot", meaning: "يلتقط صورة", definition: "To take a photograph or cinematic footage of something.", unit: 8, type: "Textbook" },
  { word: "spice up", meaning: "يضفي بهجة أو إثارة", definition: "To add interest or excitement to something static.", unit: 8, type: "Textbook" },
  { word: "incredible", meaning: "لا يصدق / رائع", definition: "Impossible or very difficult to believe.", unit: 8, type: "Textbook" },
  { word: "scaling", meaning: "يتسلق قمة شديدة", definition: "Climbing to the top of something very high and steep.", unit: 8, type: "Textbook" },
  { word: "skyscrapers", meaning: "ناطحات سحاب", definition: "Very tall buildings in a city.", unit: 8, type: "Textbook" },
  { word: "tumour", meaning: "ورم خلايا طبي", definition: "A mass of cells growing inside or on a body causing health problems.", unit: 8, type: "Workbook" },
  { word: "surgeon", meaning: "جراح عمليات", definition: "A doctor who performs specialized clinical operations in a hospital.", unit: 8, type: "Workbook" },

  // Unit 9
  { word: "rejoiced", meaning: "ابتهج / فرح بشدة", definition: "Expressed great happiness about something or celebrated.", unit: 9, type: "Textbook" },
  { word: "challenge", meaning: "تحدي صعبة", definition: "A difficult task that tests somebody's ability and skill.", unit: 9, type: "Textbook" },
  { word: "standing ovation", meaning: "تصفيق حار مع وقوف", definition: "When the audience stands up and claps to show appreciation.", unit: 9, type: "Textbook" },
  { word: "implementing", meaning: "تنفيذ الخطة", definition: "Putting a decision or a plan into practical effect.", unit: 9, type: "Textbook" },
  { word: "orphan", meaning: "يتيم الوالدين", definition: "A child whose parents are both deceased.", unit: 9, type: "Workbook" },
  { word: "welfare", meaning: "رعاية / رفاهية", definition: "The general health, happiness, and safety of a person/group.", unit: 9, type: "Workbook" },

  // Unit 10
  { word: "treasury", meaning: "خزينة / بيت مال", definition: "A secure place where valuable treasure (money, jewellery) is kept.", unit: 10, type: "Workbook" },
  { word: "gems", meaning: "أحجار كريمة / مجوهرات", definition: "Precious structural crystals and cut stones.", unit: 10, type: "Workbook" },
  { word: "attain", meaning: "يتحقق / يقدر على", definition: "To achieve, reach or obtain a specific standard or goal.", unit: 10, type: "Textbook" },
  { word: "applicable", meaning: "قابل للتطبيق", definition: "Relevant or related to a particular situation.", unit: 10, type: "Textbook" },

  // Unit 11
  { word: "wonder", meaning: "يتساءل بفضول", definition: "To think about something curiously or want to know.", unit: 11, type: "Workbook" },
  { word: "civilization", meaning: "حضارة إنسانية", definition: "The culture and way of life of a society in a particular period.", unit: 11, type: "Workbook" },
  { word: "astonishing", meaning: "مدهش للغاية", definition: "Very surprising; extremely difficult to believe.", unit: 11, type: "Workbook" },
  { word: "volunteer", meaning: "متطوع بلا أجر", definition: "A person who does a job without being paid for it.", unit: 11, type: "Textbook" },
  { word: "inspired", meaning: "ملهم / متحمس", definition: "Highly motivated to achieve or build something.", unit: 11, type: "Textbook" },

  // Unit 12
  { word: "signal", meaning: "إشارة / حركة تعبيرية", definition: "An action that shows what someone feels or wants.", unit: 12, type: "Textbook" },
  { word: "convey", meaning: "ينقل مشاعر أو أفكار", definition: "To make ideas, feelings or instructions known to somebody.", unit: 12, type: "Textbook" },
  { word: "anxious", meaning: "قلق / متوتر", definition: "Feeling worried, uneasy, or nervous about something.", unit: 12, type: "Textbook" },
  { word: "deaf", meaning: "أصم غير قادر على السمع", definition: "Physically unable to hear sounds at all.", unit: 12, type: "Textbook" },
  { word: "gesture", meaning: "إيماءة باليد أو الرأس", definition: "A movement of part of your body to express a clear idea.", unit: 12, type: "Workbook" },
  { word: "command", meaning: "أمر / طلب حتمي", definition: "A direct order given authoritatively.", unit: 12, type: "Workbook" }
];

// 2. Grammar curriculum (12 subtopics maps directly to Brevet curriculum)
export const GRAMMAR_CURRICULUM: GrammarTopic[] = [
  {
    id: "present-simple",
    titleAr: "المضارع البسيط",
    titleEn: "Present Simple",
    descAr: "يعبر عن العادات والحقائق الثابتة والمواعيد المجدولة.",
    unit: 1,
    mcq: [
      {
        question: "Salma __________ her teeth every morning.",
        options: ["brush", "brushes", "brushing", "brushed"],
        answer: 1
      },
      {
        question: "The sun __________ in the east.",
        options: ["rise", "rises", "rising", "rose"],
        answer: 1
      },
      {
        question: "They __________ usually go to school by bus.",
        options: ["don't", "doesn't", "aren't", "hasn't"],
        answer: 0
      }
    ],
    fixer: [
      {
        sentence: "He play chess with thirty-two pieces every Friday.",
        words: ["He", "play", "chess", "with", "thirty-two", "pieces"],
        wrongWordIndex: 1,
        wrongWord: "play",
        choices: ["plays", "playing", "played", "is play"],
        correctAnswer: "plays"
      }
    ],
    builder: [
      {
        correctWords: ["They", "study", "for", "exams", "every", "day"],
        options: ["study", "every", "They", "exams", "day", "for"],
        hintAr: "هم يدرسون للامتحانات كل يوم."
      }
    ]
  },
  {
    id: "present-continuous",
    titleAr: "المضارع المستمر",
    titleEn: "Present Continuous",
    descAr: "يعبر عن أحداث تجري الآن في لحظة التحدث.",
    unit: 1,
    mcq: [
      {
        question: "She __________ on the phone right now.",
        options: ["talks", "talk", "is talking", "talked"],
        answer: 2
      },
      {
        question: "What __________ you doing under the table?",
        options: ["is", "are", "did", "do"],
        answer: 1
      }
    ],
    fixer: [
      {
        sentence: "Look! The children is playing in the classroom.",
        words: ["Look!", "The", "children", "is", "playing", "in"],
        wrongWordIndex: 3,
        wrongWord: "is",
        choices: ["are", "am", "be", "was"],
        correctAnswer: "are"
      }
    ],
    builder: [
      {
        correctWords: ["I", "am", "writing", "a", "letter", "now"],
        options: ["writing", "am", "now", "letter", "I", "a"],
        hintAr: "أنا أكتب رسالة الآن."
      }
    ]
  },
  {
    id: "present-perfect",
    titleAr: "المضارع التام",
    titleEn: "Present Perfect",
    descAr: "يعبر عن خبرات الماضي المرتبطة بالحاضر، باستخدام has/have والـ V3.",
    unit: 3,
    mcq: [
      {
        question: "I __________ in this city since last year.",
        options: ["have been", "was", "were", "will be"],
        answer: 0
      },
      {
        question: "We have known her __________ two months.",
        options: ["just", "yet", "since", "for"],
        answer: 3
      },
      {
        question: "I am not hungry. I __________ just eaten.",
        options: ["eat", "have", "was", "will"],
        answer: 1
      }
    ],
    fixer: [
      {
        sentence: "Sami has already visited Damascus twice yesterday.",
        words: ["Sami", "has", "already", "visited", "Damascus", "twice"],
        wrongWordIndex: 1,
        wrongWord: "has",
        choices: ["had", "did", "was", "remove-has (Past Simple only)"],
        correctAnswer: "remove-has (Past Simple only)"
      }
    ],
    builder: [
      {
        correctWords: ["I", "have", "lived", "here", "for", "years"],
        options: ["here", "lived", "years", "I", "for", "have"],
        hintAr: "لقد عشت هنا منذ سنوات."
      }
    ]
  },
  {
    id: "past-simple",
    titleAr: "الماضي البسيط",
    titleEn: "Past Simple",
    descAr: "يستخدم للتعبير عن أحداث بدأت وانتهت في الماضي في وقت محدد.",
    unit: 2,
    mcq: [
      {
        question: "I __________ a new car two months ago.",
        options: ["bought", "had bought", "buy", "will buy"],
        answer: 0
      },
      {
        question: "Did you __________ Angela yesterday?",
        options: ["meet", "met", "meeting", "meets"],
        answer: 0
      }
    ],
    fixer: [
      {
        sentence: "She didn't wrote the homework last night.",
        words: ["She", "didn't", "wrote", "the", "homework", "last"],
        wrongWordIndex: 2,
        wrongWord: "wrote",
        choices: ["write", "writes", "written", "writing"],
        correctAnswer: "write"
      }
    ],
    builder: [
      {
        correctWords: ["We", "visited", "Aleppo", "last", "summer", "holiday"],
        options: ["summer", "visited", "holiday", "Aleppo", "We", "last"],
        hintAr: "زرنا حلب في عطلة الصيف الماضي."
      }
    ]
  },
  {
    id: "past-continuous",
    titleAr: "الماضي المستمر",
    titleEn: "Past Continuous",
    descAr: "أحداث كانت مستمرة في الماضي عندما قاطعها حدث آخر (Past Simple).",
    unit: 4,
    mcq: [
      {
        question: "While I was having breakfast, the phone suddenly __________.",
        options: ["rings", "rang", "was ringing", "is ringing"],
        answer: 1
      },
      {
        question: "I __________ sleeping when you came home last night.",
        options: ["wasn't", "didn't", "haven't", "won't"],
        answer: 0
      }
    ],
    fixer: [
      {
        sentence: "They was studying algebra when the power went out.",
        words: ["They", "was", "studying", "algebra", "when", "the"],
        wrongWordIndex: 1,
        wrongWord: "was",
        choices: ["were", "are", "been", "is"],
        correctAnswer: "were"
      }
    ],
    builder: [
      {
        correctWords: ["What", "were", "you", "doing", "at", "ten"],
        options: ["doing", "you", "were", "at", "ten", "What"],
        hintAr: "ماذا كنت تفعل في الساعة العاشرة؟"
      }
    ]
  },
  {
    id: "future-will",
    titleAr: "المستقبل البسيط بـ Will",
    titleEn: "Future Will",
    descAr: "للتوقعات بدون دليل، والقرارات السريعة، والوعود والأمل.",
    unit: 3,
    mcq: [
      {
        question: "I think Brazil __________ the next World Cup.",
        options: ["will win", "would win", "are going to win", "win"],
        answer: 0
      },
      {
        question: "We will __________ married by 2030.",
        options: ["get", "gets", "getting", "got"],
        answer: 0
      }
    ],
    fixer: [
      {
        sentence: "By the end of this century, people will living in space.",
        words: ["By", "the", "end", "century", "will", "living"],
        wrongWordIndex: 5,
        wrongWord: "living",
        choices: ["be living", "live", "lived", "lives"],
        correctAnswer: "live"
      }
    ],
    builder: [
      {
        correctWords: ["I", "will", "help", "you", "with", "this"],
        options: ["help", "with", "will", "I", "this", "you"],
        hintAr: "سأساعدك في هذا الأمر."
      }
    ]
  },
  {
    id: "future-going-to",
    titleAr: "المستقبل بـ Going To",
    titleEn: "Future Going To",
    descAr: "للنوايا والمخططات المسبقة، والتوقعات القائمة على دليل ملموس.",
    unit: 4,
    mcq: [
      {
        question: "I __________ Aleppo next week with my family. (We booked the tickets).",
        options: ["will visit", "visit", "am going to visit", "have visited"],
        answer: 2
      },
      {
        question: "Look at those dark clouds! It __________ rain.",
        options: ["is going to", "will", "shall", "would"],
        answer: 0
      }
    ],
    fixer: [
      {
        sentence: "He is go to buy some property as an investment.",
        words: ["He", "is", "go", "to", "buy", "some"],
        wrongWordIndex: 2,
        wrongWord: "go",
        choices: ["going", "goes", "gone", "will go"],
        correctAnswer: "going"
      }
    ],
    builder: [
      {
        correctWords: ["They", "are", "going", "to", "start", "soon"],
        options: ["start", "going", "They", "soon", "to", "are"],
        hintAr: "هم ينوون البدء قريباً."
      }
    ]
  },
  {
    id: "passive-voice",
    titleAr: "المبني للمجهول",
    titleEn: "Passive Voice",
    descAr: "يركز على الفعل والمفعول به بدلاً من الفاعل. يصاغ بـ Be + V3.",
    unit: 5,
    mcq: [
      {
        question: "The email __________ by Salma yesterday.",
        options: ["sent", "was sent", "sends", "is sending"],
        answer: 1
      },
      {
        question: "A lot of coffee __________ in Brazil.",
        options: ["is grown", "grown", "grew", "is growing"],
        answer: 0
      },
      {
        question: "The passive voice rule __________ by the teacher today.",
        options: ["is explaining", "is being explained", "explains", "explained"],
        answer: 1
      }
    ],
    fixer: [
      {
        sentence: "The window was broke by the blast of the violence.",
        words: ["The", "window", "was", "broke", "by", "the"],
        wrongWordIndex: 3,
        wrongWord: "broke",
        choices: ["broken", "break", "breaking", "breaks"],
        correctAnswer: "broken"
      }
    ],
    builder: [
      {
        correctWords: ["This", "car", "was", "made", "in", "Japan"],
        options: ["made", "was", "This", "Japan", "car", "in"],
        hintAr: "هذه السيارة صُنعت في اليابان."
      }
    ]
  },
  {
    id: "reported-speech",
    titleAr: "الكلام المنقول",
    titleEn: "Reported Speech",
    descAr: "نقل كلام شخص آخر مع إرجاع الأزمنة خطوة للماضي وتعديل الضمائر والظروف.",
    unit: 9,
    mcq: [
      {
        question: "\"Do you live here?\" He asked her if she lived __________.",
        options: ["there", "here", "that", "these"],
        answer: 0
      },
      {
        question: "\"Did you meet Angela yesterday?\" He asked me if I had met Angela __________.",
        options: ["yesterday", "the following day", "the day before", "that day"],
        answer: 2
      },
      {
        question: "\"Are you going to the theatre?\" He asked __________ we were going to the theatre.",
        options: ["where", "what", "whether", "when"],
        answer: 2
      }
    ],
    fixer: [
      {
        sentence: "She said me that she was excited about the picnic.",
        words: ["She", "said", "me", "that", "she", "was"],
        wrongWordIndex: 1,
        wrongWord: "said",
        choices: ["told", "asked", "replied", "inquired"],
        correctAnswer: "told"
      }
    ],
    builder: [
      {
        correctWords: ["He", "asked", "me", "what", "my", "name", "was"],
        options: ["my", "name", "asked", "was", "me", "He", "what"],
        hintAr: "هو سألني ما كان اسمي."
      }
    ]
  },
  {
    id: "relative-clauses",
    titleAr: "ضمائر الوصل",
    titleEn: "Relative Clauses",
    descAr: "ربط الجمل باستخدام (who للعاقل، which لغير العاقل، whose للملكية، where للمكان).",
    unit: 10,
    mcq: [
      {
        question: "Damascus is a city __________ buildings are very old.",
        options: ["where", "which", "whose", "who"],
        answer: 2
      },
      {
        question: "I want to visit the island __________ my teacher lives.",
        options: ["whose", "who", "whom", "where"],
        answer: 3
      },
      {
        question: "Do you know that boy __________ I talked to?",
        options: ["whose", "who", "whom", "when"],
        answer: 2
      }
    ],
    fixer: [
      {
        sentence: "This is the plumber which repaired our water pipes.",
        words: ["This", "is", "the", "plumber", "which", "repaired"],
        wrongWordIndex: 4,
        wrongWord: "which",
        choices: ["who", "whose", "where", "whom"],
        correctAnswer: "who"
      }
    ],
    builder: [
      {
        correctWords: ["The", "gems", "which", "I", "found", "were", "precious"],
        options: ["were", "found", "The", "gems", "precious", "which", "I"],
        hintAr: "المجوهرات التي وجدتها كانت ثمينة."
      }
    ]
  },
  {
    id: "wishes",
    titleAr: "التمني (Wishes)",
    titleEn: "Wishes",
    descAr: "للتعبير عن رغبات في الحاضر مستحيلة الحدوث (Wish + Past Simple).",
    unit: 11,
    mcq: [
      {
        question: "I wake up so late every morning. I wish I __________ earlier.",
        options: ["didn't wake up", "wake up", "woke up", "wokes"],
        answer: 2
      },
      {
        question: "I wish the prices __________ so high.",
        options: ["were", "was", "weren't", "are"],
        answer: 2
      },
      {
        question: "Our streets are very dirty. I wish they __________ cleaner.",
        options: ["dirty", "were", "are", "been"],
        answer: 1
      }
    ],
    fixer: [
      {
        sentence: "She wishes she doesn't take the early train yesterday.",
        words: ["She", "wishes", "she", "doesn't", "take", "the"],
        wrongWordIndex: 3,
        wrongWord: "doesn't",
        choices: ["hadn't", "didn't", "hasn't", "won't"],
        correctAnswer: "hadn't"
      }
    ],
    builder: [
      {
        correctWords: ["I", "wish", "I", "were", "a", "genius"],
        options: ["wish", "were", "a", "genius", "I", "I"],
        hintAr: "أتمنى لو كنت عبقرياً."
      }
    ]
  },
  {
    id: "question-tags",
    titleAr: "الأسئلة الذيلية",
    titleEn: "Question Tags",
    descAr: "تأكيد المعلومة بسؤال قصير في نهاية الجملة. مثبت مع منفي وعكسه.",
    unit: 12,
    mcq: [
      {
        question: "You like pizza, __________?",
        options: ["do you", "aren't you", "don't you", "have you"],
        answer: 2
      },
      {
        question: "Let us make some tea, __________?",
        options: ["do we", "don't we", "shall we", "wouldn't we"],
        answer: 2
      }
    ],
    fixer: [
      {
        sentence: "He is very interested in music, doesn't he?",
        words: ["He", "is", "very", "interested", "doesn't", "he?"],
        wrongWordIndex: 4,
        wrongWord: "doesn't",
        choices: ["isn't", "hasn't", "aren't", "wasn't"],
        correctAnswer: "isn't"
      }
    ],
    builder: [
      {
        correctWords: ["They", "will", "come", "won't", "they"],
        options: ["come", "will", "They", "they", "won't"],
        hintAr: "سوف يأتون، أليس كذلك؟"
      }
    ]
  }
];

// 3. Pronunciation Master target questions & challenges directly from page 5 PDF
export const PRONUNCIATION_CHALLENGES: PronunciationQuestion[] = [
  {
    id: "pdf-q1",
    sound: "/u/",
    instructionAr: "اختر الكلمة التي تحتوي على صوت الضمة القصير /u/ كما في 'put':",
    instructionEn: "One of these words has the sound /u/ (as in 'put'):",
    questionText: "Which word contains the sound /u/?",
    options: ["but", "summer", "put", "cut"],
    answerIndex: 2,
    explanationAr: "كلمة 'put' تلفظ بالضمة المرققة /u/، بينما 'but', 'summer', 'cut' تحتوي على الفتحة المفخمة /ʌ/.",
    explanationEn: "'put' has the vowel sound /u/. 'but', 'summer', and 'cut' have /ʌ/."
  },
  {
    id: "pdf-q2",
    sound: "/ɔ:/",
    instructionAr: "أي كلمة تحتوي على الصوت الممدود المفخم /ɔ:/ كما في 'horn'؟",
    instructionEn: "The sound /ɔ:/ is referred in the word:",
    questionText: "Identify the word with the /ɔ:/ sound:",
    options: ["horn", "pot", "foot", "hot"],
    answerIndex: 0,
    explanationAr: "كلمة 'horn' تلفظ بالمد الطويل المضموم /ɔ:/، بينما 'pot', 'hot' بالفتحة القصيرة المضمومة /ɒ/، و'foot' بالضمة القصيرة /u/.",
    explanationEn: "'horn' has the long vowel sound /ɔ:/. 'pot' and 'hot' have /ɒ/, and 'foot' has /u/."
  },
  {
    id: "pdf-q3",
    sound: "/ʌ/",
    instructionAr: "ما هو الصوت الصوتي للكلمة 'but'؟",
    instructionEn: "The word (but) has the sound:",
    questionText: "Phonetic sound of 'but':",
    options: ["/ɒ/", "/ʌ/", "/æ/", "/u/"],
    answerIndex: 1,
    explanationAr: "كلمة 'but' تحتوي على الصوت الصوتي المفخم /ʌ/.",
    explanationEn: "The correct phonetic representation for 'but' is /ʌ/."
  },
  {
    id: "pdf-q4",
    sound: "/u:/",
    instructionAr: "الكلمة 'rude' تحتوي على أي من الأصوات التالية؟",
    instructionEn: "The word (rude) has the sound:",
    questionText: "Vowel sound of 'rude':",
    options: ["/ɒ/", "/ʌ/", "/a:/", "/u:/"],
    answerIndex: 3,
    explanationAr: "كلمة 'rude' تنطق بالواو الممدودة الطويلة /u:/.",
    explanationEn: "'rude' contains the long /u:/ sound (" + "as in " + "'blue')."
  },
  {
    id: "pdf-q5",
    sound: "/ei/",
    instructionAr: "كلمتان من هذه الكلمات لهما نفس الصوت الصوتي، اختر الخيار الصحيح:",
    instructionEn: "Two of these words have the SAME vowel sound:",
    questionText: "Which pair or options sound identical?",
    options: ["Day", "would", "weight", "jar"],
    answerIndex: 2, // weight sounds like day (has /ei/ sound)
    explanationAr: "كلمتي 'Day' و 'weight' تنتهيان بنفس الصوت الممدود /ei/.",
    explanationEn: "'Day' and 'weight' share the diphthong sound /ei/."
  },
  {
    id: "pdf-q6",
    sound: "/ʌ/",
    instructionAr: "الصوت الفتحة المفخمة /ʌ/ موجود في أي كلمة؟",
    instructionEn: "The sound /ʌ/ is referred in the word:",
    questionText: "Which word contains the sound /ʌ/?",
    options: ["Butcher", "put", "truck", "soup"],
    answerIndex: 2,
    explanationAr: "كلمة 'truck' تحتوي على الصوت /ʌ/. 'Butcher' و'put' بالضمة /u/، و'soup' بالواو الطويلة /u:/.",
    explanationEn: "'truck' has /ʌ/. 'Butcher' and 'put' have /u/, and 'soup' has /u:/."
  },
  {
    id: "pdf-q7",
    sound: "/e/",
    instructionAr: "الكلمة 'check' تحتوي على الصوت الصوتي المرقق:",
    instructionEn: "The word (check) has the sound:",
    questionText: "Identify the vowel sound in 'check':",
    options: ["/i:/", "/e/", "/ɔ:/", "/ʌ/"],
    answerIndex: 1,
    explanationAr: "كلمة 'check' تحتوي على صوت الهمزة المفتوحة الخفيفة /e/.",
    explanationEn: "'check' is represented phonetically as containing /e/."
  },
  {
    id: "pdf-q8",
    sound: "/æ/",
    instructionAr: "الصوت المرقق المفتوح /æ/ (مثل 'cat') موجود في أي كلمة؟",
    instructionEn: "The sound /æ/ is referred in the word:",
    questionText: "Find the word with the /æ/ sound:",
    options: ["meet", "food", "ant", "palm"],
    answerIndex: 2,
    explanationAr: "كلمة 'ant' تحتوي على صوت الألف المرققة المفتوحة /æ/، بينما 'palm' تحتوي على الألف المفخمة الممدودة /a:/.",
    explanationEn: "'ant' has the open-front flat /æ/ sound."
  },
  {
    id: "pdf-q9",
    sound: "/i:/",
    instructionAr: "إحدى هذه الكلمات لها لفظ صوتي مختلف عن البقية:",
    instructionEn: "One of these words has a DIFFERENT vowel sound:",
    questionText: "Odd-one-out from the following:",
    options: ["evil", "key", "juice", "sheet"],
    answerIndex: 2, // juice is /u:/, others are /i:/
    explanationAr: "كلمة 'juice' تحتوي على الصوت /u:/، بينما بقية الكلمات 'evil', 'key', 'sheet' تحتوي على الياء الممدودة /i:/.",
    explanationEn: "'juice' has the sound /u:/ while all others contain the long vowel sound /i:/."
  },
  {
    id: "pdf-q10",
    sound: "/u:/",
    instructionAr: "الصوت الواو الطويل /u:/ موجود في أي كلمة؟",
    instructionEn: "The sound /u:/ is referred in the word:",
    questionText: "Choose the word with the /u:/ sound:",
    options: ["food", "foot", "would", "pull"],
    answerIndex: 0,
    explanationAr: "كلمة 'food' تحتوي على الواو الطويلة /u:/، بينما 'foot', 'would', 'pull' تحتوي على الضمة المرققة القصيرة /u/.",
    explanationEn: "'food' has /u:/ while the rest contain the short /u/ sound."
  },
  {
    id: "pdf-q11",
    sound: "/ei/",
    instructionAr: "الكلمة 'sail' تحتوي على الصوت الصوتي:",
    instructionEn: "The word (sail) has the sound:",
    options: ["/i:/", "/e/", "/a:/", "/ei/"],
    answerIndex: 3,
    explanationAr: "كلمة 'sail' تحتوي على ثنائي الصوت /ei/ (مثل 'day').",
    explanationEn: "'sail' is pronounced with the diphthong /ei/."
  },
  {
    id: "pdf-q12",
    sound: "/a:/",
    instructionAr: "الكلمة 'palm' تحتوي على الصوت الصوتي المد المفخم:",
    instructionEn: "The word (palm) has the sound:",
    options: ["/i:/", "/e/", "/a:/", "/ei/"],
    answerIndex: 2,
    explanationAr: "كلمة 'palm' (اللام صامتة) تحتوي على صوت الألف المفخمة الطويلة /a:/.",
    explanationEn: "'palm' contains the long open back vowel sound /a:/."
  },
  {
    id: "pdf-q14",
    sound: "/ɔ:/",
    instructionAr: "إحدى هذه الكلمات لها لفظ مختلف:",
    instructionEn: "One of these words has a DIFFERENT vowel sound:",
    options: ["not", "port", "lost", "clock"],
    answerIndex: 1, // port is /ɔ:/, others are /ɒ/
    explanationAr: "كلمة 'port' تنطق بصوت ممدود مفخم /ɔ:/، بينما 'not', 'lost', 'clock' تنطق بصوت القصير /ɒ/.",
    explanationEn: "'port' has a long /ɔ:/ sound, whereas 'not', 'lost', & 'clock' has the short open back /ɒ/."
  },
  {
    id: "pdf-q15",
    sound: "/ɔ:/",
    instructionAr: "إحدى هذه الكلمات لها لفظ مختلف (أمر هام بامتحان البكالوريا والتاسع):",
    instructionEn: "One of these words has a DIFFERENT sound:",
    options: ["Cord", "taught", "shot", "bought"],
    answerIndex: 2, // shot is /ɒ/, others are /ɔ:/
    explanationAr: "كلمة 'shot' لها صوت قصير /ɒ/، بينما الكلمات 'Cord', 'taught', 'bought' لها المد الطويل المضموم /ɔ:/.",
    explanationEn: "'shot' has a short vowel /ɒ/, whereas the others share the long /ɔ:/ sound."
  },
  {
    id: "pdf-q16",
    sound: "/a:/",
    instructionAr: "الصوت الممدود المفخم /a:/ موجود في أي كلمة؟",
    instructionEn: "The sound /a:/ is referred in the word:",
    options: ["Need", "food", "art", "flag"],
    answerIndex: 2,
    explanationAr: "كلمة 'art' تحتوي على الألف المفخمة الممدودة /a:/.",
    explanationEn: "'art' has the /a:/ sound."
  },
  {
    id: "pdf-q17",
    sound: "/i:/",
    instructionAr: "الكلمة 'peace' تحتوي على الصوت الصوتي:",
    instructionEn: "The word (peace) has the sound:",
    options: ["/a:/", "/ei/", "/i:/", "/ɔ:/"],
    answerIndex: 2,
    explanationAr: "كلمة 'peace' تحتوي على الياء الممدودة الصافية /i:/.",
    explanationEn: "'peace' has the long /i:/ sound."
  }
];

// Active Sound Hunter Grids (sound searching game)
export const SOUND_HUNTER_LEVELS = [
  {
    targetSound: "/i:/",
    instructionAr: "اعثر على الكلمات التي تحتوي على صوت الياء الطويلة /i:/ (مثل meet):",
    instructionEn: "Find all words containing the /i:/ sound:",
    grid: [
      { word: "peace", hasSound: true },
      { word: "meet", hasSound: true },
      { word: "head", hasSound: false },
      { word: "team", hasSound: true },
      { word: "bread", hasSound: false },
      { word: "sheet", hasSound: true },
      { word: "key", hasSound: true },
      { word: "tell", hasSound: false }
    ]
  },
  {
    targetSound: "/ʌ/",
    instructionAr: "اعثر على الكلمات التي تحتوي على صوت الفتحة المفخمة /ʌ/ (مثل cut):",
    instructionEn: "Find all words containing the /ʌ/ sound:",
    grid: [
      { word: "but", hasSound: true },
      { word: "put", hasSound: false },
      { word: "mud", hasSound: true },
      { word: "sun", hasSound: true },
      { word: "trouble", hasSound: true },
      { word: "truck", hasSound: true },
      { word: "foot", hasSound: false },
      { word: "butcher", hasSound: false }
    ]
  },
  {
    targetSound: "/a:/",
    instructionAr: "اعثر على الكلمات التي تحتوي على الألف الطويلة المفخمة /a:/ (مثل art):",
    instructionEn: "Find all words containing the /a:/ sound:",
    grid: [
      { word: "palm", hasSound: true },
      { word: "art", hasSound: true },
      { word: "flag", hasSound: false },
      { word: "father", hasSound: true },
      { word: "glad", hasSound: false },
      { word: "bath", hasSound: true },
      { word: "ant", hasSound: false },
      { word: "car", hasSound: true }
    ]
  }
];

// 4. Achievement Badges List with rewarding constraints
export const ACHIEVEMENT_BADGES: AchievementBadge[] = [
  {
    id: "rookie_start",
    titleAr: "الرحلة تبدأ",
    titleEn: "Journey Begins",
    descAr: "الحصول على أول 50 نقطة خبرة (XP).",
    descEn: "Earn your first 50 XP points.",
    icon: "Milestone",
    metric: "xp_50"
  },
  {
    id: "streak_super",
    titleAr: "شعلة الحماس",
    titleEn: "Streak Spout",
    descAr: "الإجابة على 5 أسئلة صحيحة متتالية.",
    descEn: "Get 5 correct answers in a row.",
    icon: "Flame",
    metric: "streak_5"
  },
  {
    id: "grammar_conqueror",
    titleAr: "قاهر القواعد",
    titleEn: "Grammar Conqueror",
    descAr: "إكمال 3 مواضيع مختلفة في بطل القواعد.",
    descEn: "Complete 3 different Grammar modules.",
    icon: "BookCheck",
    metric: "grammar_3"
  },
  {
    id: "boss_slayer",
    titleAr: "صائد الوحوش",
    titleEn: "Monster Slayer",
    descAr: "الفوز بأول معركة وحش (Boss Battle) نحوية.",
    descEn: "Defeat a level Boss Battle challenge.",
    icon: "ShieldAlert",
    metric: "boss_1"
  },
  {
    id: "sound_expert",
    titleAr: "خبير الصوتيات",
    titleEn: "Phonetic Expert",
    descAr: "إكمال 5 تحديات في بارع اللفظ بنجاح.",
    descEn: "Answer 5 pronunciation challenges.",
    icon: "Volume2",
    metric: "phon_5"
  },
  {
    id: "vocab_hero",
    titleAr: "فارس المفردات",
    titleEn: "Vocabulary Knight",
    descAr: "حل اختبار المفردات لـ 4 وحدات دراسية.",
    descEn: "Solve vocabulary quizzes for 4 units.",
    icon: "Award",
    metric: "vocab_4"
  }
];

// List of Encouragement Messages (Arabic / English)
export const ENCOURAGING_REWARDS = [
  { ar: "أحسنت يا بطل! استمر هكذا!", en: "Excellent work, Hero! Keep it up!" },
  { ar: "تجاوب مذهل! مستواك يتحسن بسرعة!", en: "Amazing response! You are improving so fast!" },
  { ar: "رائع جداً! إجابة دقيقة وصحيحة!", en: "Splendid! Accurate and correct answer!" },
  { ar: "أنت ذكي جداً اليوم! استمر في التقدم!", en: "You're exceptionally smart today! Keep pushing forward!" },
  { ar: "يا لك من عبقري! إجابة ممتازة!", en: "What a genius! Outstanding answer!" }
];
