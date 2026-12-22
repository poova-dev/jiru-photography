import { Instagram, Phone, MessageCircle, CalendarCheck } from 'lucide-react';
import { buildWhatsAppLink } from '../store/useSiteStore';
import type { SiteData } from '../types';

interface FloatingActionsProps {
  data: SiteData;
  onOpenBooking: () => void;
}

export function FloatingActions({ data, onOpenBooking }: FloatingActionsProps) {
  const cleanPhone = data.contact.phone.replace(/[^\d+]/g, '');
  const waUrl = buildWhatsAppLink(
    data.contact.whatsapp,
    `Hello ${data.contact.studioName}, I would like to know more about your packages and availability.`
  );

  return (
    <>
      {/* Left side — Combined Book Now + WhatsApp pill */}
      <div className="fixed bottom-4 left-3 sm:bottom-5 sm:left-6 z-40">
        <div className="flex items-center rounded-full bg-[#D9BA77] text-[#1C1B15] shadow-[0_8px_28px_rgba(28,27,21,0.28)] border border-[#E5CFA0] overflow-hidden">
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase hover:bg-[#C8A760] transition-colors cursor-pointer"
          >
            <CalendarCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Book Now
          </button>
          <span className="w-[1px] h-4 sm:h-5 bg-[#1C1B15]/20" />
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            className="px-3 py-2 sm:px-3.5 sm:py-2.5 hover:bg-[#C8A760] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
        </div>
      </div>

      {/* Right side — Professional icon-only Instagram & Call buttons */}
      <div className="fixed bottom-4 right-3 sm:bottom-5 sm:right-6 z-40 flex flex-col items-end gap-2">
        <a
          href={data.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={`Instagram: ${data.contact.instagramHandle}`}
          aria-label="Instagram"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(221,42,123,0.35)] hover:shadow-[0_10px_24px_rgba(221,42,123,0.48)] hover:scale-105 transition-all"
        >
          <Instagram className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.9]" />
        </a>

        <a
          href={`tel:${cleanPhone}`}
          title={`Call ${data.contact.phone}`}
          aria-label="Call Now"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1B4332] border border-[#2D6A4F]/80 text-[#F5F2EC] flex items-center justify-center shadow-[0_6px_18px_rgba(27,67,50,0.38)] hover:bg-[#23533F] hover:scale-105 transition-all"
        >
          <Phone className="w-4 h-4 stroke-[2] text-[#D9BA77]" />
        </a>
      </div>
    </>
  );
}
