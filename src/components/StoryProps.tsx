import React from 'react';

const STARS = [
  { x: 11, y: 9, s: 2.4, d: '0s' },
  { x: 24, y: 15, s: 1.8, d: '0.8s' },
  { x: 38, y: 7, s: 2.6, d: '1.5s' },
  { x: 52, y: 12, s: 1.7, d: '0.4s' },
  { x: 67, y: 8, s: 2.3, d: '2.1s' },
  { x: 81, y: 14, s: 2.1, d: '1.1s' },
  { x: 91, y: 9, s: 1.9, d: '0.3s' },
  { x: 18, y: 27, s: 1.6, d: '1.9s' },
  { x: 74, y: 24, s: 2.2, d: '0.6s' },
  { x: 88, y: 29, s: 1.5, d: '1.4s' },
  { x: 45, y: 22, s: 1.6, d: '2.5s' },
  { x: 61, y: 18, s: 2.0, d: '1.7s' },
];

export const TwinklingStars: React.FC = () => (
  <div className="pointer-events-none absolute inset-x-0 top-0 h-[42%] overflow-hidden z-[5]">
    {STARS.map((st, idx) => (
      <span
        key={idx}
        className="absolute rounded-full bg-amber-50"
        style={{
          left: `${st.x}%`,
          top: `${st.y}%`,
          width: `${st.s}px`,
          height: `${st.s}px`,
          boxShadow: '0 0 8px rgba(255, 245, 200, 0.9)',
          animation: `starTwinkle 3.2s ease-in-out ${st.d} infinite`,
        }}
      />
    ))}
  </div>
);

export const PaperAirplane: React.FC<{
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
}> = ({ className = '', onClick, interactive = false }) => {
  const Inner = (
    <svg viewBox="0 0 110 70" className="w-full h-auto overflow-visible drop-shadow-[0_6px_18px_rgba(255,244,210,0.65)]">
      {/* Glow halo */}
      <ellipse cx="52" cy="35" rx="34" ry="18" fill="rgba(255, 238, 178, 0.25)" />
      {/* Paper plane folded geometry */}
      <polygon points="10,36 102,10 68,58" fill="#fffaf0" stroke="#e4d6be" strokeWidth="1.2" strokeLinejoin="round" />
      <polygon points="10,36 102,10 56,39" fill="#f0e6d2" stroke="#dccbb0" strokeWidth="0.9" strokeLinejoin="round" />
      <polygon points="56,39 102,10 68,58" fill="#fffdf8" stroke="#e2d4bc" strokeWidth="1" strokeLinejoin="round" />
      <polygon points="48,47 56,39 68,58" fill="#d8c6a8" opacity="0.7" />
      {/* Delicate sparkle dots */}
      <circle cx="94" cy="14" r="2.2" fill="#ffe899" opacity="0.9" />
      <circle cx="16" cy="34" r="1.8" fill="#fff5cc" opacity="0.85" />
    </svg>
  );

  if (interactive) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`group relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-full transition-transform hover:scale-105 active:scale-95 ${className}`}
        aria-label="Tap the paper airplane to open the letter"
      >
        <span className="absolute inset-0 rounded-full bg-amber-200/25 blur-xl scale-125 group-hover:bg-amber-200/40 transition-colors" />
        {Inner}
        {/* Subtle tap cursor ripple matching the video */}
        <span className="pointer-events-none absolute -bottom-2 right-5 flex h-8 w-8 items-center justify-center">
          <span className="absolute inline-flex h-full w-full rounded-full bg-white/55 animate-ping" />
          <svg viewBox="0 0 24 24" className="relative h-5 w-5 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]" fill="currentColor">
            <path d="M9 11.24V7.5a2.5 2.5 0 0 1 5 0v3.74c1.21-.81 2-2.18 2-3.74C16 5.01 13.99 3 11.5 3S7 5.01 7 7.5c0 1.56.79 2.93 2 3.74zm9.84 4.63-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6c0-.83-.67-1.5-1.5-1.5S10 6.67 10 7.5v10.74l-3.43-.72c-.08-.01-.15-.03-.24-.03-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.2 0-.62-.38-1.16-.91-1.38z" />
          </svg>
        </span>
      </button>
    );
  }

  return <div className={className}>{Inner}</div>;
};

