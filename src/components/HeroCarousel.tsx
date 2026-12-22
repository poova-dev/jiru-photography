import { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { HeroSlide } from '../types';

interface HeroCarouselProps {
  slides: HeroSlide[];
  onBookDate: () => void;
}

export function HeroCarousel({ slides, onBookDate }: HeroCarouselProps) {
  const safeSlides = slides.length > 0 ? slides : [];
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const next = useCallback(() => {
    if (safeSlides.length === 0) return;
    setCurrent((prev) => (prev + 1) % safeSlides.length);
  }, [safeSlides.length]);

  const prev = useCallback(() => {
    if (safeSlides.length === 0) return;
    setCurrent((prev) => (prev - 1 + safeSlides.length) % safeSlides.length);
  }, [safeSlides.length]);

  useEffect(() => {
    if (paused || safeSlides.length <= 1) return;
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [paused, next, safeSlides.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setPaused(true);
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const distance = touchStartX.current - touchEndX.current;
      if (distance > 45) next();
      else if (distance < -45) prev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setPaused(false);
  };

  if (safeSlides.length === 0) return null;
  const activeSlide = safeSlides[current] ?? safeSlides[0];

  return (
    <section
      id="top"
      className="relative w-full h-[78svh] min-h-[500px] sm:h-[88vh] sm:min-h-[600px] max-h-[820px] bg-[#1C1B15] overflow-hidden touch-pan-y select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background slides */}
      {safeSlides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === current ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.imageUrl}
            alt={slide.headline.replace(/\n/g, ' ')}
            className={`w-full h-full object-cover object-[center_22%] sm:object-center ${
              idx === current ? 'animate-ken-burns' : ''
            }`}
          />
          {/* Balanced overlay: bottom-weighted on mobile, left-weighted on desktop */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B15]/92 via-[#1C1B15]/48 to-[#1C1B15]/35 sm:hidden" />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#1C1B15]/90 via-[#1C1B15]/55 to-[#1C1B15]/10" />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#1C1B15]/80 via-transparent to-[#1C1B15]/30" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-5 sm:px-8 flex flex-col justify-end sm:justify-center pb-28 sm:pb-20 pt-24">
        <div key={activeSlide.id} className="max-w-xl animate-fade-in">
          <p className="text-[10px] sm:text-xs font-medium tracking-[0.22em] sm:tracking-[0.28em] text-[#D9BA77] uppercase mb-3 sm:mb-5">
            {activeSlide.eyebrow}
          </p>

          <h1 className="font-serif text-[38px] sm:text-6xl md:text-[68px] font-medium text-[#F5F2EC] leading-[1.06] whitespace-pre-line">
            {activeSlide.headline}
          </h1>

          {/* Delicate gold heart divider */}
          <div className="flex items-center gap-3 my-3.5 sm:my-5 max-w-[130px] sm:max-w-[160px]">
            <span className="h-[1px] flex-1 bg-[#D9BA77]/60" />
            <span className="text-[#D9BA77] text-xs">♡</span>
            <span className="h-[1px] flex-1 bg-[#D9BA77]/60" />
          </div>

          <p className="text-[13px] sm:text-base text-[#E7E2D8]/90 font-light leading-relaxed max-w-xs sm:max-w-md mb-5 sm:mb-8">
            {activeSlide.subtext}
          </p>

          <button
            onClick={onBookDate}
            className="inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-[#D9BA77] text-[#1C1B15] text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#C8A760] transition-all shadow-lg shadow-black/25 cursor-pointer"
          >
            Book Your Date
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Responsive Carousel Controls — Full-width bottom strip on mobile, corner on desktop */}
      <div className="absolute inset-x-5 bottom-14 sm:inset-x-auto sm:bottom-24 sm:right-10 z-20 flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
        <div className="flex items-center gap-1.5 sm:mr-2">
          {safeSlides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === current
                  ? 'w-6 bg-[#D9BA77]'
                  : 'w-1.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="text-[11px] sm:text-xs tracking-[0.2em] text-[#F2EFE9]/85 font-medium tabular-nums">
            {String(current + 1).padStart(2, '0')} / {String(safeSlides.length).padStart(2, '0')}
          </span>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/40 bg-[#1C1B15]/40 backdrop-blur-sm flex items-center justify-center text-[#F5F2EC] hover:border-[#D9BA77] hover:text-[#D9BA77] active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/40 bg-[#1C1B15]/40 backdrop-blur-sm flex items-center justify-center text-[#F5F2EC] hover:border-[#D9BA77] hover:text-[#D9BA77] active:scale-95 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
