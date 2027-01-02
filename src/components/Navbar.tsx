import { useState, useEffect } from 'react';
import { ArrowRight, Menu, X, Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { Magnetic } from './motion-primitives/magnetic';
import type { SiteData } from '../types';

interface NavbarProps {
  data: SiteData;
  activeView: string;
  onNavigate: (view: string, sectionId?: string) => void;
  onOpenBooking: (presetService?: string) => void;
}

export function JiruLogo({ logoUrl, compact = false }: { logoUrl: string | null; compact?: boolean }) {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt="Jiru Photography"
        className={`${compact ? 'h-9' : 'h-11'} w-auto object-contain`}
      />
    );
  }

  return (
    <div className="flex flex-col items-center leading-none select-none">
      <div className="flex items-center gap-1 text-[#D9BA77] mb-0.5">
        <span className="h-[1px] w-3 bg-[#D9BA77]/70" />
        <Camera className="w-3.5 h-3.5 stroke-[1.5]" />
        <span className="h-[1px] w-3 bg-[#D9BA77]/70" />
      </div>
      <span
        className={`font-accent inline-flex items-baseline ${compact ? 'text-[19px]' : 'text-[22px]'} tracking-[0.22em] font-medium text-[#F5F2EC]`}
      >
        <span className="inline-block text-[0.94em]">J</span>
        <span>IRU</span>
      </span>
      <span className="text-[8px] font-medium tracking-[0.38em] text-[#D9BA77]/90 uppercase mt-0.5">
        Photography
      </span>
    </div>
  );
}

export function Navbar({ data, activeView, onNavigate, onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isOverlay = activeView === 'home' && !scrolled;

  const navItems = [
    { label: 'Home', view: 'home', sectionId: 'top' },
    { label: 'About', view: 'about', sectionId: undefined },
    { label: 'Services', view: 'services', sectionId: undefined },
    { label: 'Portfolio', view: 'portfolio', sectionId: undefined },
    { label: 'Offers', view: 'packages', sectionId: undefined },
    { label: 'Contact', view: 'contact', sectionId: undefined },
  ];

  const handleLink = (view: string, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isOverlay
          ? 'bg-gradient-to-b from-[#1C1B15]/85 via-[#1C1B15]/45 to-transparent py-4'
          : 'bg-[#1C1B15]/95 backdrop-blur-md shadow-lg shadow-black/10 py-3 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <button
          onClick={() => handleLink('home', 'top')}
          className="cursor-pointer focus:outline-none"
          aria-label="Jiru Photography Home"
        >
          <JiruLogo logoUrl={data.logoUrl} compact={scrolled} />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeView === item.view;
            return (
              <button
                key={item.label}
                onClick={() => handleLink(item.view, item.sectionId)}
                className={`relative text-[13px] tracking-wide font-medium transition-colors cursor-pointer pb-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D9BA77]/60 rounded-sm ${
                  isActive
                    ? 'text-[#D9BA77]'
                    : 'text-[#F2EFE9]/90 hover:text-[#D9BA77]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D9BA77] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Magnetic intensity={0.22} range={70}>
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#D9BA77]/80 text-[#F5F2EC] text-[13px] font-medium tracking-wide hover:bg-[#D9BA77] hover:text-[#1C1B15] transition-all cursor-pointer"
            >
              Book Now
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Magnetic>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-[#F5F2EC] hover:text-[#D9BA77] cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1C1B15] border-t border-white/10 px-6 py-6 space-y-4 animate-fade-in">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleLink(item.view, item.sectionId)}
                className="text-left text-base text-[#F2EFE9] hover:text-[#D9BA77] py-1.5 border-b border-white/5 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D9BA77] text-[#1C1B15] text-sm font-semibold cursor-pointer"
          >
            Book Now on WhatsApp
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
