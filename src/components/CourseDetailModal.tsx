import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ArrowRight } from 'lucide-react';
import { CourseId, CourseItem } from '../types';

interface CourseDetailModalProps {
  course: CourseItem | null;
  onClose: () => void;
  onEnroll: (courseId: CourseId) => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  onClose,
  onEnroll,
}) => {
  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [course, onClose]);

  return (
    <AnimatePresence>
      {course && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B172A]/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-[#0B172A]/12"
          >
            {/* Header Banner */}
            <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#0B172A]">
              <img
                src={course.image}
                alt={course.imageAlt}
                className="h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B172A] via-[#0B172A]/50 to-transparent" />

              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-[#0B172A] transition-colors duration-150 hover:bg-white cursor-pointer"
                aria-label="Close course details"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <div className="absolute bottom-5 left-6 right-6">
                <p className="font-mono-meta text-xs text-[#99D6D6]">
                  {course.code} · {course.level}
                </p>
                <h3
                  id="course-modal-title"
                  className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-white"
                >
                  {course.title}
                </h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[#0B172A]/10 pb-4 text-xs text-[#64748B] font-mono-meta">
                <span>Audience: {course.targetAudience}</span>
                <span>Format: {course.scheduleSummary}</span>
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#3E4C63]">
                {course.detailedOverview}
              </p>

              {/* Curriculum Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.curriculum.map((mod) => (
                  <div
                    key={mod.subject}
                    className="rounded-xl border border-[#0B172A]/10 bg-[#F8F9FB] p-5"
                  >
                    <p className="font-mono-meta text-xs text-[#0F6E6E]">Subject syllabus</p>
                    <h4 className="mt-1 font-editorial text-lg font-medium text-[#0B172A]">
                      {mod.subject}
                    </h4>
                    <ul className="mt-4 space-y-2.5">
                      {mod.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2 text-sm text-[#3E4C63]">
                          <Check
                            className="h-4 w-4 text-[#0F6E6E] mt-0.5 shrink-0"
                            strokeWidth={1.75}
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Footer CTA */}
              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-[#0B172A]/10">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 rounded-lg border border-[#0B172A]/15 px-4 text-sm font-medium text-[#3E4C63] hover:bg-[#F1F4F8] hover:text-[#0B172A] transition-colors duration-150 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onEnroll(course.id);
                    onClose();
                  }}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0B172A] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0F6E6E] active:scale-[0.98] cursor-pointer"
                >
                  Enroll in {course.title}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
