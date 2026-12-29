import {
  Instagram,
  Phone,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  Compass,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { PageRoute } from '../types/property';
import { BRAND, buildWhatsAppLink } from '../data/properties';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-[#080B10] pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Hero Intro */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 pb-20 border-b border-[#D7B56D]/16">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D7B56D]">
              About · Faridkot, Punjab
            </p>
            <h1 className="mt-4 font-serif text-5xl sm:text-6xl lg:text-7xl font-medium leading-[0.98] text-[#F5F3EE]">
              Baba Farid <span className="italic text-[#D7B56D]">Real Estate</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F5F3EE]/72">
              {BRAND.regionNote}. We assist prospective homeowners, families, and
              investors exploring residential properties, independent houses, residential
              plots, commercial spaces, and land opportunities in Faridkot and surrounding
              Punjab growth belts.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F5F3EE]/58">
              We deliberately publish only verified business details here—no fabricated
              founding years, exaggerated transaction numbers, or invented testimonials.
              Reach out directly to discuss current live availability and arrange a site
              visit.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('properties')}
                className="btn-gold rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em]"
              >
                Explore Showcases
              </button>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D7B56D]/45 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F3EE] hover:border-[#D7B56D] hover:text-[#D7B56D]"
              >
                <Instagram className="h-4 w-4 text-[#D7B56D]" />
                {BRAND.instagramHandle}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md overflow-hidden rounded-[32px] border border-[#D7B56D]/30 bg-[#071426] p-10 text-center shadow-luxury-card">
              <div className="mx-auto h-36 w-36 overflow-hidden rounded-full border border-[#D7B56D]/60 bg-[#080B10] shadow-gold-glow">
                <img
                  src={BRAND.crestImage}
                  alt="Baba Farid Real Estate Crest"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-7 font-serif text-3xl tracking-[0.14em] text-[#D7B56D]">
                BABA FARID
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.38em] text-[#F5F3EE]/70">
                Real Estate
              </p>
              <div className="gold-rule my-6" />
              <p className="font-serif text-lg italic text-[#F4ECCB]">
                “{BRAND.tagline}”
              </p>
              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-[#F5F3EE]/60">
                <MapPin className="h-3.5 w-3.5 text-[#D7B56D]" /> {BRAND.city}
              </p>
            </div>
          </div>
        </div>

        {/* Services Focus */}
        <div className="py-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D7B56D]">
            Areas of Focus
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-[#F5F3EE]">
            What We Help You Navigate
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: 'Residential & Independent Houses',
                desc: 'Guidance for families looking to buy or sell modern kothis, duplexes, and residential homes across Faridkot.',
              },
              {
                icon: Building2,
                title: 'Plots & Land Opportunities',
                desc: 'Evaluating residential plots and land parcels with clear discussions around Gajj dimensions, access, and location fit.',
              },
              {
                icon: ShieldCheck,
                title: 'Commercial Advisory',
                desc: 'Connecting business owners and investors with showroom, office, and commercial site options aligned with long-term goals.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#F5F3EE]/12 bg-[#0C1119] p-8"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D7B56D]/35 bg-[#D7B56D]/10 text-[#D7B56D]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-[#F5F3EE]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5F3EE]/65">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Visual Break + CTA */}
        <div className="relative overflow-hidden rounded-3xl border border-[#D7B56D]/25 bg-[#071426] p-8 sm:p-14 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D7B56D]">
              Direct Connection
            </p>
            <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#F5F3EE]">
              Speak directly with Baba Farid Real Estate
            </h3>
            <p className="mt-2 text-sm text-[#F5F3EE]/65">
              Verified Instagram profile: {BRAND.instagramFollowers} followers on{' '}
              {BRAND.instagramHandle}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppLink(
                'Hello Baba Farid Real Estate, I would like to connect regarding real estate opportunities in Faridkot.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em]"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#D7B56D]/45 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F3EE] hover:border-[#D7B56D]"
            >
              <Phone className="h-4 w-4 text-[#D7B56D]" /> {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
