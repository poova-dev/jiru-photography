import { ArrowLeft, ArrowRight, Camera, Video, Heart, Baby, Sparkles } from 'lucide-react';
import type { CategoryKey, SiteData } from '../types';

interface ServicesPageProps {
  data: SiteData;
  onBackHome: () => void;
  onOpenCategory: (category: CategoryKey) => void;
  onOpenBooking: (presetService?: string) => void;
}

const SERVICE_ICONS: Record<CategoryKey, typeof Camera> = {
  'wedding-photography': Camera,
  'wedding-films': Video,
  'pre-post-wedding': Heart,
  newborn: Baby,
  maternity: Sparkles,
};

export function ServicesPage({
  data,
  onBackHome,
  onOpenCategory,
  onOpenBooking,
}: ServicesPageProps) {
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
            What We Offer
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-none">
            Our Services
          </h1>
          <p className="text-xs sm:text-sm text-[#D6D0C4] mt-3 max-w-xl">
            Thoughtful photography and cinematography tailored for weddings, outdoor love
            stories, newborns, and maternity celebrations.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.services.map((srv) => {
            const Icon = SERVICE_ICONS[srv.categoryKey] ?? Camera;
            return (
              <div
                key={srv.id}
                className="rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] p-8 flex flex-col justify-between hover:border-[#D9BA77] hover:shadow-lg transition-all"
              >
                <div>
                  <div className="w-12 h-12 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 stroke-[1.6]" />
                  </div>
                  <h2 className="font-serif text-3xl text-[#1C1B15] leading-tight mb-3">
                    {srv.title}
                  </h2>
                  <p className="text-sm text-[#5A574B] leading-relaxed mb-8">
                    {srv.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-[#E2DBC9]">
                  <button
                    onClick={() => onOpenCategory(srv.categoryKey)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#3A382C]/35 text-[#1C1B15] text-xs font-semibold hover:bg-[#1C1B15] hover:text-[#F5F2EC] transition-colors cursor-pointer"
                  >
                    View Gallery
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenBooking(srv.title)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D9BA77] text-[#1C1B15] text-xs font-semibold hover:bg-[#C8A760] transition-colors cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
