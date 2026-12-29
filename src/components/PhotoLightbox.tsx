import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CouplePhoto, Lang, TO_BENGALI_DIGITS } from '../storyData';

interface PhotoLightboxProps {
  photos: CouplePhoto[];
  activeIndex: number | null;
  lang: Lang;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  activeIndex,
  lang,
  onClose,
  onSelect,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, photos.length, onClose, onSelect]);

  if (activeIndex === null) return null;
  const photo = photos[activeIndex];
  const counter =
    lang === 'bn'
      ? `${TO_BENGALI_DIGITS(activeIndex + 1)} / ${TO_BENGALI_DIGITS(photos.length)}`
      : `${activeIndex + 1} / ${photos.length}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060d24]/88 backdrop-blur-md p-4 animate-scene-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-[360px] bg-[#fffdf7] rounded-xl p-3.5 pb-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)] text-[#2e2014]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-3.5 -right-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg hover:bg-amber-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          aria-label="Close photo"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image frame */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-slate-200">
          <img
            src={photo.src}
            alt={lang === 'bn' ? photo.captionBn : photo.captionEn}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />

          {/* Prev / Next arrows */}
          <button
            type="button"
            onClick={() => onSelect((activeIndex - 1 + photos.length) % photos.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm hover:bg-black/65 transition-colors"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onSelect((activeIndex + 1) % photos.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm hover:bg-black/65 transition-colors"
            aria-label="Next photo"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Polaroid handwritten footer */}
        <div className="mt-4 text-center px-2">
          <p className={lang === 'bn' ? 'font-story-bn text-lg text-[#2f1f12]' : 'font-story-en italic text-lg text-[#2f1f12]'}>
            {lang === 'bn' ? photo.captionBn : photo.captionEn}
          </p>
          <div className="mt-1.5 flex items-center justify-center gap-2 text-xs text-[#7c6552] tabular-nums">
            <span>{lang === 'bn' ? photo.dateBn : photo.dateEn}</span>
            <span aria-hidden="true">·</span>
            <span>{counter}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
