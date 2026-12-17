import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId } from '../data/cafeData';
import { CafeImage } from './CafeImage';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('coffee');

  const visibleItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-14 sm:py-20 lg:py-28 bg-[#F3EDE3]/70 border-y border-[#E4D9CB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#3A5F4B] mb-2">Daily Menu</p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2A1C16] leading-tight">
              Roasted in-house, baked before dawn.
            </h2>
          </div>

          {/* Single-line scrollable category tabs for every screen width */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-1 p-1 sm:p-1.5 rounded-xl bg-[#FAF7F2] border border-[#E4D9CB] overflow-x-auto no-scrollbar max-w-full self-start lg:self-auto"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[40px] px-3 sm:px-4 py-2 text-[13px] sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B] ${
                    isActive
                      ? 'bg-[#3A5F4B] text-[#FAF7F2]'
                      : 'text-[#5C4438] hover:text-[#2A1C16] hover:bg-[#F3EDE3]/60'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            role="tabpanel"
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6"
          >
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="group bg-[#FFFDF9] border border-[#E4D9CB] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5 items-stretch transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="w-full sm:w-44 lg:w-40 aspect-[16/10] sm:aspect-square shrink-0 rounded-xl overflow-hidden bg-[#F3EDE3]">
                  <CafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    objectPosition={item.objectPosition}
                    className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-1.5">
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#2A1C16] leading-snug">
                        {item.name}
                      </h3>
                      <span className="text-base sm:text-lg font-semibold text-[#2A1C16] tabular-nums whitespace-nowrap shrink-0">
                        ₹{item.price}
                      </span>
                    </div>

                    <p className="text-sm text-[#5C4438] leading-relaxed mb-3">
                      {item.description}
                    </p>
                  </div>

                  <p className="text-xs font-medium text-[#3A5F4B] pt-2.5 border-t border-[#F0E8DC]">
                    {item.note}
                  </p>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
