import { Instagram, Phone, MessageCircle, MapPin, ArrowUpRight } from 'lucide-react';
import { PageRoute } from '../types/property';
import { BRAND, buildWhatsAppLink } from '../data/properties';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative border-t border-[#D7B56D]/20 bg-[#06090F] pt-20 pb-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D7B56D]/60 to-transparent" />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 pb-16">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 overflow-hidden rounded-full border border-[#D7B56D]/55 bg-[#080B10] shadow-gold-glow">
                <img
                  src={BRAND.crestImage}
                  alt="Baba Farid Real Estate Crest"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-serif text-2xl tracking-[0.18em] text-[#D7B56D]">
                  BABA FARID
                </p>
                <p className="text-[11px] uppercase tracking-[0.34em] text-[#F5F3EE]/70">
                  Real Estate · Faridkot
                </p>
              </div>
            </div>
            <p className="max-w-md font-serif text-xl italic leading-relaxed text-[#F5F3EE]/88">
              “{BRAND.tagline}”
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#F5F3EE]/58">
              Dedicated real-estate advisory for residential properties, independent
              houses, residential plots, commercial spaces, and land opportunities in
              Faridkot, Punjab.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/16 bg-[#0D131C] px-4 py-2 text-xs text-[#F5F3EE]/82 transition-colors hover:border-[#D7B56D]/55 hover:text-[#D7B56D]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#D7B56D]" />
                <span>{BRAND.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D7B56D]">
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-[#F5F3EE]/68">
              {(
                [
                  ['Home', 'home'],
                  ['Properties', 'properties'],
                  ['About Us', 'about'],
                  ['Contact', 'contact'],
                ] as [string, PageRoute][]
              ).map(([label, r]) => (
                <li key={r}>
                  <button
                    type="button"
                    onClick={() => onNavigate(r)}
                    className="transition-colors hover:text-[#D7B56D]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D7B56D]">
              Categories
            </h4>
            <ul className="space-y-3 text-sm text-[#F5F3EE]/68">
              {BRAND.categories.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onNavigate('properties')}
                    className="text-left transition-colors hover:text-[#D7B56D]"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D7B56D]">
              Direct Contact
            </h4>
            <div className="space-y-4 text-sm text-[#F5F3EE]/78">
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-[#D7B56D]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D7B56D]/30 bg-[#0D131C]">
                  <Phone className="h-4 w-4 text-[#D7B56D]" />
                </span>
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppLink(
                  'Hello Baba Farid Real Estate, I would like to connect regarding properties in Faridkot.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-[#D7B56D]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D7B56D]/30 bg-[#0D131C]">
                  <MessageCircle className="h-4 w-4 text-[#D7B56D]" />
                </span>
                <span>WhatsApp Advisory</span>
              </a>
              <div className="flex items-center gap-3 text-[#F5F3EE]/65">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F5F3EE]/12 bg-[#0D131C]">
                  <MapPin className="h-4 w-4 text-[#D7B56D]" />
                </span>
                <span>{BRAND.city}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Demo Disclosure */}
        <div className="flex flex-col gap-4 border-t border-[#F5F3EE]/10 pt-8 text-xs text-[#F5F3EE]/48 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="max-w-xl md:text-right">
            Prices marked with <span className="text-[#D7B56D]">*</span>, architectural
            dimensions, and floor-plan availability are demonstration placeholders. Contact{' '}
            <a href={BRAND.phoneHref} className="text-[#D7B56D] hover:underline">
              {BRAND.phoneDisplay}
            </a>{' '}
            for verified live listings.
          </p>
        </div>
      </div>
    </footer>
  );
}
