import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Navigation, Phone, X } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

const NAV_LINKS = [
  { href: '#about', label: 'Story' },
  { href: '#menu', label: 'Menu' },
  { href: '#signatures', label: 'Signatures' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' },
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileOpen
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E4D9CB] text-[#2A1C16]'
          : 'bg-[#1D130E]/35 backdrop-blur-xs text-[#FAF7F2]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="font-serif text-lg sm:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A5F4B] rounded-sm"
        >
          {CAFE_INFO.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A5F4B] rounded-sm ${
                isScrolled
                  ? 'text-[#5C4438] hover:text-[#2A1C16]'
                  : 'text-[#FAF7F2]/90 hover:text-[#FAF7F2]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#reserve"
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B] ${
              isScrolled
                ? 'bg-[#3A5F4B] text-[#FAF7F2] hover:bg-[#2D4C3B]'
                : 'bg-[#FAF7F2] text-[#2A1C16] hover:bg-[#F3EDE3]'
            }`}
          >
            Book a Table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#FAF7F2] border-t border-[#E4D9CB] px-4 pt-3 pb-6 space-y-1 text-[#2A1C16] shadow-lg max-h-[calc(100svh-3.5rem)] overflow-y-auto"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-center min-h-[46px] px-3 rounded-xl text-base font-medium text-[#2A1C16] hover:bg-[#F3EDE3] active:bg-[#EAE0D2] transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-3 mt-2 border-t border-[#E4D9CB] space-y-2.5">
              <a
                href="#reserve"
                onClick={handleLinkClick}
                className="flex items-center justify-center min-h-[46px] w-full px-4 py-2.5 rounded-xl bg-[#3A5F4B] text-[#FAF7F2] text-base font-medium hover:bg-[#2D4C3B] transition-colors"
              >
                Book a Table
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${CAFE_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  onClick={handleLinkClick}
                  className="flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] text-sm font-medium text-[#2A1C16] hover:bg-[#F3EDE3] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#3A5F4B]" />
                  <span>Call Cafe</span>
                </a>
                <a
                  href={CAFE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLinkClick}
                  className="flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] text-sm font-medium text-[#2A1C16] hover:bg-[#F3EDE3] transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#3A5F4B]" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
