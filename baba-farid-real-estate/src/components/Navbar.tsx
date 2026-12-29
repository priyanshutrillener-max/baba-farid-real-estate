import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MessageCircle, Instagram, ArrowUpRight } from 'lucide-react';
import { PageRoute } from '../types/property';
import { BRAND, buildWhatsAppLink } from '../data/properties';

interface NavbarProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Properties', route: 'properties' },
  { label: 'About', route: 'about' },
  { label: 'Contact', route: 'contact' },
];

export function Navbar({ route, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNav = (target: PageRoute) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#071426]/82 backdrop-blur-xl border-b border-[#D7B56D]/18 py-3'
            : 'bg-gradient-to-b from-[#071426]/78 via-[#071426]/32 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Brand Logo Lockup */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="group flex items-center gap-3 text-left focus:outline-none"
            aria-label="Baba Farid Real Estate Home"
          >
            <div className="relative h-10 w-10 sm:h-11 sm:w-11 shrink-0 overflow-hidden rounded-full border border-[#D7B56D]/55 bg-[#080B10] shadow-[0_0_20px_rgba(215,181,109,0.18)] transition-transform duration-500 group-hover:scale-105">
              <img
                src={BRAND.crestImage}
                alt="Baba Farid Real Estate Emblem"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl font-semibold tracking-[0.16em] text-[#D7B56D]">
                BABA FARID
              </span>
              <span className="mt-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.34em] text-[#F5F3EE]/75">
                Real Estate
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const active =
                route === item.route || (route === 'details' && item.route === 'properties');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`nav-link-underline text-[12px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                    active ? 'active text-[#D7B56D]' : 'text-[#F5F3EE]/82 hover:text-[#F5F3EE]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-2 rounded-full border border-[#F5F3EE]/18 bg-[#080B10]/45 px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-[#F5F3EE]/88 backdrop-blur-md transition-all hover:border-[#D7B56D]/55 hover:text-[#D7B56D]"
            >
              <Phone className="h-3.5 w-3.5 text-[#D7B56D]" />
              <span className="hidden xl:inline">{BRAND.phoneDisplay}</span>
              <span className="xl:hidden">Call</span>
            </a>
            <a
              href={buildWhatsAppLink(
                'Hello Baba Farid Real Estate, I would like to enquire about available properties in Faridkot.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex items-center gap-2 rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Enquire</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#D7B56D]/35 bg-[#071426]/65 text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D7B56D]"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] flex flex-col bg-[#071426]/98 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D7B56D]/18 px-5 py-4">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND.crestImage}
                  alt="Baba Farid Crest"
                  className="h-10 w-10 rounded-full border border-[#D7B56D]/50 object-cover"
                />
                <div className="flex flex-col leading-none">
                  <span className="font-serif text-lg tracking-[0.16em] text-[#D7B56D]">
                    BABA FARID
                  </span>
                  <span className="mt-1 text-[9px] uppercase tracking-[0.3em] text-[#F5F3EE]/70">
                    Real Estate
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F3EE]/20 text-[#F5F3EE]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center px-7 gap-5">
              {NAV_ITEMS.map((item, idx) => {
                const active = route === item.route;
                return (
                  <motion.button
                    key={item.route}
                    type="button"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * idx, duration: 0.45 }}
                    onClick={() => handleNav(item.route)}
                    className={`flex items-baseline justify-between border-b border-[#F5F3EE]/10 pb-4 text-left ${
                      active ? 'text-[#D7B56D]' : 'text-[#F5F3EE]'
                    }`}
                  >
                    <span className="font-serif text-4xl font-medium tracking-[0.04em]">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#D7B56D]/65">
                      0{idx + 1}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="space-y-3 border-t border-[#D7B56D]/18 px-7 py-6">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BRAND.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#F5F3EE]/22 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F3EE]"
                >
                  <Phone className="h-4 w-4 text-[#D7B56D]" />
                  Call Now
                </a>
                <a
                  href={buildWhatsAppLink(
                    'Hello Baba Farid Real Estate, I would like to enquire about properties in Faridkot.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold uppercase tracking-[0.16em]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#F5F3EE]/10 bg-[#080B10]/55 px-4 py-3 text-xs text-[#F5F3EE]/75"
              >
                <span className="flex items-center gap-2">
                  <Instagram className="h-4 w-4 text-[#D7B56D]" />
                  {BRAND.instagramHandle}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#D7B56D]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
