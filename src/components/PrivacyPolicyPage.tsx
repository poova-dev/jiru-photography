import { ArrowLeft, Shield, Mail, Phone, MapPin } from 'lucide-react';
import type { SiteData } from '../types';

interface PrivacyPolicyPageProps {
  data: SiteData;
  onBackHome: () => void;
}

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: [
      'When you inquire about our wedding photography, wedding films, pre-wedding, post-wedding, newborn, or maternity services through our website, phone, email, or WhatsApp, we may collect personal information you voluntarily provide — including your name, phone number, email address, event date, venue location, and preferred package details.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    body: [
      'We use your information solely to respond to booking inquiries, confirm event availability, share tailored package quotes, coordinate photography and videography services, and deliver your completed photographs, films, and albums.',
      'We do not sell, rent, or trade your personal information to third parties for marketing purposes.',
    ],
  },
  {
    title: '3. Client Photographs, Films & Portfolio',
    body: [
      'Protecting your personal memories is central to our work. Select wedding stories, portraits, and highlight films may be showcased on our website portfolio or social media channels to illustrate our style.',
      'If you prefer that your event photographs or films remain private and not be featured publicly, please let us know in advance and we will respect your privacy.',
    ],
  },
  {
    title: '4. Third-Party Links & Services',
    body: [
      'Our website may contain links to external services such as WhatsApp, Instagram, and Google Maps. These third-party platforms operate under their own privacy policies, and we encourage you to review them when using those services.',
    ],
  },
  {
    title: '5. Local Browser Storage',
    body: [
      'Certain studio preferences and gallery preview updates made through the Admin Panel may be stored locally in your web browser using localStorage to support smooth editing and previewing.',
    ],
  },
  {
    title: '6. Data Security & Retention',
    body: [
      'We take reasonable measures to protect the personal details you share with us. Event records and inquiry details are retained only as long as necessary to fulfill your booking, deliver final media, and provide customer support.',
    ],
  },
  {
    title: '7. Updates to This Policy',
    body: [
      'We may update this Privacy Policy from time to time to reflect changes in our services or legal requirements. Any updates will be posted on this page with an updated effective date.',
    ],
  },
];

export function PrivacyPolicyPage({ data, onBackHome }: PrivacyPolicyPageProps) {
  return (
    <div className="min-h-screen bg-[#F2EFE9] pt-24 pb-20">
      {/* Hero */}
      <div className="bg-[#1C1B15] text-[#F5F2EC] -mt-24 pt-32 pb-14">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs tracking-wide text-[#D9BA77] hover:text-[#F5F2EC] transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>

          <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-[#D9BA77] mb-2">
            <Shield className="w-3.5 h-3.5" />
            Legal
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-none">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#D6D0C4] mt-3 max-w-2xl">
            How {data.contact.studioName} collects, uses, and protects your personal
            information and cherished memories.
          </p>
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#B9B19F] mt-4">
            Last Updated: December 2026
          </p>
        </div>
      </div>

      {/* Policy Content */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="bg-[#F7F5F0] rounded-3xl border border-[#E2DBC9] p-7 sm:p-12 shadow-sm space-y-8">
          <p className="text-sm sm:text-[15px] text-[#5A574B] leading-relaxed">
            Welcome to <strong className="text-[#1C1B15]">{data.contact.studioName}</strong>{' '}
            (founded by <strong className="text-[#1C1B15]">Sundar</strong>, based in
            Madurai, Tamil Nadu). Your privacy matters to us. This policy explains what
            information we collect and how we handle it responsibly.
          </p>

          <div className="space-y-7 pt-2">
            {SECTIONS.map((section) => (
              <div
                key={section.title}
                className="pt-6 border-t border-[#E2DBC9] space-y-2.5"
              >
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1B15]">
                  {section.title}
                </h2>
                {section.body.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-[15px] text-[#5A574B] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Contact Box */}
          <div className="pt-8 border-t border-[#E2DBC9]">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1B15] mb-3">
              8. Contact Us
            </h2>
            <p className="text-sm text-[#5A574B] leading-relaxed mb-5">
              If you have any questions about this Privacy Policy or wish to request
              removal of your images from our portfolio, please reach out directly:
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 text-xs font-medium text-[#1C1B15]">
              <a
                href={`mailto:${data.contact.email}`}
                className="inline-flex items-center gap-2 hover:text-[#8E7743] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#9A7A38]" />
                {data.contact.email}
              </a>
              <a
                href={`tel:${data.contact.phone.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center gap-2 hover:text-[#8E7743] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#9A7A38]" />
                {data.contact.phone}
              </a>
              <span className="inline-flex items-center gap-2 text-[#5A574B]">
                <MapPin className="w-4 h-4 text-[#9A7A38]" />
                {data.contact.address}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
