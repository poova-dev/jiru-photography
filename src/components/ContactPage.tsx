import { ArrowLeft, Phone, Mail, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../store/useSiteStore';
import { TextEffect } from './motion-primitives/text-effect';
import { InView } from './motion-primitives/in-view';
import type { SiteData } from '../types';

interface ContactPageProps {
  data: SiteData;
  onBackHome: () => void;
  onOpenBooking: (presetService?: string) => void;
}

export function ContactPage({
  data,
  onBackHome,
  onOpenBooking,
}: ContactPageProps) {
  const cleanPhone = data.contact.phone.replace(/[^\d+]/g, '');
  const waUrl = buildWhatsAppLink(
    data.contact.whatsapp,
    `Hello ${data.contact.studioName}! I would like to discuss my event date and current offers.`
  );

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
            Get In Touch
          </p>
          <TextEffect
            as="h1"
            per="word"
            preset="fade-in-blur"
            speedReveal={1.4}
            className="font-serif text-4xl sm:text-5xl md:text-6xl leading-none"
          >
            Contact Us
          </TextEffect>
          <p className="text-xs sm:text-sm text-[#D6D0C4] mt-3 max-w-xl">
            We would love to hear about your special day. Reach out via phone, WhatsApp,
            Instagram, or email to check availability.
          </p>
        </div>
      </div>

      {/* Contact Cards */}
      <InView as="section" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-14">
          <a
            href={`tel:${cleanPhone}`}
            className="flex flex-col items-center text-center p-7 rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] hover:border-[#D9BA77] hover:shadow-md transition-all"
          >
            <div className="w-11 h-11 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-3.5">
              <Phone className="w-4 h-4" />
            </div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#7E7866] mb-1">
              Call Now
            </p>
            <p className="text-xs font-semibold text-[#1C1B15]">{data.contact.phone}</p>
          </a>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center p-7 rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] hover:border-[#D9BA77] hover:shadow-md transition-all"
          >
            <div className="w-11 h-11 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-3.5">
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
            className="flex flex-col items-center text-center p-7 rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] hover:border-[#D9BA77] hover:shadow-md transition-all"
          >
            <div className="w-11 h-11 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-3.5">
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
            className="flex flex-col items-center text-center p-7 rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] hover:border-[#D9BA77] hover:shadow-md transition-all"
          >
            <div className="w-11 h-11 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-3.5">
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
            className="flex flex-col items-center text-center p-7 rounded-2xl bg-[#F7F5F0] border border-[#E2DBC9] hover:border-[#D9BA77] hover:shadow-md transition-all sm:col-span-2 lg:col-span-1"
          >
            <div className="w-11 h-11 rounded-full bg-[#1C1B15] text-[#D9BA77] flex items-center justify-center mb-3.5">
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

        {/* Booking Callout Box */}
        <div className="rounded-3xl bg-[#1C1B15] text-[#F5F2EC] p-10 sm:p-14 text-center max-w-3xl mx-auto shadow-xl">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#D9BA77] mb-3">
            Let’s Talk
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl leading-tight mb-4">
            Reserve Your Date
          </h2>
          <p className="text-sm text-[#D6D0C4] font-light leading-relaxed mb-8 max-w-lg mx-auto">
            Share your event date, venue, and preferred services, and we will get back to
            you promptly with availability and tailored options.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#D9BA77] text-[#1C1B15] text-xs font-semibold tracking-wide hover:bg-[#C8A760] transition-colors cursor-pointer"
            >
              Open Booking Form
            </button>
            <a
              href={`tel:${cleanPhone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-[#D9BA77]/70 text-[#F5F2EC] text-xs font-semibold tracking-wide hover:bg-[#D9BA77] hover:text-[#1C1B15] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              Call {data.contact.phone}
            </a>
          </div>
          <p className="mt-8 flex items-center justify-center gap-1.5 text-xs text-[#CFCAC0]">
            <MapPin className="w-3.5 h-3.5 text-[#D9BA77]" />
            {data.contact.address}
          </p>
        </div>
      </InView>
    </div>
  );
}