export const StringTelephoneOverlay: React.FC<{ showPigeon: boolean }> = ({ showPigeon }) => (
  <div className="pointer-events-none absolute inset-0 z-[12]">
    <svg viewBox="0 0 400 711" className="w-full h-full" fill="none">
      {/* Subtle taut-to-slightly-dipped string between Sarika's balcony and Mehu's balcony */}
      <path
        d={showPigeon ? 'M146 392 Q218 418 296 382' : 'M146 392 Q220 398 296 382'}
        stroke="#fff6df"
        strokeWidth="2.1"
        strokeDasharray="1 0"
        opacity="0.92"
        className="transition-all duration-700 ease-out"
        style={{ filter: 'drop-shadow(0 0 6px rgba(255,235,170,0.8))' }}
      />
      {/* Left cup (near Sarika) */}
      <g transform="translate(132,377) rotate(-18)">
        <path d="M2 6 L18 3 L16 21 L4 19 Z" fill="#fffaf2" stroke="#d5c7b2" strokeWidth="1.2" strokeLinejoin="round" />
        <ellipse cx="10" cy="4.5" rx="8" ry="2.2" fill="#e8dfd0" stroke="#cbbba6" strokeWidth="0.9" />
      </g>
      {/* Right cup (near Mehu) */}
      <g transform="translate(290,368) rotate(22)">
        <path d="M2 3 L18 6 L16 20 L4 22 Z" fill="#fffaf2" stroke="#d5c7b2" strokeWidth="1.2" strokeLinejoin="round" />
        <ellipse cx="10" cy="4.5" rx="8" ry="2.2" fill="#e8dfd0" stroke="#cbbba6" strokeWidth="0.9" />
      </g>
    </svg>

    {/* Cute white pigeon swooping down onto the string */}
    {showPigeon && (
      <div
        className="absolute animate-pigeon-swoop"
        style={{ left: '50%', top: '44%', marginLeft: '-54px' }}
      >
        <svg viewBox="0 0 120 110" className="w-[108px] h-auto drop-shadow-[0_8px_18px_rgba(12,24,60,0.55)]" fill="none">
          {/* Spread landing wings */}
          <path
            d="M44 58 C24 38, 6 24, 14 14 C24 22, 42 36, 54 48"
            fill="#f2f5ff"
            stroke="#c6d0e8"
            strokeWidth="1.3"
            style={{ transformOrigin: '48px 54px', animation: 'wingFlap 1.6s ease-in-out infinite' }}
          />
          <path
            d="M74 56 C94 36, 112 22, 104 12 C94 20, 76 34, 64 46"
            fill="#eaf0ff"
            stroke="#c6d0e8"
            strokeWidth="1.3"
            style={{ transformOrigin: '70px 52px', animation: 'wingFlap 1.6s ease-in-out 0.1s infinite reverse' }}
          />
          {/* Plump dovish body */}
          <ellipse cx="59" cy="64" rx="19" ry="21" fill="#ffffff" stroke="#c9d3e8" strokeWidth="1.3" />
          {/* Soft grey-blue belly feather curve */}
          <path d="M46 66 C50 78, 68 78, 72 64" stroke="#d5dff2" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          {/* Tail feathers */}
          <path d="M51 82 L44 96 L59 91 L74 96 L67 82 Z" fill="#e6ecf8" stroke="#c6d0e8" strokeWidth="1.1" strokeLinejoin="round" />
          {/* Head */}
          <circle cx="59" cy="40" r="12" fill="#ffffff" stroke="#c9d3e8" strokeWidth="1.3" />
          {/* Eyes & cute orange beak */}
          <circle cx="55" cy="38.5" r="1.9" fill="#1e2433" />
          <circle cx="55.6" cy="37.8" r="0.6" fill="#ffffff" />
          <circle cx="63.5" cy="38.5" r="1.9" fill="#1e2433" />
          <circle cx="64.1" cy="37.8" r="0.6" fill="#ffffff" />
          <path d="M56.5 42.5 L61.5 42.5 L59 47 Z" fill="#f4a261" stroke="#c77634" strokeWidth="0.7" strokeLinejoin="round" />
          {/* Little coral feet gripping the string */}
          <path d="M52 84 L50 93 M52 84 L54 93 M66 84 L64 93 M66 84 L68 93" stroke="#e07a6f" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      </div>
    )}
  </div>
);

export const FloatingHeartBeam: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 z-[18] overflow-hidden">
    {/* Warm glowing red-gold cone shooting gently from Sarika's balcony toward Mehu */}
    <div
      className="absolute animate-torch-pulse"
      style={{
        left: '28%',
        top: '44%',
        width: '54%',
        height: '26%',
        background:
          'radial-gradient(ellipse at 10% 78%, rgba(255, 195, 110, 0.55) 0%, rgba(255, 112, 130, 0.25) 38%, rgba(255, 220, 140, 0) 76%)',
        transformOrigin: 'left bottom',
      }}
    />
    {/* Rising luminous golden heart */}
    <div className="absolute animate-heart-rise" style={{ left: '34%', top: '48%' }}>
      <svg viewBox="0 0 80 80" className="w-16 h-16 drop-shadow-[0_0_24px_rgba(255,214,102,0.95)]" fill="none">
        <defs>
          <radialGradient id="heartGlow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#fff8d6" />
            <stop offset="50%" stopColor="#ffd166" />
            <stop offset="100%" stopColor="#ff758f" />
          </radialGradient>
        </defs>
        <path
          d="M40 67 C40 67 12 49 12 28 C12 18 20 12 28 12 C34 12 38 15 40 19 C42 15 46 12 52 12 C60 12 68 18 68 28 C68 49 40 67 40 67 Z"
          fill="url(#heartGlow)"
          stroke="#fff4c4"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  </div>
);
