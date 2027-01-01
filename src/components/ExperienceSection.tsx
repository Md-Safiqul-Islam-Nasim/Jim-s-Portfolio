import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { CONTACT_INFO, INSTRUCTOR_PROFILE } from '../data/siteConfig';

export const ExperienceSection: React.FC = () => {
  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Mahbul Hasan Jim, I would like to inquire about Biology & Chemistry classes on Jimlearn.'
  )}`;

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
          {/* Left: Framed Portrait + Contact Logos + Structured Academic Dossier */}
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

                {/* Clean Icon-Only Contact Actions */}
                <div className="mt-4 flex items-center gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`WhatsApp: ${CONTACT_INFO.phoneDisplay}`}
                    aria-label={`Message on WhatsApp (${CONTACT_INFO.phoneDisplay})`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0F6E6E]/25 bg-[#EDF7F6] text-[#0B5555] transition-colors duration-150 hover:bg-[#0F6E6E] hover:border-[#0F6E6E] hover:text-white"
                  >
                    <svg
                      className="h-[18px] w-[18px] fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.87 11.87 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                    </svg>
                  </a>

                  <a
                    href={CONTACT_INFO.phoneHref}
                    title={`Call: ${CONTACT_INFO.phoneDisplay}`}
                    aria-label={`Call ${CONTACT_INFO.phoneDisplay}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0B172A]/12 bg-[#F8F9FB] text-[#0B172A] transition-colors duration-150 hover:bg-[#0B172A] hover:border-[#0B172A] hover:text-white"
                  >
                    <Phone className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </a>

                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    title={`Email: ${CONTACT_INFO.email}`}
                    aria-label={`Email ${CONTACT_INFO.email}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0B172A]/12 bg-[#F8F9FB] text-[#0B172A] transition-colors duration-150 hover:bg-[#0B172A] hover:border-[#0B172A] hover:text-white"
                  >
                    <Mail className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </a>

                  {CONTACT_INFO.linkedinUrl && (
                    <a
                      href={CONTACT_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`LinkedIn: ${CONTACT_INFO.linkedinHandle || 'Profile'}`}
                      aria-label="LinkedIn Profile"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0B172A]/12 bg-[#F8F9FB] text-[#0B172A] transition-colors duration-150 hover:bg-[#0B172A] hover:border-[#0B172A] hover:text-white"
                    >
                      <svg
                        className="h-[18px] w-[18px] fill-current"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    </a>
                  )}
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

          {/* Right: Editorial Bio, Tabular Metrics, Alternating Center-Line Timeline */}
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

            {/* Alternating Center-Line Academic & Teaching Timeline */}
            <div className="rounded-2xl border border-[#0B172A]/10 bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(11,23,42,0.05)]">
              <p className="font-mono-meta text-xs text-[#64748B]">Chronology</p>
              <h3 className="mt-1 font-editorial text-xl font-medium text-[#0B172A]">
                Academic &amp; teaching journey
              </h3>

              <div className="relative mt-8">
                {/* Vertical center line on desktop, left line on mobile */}
                <div
                  className="pointer-events-none absolute top-1 bottom-1 left-[7px] sm:left-1/2 sm:-translate-x-1/2 w-px bg-[#0B172A]/15"
                  aria-hidden="true"
                />

                <ol className="space-y-8 sm:space-y-6">
                  {INSTRUCTOR_PROFILE.timeline.map((item, idx) => {
                    const isLeft = idx % 2 === 0;
                    return (
                      <li
                        key={`${item.title}-${idx}`}
                        className="relative grid grid-cols-1 sm:grid-cols-2 items-start"
                      >
                        {/* Center Dot */}
                        <span
                          className="absolute top-1.5 left-[2px] sm:left-1/2 sm:-translate-x-1/2 h-[11px] w-[11px] rounded-full bg-[#0F6E6E] ring-4 ring-white"
                          aria-hidden="true"
                        />

                        {isLeft ? (
                          <>
                            {/* Left Side Entry (right-aligned on desktop) */}
                            <div className="pl-7 sm:pl-0 sm:pr-8 sm:text-right">
                              <h4 className="text-[15px] font-semibold text-[#0F6E6E] leading-snug">
                                {item.title}
                              </h4>
                              <p className="mt-1 text-xs sm:text-[13px] text-[#3E4C63]">
                                {item.institution}
                              </p>
                              <p className="mt-1 font-mono-meta text-[11px] text-[#64748B]">
                                {item.period}
                              </p>
                            </div>
                            <div className="hidden sm:block" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            <div className="hidden sm:block" aria-hidden="true" />
                            {/* Right Side Entry (left-aligned on desktop) */}
                            <div className="pl-7 sm:pl-8 text-left">
                              <h4 className="text-[15px] font-semibold text-[#0F6E6E] leading-snug">
                                {item.title}
                              </h4>
                              <p className="mt-1 text-xs sm:text-[13px] text-[#3E4C63]">
                                {item.institution}
                              </p>
                              <p className="mt-1 font-mono-meta text-[11px] text-[#64748B]">
                                {item.period}
                              </p>
                            </div>
                          </>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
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
