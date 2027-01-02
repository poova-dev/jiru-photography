import { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Play,
  Star,
  Check,
  Phone,
  Mail,
  Instagram,
  MapPin,
} from 'lucide-react';
import { HeroCarousel } from './HeroCarousel';
import { CategoryBar } from './CategoryBar';
import { InView } from './motion-primitives/in-view';
import { Magnetic } from './motion-primitives/magnetic';
import { Spotlight } from './motion-primitives/spotlight';
import { BorderTrail } from './motion-primitives/border-trail';
import { ProgressiveBlur } from './motion-primitives/progressive-blur';
import { buildWhatsAppLink } from '../store/useSiteStore';
import type { CategoryKey, SiteData } from '../types';

const FALLBACK_CATEGORY_IMAGE = '/images/albums/rajesh-kalpana-wedding/12.webp';

interface HomeViewProps {
  data: SiteData;
  onOpenCategory: (category: CategoryKey) => void;
  onOpenPortfolio: () => void;
  onOpenAlbum: (albumId: string) => void;
  onOpenBooking: (presetService?: string) => void;
}

export function HomeView({
  data,
  onOpenCategory,
  onOpenPortfolio,
  onOpenAlbum,
  onOpenBooking,
}: HomeViewProps) {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [showPackagesDetail, setShowPackagesDetail] = useState(false);

  const quickCategories: { key: CategoryKey; label: string; image: string }[] = [
    {
      key: 'wedding-photography',
      label: 'Wedding Photography',
      image:
        data.albums.find((a) => a.category === 'wedding-photography')?.coverUrl ||
        '/images/albums/selva-mounikasri-wedding/24.webp',
    },
    {
      key: 'wedding-films',
      label: 'Wedding Films',
      image:
        data.films[0]?.thumbnailUrl ||
        '/images/albums/rajesh-kalpana-wedding/25.webp',
    },
    {
      key: 'pre-post-wedding',
      label: 'Pre & Post Wedding',
      image:
        data.albums.find((a) => a.category === 'pre-post-wedding')?.coverUrl ||
        '/images/albums/nikila-praveen-engagement/07.webp',
    },
    {
      key: 'newborn',
      label: 'Newborn',
      image: data.newbornGallery[0]?.url || '/images/newborn-1.jpg',
    },
    {
      key: 'maternity',
      label: 'Maternity',
      image:
        data.maternityGallery[0]?.url ||
        '/images/albums/rahul-babyshower/02.webp',
    },
  ];

  const previewAlbums = data.albums.slice(0, 6);
  const testimonials = data.testimonials;
  const activeTestimonial = testimonials[testimonialIdx] ?? testimonials[0];

  const prevTest = () =>
    setTestimonialIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const nextTest = () =>
    setTestimonialIdx((i) => (i + 1) % testimonials.length);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setTestimonialIdx((i) => (i + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [testimonials.length, testimonialIdx]);

  const waUrl = buildWhatsAppLink(
    data.contact.whatsapp,
    `Hello ${data.contact.studioName}! I would like to discuss my event date and current offers.`
  );

  return (
    <div className="bg-[#F2EFE9]">
      {/* Hero Carousel */}
      <HeroCarousel
        slides={data.heroSlides}
        onBookDate={() => onOpenBooking('Wedding Photography')}
      />

      {/* Floating 5-Category Bar */}
      <CategoryBar
        onSelectCategory={onOpenCategory}
        maternityIconUrl={data.maternityIconUrl}
      />

      {/* OUR PORTFOLIO — Captured Stories */}
      <InView as="section" className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-24">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          <div className="lg:col-span-4 space-y-3.5 sm:space-y-4">
            <p className="font-accent text-[11px] font-medium tracking-[0.26em] text-[#8E7743] uppercase">
              Our Portfolio
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1B15] leading-[1.06]">
              Captured
              <br />
              Stories
            </h2>
            <p className="text-sm text-[#5A574B] leading-relaxed max-w-sm lg:max-w-xs">
              A glimpse of the love, emotions, and celebrations we’ve been a part of
              across weddings, outdoor shoots, newborn, and maternity sessions.
            </p>
            <button
              onClick={onOpenPortfolio}
              className="mt-2 inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#3A382C]/40 text-[#1C1B15] text-xs font-semibold tracking-wide hover:bg-[#1C1B15] hover:text-[#F5F2EC] hover:border-[#1C1B15] transition-all cursor-pointer"
            >
              View Portfolio
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Infinite scrolling left-to-right gallery strip with black edge fade */}
          <div className="lg:col-span-8 -mx-5 sm:mx-0">
            <div className="relative overflow-hidden sm:rounded-2xl marquee-wrapper">
              <div className="animate-marquee-right gap-3.5 sm:gap-5 pr-3.5 sm:pr-5">
                {[...previewAlbums, ...previewAlbums].map((album, idx) => (
                  <button
                    key={`${album.id}-${idx}`}
                    onClick={() => onOpenAlbum(album.id)}
                    className="group relative shrink-0 w-48 sm:w-64 md:w-72 aspect-[4/3.4] rounded-2xl overflow-hidden shadow-md bg-[#26251C] cursor-pointer focus:outline-none text-left"
                    aria-label={album.coupleName}
                  >
                    <img
                      src={album.coverUrl}
                      alt={album.coupleName}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover block"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1B15]/85 via-[#1C1B15]/35 to-transparent px-3.5 pb-3 pt-8">
                      <p className="font-serif text-base sm:text-lg text-[#F5F2EC] leading-tight truncate">
                        {album.coupleName}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
              {/* Left & right progressive blur + black feather fade */}
              <ProgressiveBlur
                direction="left"
                blurLayers={5}
                blurIntensity={0.45}
                className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10"
              />
              <ProgressiveBlur
                direction="right"
                blurLayers={5}
                blurIntensity={0.45}
                className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-20 bg-gradient-to-r from-[#1C1B15] via-[#1C1B15]/50 to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-20 bg-gradient-to-l from-[#1C1B15] via-[#1C1B15]/50 to-transparent z-10"
              />
            </div>
          </div>
        </div>
      </InView>

      {/* ALBUM DELIVERABLES — Video Showcase under Captured Stories */}
      <InView as="section" className="max-w-7xl mx-auto px-5 sm:px-8 pb-14 sm:pb-20">
        <div className="rounded-3xl bg-[#1C1B15] text-[#F5F2EC] overflow-hidden border border-white/10 shadow-xl">
          <div className="grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 space-y-4">
              <p className="font-accent text-[11px] font-medium tracking-[0.26em] text-[#D9BA77] uppercase">
                Album Deliverables
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl leading-[1.08]">
                Handcrafted Albums &amp; Packaging
              </h2>
              <p className="text-sm text-[#DDD7CA]/85 font-light leading-relaxed max-w-sm">
                A closer look at how we finish, pack, and hand over your wedding albums
                and keepsakes with lasting print quality.
              </p>
            </div>
            <div className="lg:col-span-7 relative aspect-video bg-[#14130F]">
              {data.deliverablesVideoUrl ? (
                <video
                  src={data.deliverablesVideoUrl}
                  poster="/images/albums/rajesh-kalpana-wedding/01.webp"
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={data.heroSlides[0]?.imageUrl || FALLBACK_CATEGORY_IMAGE}
                    alt="Album deliverables preview"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B15]/75 via-[#1C1B15]/25 to-transparent" />
                  <div className="relative z-10 flex flex-col items-center gap-3 text-center px-6">
                    <span className="w-16 h-16 rounded-full border border-[#D9BA77]/85 bg-[#1C1B15]/50 backdrop-blur-xs text-[#D9BA77] flex items-center justify-center">
                      <Play className="w-6 h-6 ml-0.5 stroke-[1.5]" />
                    </span>
                    <p className="text-[11px] tracking-[0.24em] uppercase text-[#F5F2EC]/90">
                      Deliverables Reel Coming Soon
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </InView>

      {/* EXPLORE CATEGORIES — Compact quick-access cards */}
      <InView as="section" className="max-w-7xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <p className="font-accent text-[11px] font-medium tracking-[0.26em] text-[#8E7743] uppercase mb-1.5">
              Categories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1B15] leading-tight">
              Explore Our Galleries
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {quickCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => onOpenCategory(cat.key)}
              className="group relative aspect-[3/3.6] rounded-2xl overflow-hidden bg-[#1C1B15] text-left cursor-pointer focus:outline-none shadow-sm hover:shadow-xl transition-shadow last:col-span-2 sm:last:col-span-1"
            >
              <img
                src={cat.image}
                alt={cat.label}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B15]/90 via-[#1C1B15]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between gap-2">
                <p className="font-serif text-lg sm:text-xl text-[#F5F2EC] leading-tight">
                  {cat.label}
                </p>
                <span className="w-7 h-7 rounded-full border border-[#D9BA77]/70 text-[#D9BA77] flex items-center justify-center shrink-0 group-hover:bg-[#D9BA77] group-hover:text-[#1C1B15] transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </InView>

      {/* DELIVERABLES & QUALITY BANNER + OFFERS */}
      <section
        id="packages"
        className="relative bg-[#1C1B15] overflow-hidden scroll-mt-20"
      >
        {/* Video Showcase Banner */}
        <div className="relative min-h-[340px] sm:min-h-[420px] flex items-center">
          {data.qualityVideoUrl ? (
            <video
              src={data.qualityVideoUrl}
              poster="/images/packages-rings.jpg"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-75"
            />
          ) : (
            <img
              src="/images/packages-rings.jpg"
              alt="Deliverables and print quality"
              className="absolute inset-0 w-full h-full object-cover object-right opacity-85"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C1B15] via-[#1C1B15]/82 to-[#1C1B15]/25" />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-16">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <p className="font-accent text-[11px] font-medium tracking-[0.26em] text-[#D9BA77] uppercase mb-3">
                  Our Craft
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-[#F5F2EC] leading-[1.08] mb-4">
                  Deliverables
                  <br />
                  &amp; Quality
                </h2>
                <p className="text-sm text-[#E4DFD4]/85 font-light leading-relaxed mb-7 max-w-sm">
                  See our work style, album finish, and complete quality standards — all
                  in one place before you choose your offer.
                </p>
                <Magnetic intensity={0.22} range={80}>
                  <button
                    onClick={() => setShowPackagesDetail((v) => !v)}
                    className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#D9BA77] text-[#1C1B15] text-xs font-semibold tracking-wide hover:bg-[#C8A760] transition-all cursor-pointer"
                  >
                    {showPackagesDetail ? 'Hide Offer Notes' : 'Explore Offers'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </Magnetic>
              </div>

              {data.qualityVideoUrl && (
                <div className="lg:col-span-6">
                  <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-video bg-[#14130F]">
                    <video
                      src={data.qualityVideoUrl}
                      poster="/images/packages-rings.jpg"
                      controls
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3 Offers displayed directly on the main page (ready for final Instagram offer copy) */}
        <div className="bg-[#232219] border-t border-white/10">
          <InView className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
            <div className="text-center max-w-xl mx-auto mb-10">
              <p className="font-accent text-[11px] font-medium tracking-[0.26em] text-[#D9BA77] uppercase mb-2">
                Exclusive Offers
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#F5F2EC] leading-tight">
                Featured Offers &amp; Albums
              </h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {data.packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="relative flex flex-col transition-transform duration-300 hover:-translate-y-1"
                >
                  {pkg.featured && (
                    <span className="absolute -top-3 right-6 z-20 px-3 py-1 rounded-full bg-[#D9BA77] text-[#1C1B15] text-[10px] font-bold tracking-widest uppercase shadow-md">
                      Most Popular
                    </span>
                  )}
                  <div
                    className={`relative rounded-2xl p-7 flex flex-col flex-1 overflow-hidden ${
                      pkg.featured
                        ? 'bg-[#F7F5F0] text-[#1C1B15] shadow-2xl ring-1 ring-[#D9BA77]'
                        : 'bg-[#1C1B15]/80 text-[#F5F2EC] border border-white/10'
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
                        size={110}
                        className="bg-gradient-to-l from-[#D9BA77] via-[#E5CFA0] to-transparent"
                        transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
                      />
                    )}
                    <div className="relative z-10 flex flex-col flex-1">
                      <h3 className="font-serif text-3xl leading-tight mb-1">{pkg.name}</h3>
                      <p
                        className={`text-xs mb-5 ${
                          pkg.featured ? 'text-[#5A574B]' : 'text-[#CFCAC0]'
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                      <div className="mb-6 pb-5 border-b border-current/15">
                        <span className="font-serif text-4xl font-semibold tabular-nums">{pkg.price}</span>
                        <span
                          className={`text-xs ml-1.5 ${
                            pkg.featured ? 'text-[#6A6555]' : 'text-[#BFB9AC]'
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
                                pkg.featured ? 'text-[#9A7A38]' : 'text-[#D9BA77]'
                              }`}
                            />
                            <span className={pkg.featured ? 'text-[#2D2B22]' : 'text-[#E7E2D8]'}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <button
                        onClick={() => onOpenBooking(`${pkg.name} (${pkg.price})`)}
                        className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                          pkg.featured
                            ? 'bg-[#1C1B15] text-[#F5F2EC] hover:bg-[#323025]'
                            : 'bg-[#D9BA77] text-[#1C1B15] hover:bg-[#C8A760]'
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
            {showPackagesDetail && (
              <p className="text-center text-xs text-[#CFCAC0] mt-6">
                All offers are customizable based on event days, locations, and album
                preferences. Tap any offer above to message us directly on WhatsApp.
              </p>
            )}
          </InView>
        </div>
      </section>

      {/* ABOUT JIRU PHOTOGRAPHY (matching mockup + client's own photo!) */}
      <section
        id="about"
        className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 scroll-mt-20 overflow-hidden"
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-xl bg-[#26251C] aspect-[4/3]">
              <img
                src={data.about.imageUrl}
                alt="Sundar — Founder of Jiru Photography"
                className="w-full h-full object-cover object-[center_59%]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1B15]/85 via-[#1C1B15]/30 to-transparent px-5 pb-4 pt-12">
                <p className="font-serif text-xl sm:text-2xl text-[#F5F2EC] leading-tight">
                  Sundar
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#D9BA77] mt-0.5">
                  Founder – JIRU PHOTOGRAPHY
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="font-accent text-[11px] font-medium tracking-[0.26em] text-[#8E7743] uppercase">
              {data.about.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1B15] leading-[1.08]">
              {data.about.headline}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A574B] leading-relaxed max-w-xl">
              {data.about.description}
            </p>

            {/* Stats row matching mockup */}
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
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — What Our Couples Say (dark olive strip matching mockup) */}
      <section className="bg-[#1C1B15] text-[#F5F2EC] py-12 sm:py-16 border-y border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3">
              <p className="font-accent text-[10px] tracking-[0.28em] uppercase text-[#D9BA77] mb-2">
                Kind Words
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl leading-tight">
                What Our
                <br />
                Couples Say
              </h2>
            </div>

            {activeTestimonial && (
              <div
                key={`quote-${activeTestimonial.id}`}
                className="lg:col-span-5 flex items-start gap-4 animate-slide-ltr"
              >
                <span className="font-serif text-5xl text-[#D9BA77] leading-none -mt-2 select-none">
                  “
                </span>
                <p className="text-sm sm:text-[15px] text-[#E8E3D9] font-light leading-relaxed italic">
                  {activeTestimonial.quote}
                </p>
              </div>
            )}

            {activeTestimonial && (
              <div className="lg:col-span-4 flex items-center justify-between lg:justify-end gap-5">
                <div
                  key={`author-${activeTestimonial.id}`}
                  className="flex items-center gap-3 animate-slide-ltr"
                >
                  <img
                    src={activeTestimonial.avatarUrl}
                    alt={activeTestimonial.couple}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#D9BA77]/70"
                  />
                  <div>
                    <p className="font-serif text-lg text-[#F5F2EC] leading-tight">
                      {activeTestimonial.couple}
                    </p>
                    <div className="flex items-center gap-0.5 text-[#D9BA77] mt-1">
                      {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#D9BA77]" />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={prevTest}
                    aria-label="Previous testimonial"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#F5F2EC]/80 hover:border-[#D9BA77] hover:text-[#D9BA77] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextTest}
                    aria-label="Next testimonial"
                    className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[#F5F2EC]/80 hover:border-[#D9BA77] hover:text-[#D9BA77] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION (Call, WhatsApp, Instagram, Email, Website — requested in call!) */}
      <InView as="section" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 scroll-mt-20">
        <div id="contact" className="text-center max-w-2xl mx-auto mb-12 scroll-mt-24">
          <p className="font-accent text-[11px] font-medium tracking-[0.26em] text-[#8E7743] uppercase mb-2">
            Get In Touch
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1B15]">
            Connect With Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <a
            href={`tel:${data.contact.phone.replace(/[^\d+]/g, '')}`}
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] hover:border-[#D9BA77] hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-3">
              <Phone className="w-4 h-4" />
            </div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#7E7866] mb-1">
              Call
            </p>
            <p className="text-xs font-semibold text-[#1C1B15]">{data.contact.phone}</p>
          </a>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] hover:border-[#D9BA77] hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-3">
              <MessageCircle className="w-4 h-4" />
            </div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#7E7866] mb-1">
              WhatsApp
            </p>
            <p className="text-xs font-semibold text-[#1C1B15]">Chat Directly</p>
          </a>

          <a
            href={data.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] hover:border-[#D9BA77] hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-3">
              <Instagram className="w-4 h-4" />
            </div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#7E7866] mb-1">
              Instagram
            </p>
            <p className="text-xs font-semibold text-[#1C1B15]">
              {data.contact.instagramHandle}
            </p>
          </a>

          <a
            href={`mailto:${data.contact.email}`}
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] hover:border-[#D9BA77] hover:shadow-md transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-3">
              <Mail className="w-4 h-4" />
            </div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#7E7866] mb-1">
              Email
            </p>
            <p className="text-xs font-semibold text-[#1C1B15] break-all">
              {data.contact.email}
            </p>
          </a>

          <a
            href={data.contact.websiteUrl || 'https://www.google.com/maps?q=9.934417,78.0475'}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center p-6 rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] hover:border-[#D9BA77] hover:shadow-md transition-all sm:col-span-2 lg:col-span-1"
          >
            <div className="w-10 h-10 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-3">
              <MapPin className="w-4 h-4" />
            </div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#7E7866] mb-1">
              Location
            </p>
            <p className="text-xs font-semibold text-[#1C1B15]">
              Madurai
            </p>
          </a>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-[#6B6656]">
          <MapPin className="w-3.5 h-3.5 text-[#9A7A38]" />
          {data.contact.address}
        </p>
      </InView>

      {/* BOTTOM CTA BANNER — Let's Capture Your Story (matching mockup) */}
      <section className="relative bg-[#1C1B15] overflow-hidden py-20 sm:py-24">
        <img
          src="/images/albums/selva-mounikasri-reception/01.webp"
          alt="Wedding celebration background"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B15] via-[#1C1B15]/75 to-[#1C1B15]/85" />

        <div className="relative z-10 max-w-3xl mx-auto px-5 text-center">
          <h2 className="font-serif text-4xl sm:text-6xl text-[#F5F2EC] leading-tight mb-4">
            Let’s Capture Your Story
          </h2>
          <p className="text-sm sm:text-base text-[#E2DDD2]/85 font-light mb-9">
            Get in touch with us to book your date or know more about our offers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Magnetic intensity={0.22} range={80} className="w-full sm:w-auto">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#D9BA77] text-[#1C1B15] text-sm font-semibold hover:bg-[#C8A760] transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </Magnetic>
            <Magnetic intensity={0.22} range={80} className="w-full sm:w-auto">
              <button
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full border border-[#D9BA77]/75 text-[#F5F2EC] text-sm font-medium hover:bg-[#D9BA77] hover:text-[#1C1B15] transition-all cursor-pointer"
              >
                Book Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}
