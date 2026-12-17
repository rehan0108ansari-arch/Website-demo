import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SIGNATURE_ITEMS } from '../data/cafeData';
import { CafeImage } from './CafeImage';

export function SignatureCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = SIGNATURE_ITEMS.length;
  const current = SIGNATURE_ITEMS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  return (
    <section id="signatures" className="py-14 sm:py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-sm font-medium text-[#3A5F4B] mb-2">House Favorites</p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2A1C16] leading-tight">
              Five bestsellers worth crossing town for.
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous signature item"
              className="w-11 h-11 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] text-[#2A1C16] inline-flex items-center justify-center hover:bg-[#F3EDE3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next signature item"
              className="w-11 h-11 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] text-[#2A1C16] inline-flex items-center justify-center hover:bg-[#F3EDE3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="bg-[#FFFDF9] border border-[#E4D9CB] rounded-2xl overflow-hidden touch-pan-y"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-6 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[400px] bg-[#F3EDE3] overflow-hidden">
                <CafeImage
                  src={current.image}
                  alt={current.imageAlt}
                  objectPosition={current.objectPosition}
                  className="w-full h-full"
                />
              </div>

              <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-[#5C4438] mb-2.5 sm:mb-3">
                    <span className="font-medium text-[#3A5F4B]">
                      {current.categoryLabel}
                    </span>
                    <span className="tabular-nums">
                      0{activeIndex + 1} / 0{total}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-semibold text-[#2A1C16] leading-snug mb-2.5 sm:mb-3">
                    {current.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5C4438] mb-4 sm:mb-5">
                    {current.originNote}
                  </p>

                  <p className="text-sm sm:text-base text-[#3D2C24] leading-relaxed mb-6 sm:mb-8">
                    {current.description}
                  </p>
                </div>

                <div className="pt-5 sm:pt-6 border-t border-[#E4D9CB] flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-[#5C4438] block">Served Daily</span>
                    <span className="font-serif text-xl sm:text-2xl font-semibold text-[#2A1C16] tabular-nums">
                      ₹{current.price}
                    </span>
                  </div>

                  <a
                    href="#reserve"
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-[#2A1C16] text-[#FAF7F2] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#3F2A21] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B]"
                  >
                    Reserve for This
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Touch-friendly Slide Dots */}
        <div
          className="mt-4 flex items-center justify-center gap-1"
          role="tablist"
          aria-label="Signature item selector"
        >
          {SIGNATURE_ITEMS.map((item, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Show ${item.name}`}
                onClick={() => setActiveIndex(idx)}
                className="min-h-[36px] px-1.5 inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B] rounded-full"
              >
                <span
                  className={`h-2.5 rounded-full transition-all duration-200 ${
                    selected ? 'w-8 bg-[#3A5F4B]' : 'w-2.5 bg-[#D5C6B4] hover:bg-[#B8A590]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
