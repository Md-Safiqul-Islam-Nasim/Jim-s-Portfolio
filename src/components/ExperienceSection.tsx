import React from 'react';
import { motion } from 'framer-motion';
import { INSTRUCTOR_PROFILE } from '../data/siteConfig';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="bg-[#F8F9FB] py-20 sm:py-24 border-b border-[#0B172A]/[0.08]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Monograph Section Header */}
        <div className="flex flex-col gap-4 border-b border-[#0B172A]/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-meta text-xs text-[#0F6E6E]">02 / Instructor Profile</p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-[-0.02em] text-[#0B172A] sm:text-4xl">
              My Teaching Experience
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3E4C63] sm:text-[15px]">
            Experience, dedication, and a passion for making learning meaningful.
          </p>
        </div>

        {/* Main Profile Split */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Framed Portrait + Structured Academic Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#0B172A]/10 bg-white p-3 shadow-[0_1px_2px_rgba(11,23,42,0.05)]">
              <div className="overflow-hidden rounded-xl bg-[#0B172A] aspect-[4/5]">
                <img
                  src={INSTRUCTOR_PROFILE.experiencePhoto}
                  alt={INSTRUCTOR_PROFILE.experiencePhotoAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="px-3 pt-5 pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-editorial text-2xl font-medium text-[#0B172A] leading-tight">
                      {INSTRUCTOR_PROFILE.instructorName}
                    </h3>
                    <p className="mt-1 text-sm text-[#0F6E6E] font-medium">
                      {INSTRUCTOR_PROFILE.roleTitle} · {INSTRUCTOR_PROFILE.brandName}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-[#0B172A]/10 bg-[#F8F9FB] px-2.5 py-1 font-mono-meta text-xs text-[#0B172A]">
                    6+ yrs
                  </span>
                </div>

                {/* Clean Key-Value Academic Table */}
                <dl className="mt-5 divide-y divide-[#0B172A]/[0.08] border-t border-[#0B172A]/[0.08] text-sm">
                  <div className="py-3">
                    <dt className="text-xs text-[#64748B]">Academic background</dt>
                    <dd className="mt-0.5 font-medium text-[#0B172A]">
                      {INSTRUCTOR_PROFILE.academicBackground}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs text-[#64748B]">Teaching experience</dt>
                    <dd className="mt-0.5 font-medium text-[#0B172A]">
                      {INSTRUCTOR_PROFILE.experienceYears}
                    </dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-xs text-[#64748B]">Areas of expertise</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {INSTRUCTOR_PROFILE.expertiseAreas.map((area) => (
                        <span
                          key={area}
                          className="inline-flex items-center rounded-md border border-[#0F6E6E]/20 bg-[#EDF7F6] px-2.5 py-1 text-xs font-medium text-[#0B5555]"
                        >
                          {area}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Bio, Tabular Metrics, Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Philosophy & Metrics Card */}
            <div className="rounded-2xl border border-[#0B172A]/10 bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(11,23,42,0.05)]">
              <p className="font-mono-meta text-xs text-[#64748B]">Teaching philosophy</p>
              <h3 className="mt-2 font-editorial text-2xl font-medium text-[#0B172A]">
                Turning complex science into clear understanding
              </h3>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-[#3E4C63]">
                {INSTRUCTOR_PROFILE.shortBio}
              </p>

              {/* Tabular Statistics Row */}
              <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-[#0B172A]/[0.08] pt-6">
                {INSTRUCTOR_PROFILE.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-mono-meta text-xl font-medium text-[#0B172A]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B] leading-snug">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic & Teaching Timeline */}
            <div className="rounded-2xl border border-[#0B172A]/10 bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(11,23,42,0.05)]">
              <p className="font-mono-meta text-xs text-[#64748B]">Chronology</p>
              <h3 className="mt-1 font-editorial text-xl font-medium text-[#0B172A]">
                Academic &amp; teaching journey
              </h3>

              <ol className="mt-6 space-y-6">
                {INSTRUCTOR_PROFILE.timeline.map((item, idx) => (
                  <li
                    key={item.title}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 border-t border-[#0B172A]/[0.07] pt-5 first:border-t-0 first:pt-0"
                  >
                    <div className="sm:col-span-3">
                      <span className="font-mono-meta text-xs font-medium text-[#0F6E6E]">
                        {String(idx + 1).padStart(2, '0')} · {item.period}
                      </span>
                    </div>
                    <div className="sm:col-span-9">
                      <h4 className="text-base font-semibold text-[#0B172A]">{item.title}</h4>
                      <p className="mt-0.5 text-xs text-[#64748B]">{item.institution}</p>
                      <p className="mt-2 text-sm leading-relaxed text-[#3E4C63]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>

        {/* Teaching Strengths — Structured Numbered Methodology */}
        <div className="mt-12 rounded-2xl border border-[#0B172A]/10 bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(11,23,42,0.05)]">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-6 border-b border-[#0B172A]/[0.08]">
            <div>
              <p className="font-mono-meta text-xs text-[#0F6E6E]">Methodology</p>
              <h3 className="mt-1 font-editorial text-2xl font-medium text-[#0B172A]">
                Core teaching strengths
              </h3>
            </div>
            <p className="text-sm text-[#64748B]">
              Disciplined instruction built around clarity, progress tracking, and exam readiness.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
            {INSTRUCTOR_PROFILE.strengths.map((strength, idx) => (
              <div key={strength.title} className="flex items-start gap-3.5">
                <span className="font-mono-meta text-xs font-medium text-[#0F6E6E] pt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-[#0B172A]">{strength.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3E4C63]">
                    {strength.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
