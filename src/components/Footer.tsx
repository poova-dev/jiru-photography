import { Instagram, Mail, Phone, Lock } from 'lucide-react';
import { JiruLogo } from './Navbar';
import type { SiteData } from '../types';

interface FooterProps {
  data: SiteData;
  onNavigate: (view: string, sectionId?: string) => void;
}

export function Footer({ data, onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#15140F] text-[#D8D3C7] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-24 sm:pb-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-white/10">
          <button
            onClick={() => onNavigate('home', 'top')}
            className="cursor-pointer"
            aria-label="Jiru Photography"
          >
            <JiruLogo logoUrl={data.logoUrl} compact />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs tracking-wide">
            <button
              onClick={() => onNavigate('home', 'top')}
              className="hover:text-[#D9BA77] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="hover:text-[#D9BA77] transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="hover:text-[#D9BA77] transition-colors cursor-pointer"
            >
              Services
            </button>
            <button
              onClick={() => onNavigate('portfolio')}
              className="hover:text-[#D9BA77] transition-colors cursor-pointer"
            >
              Portfolio
            </button>
            <button
              onClick={() => onNavigate('packages')}
              className="hover:text-[#D9BA77] transition-colors cursor-pointer"
            >
              Packages
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-[#D9BA77] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={data.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#D9BA77] hover:text-[#D9BA77] transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={`tel:${data.contact.phone.replace(/[^\d+]/g, '')}`}
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#D9BA77] hover:text-[#D9BA77] transition-colors"
              aria-label="Call"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${data.contact.email}`}
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#D9BA77] hover:text-[#D9BA77] transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#9E988B]">
          <p>
            © {new Date().getFullYear()} {data.contact.studioName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              onClick={() => onNavigate('privacy-policy')}
              className="hover:text-[#D9BA77] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1.5 text-[#D9BA77]/80 hover:text-[#D9BA77] transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              Admin Panel
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
