import { ArrowLeft, ArrowRight, Camera, Video, Heart, Baby } from 'lucide-react';
import { MaternityIcon } from './MaternityIcon';
import { TextEffect } from './motion-primitives/text-effect';
import { InView } from './motion-primitives/in-view';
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
  maternity: MaternityIcon as typeof Camera,
};

const SERVICE_IMAGES: Record<CategoryKey, string> = {
  'wedding-photography': '/images/albums/selva-mounikasri-wedding/24.webp',
  'wedding-films': '/images/albums/rajesh-kalpana-wedding/25.webp',
  'pre-post-wedding': '/images/albums/nikila-praveen-engagement/07.webp',
  newborn: '/images/newborn-1.jpg',
  maternity: '/images/albums/rahul-babyshower/02.webp',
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
          <p className="font-accent text-[11px] tracking-[0.28em] uppercase text-[#D9BA77] mb-2">
            What We Offer
          </p>
          <TextEffect
            as="h1"
            per="word"
            preset="fade-in-blur"
            speedReveal={1.4}
            className="font-serif text-4xl sm:text-5xl md:text-6xl leading-none"
          >
            Our Services
          </TextEffect>
          <p className="text-xs sm:text-sm text-[#D6D0C4] mt-3 max-w-xl">
            Thoughtful photography and cinematography tailored for weddings, outdoor love
            stories, newborns, and maternity celebrations.
          </p>
        </div>
      </div>

      {/* Alternating Left & Right Service Cards */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-8 sm:space-y-12">
        {data.services.map((srv, idx) => {
          const Icon = SERVICE_ICONS[srv.categoryKey] ?? Camera;
          const dynamicImages: Record<CategoryKey, string> = {
            'wedding-photography':
              data.albums.find((a) => a.category === 'wedding-photography')?.coverUrl ||
              SERVICE_IMAGES['wedding-photography'],
            'wedding-films':
              data.films[0]?.thumbnailUrl || SERVICE_IMAGES['wedding-films'],
            'pre-post-wedding':
              data.albums.find((a) => a.category === 'pre-post-wedding')?.coverUrl ||
              SERVICE_IMAGES['pre-post-wedding'],
            newborn: data.newbornGallery[0]?.url || SERVICE_IMAGES.newborn,
            maternity: data.maternityGallery[0]?.url || SERVICE_IMAGES.maternity,
          };
          const imageUrl =
            dynamicImages[srv.categoryKey] ??
            SERVICE_IMAGES[srv.categoryKey] ??
            '/images/albums/rajesh-kalpana-wedding/12.webp';
          const isReversed = idx % 2 === 1;

          return (
            <InView
              as="article"
              key={srv.id}
              className="group grid lg:grid-cols-12 bg-[#F7F5F0] rounded-3xl overflow-hidden border border-[#E2DBC9] hover:border-[#D9BA77] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Image Side */}
              <div
                className={`lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[360px] overflow-hidden bg-[#1C1B15] ${
                  isReversed ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <img
                  src={imageUrl}
                  alt={srv.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B15]/30 via-transparent to-transparent" />
              </div>

              {/* Content Side */}
              <div
                className={`lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center ${
                  isReversed ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center shrink-0">
                      {srv.categoryKey === 'maternity' && data.maternityIconUrl ? (
                        <img
                          src={data.maternityIconUrl}
                          alt="Maternity icon"
                          className="w-5 h-5 object-contain"
                        />
                      ) : (
                        <Icon className="w-5 h-5 stroke-[1.6]" />
                      )}
                    </div>
                    <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8E7743]">
                      {srv.subtitle}
                    </span>
                  </div>
                  <span className="font-serif text-3xl text-[#D9BA77]/80 leading-none select-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#1C1B15] leading-[1.08] mb-4">
                  {srv.title}
                </h2>

                <div className="w-12 h-[1px] bg-[#D9BA77] mb-5" />

                <p className="text-sm sm:text-[15px] text-[#5A574B] leading-relaxed mb-8">
                  {srv.description}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => onOpenCategory(srv.categoryKey)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1C1B15] text-[#F5F2EC] text-xs font-semibold tracking-wide hover:bg-[#323025] transition-colors cursor-pointer"
                  >
                    View Gallery
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenBooking(srv.title)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D9BA77] text-[#1C1B15] text-xs font-semibold tracking-wide hover:bg-[#C8A760] transition-colors cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </InView>
          );
        })}
      </section>
    </div>
  );
}
