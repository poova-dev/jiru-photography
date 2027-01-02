import { ArrowLeft, Check, MessageCircle } from 'lucide-react';
import { TextEffect } from './motion-primitives/text-effect';
import { InView } from './motion-primitives/in-view';
import { Spotlight } from './motion-primitives/spotlight';
import { BorderTrail } from './motion-primitives/border-trail';
import type { SiteData } from '../types';

interface PackagesPageProps {
  data: SiteData;
  onBackHome: () => void;
  onOpenBooking: (presetService?: string) => void;
}

export function PackagesPage({
  data,
  onBackHome,
  onOpenBooking,
}: PackagesPageProps) {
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
          <p className="font-accent text-[11px] tracking-[0.28em] uppercase text-[#D9BA77] mb-2">
            Exclusive Offers
          </p>
          <TextEffect
            as="h1"
            per="word"
            preset="fade-in-blur"
            speedReveal={1.4}
            className="font-serif text-4xl sm:text-5xl md:text-6xl leading-none"
          >
            Featured Offers & Albums
          </TextEffect>
          <p className="text-xs sm:text-sm text-[#D6D0C4] mt-3 max-w-xl">
            Explore our work style, album finish, and current offers — all in one place.
          </p>
        </div>
      </div>

      {/* Packages Cards */}
      <InView as="section" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid md:grid-cols-3 gap-7">
          {data.packages.map((pkg) => (
            <div
              key={pkg.id}
              className="relative flex flex-col transition-transform duration-300 hover:-translate-y-1"
            >
              {pkg.featured && (
                <span className="absolute -top-3 right-6 z-20 px-3.5 py-1 rounded-full bg-[#D9BA77] text-[#1C1B15] text-[10px] font-bold tracking-widest uppercase shadow-md">
                  Most Popular
                </span>
              )}
              <div
                className={`relative rounded-2xl p-8 flex flex-col flex-1 overflow-hidden ${
                  pkg.featured
                    ? 'bg-[#1C1B15] text-[#F5F2EC] shadow-2xl ring-2 ring-[#D9BA77]'
                    : 'bg-[#F7F5F0] text-[#1C1B15] border border-[#E2DBC9] shadow-sm'
                }`}
              >
                <Spotlight
                  size={260}
                  className={
                    pkg.featured
                      ? 'from-[#D9BA77]/28 via-[#D9BA77]/8 to-transparent'
                      : 'from-[#D9BA77]/22 via-[#D9BA77]/6 to-transparent'
                  }
                />
                {pkg.featured && (
                  <BorderTrail
                    size={120}
                    className="bg-gradient-to-l from-[#D9BA77] via-[#E5CFA0] to-transparent"
                    transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
                  />
                )}
                <div className="relative z-10 flex flex-col flex-1">
                  <h2 className="font-serif text-3xl leading-tight mb-1">{pkg.name}</h2>
                  <p
                    className={`text-xs mb-5 ${
                      pkg.featured ? 'text-[#CFCAC0]' : 'text-[#5A574B]'
                    }`}
                  >
                    {pkg.tagline}
                  </p>
                  <div className="mb-6 pb-5 border-b border-current/15">
                    <span className="font-serif text-4xl font-semibold tabular-nums">{pkg.price}</span>
                    <span
                      className={`text-xs ml-1.5 ${
                        pkg.featured ? 'text-[#BFB9AC]' : 'text-[#6A6555]'
                      }`}
                    >
                      starting
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {pkg.features.filter((f) => f.trim() !== '').map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.featured ? 'text-[#D9BA77]' : 'text-[#9A7A38]'
                          }`}
                        />
                        <span className={pkg.featured ? 'text-[#E7E2D8]' : 'text-[#2D2B22]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => onOpenBooking(`${pkg.name} (${pkg.price})`)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                      pkg.featured
                        ? 'bg-[#D9BA77] text-[#1C1B15] hover:bg-[#C8A760]'
                        : 'bg-[#1C1B15] text-[#F5F2EC] hover:bg-[#323025]'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Claim Offer on WhatsApp
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[#6B6656] mt-10 max-w-2xl mx-auto leading-relaxed">
          All offers are customizable based on event days, locations, and album
          preferences. Reach out directly on WhatsApp or call us for a custom quote.
        </p>
      </InView>
    </div>
  );
}
