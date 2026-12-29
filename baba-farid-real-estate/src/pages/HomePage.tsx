import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Play,
  ArrowUpRight,
  Compass,
  ShieldCheck,
  Building2,
  Home,
  MapPin,
  Landmark,
  MessageCircle,
  Phone,
  Layers,
  Instagram,
} from 'lucide-react';
import { PageRoute, PropertyCategory, PropertyItem } from '../types/property';
import { BRAND, DEMO_STATS, PROPERTIES, buildWhatsAppLink } from '../data/properties';
import { HeroScene3D } from '../components/HeroScene3D';
import { ResidenceDashboard } from '../components/ResidenceDashboard';
import { ArchitecturalShowcase3D } from '../components/ArchitecturalShowcase3D';
import { PropertyCard3D } from '../components/PropertyCard3D';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (route: PageRoute, category?: PropertyCategory) => void;
  onSelectProperty: (property: PropertyItem) => void;
  onOpenReel: () => void;
  onQuickEnquire: (subject: string) => void;
}

const CATEGORY_CARDS: {
  title: string;
  filter: PropertyCategory;
  desc: string;
  image: string;
  icon: typeof Home;
}[] = [
  {
    title: 'Independent Houses',
    filter: 'Independent Houses',
    desc: 'Contemporary family kothis & custom duplex residences.',
    image: './images/hero-villa-dusk.jpg',
    icon: Home,
  },
  {
    title: 'Residential Plots',
    filter: 'Plots',
    desc: 'Well-proportioned plots measured transparently in Gajj.',
    image: './images/aerial-estate-twilight.jpg',
    icon: MapPin,
  },
  {
    title: 'Commercial Properties',
    filter: 'Commercial',
    desc: 'Showroom, office & mixed-use corridor opportunities.',
    image: './images/architectural-cutaway.jpg',
    icon: Building2,
  },
  {
    title: 'Residential Living',
    filter: 'Residential',
    desc: 'Curated modern homes & turnkey interior concepts.',
    image: './images/interior-living.jpg',
    icon: Landmark,
  },
];

