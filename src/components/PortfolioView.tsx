import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { LightboxModal } from './LightboxModal';
import { TextEffect } from './motion-primitives/text-effect';
import { AnimatedBackground } from './motion-primitives/animated-background';
import type { CategoryKey, ClientAlbum, SiteData, WeddingFilm } from '../types';

interface PortfolioViewProps {
  data: SiteData;
  initialCategory: CategoryKey;
  initialAlbumId?: string | null;
  onBackHome: () => void;
  onOpenBooking: (presetService?: string) => void;
}

const TABS: { key: CategoryKey; label: string }[] = [
  { key: 'wedding-photography', label: 'Wedding Photography' },
  { key: 'wedding-films', label: 'Wedding Films' },
  { key: 'pre-post-wedding', label: 'Pre & Post Wedding' },
  { key: 'newborn', label: 'Newborn' },
  { key: 'maternity', label: 'Maternity' },
];

// Alternating aspect ratios for a balanced puzzle / mosaic layout
const PUZZLE_ASPECTS = [
  'aspect-[4/3]',
  'aspect-[4/5]',
  'aspect-[3/2]',
  'aspect-square',
  'aspect-[3/4]',
  'aspect-[16/11]',
];

export function PortfolioView({
  data,
  initialCategory,
  initialAlbumId,
  onBackHome,
  onOpenBooking,
}: PortfolioViewProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>(initialCategory);
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(initialAlbumId ?? null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeFilm, setActiveFilm] = useState<WeddingFilm | null>(null);
  const [featuredFilmIdx, setFeaturedFilmIdx] = useState(0);

  useEffect(() => {
    setActiveCategory(initialCategory);
    if (initialAlbumId) {
      setSelectedAlbumId(initialAlbumId);
    } else {
      setSelectedAlbumId(null);
    }
  }, [initialCategory, initialAlbumId]);

  const selectedAlbum: ClientAlbum | undefined = data.albums.find(
    (a) => a.id === selectedAlbumId
  );

  const categoryAlbums = data.albums.filter((a) => a.category === activeCategory);
  const activeTabInfo = TABS.find((t) => t.key === activeCategory) ?? TABS[0];
  const featuredFilm = data.films[featuredFilmIdx] ?? data.films[0];

  const handleTabChange = (cat: CategoryKey) => {
    setActiveCategory(cat);
    setSelectedAlbumId(null);
    setLightboxIndex(null);
  };

  return (
    <div className="min-h-screen bg-[#F2EFE9] pt-24 pb-20">
      {/* Portfolio Hero Header — Clean, no counts/limits/metadata badges */}
      <div className="bg-[#1C1B15] text-[#F5F2EC] -mt-24 pt-32 pb-12 mb-0">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs tracking-wide text-[#D9BA77] hover:text-[#F5F2EC] transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-accent text-[11px] font-medium tracking-[0.3em] uppercase text-[#D9BA77] mb-2">
                Our Portfolio
              </p>
              <TextEffect
                key={selectedAlbum ? selectedAlbum.id : activeCategory}
                as="h1"
                per="word"
                preset="fade-in-blur"
                speedReveal={1.4}
                className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.015em] leading-none"
              >
                {selectedAlbum ? selectedAlbum.coupleName : activeTabInfo.label}
              </TextEffect>
              {!selectedAlbum && (
                <p className="text-xs sm:text-sm text-[#D6D0C4] mt-3 max-w-xl font-light tracking-wide">
                  {activeCategory === 'wedding-films'
                    ? 'Cinematic documentary & artistic storytelling — direct-hosted wedding films.'
                    : 'A curated collection of timeless moments captured in natural light.'}
                </p>
              )}
            </div>

            {selectedAlbum && (
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-start sm:items-center gap-4 sm:gap-6 md:gap-8 md:text-right border-t md:border-t-0 md:border-l border-[#D9BA77]/25 pt-4 md:pt-0 md:pl-8">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#D9BA77] mb-1">
                    <Calendar className="w-3 h-3" />
                    Date
                  </p>
                  <p className="font-serif text-base sm:text-xl text-[#F5F2EC] tracking-wide leading-tight">
                    {selectedAlbum.date}
                  </p>
                </div>
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#D9BA77] mb-1">
                    <MapPin className="w-3 h-3" />
                    Place
                  </p>
                  <p className="font-serif text-base sm:text-xl text-[#F5F2EC] tracking-wide leading-tight">
                    {selectedAlbum.location}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#D9BA77] mb-1">
                    <Sparkles className="w-3 h-3" />
                    Event
                  </p>
                  <p className="font-serif text-base sm:text-xl text-[#F5F2EC] tracking-wide leading-tight">
                    {selectedAlbum.eventTitle}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Bar — Scrollable on mobile, centered on desktop */}
      {!selectedAlbum && (
        <div className="bg-[#F7F5F0] border-b border-[#E2DBC9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 sm:py-4">
            <div className="flex items-center sm:flex-wrap sm:justify-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
              <AnimatedBackground
                value={activeCategory}
                onValueChange={(val) => {
                  if (val) handleTabChange(val as CategoryKey);
                }}
                className="rounded-full bg-[#1C1B15] shadow-sm"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              >
                {TABS.map((tab) => {
                  const active = activeCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      data-id={tab.key}
                      type="button"
                      className={`shrink-0 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap border ${
                        active
                          ? 'text-[#D9BA77] border-transparent'
                          : 'text-[#4C493D] border-[#D8D1C0] hover:border-[#D9BA77] hover:text-[#1C1B15]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </AnimatedBackground>
            </div>
          </div>
        </div>
      )}

      {/* SELECTED CLIENT ALBUM VIEW — Edge-to-edge zero-gap puzzle grid */}
      {selectedAlbum && (
        <div className="w-full animate-fade-in">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between gap-4 border-b border-[#DED7C7]">
            <button
              onClick={() => setSelectedAlbumId(null)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#3A382C]/30 text-[#1C1B15] text-xs font-medium tracking-wide hover:bg-[#1C1B15] hover:text-[#F5F2EC] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Albums
            </button>

            <button
              onClick={() =>
                onOpenBooking(
                  selectedAlbum.category === 'wedding-photography'
                    ? 'Wedding Photography'
                    : 'Pre & Post Wedding Shoot'
                )
              }
              className="px-5 py-2 rounded-full bg-[#D9BA77] text-[#1C1B15] text-xs font-semibold tracking-wide hover:bg-[#C8A760] transition-colors cursor-pointer"
            >
              Book Similar Shoot
            </button>
          </div>

          <div className="columns-2 lg:columns-3 gap-0 space-y-0">
            {selectedAlbum.photos.map((photo, idx) => (
              <button
                key={photo.id}
                onClick={() => setLightboxIndex(idx)}
                className="block w-full break-inside-avoid overflow-hidden bg-[#1C1B15] cursor-pointer focus:outline-none p-0 m-0"
                aria-label={`${selectedAlbum.coupleName} - ${selectedAlbum.date}`}
              >
                <img
                  src={photo.url}
                  alt={selectedAlbum.coupleName}
                  loading="lazy"
                  decoding="async"
                  className={`w-full ${PUZZLE_ASPECTS[idx % PUZZLE_ASPECTS.length]} object-cover block`}
                />
              </button>
            ))}
          </div>

          <LightboxModal
            photos={selectedAlbum.photos}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onChangeIndex={setLightboxIndex}
            title={selectedAlbum.coupleName}
            date={selectedAlbum.date}
          />
        </div>
      )}

      {/* ZERO-GAP PUZZLE GRID (Wedding Photography & Pre/Post Wedding) — Hover shows ONLY couple name & date */}
      {!selectedAlbum &&
        (activeCategory === 'wedding-photography' ||
          activeCategory === 'pre-post-wedding') && (
          <div className="w-full animate-fade-in">
            <div className="columns-2 lg:columns-3 gap-0 space-y-0">
              {categoryAlbums.map((album, idx) => (
                <button
                  key={album.id}
                  onClick={() => setSelectedAlbumId(album.id)}
                  className="group relative block w-full break-inside-avoid overflow-hidden bg-[#1C1B15] cursor-pointer focus:outline-none p-0 m-0"
                  aria-label={`${album.coupleName} - ${album.date}`}
                >
                  <img
                    src={album.coverUrl}
                    alt={album.coupleName}
                    loading="lazy"
                    decoding="async"
                    className={`w-full ${PUZZLE_ASPECTS[idx % PUZZLE_ASPECTS.length]} object-cover block transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                  />
                  <div className="absolute inset-0 bg-[#1C1B15]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center px-6 text-center">
                    <p className="font-serif text-2xl sm:text-[28px] text-[#F5F2EC] tracking-wide leading-tight">
                      {album.coupleName}
                    </p>
                    <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#D9BA77] mt-2">
                      {album.date}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

      {/* WEDDING FILMS (Featured Hero Slider + Editorial Film Rows) */}
      {!selectedAlbum && activeCategory === 'wedding-films' && featuredFilm && (
        <div className="animate-fade-in">
          {/* Featured Cinematic Hero Slider */}
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-14">
            <div className="relative aspect-[16/8.2] min-h-[320px] bg-[#1C1B15] rounded-xl overflow-hidden shadow-2xl">
              <img
                key={featuredFilm.id}
                src={featuredFilm.thumbnailUrl}
                alt={featuredFilm.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B15]/75 via-[#1C1B15]/20 to-[#1C1B15]/15" />

              {/* Left counter */}
              <div className="hidden sm:flex items-center gap-3 absolute left-8 bottom-10 text-[#F5F2EC]">
                <span className="font-serif italic text-xl tracking-wider tabular-nums">
                  {String(featuredFilmIdx + 1).padStart(2, '0')} of{' '}
                  {String(data.films.length).padStart(2, '0')}
                </span>
              </div>

              {/* Right vertical pagination bar */}
              <div className="hidden sm:flex flex-col items-center gap-2 absolute right-8 top-1/2 -translate-y-1/2 z-20">
                {data.films.map((film, idx) => (
                  <button
                    key={film.id}
                    onClick={() => setFeaturedFilmIdx(idx)}
                    aria-label={`Select film ${idx + 1}`}
                    className={`w-[2px] transition-all cursor-pointer ${
                      idx === featuredFilmIdx
                        ? 'h-8 bg-[#D9BA77]'
                        : 'h-4 bg-white/40 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>

              {/* Center circular play button */}
              <button
                onClick={() => setActiveFilm(featuredFilm)}
                aria-label={`Play ${featuredFilm.title}`}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-white/80 bg-[#1C1B15]/30 backdrop-blur-[2px] flex items-center justify-center text-white hover:bg-[#D9BA77] hover:border-[#D9BA77] hover:text-[#1C1B15] transition-all duration-300 cursor-pointer"
              >
                <Play className="w-7 h-7 stroke-[1.3] ml-1" />
              </button>

              <div className="absolute inset-x-0 bottom-7 sm:bottom-10 px-6 text-center pointer-events-none">
                <p className="font-serif text-xl sm:text-3xl md:text-4xl tracking-[0.12em] uppercase text-[#F5F2EC] leading-tight">
                  Cinematic Wedding Films
                </p>
                <p className="text-[11px] tracking-[0.24em] uppercase text-[#D9BA77] mt-2">
                  {featuredFilm.coupleName}
                </p>
              </div>

              {data.films.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setFeaturedFilmIdx(
                        (i) => (i - 1 + data.films.length) % data.films.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#1C1B15]/40 text-white/90 hover:bg-[#D9BA77] hover:text-[#1C1B15] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Previous film"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setFeaturedFilmIdx((i) => (i + 1) % data.films.length)}
                    className="absolute right-14 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#1C1B15]/40 text-white/90 hover:bg-[#D9BA77] hover:text-[#1C1B15] flex items-center justify-center transition-colors cursor-pointer hidden sm:flex"
                    aria-label="Next film"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Editorial Film Rows */}
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-2 pb-10">
            <div className="border-b border-[#DCD4C3] pb-4 mb-12">
              <p className="text-xs font-bold tracking-[0.26em] uppercase text-[#1C1B15]">
                Featured Films
              </p>
            </div>

            <div className="space-y-16">
              {data.films.map((film, idx) => {
                const reverse = idx % 2 === 1;
                return (
                  <article
                    key={film.id}
                    className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    <div
                      className={`lg:col-span-7 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <button
                        onClick={() => setActiveFilm(film)}
                        className="relative block w-full aspect-video rounded-lg bg-[#1C1B15] overflow-hidden shadow-lg cursor-pointer focus:outline-none"
                      >
                        <img
                          src={film.thumbnailUrl}
                          alt={film.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full border border-white/85 bg-[#1C1B15]/35 backdrop-blur-[1px] text-white flex items-center justify-center hover:bg-[#D9BA77] hover:border-[#D9BA77] hover:text-[#1C1B15] transition-all duration-300">
                            <Play className="w-6 h-6 stroke-[1.3] ml-0.5" />
                          </div>
                        </div>
                      </button>
                    </div>

                    <div
                      className={`lg:col-span-5 ${reverse ? 'lg:order-1 lg:text-right' : 'lg:order-2'}`}
                    >
                      <h3 className="font-serif text-3xl sm:text-4xl text-[#1C1B15] leading-snug mb-3">
                        {film.title} | {film.coupleName}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5A574B] leading-relaxed mb-6">
                        {film.description}
                      </p>

                      <button
                        onClick={() => setActiveFilm(film)}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#1C1B15]/35 text-[#1C1B15] text-xs font-semibold tracking-wide hover:bg-[#1C1B15] hover:text-[#D9BA77] transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        Watch Film
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Direct Film Player Modal */}
          {activeFilm &&
            createPortal(
              <div
                className="fixed inset-0 z-[110] bg-[#12110D]/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
                onClick={() => setActiveFilm(null)}
              >
                <div
                  className="w-full max-w-4xl bg-[#1C1B15] rounded-2xl overflow-hidden border border-[#D9BA77]/30 shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                    <div>
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#D9BA77]">
                        {activeFilm.coupleName}
                      </p>
                      <h3 className="font-serif text-2xl text-[#F5F2EC]">
                        {activeFilm.title}
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveFilm(null)}
                      className="p-2 rounded-full bg-white/10 text-white hover:bg-[#D9BA77] hover:text-[#1C1B15] transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {activeFilm.videoUrl ? (
                    <video
                      src={activeFilm.videoUrl}
                      controls
                      autoPlay
                      className="w-full aspect-video bg-black"
                    />
                  ) : (
                    <div className="relative aspect-video bg-[#14130F] flex flex-col items-center justify-center p-8 text-center">
                      <img
                        src={activeFilm.thumbnailUrl}
                        alt={activeFilm.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-25"
                      />
                      <div className="relative z-10 max-w-md space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-full bg-[#D9BA77]/20 border border-[#D9BA77] flex items-center justify-center text-[#D9BA77]">
                          <Play className="w-7 h-7 ml-0.5" />
                        </div>
                        <h4 className="font-serif text-3xl text-[#F5F2EC]">
                          Film Coming Soon
                        </h4>
                        <p className="text-xs text-[#DDD7CA] leading-relaxed">
                          This wedding film will be published shortly. Reach out on WhatsApp to request a private preview.
                        </p>
                        <button
                          onClick={() => {
                            setActiveFilm(null);
                            onOpenBooking('Wedding Films');
                          }}
                          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D9BA77] text-[#1C1B15] text-xs font-semibold hover:bg-[#C8A760] transition-colors cursor-pointer"
                        >
                          Request Preview
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>,
              document.body
            )}
        </div>
      )}

      {/* ZERO-GAP PUZZLE GRID GALLERIES (Newborn & Maternity) */}
      {!selectedAlbum &&
        (activeCategory === 'newborn' || activeCategory === 'maternity') &&
        (() => {
          const gallery =
            activeCategory === 'newborn' ? data.newbornGallery : data.maternityGallery;

          return (
            <div className="w-full animate-fade-in">
              <div className="columns-2 lg:columns-3 gap-0 space-y-0">
                {gallery.map((photo, idx) => (
                  <button
                    key={photo.id}
                    onClick={() => setLightboxIndex(idx)}
                    className="block w-full break-inside-avoid overflow-hidden bg-[#1C1B15] cursor-pointer focus:outline-none p-0 m-0"
                    aria-label={activeTabInfo.label}
                  >
                    <img
                      src={photo.url}
                      alt={activeTabInfo.label}
                      loading="lazy"
                      decoding="async"
                      className={`w-full ${PUZZLE_ASPECTS[idx % PUZZLE_ASPECTS.length]} object-cover block`}
                    />
                  </button>
                ))}
              </div>

              <LightboxModal
                photos={gallery}
                index={lightboxIndex}
                onClose={() => setLightboxIndex(null)}
                onChangeIndex={setLightboxIndex}
                title={activeTabInfo.label}
              />
            </div>
          );
        })()}
    </div>
  );
}
