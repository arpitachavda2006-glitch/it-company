import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TestimonialDTO } from '../../data/techData';

export const TestimonialsSection: React.FC<{ testimonials: TestimonialDTO[] }> = ({
  testimonials,
}) => {
  const [idx, setIdx] = useState(0);

  if (!testimonials.length) return null;

  const safeIdx = idx % testimonials.length;
  const current = testimonials[safeIdx];

  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx((i) => (i + 1) % testimonials.length);

  return (
    <section className="relative py-24 sm:py-28 bg-[#F5F7FB] bg-tech-grid overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#2563EB] font-semibold mb-3">
            Client Feedback
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1220]">
            What Our <span className="text-tech-gradient">Clients Say.</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#0B1220]/60">
            Managed dynamically from the database. Replace placeholder entries via the Admin
            Dashboard once verified client reviews are collected.
          </p>
        </div>

        <div className="relative rounded-3xl border border-[#2563EB]/20 bg-white p-8 sm:p-12 shadow-tech-glass">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB]">
                <Quote className="w-5 h-5" />
              </span>
              <div className="flex items-center gap-1" aria-label={`Rated ${current.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star
                    key={starIdx}
                    className={`w-4 h-4 ${
                      starIdx < current.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {current.is_placeholder && (
              <span className="rounded-full border border-[#7C3AED]/35 bg-[#7C3AED]/10 px-3.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#7C3AED]">
                Placeholder Slot • Replace in Admin
              </span>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <blockquote className="text-lg sm:text-2xl font-medium leading-relaxed text-[#0B1220]">
                &ldquo;{current.feedback}&rdquo;
              </blockquote>

              <div className="mt-8 pt-6 border-t border-[#0B1220]/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-base text-[#0B1220]">{current.client_name}</p>
                  <p className="text-xs sm:text-sm text-[#0B1220]/60">{current.company_name}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B1220]/15 bg-[#F5F7FB] text-[#0B1220] hover:bg-[#2563EB] hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B1220]/15 bg-[#F5F7FB] text-[#0B1220] hover:bg-[#2563EB] hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