export function HomePage({
  onNavigate,
  onSelectProperty,
  onOpenReel,
  onQuickEnquire,
}: HomePageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [heroScroll, setHeroScroll] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const ratio = Math.min(1, window.scrollY / Math.max(window.innerHeight, 600));
      setHeroScroll(ratio);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 38 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const featured = PROPERTIES.filter((p) => p.featured);

  return (
    <div ref={rootRef} className="relative bg-[#080B10]">
      {/* 1. CINEMATIC 3D HERO */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-32">
        <HeroScene3D scrollProgress={heroScroll} />

        {/* Main Hero Typography */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D7B56D]/40 bg-[#071426]/72 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D7B56D]" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#F4ECCB]">
              Faridkot, Punjab · {BRAND.instagramHandle}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl font-serif text-[clamp(2.9rem,8.2vw,7.4rem)] font-medium uppercase leading-[0.94] tracking-[-0.015em] text-[#F5F3EE]"
          >
            FIND A PLACE.
            <br />
            <span className="italic font-normal text-[#D7B56D]">CREATE</span> YOUR
            <br />
            FUTURE.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-7 max-w-xl text-sm sm:text-base md:text-lg font-normal leading-relaxed text-[#F5F3EE]/92 drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]"
          >
            Discover residential properties, premium plots and commercial opportunities
            with Baba Farid Real Estate.
          </motion.p>

          {/* Hero CTAs + Cinematic Reel Button */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('properties')}
              className="btn-gold inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em]"
            >
              <span>Explore Properties</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F5F3EE]/28 bg-[#071426]/55 px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F5F3EE] backdrop-blur-md transition-all hover:border-[#D7B56D] hover:text-[#D7B56D]"
            >
              <span>Contact Our Team</span>
            </button>

            {/* Cinematic Play Button */}
            <button
              type="button"
              onClick={onOpenReel}
              className="group flex items-center gap-3 pl-1 pr-4 py-2 rounded-full border border-[#D7B56D]/32 bg-[#080B10]/55 backdrop-blur-md transition-all hover:border-[#D7B56D]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D7B56D] text-[#080B10] transition-transform duration-300 group-hover:scale-110">
                <Play className="h-4 w-4 ml-0.5 fill-current" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F3EE]">
                  Watch Reel
                </span>
                <span className="block font-mono text-[9px] text-[#D7B56D]">
                  Cinematic Preview
                </span>
              </span>
            </button>
          </motion.div>
        </div>

        {/* Bottom Stats Bar (Honest mix of verified + demo-labeled figures) */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#D7B56D]/22 bg-[#071426]/72 p-4 sm:grid-cols-4 sm:gap-6 sm:p-6 backdrop-blur-xl">
            {DEMO_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#D7B56D]">
                    {stat.value}
                  </span>
                  {stat.isDemo && (
                    <span className="rounded bg-[#F5F3EE]/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[#F5F3EE]/60">
                      Demo
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F3EE]/88">
                  {stat.label}
                </p>
                <p className="text-[10px] text-[#F5F3EE]/50 leading-snug">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION BAND */}
      <section className="relative border-b border-[#D7B56D]/14 bg-[#080B10] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="gsap-reveal grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col items-start">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 overflow-hidden rounded-full border border-[#D7B56D]/55 bg-[#071426] shadow-gold-glow">
                  <img
                    src={BRAND.crestImage}
                    alt="Baba Farid Real Estate Crest"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#D7B56D]">
                    Faridkot · Punjab
                  </p>
                  <p className="font-serif text-2xl text-[#F5F3EE]">Baba Farid Real Estate</p>
                </div>
              </div>

              <div className="gold-rule my-8 w-full" />

              <p className="font-serif text-2xl sm:text-3xl italic leading-snug text-[#F4ECCB]">
                “{BRAND.tagline}”
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#D7B56D]">
                Smart Property Deals · Trusted Guidance
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1] text-[#F5F3EE]">
                Thoughtful real-estate guidance for homes, plots & commercial growth.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#F5F3EE]/68">
                Based in Faridkot, Punjab, Baba Farid Real Estate assists families,
                buyers, and investors across residential properties, independent houses,
                residential plots, commercial buildings, and land opportunities. This
                digital showcase presents our interactive architectural vision using
                clearly labeled demonstration concepts alongside direct contact channels.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 border-b border-[#D7B56D] pb-1 text-xs font-medium uppercase tracking-[0.22em] text-[#D7B56D] transition-opacity hover:opacity-80"
                >
                  About Our Practice <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={BRAND.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[#F5F3EE]/68 hover:text-[#D7B56D] transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#D7B56D]" />
                  Follow {BRAND.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DRAMPEK-INSPIRED INTERACTIVE "INSIDE THE RESIDENCE" DASHBOARD */}
      <ResidenceDashboard />

      {/* 4. REAL-TIME WEBGL 3D ARCHITECTURAL SHOWCASE */}
      <ArchitecturalShowcase3D onEnquire={onQuickEnquire} />

      {/* 5. FEATURED PROPERTIES (3D Tilt Cards) */}
      <section className="relative bg-[#080B10] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="gsap-reveal mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D7B56D]">
                Curated Demonstration Portfolio
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F3EE]">
                Featured <span className="italic text-[#D7B56D]">Showcases</span>
              </h2>
              <p className="mt-2.5 max-w-xl text-sm text-[#F5F3EE]/60">
                Sample listings illustrating house, plot, and commercial presentation.
                Hover for 3D tilt depth — click any card for full details.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('properties')}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D7B56D]/45 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#D7B56D] transition-colors hover:bg-[#D7B56D] hover:text-[#080B10]"
            >
              View All Listings <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((property) => (
              <PropertyCard3D
                key={property.id}
                property={property}
                onSelect={onSelectProperty}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROPERTY CATEGORIES MOSAIC */}
      <section className="relative border-y border-[#D7B56D]/14 bg-[#071426] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="gsap-reveal mb-12 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D7B56D]">
              Buy · Sell · Invest
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F3EE]">
              Property <span className="italic text-[#D7B56D]">Categories</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORY_CARDS.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.title}
                  type="button"
                  onClick={() => onNavigate('properties', cat.filter)}
                  className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-[#F5F3EE]/12 bg-[#080B10] text-left transition-all duration-500 hover:border-[#D7B56D]/60"
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06090F] via-[#071426]/42 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-between p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7B56D]/45 bg-[#080B10]/65 text-[#D7B56D] backdrop-blur-md">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F3EE] group-hover:text-[#D7B56D] transition-colors">
                        {cat.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#F5F3EE]/72">
                        {cat.desc}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D7B56D]">
                        Explore <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE BABA FARID (Fact-grounded advisory pillars) */}
      <section className="relative bg-[#080B10] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="gsap-reveal mb-12 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D7B56D]">
              Our Focus
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#F5F3EE]">
              Why Work With <span className="italic text-[#D7B56D]">Baba Farid</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Compass,
                title: 'Local Faridkot Insight',
                desc: 'Focused guidance across Faridkot residential colonies, plots, and commercial corridors.',
              },
              {
                icon: Layers,
                title: 'Visual Clarity',
                desc: 'Interactive walkthrough concepts helping buyers picture scale, Gajj area, and layout flow.',
              },
              {
                icon: ShieldCheck,
                title: 'Direct Communication',
                desc: 'Speak directly via phone or WhatsApp with zero intermediaries blocking your enquiry.',
              },
              {
                icon: Building2,
                title: 'Multi-Category Scope',
                desc: 'Explore residential homes, independent houses, plots, commercial spaces, and investment land.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#F5F3EE]/10 bg-[#0C121B] p-7 transition-colors hover:border-[#D7B56D]/45"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D7B56D]/35 bg-[#D7B56D]/10 text-[#D7B56D]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-[#F5F3EE]/25">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-6 font-serif text-2xl text-[#F5F3EE]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F5F3EE]/62">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CINEMATIC PROPERTY VIDEO SHOWCASE BAND */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#080B10]">
        <div className="mx-auto max-w-[1440px]">
          <div className="relative overflow-hidden rounded-[32px] border border-[#D7B56D]/28 bg-[#071426] aspect-[16/10] sm:aspect-[21/9] shadow-luxury-card">
            <img
              src="./images/aerial-estate-twilight.jpg"
              alt="Cinematic architectural estate showcase"
              className="h-full w-full object-cover animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06090F]/92 via-[#071426]/60 to-[#06090F]/35" />

            <div className="absolute inset-0 flex flex-col justify-center p-7 sm:p-14 lg:p-20">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#D7B56D]">
                Experience B · Cinematic Reel
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.04] text-[#F5F3EE]">
                Architectural <span className="italic text-[#D7B56D]">Film</span> Showcase
              </h2>
              <p className="mt-3 max-w-lg text-xs sm:text-base text-[#F5F3EE]/78">
                Step through an aerial twilight approach, cantilevered exterior reveal,
                double-height interiors, and full architectural cross-section.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={onOpenReel}
                  className="btn-gold inline-flex items-center gap-3 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Launch Property Reel
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CONTACT CTA */}
      <section className="relative overflow-hidden border-t border-[#D7B56D]/18 bg-[radial-gradient(circle_at_50%_0%,rgba(21,59,114,0.38)_0%,rgba(8,11,16,1)_70%)] py-24 sm:py-32 text-center">
        <div className="mx-auto max-w-3xl px-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D7B56D]">
            Begin Your Property Journey
          </p>
          <h2 className="mt-4 font-serif text-4xl sm:text-6xl font-medium leading-[1.05] text-[#F5F3EE]">
            Ready to Explore Live Options in{' '}
            <span className="italic text-[#D7B56D]">Faridkot?</span>
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#F5F3EE]/68">
            Connect directly with Baba Farid Real Estate for current residential plots,
            independent houses, and commercial availability.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={buildWhatsAppLink(
                'Hello Baba Farid Real Estate, I saw your website showcase and would like to know about currently available properties in Faridkot.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em]"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Now
            </a>
            <a
              href={BRAND.phoneHref}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#D7B56D]/50 bg-[#071426]/70 px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F5F3EE] transition-colors hover:border-[#D7B56D] hover:text-[#D7B56D]"
            >
              <Phone className="h-4 w-4 text-[#D7B56D]" /> {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
