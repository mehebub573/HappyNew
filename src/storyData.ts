export type Lang = 'bn' | 'en';
export type Perspective = 'he' | 'she';

export const SCENE_IMAGES = {
  rooftopsWide: '/src/assets/images/scene_rooftops_wide_1798552667247.jpg',
  mehuTorch: '/src/assets/images/scene_mehu_torch_1798552667791.jpg',
  auntieWindow: '/src/assets/images/scene_auntie_window_1798552670115.jpg',
  daduRoof: '/src/assets/images/scene_dadu_roof_1798552669545.jpg',
  letterHands: '/src/assets/images/scene_letter_hands_1798552671750.jpg',
  clotheslineRoof: '/src/assets/images/scene_clothesline_roof_1798552673678.jpg',
} as const;

export const YOUTUBE_VIDEO_ID = 'WFUsHjan-nE';
export const YOUTUBE_URL = 'https://youtu.be/WFUsHjan-nE?si=fFBcIVnCUd3YTsqR';

export interface CouplePhoto {
  id: number;
  src: string;
  captionBn: string;
  captionEn: string;
  dateBn: string;
  dateEn: string;
  tilt: number;
  xPercent: number;
  yPercent: number;
}

export const COUPLE_PHOTOS: CouplePhoto[] = [
  {
    id: 1,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_7.45.06_PM_09e74d52.jpeg',
    captionBn: 'তোমার হাত ধরে প্রতিটা পথচলা',
    captionEn: 'Every step walking hand in hand',
    dateBn: 'আমাদের স্মৃতি',
    dateEn: 'Our memory',
    tilt: -6,
    xPercent: 18,
    yPercent: 34,
  },
  {
    id: 2,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_7.45.07_PM_03c1f945.jpeg',
    captionBn: 'তোমার হাতটা আমার হাতে থাকা',
    captionEn: 'Your hand always resting in mine',
    dateBn: '২০২৬',
    dateEn: '2026',
    tilt: 4,
    xPercent: 34,
    yPercent: 37,
  },
  {
    id: 3,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_7.52.19_PM_f9446ee6.jpeg',
    captionBn: 'সবচেয়ে প্রিয় জন্মদিনের দিনটি',
    captionEn: 'The sweetest birthday celebration',
    dateBn: '৩০ নভেম্বর, ২০২৬',
    dateEn: '30 Nov, 2026',
    tilt: -2,
    xPercent: 50,
    yPercent: 38.5,
  },
  {
    id: 4,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_7.45.05_PM_8103df8f.jpeg',
    captionBn: 'একসাথে হাসির মিষ্টি মুহূর্ত',
    captionEn: 'Sweet laughs side by side',
    dateBn: '২০২৬',
    dateEn: '2026',
    tilt: 5,
    xPercent: 66,
    yPercent: 37,
  },
  {
    id: 5,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_7.45.06_PM_5c0f83ad.jpeg',
    captionBn: 'তুমি পাশে থাকলে সব সুন্দর',
    captionEn: 'Everything glows when you are near',
    dateBn: 'মেহু ও সারিকা',
    dateEn: 'Mehu & Sarika',
    tilt: -5,
    xPercent: 82,
    yPercent: 34,
  },
];

export interface QuizQuestion {
  id: number;
  questionBn: string;
  questionEn: string;
  options: {
    id: string;
    labelBn: string;
    labelEn: string;
    correct?: boolean;
  }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    questionBn: 'আমাদের প্রথম দেখা কোথায়?',
    questionEn: 'Where did we first meet?',
    options: [
      { id: 'bus', labelBn: 'বাসে', labelEn: 'On the bus' },
      { id: 'class', labelBn: 'ক্লাসে', labelEn: 'In class', correct: true },
      { id: 'rickshaw', labelBn: 'রিকশায়', labelEn: 'In a rickshaw' },
    ],
  },
  {
    id: 2,
    questionBn: 'আমার সবচেয়ে প্রিয় খাবার?',
    questionEn: 'What is my favorite food?',
    options: [
      { id: 'biryani', labelBn: 'বিরিয়ানি', labelEn: 'Biryani', correct: true },
      { id: 'fuchka', labelBn: 'ফুচকা', labelEn: 'Fuchka' },
      { id: 'khichuri', labelBn: 'খিচুড়ি', labelEn: 'Khichuri' },
    ],
  },
  {
    id: 3,
    questionBn: '২০২৭ এ আমরা কোথায় যাব?',
    questionEn: 'Where are we going in 2027?',
    options: [
      { id: 'coxs', labelBn: 'কক্সবাজার', labelEn: "Cox's Bazar", correct: true },
      { id: 'sajek', labelBn: 'সাজেক', labelEn: 'Sajek' },
      { id: 'sylhet', labelBn: 'সিলেট', labelEn: 'Sylhet' },
    ],
  },
];

