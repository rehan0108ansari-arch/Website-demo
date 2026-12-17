import { motion } from 'motion/react';
import { CAFE_IMAGES } from '../data/cafeData';
import { CafeImage } from './CafeImage';

export function About() {
  return (
    <section id="about" className="py-14 sm:py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Left column: Story & craft details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-medium text-[#3A5F4B] mb-2">Our Story</p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2A1C16] leading-tight mb-5 sm:mb-6">
                A quiet corner built around slow roasting and warm bread.
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base text-[#5C4438] leading-relaxed">
                <p>
                  Tucked inside a restored 1970s Indiranagar bungalow shaded by rain trees,
                  Veranda Roasters began with a simple wish: to give Bengaluru a sunlit
                  living room where craft coffee never feels hurried.
                </p>
                <p>
                  Every Tuesday morning we small-batch roast shade-grown Arabica sourced
                  directly from family estates in Chikmagalur and the Nilgiris. Beside the
                  brew bar, our deck ovens turn out 36-hour sourdough loaves and flaky
                  cultured-butter pastries before the street wakes up.
                </p>
              </div>
            </div>

            <div className="mt-8 sm:mt-10 pt-6 border-t border-[#E4D9CB] grid grid-cols-3 gap-3 sm:gap-6">
              <div>
                <p className="font-serif text-xl sm:text-3xl font-semibold text-[#2A1C16] tabular-nums">
                  2019
                </p>
                <p className="text-xs sm:text-sm text-[#5C4438] mt-1">Founded on 12th Main</p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-3xl font-semibold text-[#2A1C16] tabular-nums">
                  100%
                </p>
                <p className="text-xs sm:text-sm text-[#5C4438] mt-1">Single-Estate Lots</p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-3xl font-semibold text-[#2A1C16] tabular-nums">
                  6:30 AM
                </p>
                <p className="text-xs sm:text-sm text-[#5C4438] mt-1">Daily First Bake</p>
              </div>
            </div>
          </motion.div>

          {/* Right column: 3 curated editorial photographs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-stretch"
          >
            <div className="sm:col-span-7 rounded-2xl overflow-hidden border border-[#E4D9CB] bg-[#F3EDE3] aspect-[4/3] sm:aspect-auto sm:min-h-[420px]">
              <CafeImage
                src={CAFE_IMAGES.patio}
                alt="Sunlit garden veranda seating with rattan chairs and coffee"
                className="w-full h-full"
                objectPosition="50% 55%"
              />
            </div>

            <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-4">
              <div className="rounded-2xl overflow-hidden border border-[#E4D9CB] bg-[#F3EDE3] aspect-square sm:aspect-auto sm:h-full sm:min-h-[180px]">
                <CafeImage
                  src={CAFE_IMAGES.espresso}
                  alt="Artisan flat white and glass pour-over carafe on oak table"
                  className="w-full h-full"
                  objectPosition="50% 50%"
                />
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#E4D9CB] bg-[#F3EDE3] aspect-square sm:aspect-auto sm:h-full sm:min-h-[180px]">
                <CafeImage
                  src={CAFE_IMAGES.desserts}
                  alt="Morning croissants, cheesecake, and chocolate tart fresh from the oven"
                  className="w-full h-full"
                  objectPosition="40% 55%"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
