import React from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CONTACT_INFO, COURSES, SITE_BRAND } from '../data/siteConfig';
import { CourseItem } from '../types';

interface FooterProps {
  onSelectCourse: (course: CourseItem) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCourse, onOpenAdmin }) => {
  return (
    <footer className="bg-[#060E1C] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" showTagline />
            <p className="text-sm leading-relaxed text-white/60 max-w-sm">
              {SITE_BRAND.footerDescription}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-white/75 transition-colors duration-150 hover:bg-[#0F6E6E] hover:border-[#0F6E6E] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              </a>
              {CONTACT_INFO.linkedinUrl && (
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-white/75 transition-colors duration-150 hover:bg-[#0F6E6E] hover:border-[#0F6E6E] hover:text-white"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              )}
              {CONTACT_INFO.facebookUrl && (
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-white/75 transition-colors duration-150 hover:bg-[#0F6E6E] hover:border-[#0F6E6E] hover:text-white"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
              )}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-white/75 transition-colors duration-150 hover:bg-[#0F6E6E] hover:border-[#0F6E6E] hover:text-white"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-medium text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li>
                <a href="#home" className="hover:text-white transition-colors duration-150">
                  Home
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-white transition-colors duration-150">
                  Courses
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition-colors duration-150">
                  Experience
                </a>
              </li>
              <li>
                <a href="#feedback" className="hover:text-white transition-colors duration-150">
                  Student Feedback
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors duration-150">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Academic Programs */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-medium text-white">Academic programs</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="text-left hover:text-white transition-colors duration-150 cursor-pointer"
                  >
                    {course.title}
                  </button>
                </li>
              ))}
              <li className="pt-1 font-mono-meta text-xs text-white/40">
                Biology &amp; Chemistry exclusively
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-medium text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 font-mono-meta hover:text-white transition-colors duration-150"
                >
                  <Phone className="h-4 w-4 text-white/45 shrink-0" strokeWidth={1.5} />
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors duration-150 break-all"
                >
                  <Mail className="h-4 w-4 text-white/45 shrink-0" strokeWidth={1.5} />
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="text-xs text-white/45 pt-1">{CONTACT_INFO.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>{SITE_BRAND.copyright}</p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="hover:text-white/80 transition-colors duration-150 cursor-pointer"
          >
            Review manager
          </button>
        </div>
      </div>
    </footer>
  );
};
