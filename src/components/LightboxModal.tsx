import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { MediaPhoto } from '../types';

interface LightboxModalProps {
  photos: MediaPhoto[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
  title?: string;
  date?: string;
}

export function LightboxModal({
  photos,
  index,
  onClose,
  onChangeIndex,
  title,
  date,
}: LightboxModalProps) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, photos.length, onClose, onChangeIndex]);

  if (index === null || !photos[index]) return null;
  const current = photos[index];

  return createPortal(
    <div
      className="fixed inset-0 z-[110] bg-[#12110D]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="w-full max-w-6xl flex items-center justify-between text-[#F5F2EC] mb-4 px-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-0.5">
          {title && (
            <p className="font-serif text-2xl sm:text-[26px] tracking-wide text-[#F5F2EC] leading-tight">
              {title}
            </p>
          )}
          {date && (
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#D9BA77]">
              {date}
            </p>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-[#D9BA77] hover:text-[#1C1B15] transition-colors cursor-pointer"
          aria-label="Close lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Image */}
      <div
        className="relative w-full max-w-5xl flex items-center justify-center flex-1 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {photos.length > 1 && (
          <button
            onClick={() => onChangeIndex((index - 1 + photos.length) % photos.length)}
            className="absolute left-2 sm:left-4 z-10 w-10 h-10 rounded-full bg-[#1C1B15]/80 border border-white/25 text-white hover:border-[#D9BA77] hover:text-[#D9BA77] flex items-center justify-center cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <img
          src={current.url}
          alt={current.caption || 'Gallery photo'}
          className="max-h-[75vh] max-w-full w-auto object-contain rounded-lg shadow-2xl"
        />

        {photos.length > 1 && (
          <button
            onClick={() => onChangeIndex((index + 1) % photos.length)}
            className="absolute right-2 sm:right-4 z-10 w-10 h-10 rounded-full bg-[#1C1B15]/80 border border-white/25 text-white hover:border-[#D9BA77] hover:text-[#D9BA77] flex items-center justify-center cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>,
    document.body
  );
}
