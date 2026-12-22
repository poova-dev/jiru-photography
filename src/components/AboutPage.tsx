import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import type { SiteData } from '../types';

interface AboutPageProps {
  data: SiteData;
  onBackHome: () => void;
  onOpenPortfolio: () => void;
  onOpenBooking: (presetService?: string) => void;
}

export function AboutPage({
  data,
  onBackHome,
  onOpenPortfolio,
  onOpenBooking,
}: AboutPageProps) {
  return (
    <div className="min-h-screen bg-[#F2EFE9] pt-24 pb-20">
      {/* Hero */}
      <div className="bg-[#1C1B15] text-[#F5F2EC] -mt-24 pt-32 pb-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs tracking-wide text-[#D9BA77] hover:text-[#F5F2EC] transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#D9BA77] mb-2">
            {data.about.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-none">
            About Us
          </h1>
          <p className="text-xs sm:text-sm text-[#D6D0C4] mt-3 max-w-xl">
            Passionate storytellers preserving raw emotions, sacred rituals, and timeless
            memories with warmth and grace.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-xl bg-[#26251C] aspect-[4/4.5]">
              <img
                src={data.about.imageUrl}
                alt="Jiru Photography"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#8E7743] uppercase">
              Our Philosophy
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1B15] leading-[1.08]">
              {data.about.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#5A574B] leading-relaxed">
              {data.about.description}
            </p>
            <p className="text-sm sm:text-base text-[#5A574B] leading-relaxed">
              Every wedding, outdoor session, newborn portrait, and maternity shoot is
              approached with patience and an eye for honest moments—so when you revisit
              your gallery years later, you feel the same warmth all over again.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 mt-4 border-t border-[#DED7C7]">
              {data.about.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={idx !== 0 ? 'pl-4 sm:pl-6 border-l border-[#DED7C7]' : ''}
                >
                  <p className="font-serif text-3xl sm:text-4xl text-[#1C1B15] font-medium leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#6B6656] mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenPortfolio}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C1B15] text-[#F5F2EC] text-xs font-semibold tracking-wide hover:bg-[#323025] transition-colors cursor-pointer"
              >
                Explore Our Work
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D9BA77] text-[#1C1B15] text-xs font-semibold tracking-wide hover:bg-[#C8A760] transition-colors cursor-pointer"
              >
                Book Your Date
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Kind Words */}
      {data.testimonials.length > 0 && (
        <section className="bg-[#1C1B15] text-[#F5F2EC] py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#D9BA77] mb-2 text-center">
              Kind Words
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-center mb-12">
              What Our Couples Say
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {data.testimonials.slice(0, 3).map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl bg-[#26251C] border border-white/10 p-6 flex flex-col justify-between gap-5"
                >
                  <p className="text-sm text-[#E8E3D9] font-light leading-relaxed italic">
                    “{t.quote}”
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <img
                      src={t.avatarUrl}
                      alt={t.couple}
                      className="w-10 h-10 rounded-full object-cover border border-[#D9BA77]/70"
                    />
                    <div>
                      <p className="font-serif text-lg leading-tight">{t.couple}</p>
                      <div className="flex items-center gap-0.5 text-[#D9BA77] mt-0.5">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-[#D9BA77]" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
