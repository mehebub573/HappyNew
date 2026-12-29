import React from 'react';

interface AnimatedCatsProps {
  /** 'ledge' sits side-by-side quietly; 'gallery' reaches playfully up at the Polaroids; 'lookUp' tilts gaze upward for fireworks/plane */
  pose?: 'ledge' | 'gallery' | 'lookUp';
  className?: string;
}

/**
 * Two charming painterly animated cats sitting together next to Sarika:
 * one sleek BLACK cat and one fluffy WHITE cat.
 * Both have smooth CSS compositor animations (swaying tails, blinking eyes,
 * breathing chests, twitching ears, and optional playful paw reaching up).
 */
export const AnimatedCats: React.FC<AnimatedCatsProps> = ({
  pose = 'ledge',
  className = '',
}) => {
  const isGallery = pose === 'gallery';
  const isLookUp = pose === 'lookUp';
  const eyeOffsetY = isGallery || isLookUp ? -1.4 : 0;
  const eyeOffsetX = isLookUp ? 1.2 : isGallery ? 0 : 0.8;

  return (
    <div
      className={`pointer-events-none select-none flex items-end gap-0 ${className}`}
      aria-label="Two animated cats, one black and one white"
    >
      {/* Subtle contact shadow grounding both cats on the concrete ledge */}
      <svg
        viewBox="0 0 180 105"
        className="w-full h-auto overflow-visible drop-shadow-[0_6px_12px_rgba(7,16,44,0.45)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="catShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(12, 18, 42, 0.58)" />
            <stop offset="100%" stopColor="rgba(12, 18, 42, 0)" />
          </radialGradient>
          <linearGradient id="whiteFur" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffaf2" />
            <stop offset="65%" stopColor="#f3eadf" />
            <stop offset="100%" stopColor="#dfd3c5" />
          </linearGradient>
          <linearGradient id="blackFur" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#353b4f" />
            <stop offset="55%" stopColor="#1e2230" />
            <stop offset="100%" stopColor="#12141e" />
          </linearGradient>
        </defs>

        {/* Ground shadows */}
        <ellipse cx="56" cy="94" rx="34" ry="8" fill="url(#catShadow)" />
        <ellipse cx="122" cy="94" rx="34" ry="8" fill="url(#catShadow)" />

        {/* ============ LEFT: FLUFFY WHITE CAT ============ */}
        <g
          style={{
            transformOrigin: '56px 90px',
            animation: 'catBreathe 3.2s ease-in-out infinite',
          }}
        >
          {/* Animated swaying fluffy tail */}
          <path
            d="M32 82 C16 80, 9 67, 17 55 C21 49, 25 54, 23 62 C21 69, 26 74, 34 75"
            stroke="#e8ddd0"
            strokeWidth="8.5"
            strokeLinecap="round"
            style={{
              transformOrigin: '32px 79px',
              animation: 'catTailSway 3.8s ease-in-out infinite',
            }}
          />
          <path
            d="M32 82 C16 80, 9 67, 17 55 C21 49, 25 54, 23 62 C21 69, 26 74, 34 75"
            stroke="#fffaf2"
            strokeWidth="5.5"
            strokeLinecap="round"
            style={{
              transformOrigin: '32px 79px',
              animation: 'catTailSway 3.8s ease-in-out infinite',
            }}
          />

          {/* Body */}
          <path
            d="M34 90 C32 69, 39 54, 56 53 C72 54, 80 69, 77 90 Z"
            fill="url(#whiteFur)"
            stroke="#cbbba8"
            strokeWidth="1.2"
          />
          {/* Soft chest fluff */}
          <ellipse cx="57" cy="67" rx="11" ry="10" fill="#ffffff" opacity="0.7" />
          {/* Little collar */}
          <path
            d="M44 55 Q56 60 68 55"
            stroke="#e76f78"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="56" cy="59.5" r="2.7" fill="#ffd166" stroke="#b98316" strokeWidth="0.7" />

          {/* Front paws */}
          <ellipse cx="47" cy="90" rx="6.5" ry="4.5" fill="#fffaf2" stroke="#cbbba8" strokeWidth="1" />
          {isGallery ? (
            /* Playfully raised paw reaching up at the Polaroids! */
            <g
              style={{
                transformOrigin: '66px 76px',
                animation: 'catPawWave 2.6s ease-in-out infinite',
              }}
            >
              <path
                d="M62 78 C64 62, 69 44, 71 36"
                stroke="url(#whiteFur)"
                strokeWidth="9.5"
                strokeLinecap="round"
              />
              <circle cx="71" cy="34" r="5.5" fill="#fffaf2" stroke="#cbbba8" strokeWidth="1" />
              <circle cx="71" cy="34" r="2.2" fill="#f3a8b3" />
            </g>
          ) : (
            <ellipse cx="64" cy="90" rx="6.5" ry="4.5" fill="#fffaf2" stroke="#cbbba8" strokeWidth="1" />
          )}

          {/* Head group */}
          <g
            style={{
              transformOrigin: '56px 50px',
              transform: isLookUp ? 'rotate(-8deg) translateY(-1px)' : 'none',
              transition: 'transform 500ms ease',
            }}
          >
            {/* Left ear (with occasional twitch) */}
            <g
              style={{
                transformOrigin: '43px 34px',
                animation: 'catEarTwitch 6.5s ease-in-out infinite',
              }}
            >
              <path d="M36 37 L40 16 L51 30 Z" fill="#fffaf2" stroke="#cbbba8" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M39.5 32 L41.5 21 L47.5 29 Z" fill="#f5b3be" />
            </g>
            {/* Right ear */}
            <path d="M61 30 L71 16 L75 37 Z" fill="#fffaf2" stroke="#cbbba8" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M64 29 L69.5 21 L72 32 Z" fill="#f5b3be" />

            {/* Rounded cheeks & head */}
            <ellipse cx="56" cy="40" rx="20" ry="17" fill="url(#whiteFur)" stroke="#cbbba8" strokeWidth="1.2" />

            {/* Eyes with blinking animation */}
            <g
              style={{
                transformOrigin: '56px 39px',
                animation: 'catBlink 5.4s ease-in-out infinite',
              }}
            >
              <ellipse cx={48.5 + eyeOffsetX} cy={39 + eyeOffsetY} rx="2.9" ry="3.4" fill="#2d3345" />
              <circle cx={49.5 + eyeOffsetX} cy={37.6 + eyeOffsetY} r="1.1" fill="#ffffff" />
              <ellipse cx={63.5 + eyeOffsetX} cy={39 + eyeOffsetY} rx="2.9" ry="3.4" fill="#2d3345" />
              <circle cx={64.5 + eyeOffsetX} cy={37.6 + eyeOffsetY} r="1.1" fill="#ffffff" />
            </g>

            {/* Rosy cheeks */}
            <ellipse cx="43.5" cy="43.5" rx="3.5" ry="2" fill="#f7a8b4" opacity="0.48" />
            <ellipse cx="68.5" cy="43.5" rx="3.5" ry="2" fill="#f7a8b4" opacity="0.48" />

            {/* Cute pink nose & smile */}
            <path d="M54 43 L58 43 L56 45.4 Z" fill="#e98c9d" />
            <path d="M52.5 47 Q54.5 49 56 46 Q57.5 49 59.5 47" stroke="#6c5e54" strokeWidth="1.1" strokeLinecap="round" fill="none" />

            {/* Delicate whiskers */}
            <path d="M39 42 L31 40.5 M39 44.5 L31 45.5" stroke="#a69788" strokeWidth="0.9" strokeLinecap="round" />
            <path d="M73 42 L81 40.5 M73 44.5 L81 45.5" stroke="#a69788" strokeWidth="0.9" strokeLinecap="round" />
          </g>
        </g>

        {/* ============ RIGHT: SLEEK BLACK CAT ============ */}
        <g
          style={{
            transformOrigin: '122px 90px',
            animation: 'catBreathe 3.6s ease-in-out 0.7s infinite',
          }}
        >
          {/* Animated swaying black tail */}
          <path
            d="M144 82 C161 81, 169 68, 162 54 C159 48, 154 53, 156 61 C158 68, 152 74, 143 75"
            stroke="#161926"
            strokeWidth="7.5"
            strokeLinecap="round"
            style={{
              transformOrigin: '144px 79px',
              animation: 'catTailSwayAlt 3.4s ease-in-out infinite',
            }}
          />

          {/* Body */}
          <path
            d="M100 90 C97 68, 105 53, 122 52 C139 53, 147 68, 143 90 Z"
            fill="url(#blackFur)"
            stroke="#424a64"
            strokeWidth="1.1"
          />
          {/* Subtle moonlight sheen highlight */}
          <path d="M109 62 C113 58, 123 56, 128 59" stroke="#5d688c" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />

          {/* Tiny golden bell collar */}
          <path
            d="M109 54 Q122 59 135 54"
            stroke="#f4b942"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="122" cy="58.5" r="2.7" fill="#ffe08a" stroke="#9e6d0e" strokeWidth="0.7" />

          {/* Front paws */}
          {isGallery ? (
            <g
              style={{
                transformOrigin: '112px 76px',
                animation: 'catPawWave 2.9s ease-in-out 0.6s infinite',
              }}
            >
              <path
                d="M115 78 C113 62, 108 46, 106 39"
                stroke="#1d2130"
                strokeWidth="8.5"
                strokeLinecap="round"
              />
              <circle cx="106" cy="37" r="5" fill="#1d2130" stroke="#424a64" strokeWidth="1" />
              <circle cx="106" cy="37" r="2" fill="#e894a6" opacity="0.85" />
            </g>
          ) : (
            <ellipse cx="113" cy="90" rx="6.2" ry="4.4" fill="#1e2230" stroke="#424a64" strokeWidth="1" />
          )}
          <ellipse cx="131" cy="90" rx="6.2" ry="4.4" fill="#1e2230" stroke="#424a64" strokeWidth="1" />

          {/* Head group */}
          <g
            style={{
              transformOrigin: '122px 49px',
              transform: isLookUp ? 'rotate(6deg) translateY(-1px)' : 'none',
              transition: 'transform 500ms ease',
            }}
          >
            {/* Ears */}
            <path d="M103 36 L106 14 L117 29 Z" fill="#1e2230" stroke="#424a64" strokeWidth="1.1" strokeLinejoin="round" />
            <path d="M106.5 31 L108.5 20 L114 28 Z" fill="#70546e" opacity="0.8" />
            <g
              style={{
                transformOrigin: '134px 33px',
                animation: 'catEarTwitch 7.2s ease-in-out 1.4s infinite',
              }}
            >
              <path d="M126 29 L137 14 L141 36 Z" fill="#1e2230" stroke="#424a64" strokeWidth="1.1" strokeLinejoin="round" />
              <path d="M129.5 28 L135.5 20 L138 31 Z" fill="#70546e" opacity="0.8" />
            </g>

            {/* Head ellipse */}
            <ellipse cx="122" cy="39" rx="19.5" ry="16.5" fill="url(#blackFur)" stroke="#424a64" strokeWidth="1.1" />
            {/* Soft blue moonlight edge */}
            <path d="M109 28 Q122 21 135 28" stroke="#6f7eab" strokeWidth="1.4" strokeLinecap="round" opacity="0.4" fill="none" />

            {/* Expressive warm golden eyes (blinking slightly out of phase) */}
            <g
              style={{
                transformOrigin: '122px 38px',
                animation: 'catBlink 6.1s ease-in-out 1.2s infinite',
              }}
            >
              <ellipse cx={114.5 + eyeOffsetX} cy={38 + eyeOffsetY} rx="3.4" ry="3.7" fill="#ffd966" />
              <ellipse cx={114.8 + eyeOffsetX} cy={38 + eyeOffsetY} rx="1.6" ry="2.7" fill="#141720" />
              <circle cx={115.6 + eyeOffsetX} cy={36.6 + eyeOffsetY} r="1" fill="#ffffff" />

              <ellipse cx={129.5 + eyeOffsetX} cy={38 + eyeOffsetY} rx="3.4" ry="3.7" fill="#ffd966" />
              <ellipse cx={129.8 + eyeOffsetX} cy={38 + eyeOffsetY} rx="1.6" ry="2.7" fill="#141720" />
              <circle cx={130.6 + eyeOffsetX} cy={36.6 + eyeOffsetY} r="1" fill="#ffffff" />
            </g>

            {/* Tiny cute nose & mouth */}
            <path d="M120 42.5 L124 42.5 L122 44.8 Z" fill="#e894a6" />
            <path d="M118.8 46.2 Q120.5 48 122 45.4 Q123.5 48 125.2 46.2" stroke="#9aa3be" strokeWidth="1" strokeLinecap="round" fill="none" />

            {/* Delicate whiskers */}
            <path d="M105 41.5 L97 40 M105 44 L97 45" stroke="#8590b0" strokeWidth="0.85" strokeLinecap="round" opacity="0.7" />
            <path d="M139 41.5 L147 40 M139 44 L147 45" stroke="#8590b0" strokeWidth="0.85" strokeLinecap="round" opacity="0.7" />
          </g>
        </g>

        {/* Tiny floating warm heart between the two cats occasionally */}
        <g
          opacity="0.75"
          style={{
            transformOrigin: '89px 48px',
            animation: 'floatGentle 3.5s ease-in-out infinite',
          }}
        >
          <path
            d="M89 52 C89 52 84 48.2 84 45.2 C84 43.3 85.4 42 87 42 C88 42 88.6 42.6 89 43.3 C89.4 42.6 90 42 91 42 C92.6 42 94 43.3 94 45.2 C94 48.2 89 52 89 52 Z"
            fill="#ff9eb1"
          />
        </g>
      </svg>
    </div>
  );
};
