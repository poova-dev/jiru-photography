import { useState, useEffect } from 'react';
import { X, MessageCircle, Calendar, MapPin, User, Phone } from 'lucide-react';
import { buildWhatsAppLink } from '../store/useSiteStore';
import type { SiteData } from '../types';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  data: SiteData;
  presetService?: string;
}

const SERVICE_OPTIONS = [
  'Wedding Photography',
  'Wedding Films',
  'Pre & Post Wedding Shoot',
  'Newborn Photography',
  'Maternity Photography',
  'Complete Wedding Package',
];

export function BookingModal({ open, onClose, data, presetService }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(presetService || 'Wedding Photography');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('Madurai');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (presetService) setService(presetService);
  }, [presetService]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello *${data.contact.studioName}*!`,
      `I would like to inquire and book your photography services.`,
      '',
      `*Name:* ${name || 'Not specified'}`,
      `*Phone:* ${phone || 'Not specified'}`,
      `*Service / Package:* ${service}`,
      `*Event Date:* ${eventDate || 'To be confirmed'}`,
      `*Location:* ${location || 'Madurai'}`,
      notes ? `*Notes:* ${notes}` : '',
    ].filter(Boolean);

    const url = buildWhatsAppLink(data.contact.whatsapp, lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#1C1B15]/80 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-lg bg-[#F7F5F0] rounded-2xl shadow-2xl border border-[#DFD8C8] overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#1C1B15] px-6 py-5 flex items-start justify-between">
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#D9BA77] mb-1">
              Direct WhatsApp Booking
            </p>
            <h3 className="font-serif text-3xl text-[#F5F2EC] leading-none">
              Book Your Date
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#F2EFE9]/70 hover:text-[#D9BA77] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close booking dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-xs text-[#645F50] leading-relaxed">
            Fill in your event details below. Submitting will open WhatsApp with your
            booking summary pre-filled so we can respond immediately.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-[#3A382C] flex items-center gap-1.5 mb-1.5">
                <User className="w-3.5 h-3.5 text-[#9A7A38]" /> Your Name *
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Karthik & Reshma"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8D1C0] text-sm text-[#1C1B15] focus:outline-none focus:border-[#B69349] transition-colors"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#3A382C] flex items-center gap-1.5 mb-1.5">
                <Phone className="w-3.5 h-3.5 text-[#9A7A38]" /> Phone Number *
              </span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8D1C0] text-sm text-[#1C1B15] focus:outline-none focus:border-[#B69349] transition-colors"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#3A382C] mb-1.5 block">
              Service / Package
            </span>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8D1C0] text-sm text-[#1C1B15] focus:outline-none focus:border-[#B69349]"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
              {data.packages.map((p) => (
                <option key={p.id} value={`${p.name} (${p.price})`}>
                  {p.name} — {p.price}
                </option>
              ))}
            </select>
          </label>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-[#3A382C] flex items-center gap-1.5 mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#9A7A38]" /> Event Date
              </span>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8D1C0] text-sm text-[#1C1B15] focus:outline-none focus:border-[#B69349]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#3A382C] flex items-center gap-1.5 mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#9A7A38]" /> Location / Venue
              </span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Madurai"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8D1C0] text-sm text-[#1C1B15] focus:outline-none focus:border-[#B69349]"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#3A382C] mb-1.5 block">
              Additional Details (Optional)
            </span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share event timing, number of days, or special requests..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8D1C0] text-sm text-[#1C1B15] focus:outline-none focus:border-[#B69349] resize-none"
            />
          </label>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#D9BA77] hover:bg-[#C8A760] text-[#1C1B15] text-sm font-semibold tracking-wide transition-colors shadow-md cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            Send Booking Request on WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
