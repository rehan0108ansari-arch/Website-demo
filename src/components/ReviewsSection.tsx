import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import { CUSTOMER_REVIEWS } from '../data/cafeData';

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-14 sm:py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-xl mb-8 sm:mb-12">
          <p className="text-sm font-medium text-[#3A5F4B] mb-2">Guest Notes</p>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2A1C16] leading-tight">
            Words from our neighborhood regulars.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {CUSTOMER_REVIEWS.map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`bg-[#FFFDF9] border border-[#E4D9CB] rounded-2xl p-5 sm:p-7 flex flex-col justify-between ${
                index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div
                  className="flex items-center gap-1 mb-3.5 sm:mb-4"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-[#B45309] text-[#B45309]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="text-[15px] sm:text-base text-[#2A1C16] leading-relaxed mb-5 sm:mb-6">
                  “{review.quote}”
                </blockquote>
              </div>

              <footer className="pt-4 border-t border-[#F0E8DC]">
                <p className="font-serif text-lg font-semibold text-[#2A1C16]">
                  {review.author}
                </p>
                <p className="text-xs sm:text-sm text-[#5C4438] mt-0.5">
                  {review.role} <span aria-hidden="true">·</span> Ordered{' '}
                  {review.orderedItem}
                </p>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
