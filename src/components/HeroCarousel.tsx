import { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { TextEffect } from './motion-primitives/text-effect';
import { Magnetic } from './motion-primitives/magnetic';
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
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  const activeIdx = safeSlides.length > 0 ? current % safeSlides.length : 0;

  useEffect(() => {
    if (safeSlides.length > 0 && current >= safeSlides.length) {
      setCurrent(0);
    }
  }, [current, safeSlides.length]);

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

  const resetTouch = () => {
    touchStartX.current = null;
    touchStartY.current = null;
    touchEndX.current = null;
    touchEndY.current = null;
    setPaused(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.targetTouches[0];
    if (!touch) return;
    setPaused(true);
    touchEndX.current = null;
    touchEndY.current = null;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.targetTouches[0];
    if (!touch) return;
    touchEndX.current = touch.clientX;
    touchEndY.current = touch.clientY;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const dx = touchStartX.current - touchEndX.current;
      const dy =
        touchStartY.current !== null && touchEndY.current !== null
          ? Math.abs(touchStartY.current - touchEndY.current)
          : 0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > dy * 1.2) {
        if (dx > 0) next();
        else prev();
      }
    }
    resetTouch();
  };

  if (safeSlides.length === 0) return null;
  const activeSlide = safeSlides[activeIdx];

  return (
    <section
      id="top"
      className="relative w-full min-h-[580px] h-[84svh] sm:h-[88vh] sm:min-h-[600px] max-h-[820px] bg-[#1C1B15] overflow-hidden touch-pan-y select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={resetTouch}
    >
      {/* Background slides */}
      {safeSlides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeIdx ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.imageUrl}
            alt={slide.headline.replace(/\n/g, ' ')}
            className={`w-full h-full object-cover object-[center_20%] sm:object-center ${
              idx === activeIdx ? 'animate-ken-burns' : ''
            }`}
          />
          {/* Balanced overlay: bottom-weighted on mobile, left-weighted on desktop */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B15]/94 via-[#1C1B15]/52 to-[#1C1B15]/32 sm:hidden" />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#1C1B15]/90 via-[#1C1B15]/55 to-[#1C1B15]/10" />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#1C1B15]/80 via-transparent to-[#1C1B15]/30" />
        </div>
      ))}

      {/* Content + Mobile Carousel Controls stacked cleanly so they never overlap */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-5 sm:px-8 flex flex-col justify-end sm:justify-center pb-16 sm:pb-24 pt-24">
        <div key={activeSlide.id} className="max-w-xl">
          <p className="font-accent text-[10px] sm:text-[11px] font-medium tracking-[0.22em] sm:tracking-[0.28em] text-[#D9BA77] uppercase mb-3 sm:mb-5 leading-relaxed animate-fade-in">
            {activeSlide.eyebrow}
          </p>

          <TextEffect
            as="h1"
            per="word"
            preset="fade-in-blur"
            speedReveal={1.2}
            className="font-serif text-[36px] sm:text-6xl md:text-[66px] font-normal text-[#F5F2EC] leading-[1.08] tracking-[-0.02em]"
          >
            {activeSlide.headline}
          </TextEffect>

          {/* Delicate gold heart divider */}
          <div className="flex items-center gap-3 my-3.5 sm:my-5 max-w-[130px] sm:max-w-[160px] animate-fade-in">
            <span className="h-[1px] flex-1 bg-[#D9BA77]/60" />
            <span className="text-[#D9BA77] text-xs">♡</span>
            <span className="h-[1px] flex-1 bg-[#D9BA77]/60" />
          </div>

          <p className="text-[13px] sm:text-[15px] text-[#E7E2D8]/90 font-light leading-relaxed max-w-xs sm:max-w-md mb-5 sm:mb-8 animate-fade-in">
            {activeSlide.subtext}
          </p>

          <Magnetic intensity={0.22} range={80}>
            <button
              onClick={onBookDate}
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-[#D9BA77] text-[#1C1B15] text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#C8A760] transition-all shadow-lg shadow-black/25 cursor-pointer"
            >
              Book Your Date
              <ArrowRight className="w-4 h-4" />
            </button>
          </Magnetic>
        </div>

        {/* Mobile/Tablet controls sit directly below content (zero overlap on any height) */}
        <div className="mt-6 flex sm:hidden items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {safeSlides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIdx
                    ? 'w-6 bg-[#D9BA77]'
                    : 'w-1.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-[11px] tracking-[0.2em] text-[#F2EFE9]/85 font-medium tabular-nums">
              {String(activeIdx + 1).padStart(2, '0')} / {String(safeSlides.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                onClick={prev}
                aria-label="Previous slide"
                className="w-9 h-9 rounded-full border border-white/40 bg-[#1C1B15]/45 backdrop-blur-sm flex items-center justify-center text-[#F5F2EC] hover:border-[#D9BA77] hover:text-[#D9BA77] active:scale-95 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                aria-label="Next slide"
                className="w-9 h-9 rounded-full border border-white/40 bg-[#1C1B15]/45 backdrop-blur-sm flex items-center justify-center text-[#F5F2EC] hover:border-[#D9BA77] hover:text-[#D9BA77] active:scale-95 transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Carousel Controls */}
      <div className="hidden sm:flex absolute bottom-24 right-10 z-20 items-center justify-end gap-4">
        <div className="flex items-center gap-1.5 mr-2">
          {safeSlides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIdx
                  ? 'w-6 bg-[#D9BA77]'
                  : 'w-1.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs tracking-[0.2em] text-[#F2EFE9]/85 font-medium tabular-nums">
            {String(activeIdx + 1).padStart(2, '0')} / {String(safeSlides.length).padStart(2, '0')}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="w-9 h-9 rounded-full border border-white/40 bg-[#1C1B15]/40 backdrop-blur-sm flex items-center justify-center text-[#F5F2EC] hover:border-[#D9BA77] hover:text-[#D9BA77] active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="w-9 h-9 rounded-full border border-white/40 bg-[#1C1B15]/40 backdrop-blur-sm flex items-center justify-center text-[#F5F2EC] hover:border-[#D9BA77] hover:text-[#D9BA77] active:scale-95 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
