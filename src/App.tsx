import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { PortfolioView } from './components/PortfolioView';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { PackagesPage } from './components/PackagesPage';
import { ContactPage } from './components/ContactPage';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingActions } from './components/FloatingActions';
import { useSiteStore } from './store/useSiteStore';
import type { CategoryKey } from './types';

type ViewMode =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'packages'
  | 'contact'
  | 'admin';

export default function App() {
  const { data, updateData, resetToDefaults } = useSiteStore();
  const [view, setView] = useState<ViewMode>('home');
  const [portfolioCategory, setPortfolioCategory] = useState<CategoryKey>('wedding-photography');
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [adminTab, setAdminTab] = useState<string>('branding');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string | undefined>(undefined);

  const handleNavigate = useCallback((targetView: string, sectionId?: string) => {
    const dedicatedPages: ViewMode[] = [
      'about',
      'services',
      'portfolio',
      'packages',
      'contact',
      'admin',
    ];
    if (dedicatedPages.includes(targetView as ViewMode)) {
      if (targetView === 'portfolio') {
        setSelectedAlbumId(null);
      }
      setView(targetView as ViewMode);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setView('home');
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenAlbum = useCallback(
    (albumId: string) => {
      const album = data.albums.find((a) => a.id === albumId);
      if (album) {
        setPortfolioCategory(album.category);
        setSelectedAlbumId(albumId);
        setView('portfolio');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [data.albums]
  );

  const handleOpenBooking = useCallback((preset?: string) => {
    setBookingService(preset);
    setBookingOpen(true);
  }, []);

  const handleOpenAdminTab = useCallback((tabId: string) => {
    setAdminTab(tabId);
    setView('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F2EFE9] text-[#1C1B15]">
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
            onOpenAdminTab={handleOpenAdminTab}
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

        {view === 'admin' && (
          <AdminPanel
            data={data}
            initialTab={adminTab}
            onUpdateData={updateData}
            onReset={resetToDefaults}
            onBackHome={() => handleNavigate('home', 'top')}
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
