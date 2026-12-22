import { useState, useEffect, useCallback } from 'react';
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

  if (safeSlides.length === 0) return null;
  const activeSlide = safeSlides[current] ?? safeSlides[0];

  return (
    <section
      id="top"
      className="relative w-full h-[88vh] min-h-[600px] max-h-[820px] bg-[#1C1B15] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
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
            className={`w-full h-full object-cover object-center ${
              idx === current ? 'animate-ken-burns' : ''
            }`}
          />
          {/* Rich earthy dark gradient overlay matching mockup */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C1B15]/90 via-[#1C1B15]/55 to-[#1C1B15]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B15]/80 via-transparent to-[#1C1B15]/30" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-5 sm:px-8 flex flex-col justify-center pb-20 pt-24">
        <div key={activeSlide.id} className="max-w-xl animate-fade-in">
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.28em] text-[#D9BA77] uppercase mb-5">
            {activeSlide.eyebrow}
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-[68px] font-medium text-[#F5F2EC] leading-[1.03] whitespace-pre-line">
            {activeSlide.headline}
          </h1>

          {/* Delicate gold heart divider echoing mockup */}
          <div className="flex items-center gap-3 my-5 max-w-[160px]">
            <span className="h-[1px] flex-1 bg-[#D9BA77]/60" />
            <span className="text-[#D9BA77] text-xs">♡</span>
            <span className="h-[1px] flex-1 bg-[#D9BA77]/60" />
          </div>

          <p className="text-sm sm:text-base text-[#E7E2D8]/90 font-light leading-relaxed max-w-md mb-8">
            {activeSlide.subtext}
          </p>

          <button
            onClick={onBookDate}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D9BA77] text-[#1C1B15] text-sm font-semibold tracking-wide hover:bg-[#C8A760] transition-all shadow-lg shadow-black/25 cursor-pointer"
          >
            Book Your Date
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom-right Carousel Controls (like ui model.jpeg) */}
      <div className="absolute bottom-20 sm:bottom-24 right-5 sm:right-10 z-20 flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-1.5 mr-2">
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

        <span className="text-xs tracking-[0.2em] text-[#F2EFE9]/85 font-medium tabular-nums">
          {String(current + 1).padStart(2, '0')} / {String(safeSlides.length).padStart(2, '0')}
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full border border-white/40 bg-[#1C1B15]/30 backdrop-blur-sm flex items-center justify-center text-[#F5F2EC] hover:border-[#D9BA77] hover:text-[#D9BA77] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="w-9 h-9 rounded-full border border-white/40 bg-[#1C1B15]/30 backdrop-blur-sm flex items-center justify-center text-[#F5F2EC] hover:border-[#D9BA77] hover:text-[#D9BA77] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
