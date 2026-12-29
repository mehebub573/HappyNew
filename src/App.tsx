import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Heart,
  Music,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatedCats } from './components/AnimatedCats';
import { FireworksCanvas } from './components/FireworksCanvas';
import { PhotoLightbox } from './components/PhotoLightbox';
import {
  FloatingHeartBeam,
  PaperAirplane,
  StringTelephoneOverlay,
  TwinklingStars,
} from './components/StoryProps';
import { YouTubeAudio } from './components/YouTubeAudio';
import {
  CHAPTER_LABELS,
  COUPLE_PHOTOS,
  getNames,
  Lang,
  LETTER_PAGE_1,
  LETTER_PAGE_2,
  Perspective,
  QUIZ_QUESTIONS,
  SCENE_IMAGES,
  TO_BENGALI_DIGITS,
  YOUTUBE_URL,
} from './storyData';

const TOTAL_SCENES = 12;

function getTimeLeftTo2027() {
  // Midnight New Year 2027 in Dhaka (UTC+6)
  const target = new Date('2027-01-01T00:00:00+06:00').getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export default function App() {
  const [scene, setScene] = useState(0);
  const [lang, setLang] = useState<Lang>('bn');
  const [perspective, setPerspective] = useState<Perspective>('he');
  const [musicStarted, setMusicStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  // Scene sub-states
  const [timeLeft, setTimeLeft] = useState(getTimeLeftTo2027);
  const [torchLine, setTorchLine] = useState(0);
  const [auntieLine, setAuntieLine] = useState(0);
  const [letterPage, setLetterPage] = useState<1 | 2>(1);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  // String telephone pigeon reveal
  const [showPigeon, setShowPigeon] = useState(false);

  // Midnight countdown 10 -> 1 -> fireworks
  const [midnightCount, setMidnightCount] = useState(10);
  const [showFireworks, setShowFireworks] = useState(false);

  // Reply torch form
  const [replyText, setReplyText] = useState('');
  const [replyName, setReplyName] = useState('');
  const [replyPhase, setReplyPhase] = useState<'form' | 'beam' | 'sent'>('form');

  const touchStartX = useRef<number | null>(null);

  const names = useMemo(() => getNames(perspective, lang), [perspective, lang]);
  const uiFont = lang === 'bn' ? 'font-ui-bn' : 'font-ui-en';
  const storyFont = lang === 'bn' ? 'font-story-bn' : 'font-story-en italic';

  const formatNum = useCallback(
    (n: string | number) => (lang === 'bn' ? TO_BENGALI_DIGITS(n) : String(n)),
    [lang]
  );

  // Live countdown ticker
  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(getTimeLeftTo2027()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Scene-specific timed choreography
  useEffect(() => {
    const timers: number[] = [];

    if (scene === 1) {
      setTorchLine(0);
      timers.push(window.setTimeout(() => setTorchLine(1), 1600));
      timers.push(window.setTimeout(() => setTorchLine(2), 3800));
      timers.push(window.setTimeout(() => setTorchLine(3), 6000));
    }

    if (scene === 2) {
      setAuntieLine(0);
      timers.push(window.setTimeout(() => setAuntieLine(1), 2400));
    }

    if (scene === 6) {
      setLetterPage(1);
    }

    if (scene === 9) {
      setShowPigeon(false);
      timers.push(window.setTimeout(() => setShowPigeon(true), 2300));
    }

    if (scene === 10) {
      setMidnightCount(10);
      setShowFireworks(false);
    }

    if (scene === 11) {
      setReplyPhase('form');
    }

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [scene]);

  // 10 -> 1 Midnight countdown timer
  useEffect(() => {
    if (scene !== 10 || showFireworks) return;
    if (midnightCount <= 1) {
      const doneTimer = window.setTimeout(() => setShowFireworks(true), 920);
      return () => window.clearTimeout(doneTimer);
    }
    const tick = window.setTimeout(() => setMidnightCount((c) => c - 1), 860);
    return () => window.clearTimeout(tick);
  }, [scene, midnightCount, showFireworks]);

  const goNext = useCallback(() => {
    if (!musicStarted) {
      setMusicStarted(true);
    }
    if (scene === 6 && letterPage === 1) {
      setLetterPage(2);
      return;
    }
    if (scene === 8 && !quizDone) {
      return;
    }
    if (scene === 10 && !showFireworks) {
      setShowFireworks(true);
      return;
    }
    if (scene < TOTAL_SCENES - 1) {
      setScene((s) => s + 1);
    }
  }, [musicStarted, scene, letterPage, quizDone, showFireworks]);

  const goPrev = useCallback(() => {
    if (scene === 6 && letterPage === 2) {
      setLetterPage(1);
      return;
    }
    if (scene > 0) {
      setScene((s) => s - 1);
    }
  }, [scene, letterPage]);

  const restartStory = useCallback(() => {
    setScene(0);
    setLetterPage(1);
    setQuizIdx(0);
    setQuizSelected(null);
    setQuizScore(0);
    setQuizDone(false);
    setShowPigeon(false);
    setMidnightCount(10);
    setShowFireworks(false);
    setReplyPhase('form');
    setReplyText('');
    setReplyName('');
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex !== null) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        if (scene !== 8 || quizDone) {
          if (scene !== 11) {
            e.preventDefault();
            goNext();
          }
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhotoIndex, scene, quizDone, goNext, goPrev]);

  const handleQuizPick = (optionId: string, isCorrect?: boolean) => {
    if (quizSelected) return;
    setQuizSelected(optionId);
    if (isCorrect) setQuizScore((s) => s + 1);

    window.setTimeout(() => {
      if (quizIdx < QUIZ_QUESTIONS.length - 1) {
        setQuizIdx((i) => i + 1);
        setQuizSelected(null);
      } else {
        setQuizDone(true);
      }
    }, 650);
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!musicStarted) setMusicStarted(true);
    setReplyPhase('beam');
  };

  const handleAudioToggle = () => {
    if (!musicStarted) {
      setMusicStarted(true);
      setMuted(false);
      return;
    }
    setMuted((m) => !m);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || activePhotoIndex !== null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 55) return;
    if (scene === 11 && replyPhase === 'form') return;
    if (dx < 0) goNext();
    else goPrev();
  };

  // Pick current backdrop image
  const bgImage = useMemo(() => {
    switch (scene) {
      case 1:
        return SCENE_IMAGES.mehuTorch;
      case 2:
        return SCENE_IMAGES.auntieWindow;
      case 4:
        return SCENE_IMAGES.daduRoof;
      case 6:
        return SCENE_IMAGES.letterHands;
      case 7:
        return SCENE_IMAGES.clotheslineRoof;
      default:
        return SCENE_IMAGES.rooftopsWide;
    }
  }, [scene]);

  const currentQuestion = QUIZ_QUESTIONS[quizIdx];

  const handleAudioStatus = useCallback((playing: boolean) => {
    setAudioPlaying(playing);
  }, []);

  const torchLines =
    lang === 'bn'
      ? [
          'এই যে',
          'এই যে, শুনছো?',
          'নিচে তাকিও না, ওপরে তাকাও',
          'একটা জিনিস দিচ্ছি, ধরো',
        ]
      : [
          'Hey',
          'Hey, can you hear me?',
          "Don't look down, look up here",
          "I'm sending something over, catch!",
        ];

  const showCatsOnBalcony =
    scene === 0 || scene === 2 || scene === 3 || scene === 5 || scene === 8 || scene === 9 || scene === 10 || scene === 11;

  const isSentScreen = scene === 11 && replyPhase === 'sent';

  return (
    <div className={`relative h-[100dvh] w-full overflow-hidden bg-[#091536] flex items-center justify-center ${uiFont}`}>
      {/* Hidden YouTube IFrame Audio Player (Are Hi) */}
      <YouTubeAudio
        shouldPlay={musicStarted}
        muted={muted}
        onStatusChange={handleAudioStatus}
      />

      {/* Atmospheric blurred desktop background */}
      <div
        className="hidden md:block pointer-events-none absolute inset-0 scale-110 bg-cover bg-center blur-2xl opacity-35 transition-all duration-700"
        style={{ backgroundImage: `url(${bgImage})` }}
        aria-hidden="true"
      />
      <div
        className="hidden md:block pointer-events-none absolute inset-0 bg-gradient-to-br from-[#081230]/80 via-[#0e1f4d]/65 to-[#060d22]/88"
        aria-hidden="true"
      />

      {/* Desktop Left Side Quiet Info Panel */}
      <aside className="hidden lg:flex flex-col justify-between w-64 h-[min(92dvh,820px)] mr-8 z-10 text-blue-50/90 py-4">
        <div>
          <p className="text-xs tracking-wide text-amber-200/85">
            {lang === 'bn' ? '৩১ ডিসেম্বর · ছাদের গল্প' : '31 December · Rooftop story'}
          </p>
          <h1 className={`${storyFont} text-3xl mt-2 text-white leading-tight`}>
            {lang === 'bn' ? 'মেহু ও সারিকা' : 'Mehu & Sarika'}
          </h1>
          <p className="mt-2 text-sm text-blue-100/75 leading-relaxed">
            {lang === 'bn'
              ? '২০২৭ কে স্বাগত জানাতে একটি ছোট্ট ভালোবাসার উপহার।'
              : 'A small midnight rooftop story welcoming 2027 together.'}
          </p>

          {/* Quiet chapter jump list */}
          <nav className="mt-6 space-y-1 max-h-[390px] overflow-y-auto hide-scrollbar pr-1" aria-label="Story chapters">
            {CHAPTER_LABELS[lang].map((label, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (!musicStarted) setMusicStarted(true);
                  setScene(idx);
                }}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-2.5 ${
                  scene === idx
                    ? 'bg-white/14 text-amber-200 font-medium'
                    : 'text-blue-100/60 hover:text-white hover:bg-white/8'
                }`}
              >
                <span className="tabular-nums w-5 text-blue-200/50">
                  {formatNum(String(idx + 1).padStart(2, '0'))}
                </span>
                <span className="truncate">{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="space-y-2.5 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={handleAudioToggle}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/8 hover:bg-white/14 transition-colors text-xs"
          >
            <span className="flex items-center gap-2 truncate">
              <Music className="h-3.5 w-3.5 text-amber-200 shrink-0" />
              <span className="truncate">Are Hi — Song</span>
            </span>
            <span className="text-amber-200/90 shrink-0 ml-2">
              {!musicStarted ? (lang === 'bn' ? 'চালান' : 'Play') : muted ? (lang === 'bn' ? 'মিউট' : 'Muted') : audioPlaying ? (lang === 'bn' ? 'চলছে' : 'Playing') : (lang === 'bn' ? 'চালু' : 'On')}
            </span>
          </button>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] text-blue-200/65 hover:text-amber-200 transition-colors px-1"
          >
            <ExternalLink className="h-3 w-3" />
            <span>{lang === 'bn' ? 'YouTube-এ গানটি শুনুন' : 'Open song on YouTube'}</span>
          </a>
        </div>
      </aside>

      {/* Desktop Left Arrow */}
      <button
        type="button"
        onClick={goPrev}
        disabled={scene === 0 && letterPage === 1}
        aria-label="Previous scene"
        className="hidden md:flex items-center justify-center h-11 w-11 mr-3 rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 disabled:opacity-25 disabled:pointer-events-none transition-all z-20"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* ============ MAIN 9:16 STORY VIEWPORT ============ */}
      <main
        className="relative w-full h-[100dvh] md:h-[min(92dvh,820px)] md:w-[calc(min(92dvh,820px)*9/16)] md:max-w-[440px] md:rounded-[28px] overflow-hidden bg-[#102458] md:shadow-[0_30px_90px_rgba(0,0,0,0.65)] md:ring-1 md:ring-white/15 select-none shrink-0"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Background illustration layer */}
        {!isSentScreen && (
          <div key={bgImage + (scene === 11 ? '-sarika' : '')} className="absolute inset-0 animate-scene-in">
            <img
              src={bgImage}
              alt=""
              className="w-full h-full object-cover transition-transform duration-700 ease-out"
              style={
                scene === 11
                  ? {
                      transform: 'scale(1.22) translate(8%, -4%)',
                      transformOrigin: '24% 62%',
                    }
                  : scene === 8
                  ? { filter: 'brightness(0.72) saturate(1.05)' }
                  : scene === 9
                  ? { transform: 'scale(1.06)', transformOrigin: '50% 62%' }
                  : undefined
              }
            />
            {/* Top twilight sky gradient scrim for crisp Bengali/English legibility */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[48%]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10, 24, 68, 0.72) 0%, rgba(16, 36, 92, 0.36) 58%, rgba(16, 36, 92, 0) 100%)',
              }}
            />
            {/* Subtle bottom vignette */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%]"
              style={{
                background:
                  'linear-gradient(0deg, rgba(9, 19, 48, 0.68) 0%, rgba(9, 19, 48, 0) 100%)',
              }}
            />
          </div>
        )}

        {/* Twinkling stars overlay */}
        {!isSentScreen && scene !== 6 && <TwinklingStars />}

        {/* ============ PERSISTENT STORY HEADER ============ */}
        <header className="absolute inset-x-0 top-0 z-30 px-3 pt-2.5 pb-1.5">
          {/* Segmented progress bar */}
          <div className="flex items-center gap-[3px] mb-1.5">
            {Array.from({ length: TOTAL_SCENES }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  if (!musicStarted) setMusicStarted(true);
                  setScene(i);
                }}
                className="h-[3px] flex-1 rounded-full overflow-hidden bg-white/28 transition-colors hover:bg-white/45"
                aria-label={`Jump to chapter ${i + 1}`}
              >
                <span
                  className="block h-full bg-white transition-all duration-300"
                  style={{
                    width: i < scene ? '100%' : i === scene ? '100%' : '0%',
                    opacity: i <= scene ? 1 : 0,
                  }}
                />
              </button>
            ))}
          </div>

          {/* Sender -> Receiver caption */}
          <p className="text-center text-[11px] text-white/90 font-medium tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
            {names.headerLine}
          </p>

          {/* Controls Row: Perspective toggle (Left) & Language toggle (Right) */}
          <div className="mt-1.5 flex items-center justify-between gap-2">
            {/* Perspective switcher: He sends / She sends */}
            <div className="flex items-center rounded-full bg-[#0c1b47]/55 backdrop-blur-md p-0.5 border border-white/15">
              <button
                type="button"
                onClick={() => setPerspective('he')}
                className={`px-2.5 py-1 rounded-full text-[10.5px] font-medium whitespace-nowrap transition-all ${
                  perspective === 'he'
                    ? 'bg-white text-[#102458] shadow-sm'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {lang === 'bn' ? 'মেহু পাঠায়' : 'He sends'}
              </button>
              <button
                type="button"
                onClick={() => setPerspective('she')}
                className={`px-2.5 py-1 rounded-full text-[10.5px] font-medium whitespace-nowrap transition-all ${
                  perspective === 'she'
                    ? 'bg-white text-[#102458] shadow-sm'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {lang === 'bn' ? 'সারিকা পাঠায়' : 'She sends'}
              </button>
            </div>

            {/* Right controls: Audio quick icon (mobile) + Language toggle */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLang((l) => (l === 'bn' ? 'en' : 'bn'))}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0c1b47]/55 backdrop-blur-md border border-white/20 text-[10.5px] font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap"
                aria-label="Toggle Bengali or English"
              >
                <span>{lang === 'bn' ? 'EN' : 'বাংলা'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* ============ ANIMATED BLACK & WHITE CATS BESIDE SARIKA ============ */}
        {!isSentScreen && showCatsOnBalcony && (
          <div
            className="pointer-events-none absolute z-[14] transition-all duration-700"
            style={
              scene === 2
                ? { left: '28%', bottom: '12%', width: '29%' }
                : scene === 11
                ? { left: '42%', bottom: '13%', width: '34%' }
                : scene === 9
                ? { left: '27%', bottom: '12%', width: '28%' }
                : { left: '25%', bottom: '13%', width: '29%' }
            }
          >
            <AnimatedCats pose={scene === 10 || scene === 5 || scene === 3 ? 'lookUp' : 'ledge'} />
          </div>
        )}

        {/* ============ SCENE 0: ROOFTOP COUNTDOWN ============ */}
        {scene === 0 && (
          <section className="relative z-20 flex flex-col items-center pt-[21%] px-5 text-center h-full">
            <p className="text-xs text-amber-100/90 story-text-shadow animate-text-up">
              {lang === 'bn' ? '৩১ ডিসেম্বরের রাত' : 'The night of 31 December'}
            </p>
            <h2
              className={`${storyFont} mt-1.5 text-[26px] leading-[1.28] font-normal text-white story-text-shadow max-w-[300px] animate-text-up`}
              style={{ textWrap: 'balance' }}
            >
              {lang === 'bn'
                ? `${names.receiver}, ১২টা বাজার আগে ছাদে এসো`
                : `${names.receiver}, come up to the roof before midnight`}
            </h2>

            {/* Live countdown cards matching the video */}
            <div className="mt-4 grid grid-cols-4 gap-2 w-full max-w-[276px] animate-text-up">
              {[
                { val: timeLeft.days, label: lang === 'bn' ? 'দিন' : 'days' },
                { val: timeLeft.hours, label: lang === 'bn' ? 'ঘণ্টা' : 'hours' },
                { val: timeLeft.minutes, label: lang === 'bn' ? 'মিনিট' : 'min' },
                { val: timeLeft.seconds, label: lang === 'bn' ? 'সেকেন্ড' : 'sec' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-[#0e2156]/55 backdrop-blur-md border border-white/25 py-2 px-1 shadow-md"
                >
                  <div className="text-[22px] font-bold leading-none text-white tabular-nums">
                    {formatNum(item.val)}
                  </div>
                  <div className="mt-1 text-[10px] text-blue-100/85">{item.label}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ============ SCENE 1: MEHU FLASHES HIS TORCH ============ */}
        {scene === 1 && (
          <section className="relative z-20 flex flex-col items-center pt-[21%] px-6 text-center h-full">
            {/* Warm flashlight glow cone */}
            <div
              className="pointer-events-none absolute animate-torch-pulse"
              style={{
                left: '-8%',
                top: '56%',
                width: '44%',
                height: '26%',
                background:
                  'radial-gradient(circle at 75% 45%, rgba(255, 224, 130, 0.72) 0%, rgba(255, 198, 92, 0.25) 45%, rgba(255, 210, 110, 0) 76%)',
              }}
            />
            <div className="space-y-2.5">
              {torchLines.slice(0, torchLine + 1).map((line, i) => (
                <p
                  key={i}
                  className={`${storyFont} ${
                    i === torchLine
                      ? 'text-[23px] text-white opacity-100'
                      : 'text-[18px] text-blue-100/65'
                  } story-text-shadow transition-all duration-500 animate-text-up`}
                >
                  {line}
                </p>
              ))}
            </div>
          </section>
        )}

        {/* ============ SCENE 2: AUNTIE OPENS HER WINDOW ============ */}
        {scene === 2 && (
          <section className="relative z-20 flex flex-col items-center pt-[21%] px-5 h-full">
            <div className="relative w-full max-w-[300px] rounded-2xl bg-white/95 text-[#1b2238] px-4 py-3.5 shadow-[0_14px_34px_rgba(6,16,44,0.45)] animate-bubble-pop text-center">
              <p className="text-[11px] font-medium text-rose-500 mb-1">
                {auntieLine === 0
                  ? lang === 'bn'
                    ? 'পাশের জানালার আন্টি'
                    : 'Downstairs Aunty'
                  : names.sender}
              </p>
              <p className={`${storyFont} text-[19px] leading-snug text-[#162040]`}>
                {auntieLine === 0
                  ? lang === 'bn'
                    ? 'এত রাতে শুধু কী কীর্তন!'
                    : "What's all this drama at this hour!"
                  : lang === 'bn'
                  ? 'কিছু না আন্টি, তারা গুনি।'
                  : 'Nothing Aunty, just counting stars.'}
              </p>
              {/* Speech bubble tail pointing down toward Auntie's window */}
              <span className="absolute -bottom-2 right-12 h-4 w-4 rotate-45 bg-white/95" />
            </div>
          </section>
        )}

        {/* ============ SCENE 3: MEHU THROWS PAPER AIRPLANE ============ */}
        {scene === 3 && (
          <section className="relative z-20 flex flex-col items-center pt-[20%] px-5 h-full">
            <p className={`${storyFont} text-[22px] text-white story-text-shadow text-center animate-text-up`}>
              {lang === 'bn' ? 'উফ! ছুঁড়ে দিলাম, ধরো...' : 'Oops! Here it goes, catch it...'}
            </p>
            {/* Dashed flight arc */}
            <svg viewBox="0 0 360 120" className="mt-4 w-full max-w-[320px] opacity-80 pointer-events-none" fill="none">
              <path
                d="M280 96 Q175 4 56 82"
                stroke="#fff4d1"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg>
            <div className="absolute left-[38%] top-[34%] w-[96px] animate-plane-arc pointer-events-none">
              <PaperAirplane />
            </div>
          </section>
        )}

        {/* ============ SCENE 4: DADU ON THE ROOF ============ */}
        {scene === 4 && (
          <section className="relative z-20 flex flex-col items-center pt-[21%] px-5 h-full">
            <div className="relative w-full max-w-[290px] rounded-2xl bg-white/95 text-[#1b2238] px-4 py-3.5 shadow-[0_14px_34px_rgba(6,16,44,0.45)] animate-bubble-pop text-center">
              <p className="text-[11px] font-medium text-amber-700 mb-0.5">
                {lang === 'bn' ? 'পাশের ছাদের দাদু' : 'Neighboring rooftop Dadu'}
              </p>
              <p className={`${storyFont} text-[19px] leading-snug text-[#162040]`}>
                {lang === 'bn' ? 'এখন আবার কী রে বাবা?' : 'Now what is it, young man?'}
              </p>
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-4 w-4 rotate-45 bg-white/95" />
            </div>
            {/* Paper plane swooping near dadu's reaching hand */}
            <div className="absolute right-[24%] top-[41%] w-[78px] animate-float-gentle pointer-events-none">
              <PaperAirplane />
            </div>
          </section>
        )}

        {/* ============ SCENE 5: TAP THE PAPER AIRPLANE ============ */}
        {scene === 5 && (
          <section className="relative z-20 flex flex-col items-center pt-[20%] px-5 h-full">
            <p className={`${storyFont} text-[23px] text-white story-text-shadow text-center animate-text-up`}>
              {lang === 'bn' ? 'বাতাস ভালোই ছিল, ধরো!' : 'Good wind tonight — tap to open!'}
            </p>
            <div className="mt-16 animate-float-gentle">
              <PaperAirplane interactive onClick={goNext} className="w-[140px]" />
            </div>
          </section>
        )}

        {/* ============ SCENE 6: UNFOLDED LETTER HELD BY HANDS ============ */}
        {scene === 6 && (
          <section className="relative z-20 w-full h-full">
            {/* Exact parchment region matching scene_letter_hands_1798552671750.jpg */}
            <div
              className="absolute flex flex-col justify-center overflow-y-auto hide-scrollbar text-[#3b2514] px-4 py-3"
              style={{
                left: '24.5%',
                top: '35.5%',
                width: '50.5%',
                height: '35.5%',
                transform: 'rotate(-0.8deg)',
              }}
            >
              {letterPage === 1 ? (
                <div key="p1" className="animate-text-up space-y-2">
                  <p className={`${storyFont} text-[14.5px] md:text-[15.5px] font-semibold text-[#2e1a0b]`}>
                    {LETTER_PAGE_1[lang].greeting}
                  </p>
                  <p
                    className={`${
                      lang === 'bn' ? 'font-story-bn text-[12.2px] md:text-[13px] leading-[1.68]' : 'font-story-en italic text-[12.2px] md:text-[13px] leading-[1.6]'
                    } text-[#3f2918]`}
                  >
                    {LETTER_PAGE_1[lang].body}
                  </p>
                </div>
              ) : (
                <div key="p2" className="animate-text-up space-y-1.5">
                  <ul className="space-y-1.5">
                    {LETTER_PAGE_2[lang].milestones.map((line, i) => (
                      <li
                        key={i}
                        className={`${
                          lang === 'bn' ? 'font-story-bn text-[10.8px] md:text-[11.5px] leading-[1.52]' : 'font-story-en text-[10.8px] md:text-[11.5px] leading-[1.45]'
                        } text-[#3b2514] flex items-start gap-1.5`}
                      >
                        <span className="text-[#8f5b28] shrink-0">◦</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-[#b89772]/40">
                    <p
                      className={`${
                        lang === 'bn' ? 'font-story-bn text-[11px] md:text-[12px]' : 'font-story-en italic text-[11px] md:text-[12px]'
                      } text-[#3b2514]`}
                    >
                      {LETTER_PAGE_2[lang].closing}
                    </p>
                    <p className={`${storyFont} text-right text-[11.5px] text-[#5e3819] mt-1 leading-tight`}>
                      {LETTER_PAGE_2[lang].signOffTop}
                      <br />
                      <strong className="font-semibold text-[#2d180a]">
                        {LETTER_PAGE_2[lang].signOffName}
                      </strong>
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Subtle page dot indicator right beneath the parchment */}
            <div className="absolute inset-x-0 top-[74%] flex items-center justify-center gap-2">
              {[1, 2].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setLetterPage(p as 1 | 2)}
                  className={`h-2 rounded-full transition-all ${
                    letterPage === p ? 'w-6 bg-amber-300' : 'w-2 bg-white/45 hover:bg-white/75'
                  }`}
                  aria-label={`Letter page ${p}`}
                />
              ))}
            </div>
          </section>
        )}

        {/* ============ SCENE 7: CLOTHESLINE PHOTO GALLERY (5 USER PHOTOS!) ============ */}
        {scene === 7 && (
          <section className="relative z-20 w-full h-full">
            {/* Top speech bubble */}
            <div className="flex justify-center pt-[18.5%] px-5">
              <div className="relative rounded-2xl bg-white/95 text-[#1b2238] px-4 py-2.5 shadow-[0_10px_28px_rgba(6,16,44,0.45)] animate-bubble-pop text-center max-w-[260px]">
                <p className={`${storyFont} text-[17px] leading-snug text-[#162040]`}>
                  {lang === 'bn' ? 'এতগুলো কী সুন্দর না?' : 'Look at all our memories!'}
                </p>
                <p className="text-[10.5px] text-slate-500 mt-0.5">
                  {lang === 'bn' ? 'ছবিতে ট্যাপ করে বড় করে দেখো' : 'Tap any photo to open it'}
                </p>
              </div>
            </div>

            {/* 5 hanging Polaroid photos clipped to the glowing string wire */}
            <div className="absolute inset-0 pointer-events-none">
              {COUPLE_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  className="pointer-events-auto group absolute -translate-x-1/2 animate-polaroid-sway focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  style={
                    {
                      left: `${photo.xPercent}%`,
                      top: `${photo.yPercent}%`,
                      width: '21%',
                      '--tilt': `${photo.tilt}deg`,
                      animationDelay: `${idx * 0.45}s`,
                    } as React.CSSProperties
                  }
                  aria-label={`Open memory photo ${idx + 1}`}
                >
                  {/* Wooden clothespin */}
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-2.5 h-5 rounded-[2px] bg-[#c89258] border border-[#7c5126] shadow-sm z-10" />
                  {/* White Polaroid card */}
                  <div className="bg-[#fffdf8] p-1 pb-2.5 rounded-[4px] shadow-[0_10px_22px_rgba(5,12,35,0.55)] group-hover:scale-110 group-hover:shadow-[0_14px_30px_rgba(255,214,102,0.45)] transition-all duration-200">
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-slate-200">
                      <img
                        src={photo.src}
                        alt={lang === 'bn' ? photo.captionBn : photo.captionEn}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Our 2 animated cats (1 white + 1 black) playfully reaching UP toward the 5 photos! */}
            <div
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-[16]"
              style={{ bottom: '18%', width: '58%' }}
            >
              <AnimatedCats pose="gallery" />
            </div>
          </section>
        )}

        {/* ============ SCENE 8: INTERACTIVE 3-QUESTION QUIZ ============ */}
        {scene === 8 && (
          <section className="relative z-20 flex flex-col items-center justify-start pt-[26%] px-6 h-full">
            {!quizDone ? (
              <div key={currentQuestion.id} className="w-full max-w-[310px] text-center animate-text-up">
                <p className="text-xs text-amber-200/95 tabular-nums mb-1.5 story-text-shadow">
                  {lang === 'bn'
                    ? `প্রশ্ন ${formatNum(quizIdx + 1)} / ${formatNum(QUIZ_QUESTIONS.length)}`
                    : `Question ${quizIdx + 1} / ${QUIZ_QUESTIONS.length}`}
                </p>
                <h2 className={`${storyFont} text-[24px] leading-snug text-white story-text-shadow mb-5`}>
                  {lang === 'bn' ? currentQuestion.questionBn : currentQuestion.questionEn}
                </h2>

                <div className="space-y-2.5">
                  {currentQuestion.options.map((opt) => {
                    const isPicked = quizSelected === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleQuizPick(opt.id, opt.correct)}
                        disabled={Boolean(quizSelected)}
                        className={`w-full px-4 py-3 rounded-xl text-left text-[15px] font-medium backdrop-blur-md border transition-all flex items-center justify-between ${
                          isPicked
                            ? opt.correct
                              ? 'bg-emerald-400/35 border-emerald-200 text-white scale-[1.02]'
                              : 'bg-rose-400/30 border-rose-200 text-white'
                            : 'bg-white/16 border-white/30 text-white hover:bg-white/26'
                        }`}
                      >
                        <span>{lang === 'bn' ? opt.labelBn : opt.labelEn}</span>
                        {isPicked && (
                          <Heart
                            className={`h-4 w-4 ${opt.correct ? 'fill-amber-300 text-amber-300' : 'text-rose-200'}`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-4 text-[11.5px] text-blue-100/80 story-text-shadow">
                  {lang === 'bn'
                    ? 'উত্তর ভুল হলেও মন খারাপ করবে না!'
                    : "Don't worry if you miss one!"}
                </p>
              </div>
            ) : (
              <div className="w-full max-w-[300px] text-center animate-bubble-pop pt-8">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-300/25 border border-amber-200/60 mb-3">
                  <Heart className="h-7 w-7 fill-amber-300 text-amber-200" />
                </div>
                <h2 className={`${storyFont} text-[28px] text-white story-text-shadow`}>
                  {lang === 'bn'
                    ? `মন মিলেছে ${formatNum(quizScore)}/${formatNum(QUIZ_QUESTIONS.length)}`
                    : `Quiz hearts matched ${quizScore}/${QUIZ_QUESTIONS.length}`}
                </h2>
                <p className="mt-2 text-sm text-blue-100/90 story-text-shadow">
                  {lang === 'bn'
                    ? 'তবুও আমার সবচেয়ে প্রিয় উত্তর তুমিই।'
                    : 'Still, my favorite answer will always be you.'}
                </p>
              </div>
            )}
          </section>
        )}

        {/* ============ SCENE 9: STRING TELEPHONE & WHITE PIGEON ============ */}
        {scene === 9 && (
          <section className="relative z-20 w-full h-full">
            <StringTelephoneOverlay showPigeon={showPigeon} />
            <div className="flex flex-col items-center pt-[20%] px-5 text-center">
              {!showPigeon ? (
                <div className="space-y-2 animate-text-up">
                  <p className={`${storyFont} text-[21px] leading-snug text-white story-text-shadow max-w-[295px]`}>
                    {lang === 'bn'
                      ? 'দূর থেকে মন ছুটে এলো একটা সুতোর টানে'
                      : 'Across the night, a little string brings our hearts close'}
                  </p>
                  <p className={`${storyFont} text-[16px] text-amber-100/90 story-text-shadow`}>
                    {lang === 'bn'
                      ? 'ভাবতে ভালো লাগছে, এই সুতোটা ছুঁয়ে দিলাম'
                      : 'Sending all my warmth down this line'}
                  </p>
                </div>
              ) : (
                <div className="relative rounded-2xl bg-white/95 text-[#1b2238] px-4 py-3 shadow-[0_14px_34px_rgba(6,16,44,0.45)] animate-bubble-pop max-w-[265px]">
                  <p className={`${storyFont} text-[18.5px] leading-snug text-[#162040]`}>
                    {lang === 'bn'
                      ? 'ভালো! সুতোটায় কবুতর বসেছে!'
                      : 'Wait! A pigeon just landed on the line!'}
                  </p>
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-4 w-4 rotate-45 bg-white/95" />
                </div>
              )}
            </div>
          </section>
        )}

        {/* ============ SCENE 10: 10 -> 1 COUNTDOWN & FIREWORKS FINALE ============ */}
        {scene === 10 && (
          <section className="relative z-20 w-full h-full flex flex-col items-center pt-[21%] px-5 text-center">
            <FireworksCanvas active={showFireworks} />

            {!showFireworks ? (
              <div className="relative flex flex-col items-center mt-8">
                {/* Glowing brush-swirl halo behind countdown digit */}
                <div className="relative flex h-36 w-36 items-center justify-center">
                  <svg
                    viewBox="0 0 120 120"
                    className="absolute inset-0 w-full h-full animate-swirl-spin"
                    fill="none"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      stroke="rgba(255, 224, 130, 0.72)"
                      strokeWidth="3.5"
                      strokeDasharray="190 95"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span
                    key={midnightCount}
                    className={`${storyFont} text-[74px] font-semibold text-amber-100 leading-none animate-countdown-pop`}
                    style={{
                      textShadow:
                        '0 0 32px rgba(255, 214, 102, 0.9), 0 4px 14px rgba(10, 20, 52, 0.85)',
                    }}
                  >
                    {formatNum(midnightCount)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFireworks(true)}
                  className="mt-4 text-[11px] text-blue-100/70 hover:text-amber-200 transition-colors"
                >
                  {lang === 'bn' ? 'সরাসরি ২০২৭ দেখুন' : 'Skip to midnight'}
                </button>
              </div>
            ) : (
              <div className="relative z-30 flex flex-col items-center animate-bubble-pop">
                <h2
                  className={`${storyFont} text-[28px] leading-tight text-amber-100`}
                  style={{
                    textShadow:
                      '0 0 24px rgba(255, 214, 102, 0.75), 0 3px 12px rgba(6, 16, 48, 0.95)',
                  }}
                >
                  {lang === 'bn'
                    ? `শুভ নববর্ষ ২০২৭, ${names.receiver}!`
                    : `Happy New Year 2027, ${names.receiver}!`}
                </h2>
                <p className="mt-1.5 text-[15px] text-white story-text-shadow">
                  {lang === 'bn'
                    ? 'আমার ২০২৭ এর আসল ইচ্ছা তুমি!'
                    : 'My real wish for 2027 is you!'}
                </p>

                <div className="mt-4 rounded-2xl bg-white/95 text-[#162040] px-4 py-2.5 shadow-[0_12px_30px_rgba(6,16,44,0.45)] max-w-[250px]">
                  <p className={`${storyFont} text-[16px]`}>
                    {lang === 'bn'
                      ? 'যাব সবাই? একটা কিছু বলো!'
                      : 'Say something back across the roof!'}
                  </p>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ============ SCENE 11: SARIKA'S REPLY TORCH & FINAL SENT CARD ============ */}
        {scene === 11 && replyPhase !== 'sent' && (
          <section className="relative z-20 flex flex-col items-center justify-start pt-[20%] px-5 h-full">
            {replyPhase === 'beam' && <FloatingHeartBeam />}

            <h2 className={`${storyFont} text-[23px] leading-snug text-white story-text-shadow text-center mb-4 animate-text-up`}>
              {replyPhase === 'form'
                ? lang === 'bn'
                  ? 'এবার তোমার পালা, একটি উত্তর পাঠাও'
                  : 'Your turn — send a reply across'
                : lang === 'bn'
                ? `বেঁচে থেকো, ${names.receiver} তোমাকে ভালোবাসি`
                : 'Stay happy forever, love you always'}
            </h2>

            {replyPhase === 'form' ? (
              <form
                onSubmit={handleReplySubmit}
                className="w-full max-w-[300px] space-y-2.5 animate-bubble-pop"
              >
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? `${names.sender}-এর জন্য একটা লাইন লিখো...`
                      : `Write a line for ${names.sender}...`
                  }
                  className="w-full rounded-xl bg-white/92 text-[#162040] placeholder:text-slate-500 px-4 py-3 text-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                <input
                  type="text"
                  value={replyName}
                  onChange={(e) => setReplyName(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? `তোমার নাম (যেমন: ${names.receiver})`
                      : `Your name (e.g., ${names.receiver})`
                  }
                  className="w-full rounded-xl bg-white/88 text-[#162040] placeholder:text-slate-500 px-4 py-3 text-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                <button
                  type="submit"
                  className="btn-golden w-full rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-1.5"
                >
                  <span>{lang === 'bn' ? 'হৃদয় পাঠাও' : 'Send reply'}</span>
                  <Heart className="h-4 w-4 fill-current" />
                </button>
                <p className="text-center text-[11px] text-blue-100/80 story-text-shadow pt-0.5">
                  {lang === 'bn'
                    ? `এর পরের পাতায় ${names.sender} তোমার উত্তর পাবে!`
                    : `${names.sender} will see your reply on the next screen`}
                </p>
              </form>
            ) : (
              <div className="mt-2 text-center animate-text-up">
                <p className="text-xs text-amber-100/95 story-text-shadow">
                  {lang === 'bn'
                    ? `মন মিলেছে ${formatNum(quizScore)}/${formatNum(QUIZ_QUESTIONS.length)} · ভালোবাসা পৌঁছে গেছে`
                    : `Quiz hearts matched ${quizScore}/${QUIZ_QUESTIONS.length} · Sent across by torch`}
                </p>
              </div>
            )}
          </section>
        )}

        {/* FINAL SENT SUMMARY SCREEN (Matches 01:52 in the video!) */}
        {isSentScreen && (
          <section className="absolute inset-0 z-20 flex flex-col items-center justify-center px-7 text-center bg-gradient-to-b from-[#173ca8] via-[#12308f] to-[#0a1d63] animate-scene-in">
            <h2 className={`${storyFont} text-[30px] text-white leading-tight`}>
              {lang === 'bn'
                ? `পাঠানো হলো। ${names.sender} দেখবে`
                : `Sent. ${names.sender} will see`}
            </h2>

            {replyText.trim() && (
              <div className="mt-5 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 px-5 py-3.5 max-w-[300px]">
                <p className={`${storyFont} text-lg text-amber-100`}>
                  “{replyText.trim()}”
                </p>
                <p className="mt-1 text-xs text-blue-100/80">
                  — {replyName.trim() || names.receiver}
                </p>
              </div>
            )}

            <div className="mt-5 space-y-1 text-sm text-blue-100/90 tabular-nums">
              <p>
                {lang === 'bn'
                  ? `মন মিলেছে ${formatNum(quizScore)}/${formatNum(QUIZ_QUESTIONS.length)}`
                  : `Quiz hearts matched ${quizScore}/${QUIZ_QUESTIONS.length}`}
              </p>
              <p className="text-xs text-blue-100/75">
                {lang === 'bn'
                  ? 'তোমার উত্তর টর্চের আলোয় ওপারে পৌঁছে গেছে'
                  : 'Your answer went across by torch'}
              </p>
            </div>

            <button
              type="button"
              onClick={restartStory}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-[#102458] px-6 py-2.5 text-sm font-semibold shadow-lg hover:bg-amber-50 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{lang === 'bn' ? 'আবার শুরু থেকে' : 'Start again'}</span>
            </button>
          </section>
        )}

        {/* ============ BOTTOM STORY ACTION BAR ============ */}
        {!isSentScreen && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-center justify-center px-4 pb-5 pt-2">
            {/* Center primary pill CTA */}
            {scene !== 8 || quizDone ? (
              scene === 11 && replyPhase === 'form' ? null : (
                <button
                  type="button"
                  onClick={() => {
                    if (scene === 11 && replyPhase === 'beam') {
                      setReplyPhase('sent');
                    } else {
                      goNext();
                    }
                  }}
                  className="pointer-events-auto btn-golden inline-flex items-center gap-1 rounded-full px-6 py-2.5 text-[14px] font-semibold tracking-wide min-h-[44px]"
                >
                  <span>
                    {scene === 0
                      ? lang === 'bn'
                        ? 'ছাদে ওঠো'
                        : 'Go up to the roof'
                      : scene === 6 && letterPage === 1
                      ? lang === 'bn'
                        ? 'পরের পাতা'
                        : 'Turn page'
                      : scene === 10 && showFireworks
                      ? lang === 'bn'
                        ? 'উত্তর পাঠাও'
                        : 'Send reply'
                      : scene === 11 && replyPhase === 'beam'
                      ? lang === 'bn'
                        ? 'বার্তাটি দেখো'
                        : 'See summary'
                      : lang === 'bn'
                      ? 'খুলুন'
                      : 'Next'}
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              )
            ) : null}

            {/* Floating Audio Mute/Unmute Button (Bottom Right, matching video!) */}
            <button
              type="button"
              onClick={handleAudioToggle}
              className="pointer-events-auto absolute right-3.5 bottom-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#102458] shadow-lg hover:bg-amber-50 transition-all"
              aria-label={muted || !musicStarted ? 'Unmute song' : 'Mute song'}
              title="Are Hi"
            >
              {!musicStarted || muted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
          </div>
        )}
      </main>

      {/* Desktop Right Arrow */}
      <button
        type="button"
        onClick={() => {
          if (scene === 11 && replyPhase === 'beam') setReplyPhase('sent');
          else goNext();
        }}
        disabled={scene === TOTAL_SCENES - 1 && replyPhase === 'form'}
        aria-label="Next scene"
        className="hidden md:flex items-center justify-center h-11 w-11 ml-3 rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 disabled:opacity-25 disabled:pointer-events-none transition-all z-20"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Full-size Polaroid Lightbox for the 5 user photos */}
      <PhotoLightbox
        photos={COUPLE_PHOTOS}
        activeIndex={activePhotoIndex}
        lang={lang}
        onClose={() => setActivePhotoIndex(null)}
        onSelect={setActivePhotoIndex}
      />
    </div>
  );
}
