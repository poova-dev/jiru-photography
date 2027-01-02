import { useState, useCallback, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { PortfolioView } from './components/PortfolioView';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { PackagesPage } from './components/PackagesPage';
import { ContactPage } from './components/ContactPage';
import { AdminPanel } from './components/AdminPanel';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { NotFoundPage } from './components/NotFoundPage';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingActions } from './components/FloatingActions';
import { ScrollProgress } from './components/motion-primitives/scroll-progress';
import { useSiteStore } from './store/useSiteStore';
import type { CategoryKey } from './types';

type ViewMode =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'packages'
  | 'contact'
  | 'privacy-policy'
  | 'admin'
  | 'not-found';

const PATH_TO_VIEW: Record<string, ViewMode> = {
  '/': 'home',
  '/index.html': 'home',
  '/about': 'about',
  '/services': 'services',
  '/portfolio': 'portfolio',
  '/packages': 'packages',
  '/offers': 'packages',
  '/contact': 'contact',
  '/privacy-policy': 'privacy-policy',
  '/privacy': 'privacy-policy',
  '/admin': 'admin',
};

const VIEW_TO_PATH: Record<Exclude<ViewMode, 'not-found'>, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  portfolio: '/portfolio',
  packages: '/packages',
  contact: '/contact',
  'privacy-policy': '/privacy-policy',
  admin: '/admin',
};

function getInitialView(): ViewMode {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return PATH_TO_VIEW[path] ?? 'not-found';
}

export default function App() {
  const {
    data,
    updateData,
    resetToDefaults,
    saveToCloud,
    syncStatus,
    syncError,
    lastSavedAt,
    storageWarning,
    isDirty,
  } = useSiteStore();
  const [view, setView] = useState<ViewMode>(getInitialView);
  const [portfolioCategory, setPortfolioCategory] = useState<CategoryKey>('wedding-photography');
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onPopState = () => {
      setView(getInitialView());
      setSelectedAlbumId(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const pushRoute = (nextView: Exclude<ViewMode, 'not-found'>) => {
    const targetPath = VIEW_TO_PATH[nextView];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  };

  const handleNavigate = useCallback((targetView: string, sectionId?: string) => {
    const dedicatedPages: Exclude<ViewMode, 'home' | 'not-found'>[] = [
      'about',
      'services',
      'portfolio',
      'packages',
      'contact',
      'privacy-policy',
      'admin',
    ];
    if (dedicatedPages.includes(targetView as Exclude<ViewMode, 'home' | 'not-found'>)) {
      if (targetView === 'portfolio') {
        setSelectedAlbumId(null);
      }
      const next = targetView as Exclude<ViewMode, 'home' | 'not-found'>;
      setView(next);
      pushRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setView('home');
    pushRoute('home');
    setSelectedAlbumId(null);
    if (sectionId && sectionId !== 'top') {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenCategory = useCallback((category: CategoryKey) => {
    setPortfolioCategory(category);
    setSelectedAlbumId(null);
    setView('portfolio');
    pushRoute('portfolio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenAlbum = useCallback(
    (albumId: string) => {
      const album = data.albums.find((a) => a.id === albumId);
      if (album) {
        setPortfolioCategory(album.category);
        setSelectedAlbumId(albumId);
        setView('portfolio');
        pushRoute('portfolio');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [data.albums]
  );

  const handleOpenBooking = useCallback((preset?: string) => {
    setBookingService(preset);
    setBookingOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F2EFE9] text-[#1C1B15]">
      <ScrollProgress className="fixed top-0 left-0 right-0 z-[70] h-[2px] bg-gradient-to-r from-[#B89348] via-[#D9BA77] to-[#EBD29B]" />
      <Navbar
        data={data}
        activeView={view}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            data={data}
            onOpenCategory={handleOpenCategory}
            onOpenPortfolio={() => handleNavigate('portfolio')}
            onOpenAlbum={handleOpenAlbum}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {view === 'about' && (
          <AboutPage
            data={data}
            onBackHome={() => handleNavigate('home', 'top')}
            onOpenPortfolio={() => handleNavigate('portfolio')}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {view === 'services' && (
          <ServicesPage
            data={data}
            onBackHome={() => handleNavigate('home', 'top')}
            onOpenCategory={handleOpenCategory}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {view === 'portfolio' && (
          <PortfolioView
            data={data}
            initialCategory={portfolioCategory}
            initialAlbumId={selectedAlbumId}
            onBackHome={() => handleNavigate('home', 'top')}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {view === 'packages' && (
          <PackagesPage
            data={data}
            onBackHome={() => handleNavigate('home', 'top')}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {view === 'contact' && (
          <ContactPage
            data={data}
            onBackHome={() => handleNavigate('home', 'top')}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {view === 'privacy-policy' && (
          <PrivacyPolicyPage
            data={data}
            onBackHome={() => handleNavigate('home', 'top')}
          />
        )}

        {view === 'admin' && (
          <AdminPanel
            data={data}
            onUpdateData={updateData}
            onReset={resetToDefaults}
            onSaveToCloud={saveToCloud}
            syncStatus={syncStatus}
            syncError={syncError}
            lastSavedAt={lastSavedAt}
            storageWarning={storageWarning}
            isDirty={isDirty}
            onBackHome={() => handleNavigate('home', 'top')}
          />
        )}

        {view === 'not-found' && (
          <NotFoundPage
            onBackHome={() => handleNavigate('home', 'top')}
            onOpenPortfolio={() => handleNavigate('portfolio')}
          />
        )}
      </main>

      <Footer data={data} onNavigate={handleNavigate} />

      <FloatingActions data={data} onOpenBooking={() => handleOpenBooking()} />

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        data={data}
        presetService={bookingService}
      />
    </div>
  );
}
