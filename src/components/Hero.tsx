import { ArrowDownRight, MapPin } from 'lucide-react';
import { CAFE_IMAGES, CAFE_INFO } from '../data/cafeData';
import { CafeImage } from './CafeImage';

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-end pb-12 sm:pb-20 lg:pb-24 pt-24 sm:pt-28 overflow-hidden bg-[#2A1C16]"
    >
      {/* Full-bleed background photograph */}
      <CafeImage
        src={CAFE_IMAGES.hero}
        alt="Inside Veranda Roasters specialty cafe in Indiranagar, Bengaluru"
        loading="eager"
        objectPosition="50% 45%"
        className="absolute inset-0 w-full h-full"
      />

      {/* Measured gradient scrim for WCAG AA+ contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#180F0B]/92 via-[#180F0B]/52 to-[#180F0B]/28"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm md:text-base font-medium text-[#EFE6DA] tracking-wide mb-2.5 sm:mb-3">
            {CAFE_INFO.city} <span aria-hidden="true" className="mx-1.5 sm:mx-2 text-[#D5C3B0]">·</span>{' '}
            Small-Batch Roastery &amp; Bakehouse
          </p>

          <h1 className="font-serif text-[clamp(2.25rem,6vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-[#FAF7F2] mb-3.5 sm:mb-4">
            {CAFE_INFO.name}
          </h1>

          <p className="text-base sm:text-xl text-[#EFE6DA] leading-relaxed max-w-xl mb-6 sm:mb-8">
            {CAFE_INFO.tagline}
          </p>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4 max-w-md sm:max-w-none">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[46px] px-4 sm:px-6 py-3 rounded-xl bg-[#3A5F4B] text-[#FAF7F2] text-sm sm:text-base font-medium whitespace-nowrap shrink-0 hover:bg-[#2D4C3B] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              <span>View Menu</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" />
            </a>

            <a
              href="#visit"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[46px] px-4 sm:px-6 py-3 rounded-xl border border-[#FAF7F2]/70 bg-[#FAF7F2]/12 backdrop-blur-xs text-[#FAF7F2] text-sm sm:text-base font-medium whitespace-nowrap shrink-0 hover:bg-[#FAF7F2]/22 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Visit Us</span>
            </a>
          </div>
        </div>

        <div className="hidden lg:block text-right text-sm text-[#EFE6DA]/90 shrink-0 pb-1">
          <p className="font-medium text-[#FAF7F2] tabular-nums">Open Daily · 7:30 AM onwards</p>
          <p className="text-[#D5C3B0] mt-0.5">{CAFE_INFO.addressLine1}</p>
        </div>
      </div>
    </section>
  );
}
