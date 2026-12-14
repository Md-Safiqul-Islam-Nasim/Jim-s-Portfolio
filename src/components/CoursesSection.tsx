import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { COURSES } from '../data/siteConfig';
import { CourseId, CourseItem } from '../types';

interface CoursesSectionProps {
  onSelectCourse: (course: CourseItem) => void;
  onQuickEnroll: (courseId: CourseId) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  onSelectCourse,
  onQuickEnroll,
}) => {
  return (
    <section id="courses" className="bg-white py-20 sm:py-24 border-b border-[#0B172A]/[0.08]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Monograph Section Header */}
        <div className="flex flex-col gap-4 border-b border-[#0B172A]/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-meta text-xs text-[#0F6E6E]">01 / Available Courses</p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-[-0.02em] text-[#0B172A] sm:text-4xl">
              Explore My Courses
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3E4C63] sm:text-[15px]">
            Choose your academic level and start learning Biology and Chemistry with confidence.
          </p>
        </div>

        {/* Two Academic Program Cards — Side-by-side on desktop, stacked on mobile */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {COURSES.map((course, index) => (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B172A]/10 bg-[#F8F9FB] transition-colors duration-150 hover:border-[#0B172A]/20"
            >
              {/* Course Thumbnail */}
              <button
                type="button"
                onClick={() => onSelectCourse(course)}
                className="relative aspect-[3/2] w-full overflow-hidden border-b border-[#0B172A]/[0.08] bg-[#F1F4F8] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F6E6E] cursor-pointer"
                aria-label={`View syllabus for ${course.title}`}
              >
                <img
                  src={course.image}
                  alt={course.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
                {/* Crisp top index strip */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#0B172A]/90 px-2.5 py-1 font-mono-meta text-xs text-white">
                    {course.code}
                  </span>
                  <span className="rounded-md bg-white/95 border border-[#0B172A]/10 px-2.5 py-1 font-mono-meta text-xs text-[#0B172A]">
                    {course.subjects.join(' · ')}
                  </span>
                </div>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col bg-white p-6 sm:p-8">
                <p className="font-mono-meta text-xs text-[#0F6E6E]">{course.level}</p>

                <h3 className="mt-2 font-editorial text-2xl font-medium text-[#0B172A] leading-snug">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="text-left transition-colors duration-150 hover:text-[#0F6E6E] focus:outline-none cursor-pointer"
                  >
                    {course.title}
                  </button>
                </h3>

                <p className="mt-1.5 text-xs text-[#64748B]">
                  For {course.targetAudience}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#3E4C63]">
                  {course.shortDescription}
                </p>

                {/* Structured Learning Outcomes */}
                <ul className="mt-6 space-y-2.5 border-t border-[#0B172A]/[0.08] pt-5">
                  {course.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#0B172A]">
                      <Check
                        className="h-4 w-4 text-[#0F6E6E] mt-0.5 shrink-0"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Card Actions */}
                <div className="mt-8 pt-4 border-t border-[#0B172A]/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="flex-1 inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[#0B172A]/15 bg-[#F8F9FB] px-4 text-sm font-medium text-[#0B172A] transition-colors duration-150 hover:bg-[#F1F4F8] cursor-pointer"
                  >
                    Explore Course
                    <ArrowUpRight className="h-4 w-4 text-[#64748B]" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickEnroll(course.id)}
                    className="flex-1 inline-flex h-11 items-center justify-center rounded-lg bg-[#0B172A] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0F6E6E] active:scale-[0.98] cursor-pointer"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
