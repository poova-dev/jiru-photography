import {
  ArrowLeft,
  ArrowRight,
  Star,
  Camera,
  Film,
  Heart,
  BookOpen,
  Sparkles,
  Award,
  MapPin,
  Clock,
} from 'lucide-react';
import type { SiteData } from '../types';

interface AboutPageProps {
  data: SiteData;
  onBackHome: () => void;
  onOpenPortfolio: () => void;
  onOpenBooking: (presetService?: string) => void;
}

const JOURNEY_ITEMS = [
  {
    icon: Clock,
    title: 'Since 2007',
    description: 'A journey built on passion and experience in photography.',
  },
  {
    icon: Award,
    title: 'Over 6 Years in Business',
    description: 'Creating memorable wedding experiences through our photography brand.',
  },
  {
    icon: MapPin,
    title: 'Based in Madurai',
    description: 'Serving couples across Tamil Nadu.',
  },
];

const SPECIALITIES = [
  { icon: Camera, label: 'Wedding Photography' },
  { icon: Sparkles, label: 'Traditional Photography & Videography' },
  { icon: Heart, label: 'Candid Photography' },
  { icon: Film, label: 'Cinematic Wedding Films' },
  { icon: Camera, label: 'Pre-Wedding & Post-Wedding Shoots' },
  { icon: BookOpen, label: 'Premium Wedding Albums' },
];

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
            ABOUT JIRU PHOTOGRAPHY
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.05] max-w-3xl">
            Every Moment Has a Story. We Make It Last Forever.
          </h1>
          <p className="text-xs sm:text-sm text-[#D6D0C4] mt-4 max-w-2xl leading-relaxed">
            A professional wedding photography brand based in Madurai, Tamil Nadu,
            capturing beautiful stories and unforgettable moments across Tamil Nadu.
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
                alt="Sundar — Founder of Jiru Photography"
                className="w-full h-full object-cover object-bottom"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1B15]/85 via-[#1C1B15]/30 to-transparent p-6">
                <p className="font-serif text-2xl text-[#F5F2EC] leading-tight">Sundar</p>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#D9BA77] mt-0.5">
                  Founder – JIRU PHOTOGRAPHY
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#8E7743] uppercase">
              Who We Are
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1B15] leading-[1.1]">
              Every Moment Has a Story.
              <br />
              We Make It Last Forever.
            </h2>

            <p className="text-sm sm:text-[15px] text-[#5A574B] leading-relaxed">
              Welcome to <strong className="text-[#1C1B15]">JIRU PHOTOGRAPHY</strong>, a
              professional wedding photography brand based in Madurai, Tamil Nadu,
              capturing beautiful stories and unforgettable moments across Tamil Nadu.
            </p>

            <p className="text-sm sm:text-[15px] text-[#5A574B] leading-relaxed">
              Founded and led by <strong className="text-[#1C1B15]">Sundar</strong>, our
              journey in the photography industry began in 2007. With years of hands-on
              experience and over 6 years of business experience, we have developed a
              passion for capturing weddings through creativity, emotion, and artistic
              storytelling.
            </p>

            <p className="text-sm sm:text-[15px] text-[#5A574B] leading-relaxed">
              We believe every wedding is more than just an event. It is a beautiful
              collection of emotions, traditions, relationships, and once-in-a-lifetime
              moments. From traditional wedding photography to candid captures and
              cinematic wedding films, we focus on preserving every precious moment with
              creativity and care.
            </p>

            <p className="text-sm sm:text-[15px] text-[#5A574B] leading-relaxed">
              Based in Madurai, we proudly extend our photography and videography services
              across Tamil Nadu, bringing our passion and professional approach to every
              celebration.
            </p>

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

      {/* OUR JOURNEY */}
      <section className="bg-[#F7F5F0] border-y border-[#E2DBC9] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#8E7743] uppercase mb-2">
              Milestones
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1B15]">
              Our Journey
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {JOURNEY_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#F2EFE9] border border-[#E2DBC9] p-7 text-center flex flex-col items-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 stroke-[1.6]" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1B15] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A574B] leading-relaxed max-w-xs">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR SPECIALITIES & VISION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="mb-8">
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#8E7743] uppercase mb-2">
            What We Do Best
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1B15]">
            Our Specialities
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Specialities — 3 evenly spaced rows */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 content-stretch">
            {SPECIALITIES.map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.label}
                  className="flex items-center gap-4 px-5 py-5 rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] hover:border-[#D9BA77] transition-colors h-full"
                >
                  <div className="w-10 h-10 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 stroke-[1.7]" />
                  </div>
                  <p className="text-sm font-medium text-[#1C1B15] leading-snug">
                    {spec.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Vision — Aligned top & bottom with the Specialities grid */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl bg-[#F7F5F0] border border-[#D9BA77]/65 p-7 sm:p-9 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-medium tracking-[0.26em] text-[#8E7743] uppercase mb-2.5">
                  Our Vision
                </p>
                <h3 className="font-serif text-3xl sm:text-[34px] text-[#1C1B15] leading-[1.12] mb-4">
                  Turning Moments Into Timeless Memories
                </h3>
                <p className="text-sm sm:text-[15px] text-[#5A574B] leading-relaxed">
                  To turn every beautiful moment into a timeless memory through creative
                  photography and meaningful storytelling.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#E2DBC9]">
                <p className="font-serif italic text-xl text-[#8E7743]">
                  Capturing Moments, Creating Memories.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A MESSAGE FROM SUNDAR */}
      <section className="bg-[#1C1B15] text-[#F5F2EC] py-16 sm:py-20 border-y border-white/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#D9BA77] mb-3">
            A Message From Sundar
          </p>
          <span className="font-serif text-6xl text-[#D9BA77]/70 leading-none block select-none">
            “
          </span>
          <blockquote className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#F5F2EC] leading-relaxed -mt-4">
            Every wedding has a unique story. Our goal is to capture those genuine
            emotions and beautiful moments so that you can relive them for generations.
          </blockquote>
          <div className="w-14 h-[1px] bg-[#D9BA77]/70 mx-auto my-7" />
          <p className="font-serif text-2xl tracking-[0.12em] text-[#D9BA77] font-medium">
            SUNDAR
          </p>
          <p className="text-xs tracking-[0.22em] uppercase text-[#D6D0C4] mt-1">
            Founder – JIRU PHOTOGRAPHY
          </p>
          <p className="font-serif italic text-base text-[#E5CFA0]/85 mt-4">
            Capturing Moments, Creating Memories.
          </p>
        </div>
      </section>

      {/* Kind Words */}
      {data.testimonials.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-20">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#8E7743] mb-2 text-center">
            Kind Words
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1B15] text-center mb-12">
            What Our Couples Say
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {data.testimonials.slice(0, 3).map((t) => (
              <div
                key={t.id}
                className="rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] p-6 flex flex-col justify-between gap-5"
              >
                <p className="text-sm text-[#5A574B] leading-relaxed italic">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-[#E2DBC9]">
                  <img
                    src={t.avatarUrl}
                    alt={t.couple}
                    className="w-10 h-10 rounded-full object-cover border border-[#D9BA77]/70"
                  />
                  <div>
                    <p className="font-serif text-lg text-[#1C1B15] leading-tight">
                      {t.couple}
                    </p>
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
        </section>
      )}
    </div>
  );
}
