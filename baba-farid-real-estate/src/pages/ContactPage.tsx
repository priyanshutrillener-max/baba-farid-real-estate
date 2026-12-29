import { Phone, MessageCircle, MapPin, Instagram, ArrowUpRight, Info } from 'lucide-react';
import { BRAND, buildWhatsAppLink } from '../data/properties';
import { ContactForm } from '../components/ContactForm';

interface ContactPageProps {
  defaultSubject?: string;
}

export function ContactPage({ defaultSubject = '' }: ContactPageProps) {
  return (
    <div className="min-h-screen bg-[#080B10] pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D7B56D]">
            Direct Advisory
          </p>
          <h1 className="mt-3 font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-[#F5F3EE] leading-[0.98]">
            Get in <span className="italic text-[#D7B56D]">Touch</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#F5F3EE]/68">
            Reach out for live verified properties, independent houses, plots, and
            commercial opportunities in Faridkot, Punjab.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Direct Channel Cards */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href={BRAND.phoneHref}
              className="group flex items-center justify-between rounded-3xl border border-[#D7B56D]/22 bg-[#0C121B] p-6 transition-all hover:border-[#D7B56D]"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D7B56D]/40 bg-[#D7B56D]/12 text-[#D7B56D]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D7B56D]">
                    Phone Call
                  </p>
                  <p className="mt-1 text-lg font-medium text-[#F5F3EE]">
                    {BRAND.phoneDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#D7B56D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={buildWhatsAppLink(
                'Hello Baba Farid Real Estate, I would like to enquire about properties in Faridkot.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-3xl border border-[#D7B56D]/22 bg-[#0C121B] p-6 transition-all hover:border-[#D7B56D]"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D7B56D]/40 bg-[#D7B56D]/12 text-[#D7B56D]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D7B56D]">
                    WhatsApp Direct
                  </p>
                  <p className="mt-1 text-lg font-medium text-[#F5F3EE]">
                    Start Instant Chat
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#D7B56D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-3xl border border-[#F5F3EE]/12 bg-[#0C121B] p-6 transition-all hover:border-[#D7B56D]/55"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F5F3EE]/18 bg-[#071426] text-[#D7B56D]">
                  <Instagram className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F3EE]/55">
                    Instagram
                  </p>
                  <p className="mt-1 text-base font-medium text-[#F5F3EE]">
                    {BRAND.instagramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#D7B56D]" />
            </a>

            {/* Location Info (honestly omitting exact pin/map until verified address is supplied) */}
            <div className="rounded-3xl border border-[#F5F3EE]/12 bg-[#071426]/65 p-6 space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-[#D7B56D]" />
                <p className="text-base font-medium text-[#F5F3EE]">{BRAND.city}</p>
              </div>
              <p className="flex items-start gap-2 rounded-xl border border-[#F5F3EE]/10 bg-[#080B10]/60 p-3.5 text-xs leading-relaxed text-[#F5F3EE]/62">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D7B56D]" />
                <span>
                  An interactive Google Maps office pin is intentionally withheld until a
                  verified exact street address is confirmed directly by the business.
                  Contact via phone or WhatsApp for exact meeting directions.
                </span>
              </p>
            </div>
          </div>

          {/* Right: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm defaultSubject={defaultSubject} />
          </div>
        </div>
      </div>
    </div>
  );
}
