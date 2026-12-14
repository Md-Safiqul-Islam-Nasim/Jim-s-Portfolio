import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Mail } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

const AUTO_SWAP_INTERVAL_MS = 5000;

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonials,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (activeIndex >= testimonials.length && testimonials.length > 0) {
      setActiveIndex(0);
    }
  }, [testimonials.length, activeIndex]);

  useEffect(() => {
    if (testimonials.length <= 1 || isPaused) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, AUTO_SWAP_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [testimonials.length, isPaused, activeIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handleSelect = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  };

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section id="feedback" className="bg-white py-20 sm:py-24 border-b border-[#0B172A]/[0.08]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Monograph Section Header */}
        <div className="flex flex-col gap-4 border-b border-[#0B172A]/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-meta text-xs text-[#0F6E6E]">03 / Student Outcomes</p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-[-0.02em] text-[#0B172A] sm:text-4xl">
              What My Students Say
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3E4C63] sm:text-[15px]">
            Real experiences, genuine feedback, and stories from students who have been part of my
            learning journey.
          </p>
        </div>

        {/* Auto-Swapping Featured Carousel */}
        {testimonials.length > 0 && activeTestimonial ? (
          <div
            className="mt-10"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
          >
            {/* Main Spotlight Card */}
            <div className="relative overflow-hidden rounded-2xl border border-[#0B172A]/10 bg-[#F8F9FB]">
              {/* Crisp auto-swap progress hairline */}
              {testimonials.length > 1 && (
                <div
                  className="pointer-events-none h-[2px] w-full bg-[#0B172A]/[0.07]"
                  aria-hidden="true"
                >
                  <motion.div
                    key={`${activeTestimonial.id}-${isPaused ? 'paused' : 'playing'}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isPaused ? 0 : 1 }}
                    transition={{
                      duration: isPaused ? 0 : AUTO_SWAP_INTERVAL_MS / 1000,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: 'left' }}
                    className="h-full w-full bg-[#0F6E6E]"
                  />
                </div>
              )}

              <div className="p-7 sm:p-10 lg:p-12">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeTestimonial.id}
                    initial={{ opacity: 0, x: direction * 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -20 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Top Metadata Ledger: Rating & Verified GPA */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#0B172A]/[0.08]">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`Rated ${activeTestimonial.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < activeTestimonial.rating
                                ? 'fill-[#0F6E6E] text-[#0F6E6E]'
                                : 'text-[#0B172A]/15'
                            }`}
                            strokeWidth={1.5}
                          />
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 font-mono-meta text-xs">
                        {activeTestimonial.hscGpa && (
                          <span className="rounded-md bg-[#0B172A] px-2.5 py-1 text-white">
                            HSC GPA {activeTestimonial.hscGpa}
                          </span>
                        )}
                        {activeTestimonial.sscGpa && (
                          <span className="rounded-md border border-[#0B172A]/12 bg-white px-2.5 py-1 text-[#0B172A]">
                            SSC GPA {activeTestimonial.sscGpa}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Editorial Quote */}
                    <blockquote className="mt-7 font-editorial text-xl sm:text-2xl lg:text-[1.75rem] font-normal leading-[1.45] text-[#0B172A]">
                      “{activeTestimonial.quote}”
                    </blockquote>

                    {/* Student Identity Footer */}
                    <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        {activeTestimonial.avatarUrl ? (
                          <img
                            src={activeTestimonial.avatarUrl}
                            alt={activeTestimonial.name}
                            className="h-11 w-11 rounded-lg object-cover border border-[#0B172A]/10"
                          />
                        ) : (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B172A] font-mono-meta text-xs font-medium text-white">
                            {getInitials(activeTestimonial.name)}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-[#0B172A]">
                            {activeTestimonial.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[#3E4C63]">
                            {activeTestimonial.academicInfo}
                          </p>
                          {activeTestimonial.email && (
                            <a
                              href={`mailto:${activeTestimonial.email}`}
                              className="mt-1 inline-flex items-center gap-1.5 font-mono-meta text-xs text-[#0F6E6E] hover:underline break-all"
                            >
                              <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                              {activeTestimonial.email}
                            </a>
                          )}
                        </div>
                      </div>

                      <span className="font-mono-meta text-xs text-[#64748B]">
                        Former {activeTestimonial.academicLevel} student
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Carousel Controls + Index Counter */}
            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
                {testimonials.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`View feedback from ${item.name}`}
                    onClick={() => handleSelect(idx)}
                    className={`h-1.5 rounded-full transition-colors duration-150 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-8 bg-[#0F6E6E]'
                        : 'w-2 bg-[#0B172A]/15 hover:bg-[#0B172A]/30'
                    }`}
                  />
                ))}
                <span className="ml-2 font-mono-meta text-xs text-[#64748B]">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(testimonials.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0B172A]/12 bg-white text-[#0B172A] transition-colors duration-150 hover:bg-[#F1F4F8] cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0B172A]/12 bg-white text-[#0B172A] transition-colors duration-150 hover:bg-[#F1F4F8] cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Quick-Select Student Roster Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {testimonials.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    className={`text-left rounded-xl border p-5 transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#0F6E6E] bg-[#EDF7F6]/60'
                        : 'border-[#0B172A]/10 bg-white hover:bg-[#F8F9FB]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#0B172A]">{item.name}</p>
                      {item.hscGpa && (
                        <span className="font-mono-meta text-xs text-[#0F6E6E]">
                          HSC {item.hscGpa.split('/')[0]}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#64748B] line-clamp-1">{item.academicInfo}</p>
                    {item.email && (
                      <p className="mt-1 font-mono-meta text-[11px] text-[#0F6E6E] truncate">
                        {item.email}
                      </p>
                    )}
                    <p className="mt-3 text-xs leading-relaxed text-[#3E4C63] line-clamp-2">
                      “{item.quote}”
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-dashed border-[#0B172A]/15 bg-[#F8F9FB] p-10 text-center">
            <p className="text-sm text-[#3E4C63]">No student testimonials yet.</p>
          </div>
        )}
      </div>
    </section>
  );
};
