import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import { GALLERY_PHOTOS } from '../data/cafeData';
import { CafeImage } from './CafeImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section id="gallery" className="py-14 sm:py-20 lg:py-28 bg-[#F3EDE3]/70 border-y border-[#E4D9CB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-xl mb-8 sm:mb-10">
          <p className="text-sm font-medium text-[#3A5F4B] mb-2">Inside the Cafe</p>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2A1C16] leading-tight">
            Mornings on the veranda.
          </h2>
        </div>

        {/* Responsive Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5">
          {GALLERY_PHOTOS.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block w-full mb-4 sm:mb-5 break-inside-avoid rounded-2xl overflow-hidden bg-[#FFFDF9] border border-[#E4D9CB]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B]"
              >
                <div className={`${photo.aspectClass} w-full overflow-hidden bg-[#EAE0D2]`}>
                  <CafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-4">
                  <p className="text-xs font-medium text-[#3A5F4B] mb-1">{photo.spot}</p>
                  <p className="text-sm text-[#2A1C16] leading-snug">{photo.caption}</p>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Interactive Touch-Friendly Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.spot}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-[#1A110C]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative max-w-4xl w-full bg-[#FAF7F2] rounded-2xl overflow-hidden border border-[#E4D9CB]"
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#E4D9CB]">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#3A5F4B]">{activePhoto.spot}</p>
                <p className="text-sm text-[#2A1C16] truncate">{activePhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                className="w-11 h-11 shrink-0 rounded-xl inline-flex items-center justify-center text-[#2A1C16] hover:bg-[#F3EDE3] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#1A110C] aspect-[4/3] sm:aspect-[16/10] max-h-[68vh] w-full">
              <CafeImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="w-full h-full"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="hidden sm:inline-flex absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF7F2]/90 text-[#2A1C16] items-center justify-center hover:bg-[#FAF7F2] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF7F2]/90 text-[#2A1C16] items-center justify-center hover:bg-[#FAF7F2] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile thumb navigation footer inside modal */}
            <div className="sm:hidden flex items-center justify-between px-4 py-2.5 border-t border-[#E4D9CB] bg-[#FAF7F2]">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#2A1C16] rounded-lg hover:bg-[#F3EDE3]"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <span className="text-xs text-[#5C4438] tabular-nums">
                {selectedIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#2A1C16] rounded-lg hover:bg-[#F3EDE3]"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
