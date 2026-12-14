import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT, INSTRUCTOR_PROFILE } from '../data/siteConfig';

interface HeroSectionProps {
  onJoinClassesClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onJoinClassesClick }) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F9FB] border-b border-[#0B172A]/[0.08]"
    >
      {/* Subtle architectural laboratory notebook grid */}
      <div className="pointer-events-none absolute inset-0 bg-lab-ruled opacity-75" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Authoritative Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Quiet Monograph Index Line */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] font-mono-meta mb-6">
              <span className="inline-flex items-center gap-2 text-[#0F6E6E] font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0F6E6E]" />
                Jimverse Academy
              </span>
              <span aria-hidden="true">/</span>
              <span>Biology &amp; Chemistry</span>
              <span aria-hidden="true">/</span>
              <span>{HERO_CONTENT.badge}</span>
            </div>

            <h1 className="font-editorial text-[2.65rem] font-medium leading-[1.06] tracking-[-0.025em] text-[#0B172A] sm:text-5xl lg:text-[3.75rem]">
              Understand Science.{' '}
              <span className="block text-[#0F6E6E]">Master Biology &amp; Chemistry.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#3E4C63] sm:text-lg">
              {HERO_CONTENT.description}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href="#courses"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#0B172A] px-6 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-150 hover:bg-[#0F6E6E] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E6E] focus-visible:ring-offset-2"
              >
                {HERO_CONTENT.primaryCta}
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href="#contact"
                onClick={onJoinClassesClick}
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[#0B172A]/15 bg-white px-6 text-sm font-medium text-[#0B172A] transition-colors duration-150 hover:bg-[#F1F4F8] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E6E] focus-visible:ring-offset-2"
              >
                {HERO_CONTENT.secondaryCta}
              </a>
            </div>

            {/* Structured Academic Proof Ledger */}
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-[#0B172A]/10 pt-6 max-w-xl">
              <div>
                <dt className="text-xs text-[#64748B]">Teaching record</dt>
                <dd className="mt-1 font-mono-meta text-lg font-medium text-[#0B172A]">
                  6+ Years
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">Qualification</dt>
                <dd className="mt-1 text-sm font-medium text-[#0B172A]">
                  B.Pharm &amp; M.Pharm, JU
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">Specialization</dt>
                <dd className="mt-1 text-sm font-medium text-[#0B172A]">
                  Organic &amp; Physiology
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Column — Editorial Instructor Portrait Plate */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-md lg:max-w-none rounded-2xl border border-[#0B172A]/10 bg-white p-3 shadow-[0_8px_24px_rgba(11,23,42,0.06)]">
              {/* Portrait Frame */}
              <div className="relative overflow-hidden rounded-xl bg-[#0B172A] aspect-[4/5]">
                <img
                  src={INSTRUCTOR_PROFILE.photo}
                  alt={INSTRUCTOR_PROFILE.photoAlt}
                  className="h-full w-full object-cover object-[50%_30%]"
                />
                {/* Subtle neutral bottom gradient for crisp caption legibility */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B172A]/85 via-[#0B172A]/35 to-transparent" />

                {/* Clean Academic Monograph Nameplate */}
                <div className="absolute inset-x-3 bottom-3 rounded-lg bg-white/95 backdrop-blur-xs border border-[#0B172A]/10 px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono-meta text-[11px] text-[#0F6E6E]">
                        Lead instructor · {INSTRUCTOR_PROFILE.brandName}
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-[#0B172A] leading-snug">
                        {INSTRUCTOR_PROFILE.instructorName}
                      </p>
                      <p className="mt-0.5 text-xs text-[#3E4C63]">
                        {INSTRUCTOR_PROFILE.academicBackground}
                      </p>
                    </div>
                    <div className="shrink-0 border-l border-[#0B172A]/10 pl-3 text-right">
                      <span className="block font-mono-meta text-base font-medium text-[#0B172A]">
                        6+
                      </span>
                      <span className="block text-[11px] text-[#64748B]">Years</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