export const LETTER_PAGE_1 = {
  bn: {
    greeting: 'প্রিয় সারিকা,',
    body: '২০২৬ টা অনেক কিছু দিল, কিন্তু সবচেয়ে ভালো জিনিসটা তুমি। প্রতিটা দিন তোমার সাথে রিকশা করে ঘুরাঘুরি করা তোমার হাত আমার হাতে থাকা সব দিন আমার কাছে প্রিয়।',
  },
  en: {
    greeting: 'Dear Sarika,',
    body: '2026 gave me so many things, but the very best one is you. Every single day riding a rickshaw together and holding your hand in mine is my favorite day.',
  },
};

export const LETTER_PAGE_2 = {
  bn: {
    milestones: [
      '২০ জুন, ২০২৬: আমার জন্মদিনটাকে ঘিরে সুন্দর মুহূর্তগুলো...',
      '০৩ জুলাই, ২০২৬: আমাদের দ্বিতীয় অ্যানিভার্সারির দিনগুলো...',
      '৩০ নভেম্বর, ২০২৬: আমার সবচেয়ে বড় দিন ছিল, তোমার জন্মদিনটাকে ঘিরে...',
    ],
    closing: 'তোমাকে নিয়ে কাটাতে চাই সব দিন,',
    signOffTop: 'ইতি',
    signOffName: 'তোমার মেহু',
  },
  en: {
    milestones: [
      '20 June, 2026: The lovely moments celebrating my birthday...',
      '03 July, 2026: Our sweet second anniversary days...',
      '30 November, 2026: My biggest day of all, celebrating your birthday...',
    ],
    closing: 'I want to spend every day with you,',
    signOffTop: 'Forever yours,',
    signOffName: 'Your Mehu',
  },
};

export const TO_BENGALI_DIGITS = (value: string | number): string => {
  const map: Record<string, string> = {
    '0': '০',
    '1': '১',
    '2': '২',
    '3': '৩',
    '4': '৪',
    '5': '৫',
    '6': '৬',
    '7': '৭',
    '8': '৮',
    '9': '৯',
  };
  return String(value).replace(/[0-9]/g, (d) => map[d] ?? d);
};

export const CHAPTER_LABELS = {
  bn: [
    'ছাদের রাত',
    'টর্চের আলো',
    'আন্টির বকা',
    'চিঠির উড়োজাহাজ',
    'দাদুর ছাদ',
    'বাতাসে ভাসছে',
    'খোলা চিঠি',
    'আমাদের স্মৃতি',
    'মন মিলছে?',
    'সুতোর চিঠি',
    'শুভ নববর্ষ',
    'তোমার উত্তর',
  ],
  en: [
    'Rooftop night',
    'Torch signal',
    'Auntie calls',
    'Paper plane',
    'Dadu reacts',
    'Catch the plane',
    'The letter',
    'Our memories',
    'Love quiz',
    'String line',
    'New Year 2027',
    'Your reply',
  ],
};

export function getNames(perspective: Perspective, lang: Lang) {
  if (perspective === 'he') {
    return {
      sender: lang === 'bn' ? 'মেহু' : 'Mehu',
      senderFull: lang === 'bn' ? 'মেহুবুব' : 'Mehebub',
      receiver: lang === 'bn' ? 'সারিকা' : 'Sarika',
      headerLine:
        lang === 'bn'
          ? 'মেহু থেকে সারিকার জন্য'
          : 'From Mehu, to Sarika',
    };
  }
  return {
    sender: lang === 'bn' ? 'সারিকা' : 'Sarika',
    senderFull: lang === 'bn' ? 'সারিকা' : 'Sarika',
    receiver: lang === 'bn' ? 'মেহু' : 'Mehu',
    headerLine:
      lang === 'bn'
        ? 'সারিকা থেকে মেহুর জন্য'
        : 'From Sarika, to Mehu',
  };
}
