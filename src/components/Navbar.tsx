import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onEnrollClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Courses', href: '#courses' },
  { label: 'Experience', href: '#experience' },
  { label: 'Student Feedback', href: '#feedback' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onEnrollClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
      const scrollPosition = window.scrollY + 120;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-150 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm border-[#0B172A]/10'
          : 'bg-[#F8F9FB]/90 backdrop-blur-sm border-[#0B172A]/[0.06]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <BrandLogo variant="dark" />

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E6E] ${
                  isActive
                    ? 'text-[#0F6E6E] bg-[#EDF7F6]'
                    : 'text-[#3E4C63] hover:text-[#0B172A] hover:bg-[#F1F4F8]'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <div className="ml-4 pl-4 border-l border-[#0B172A]/10">
            <a
              href="#contact"
              onClick={onEnrollClick}
              className="inline-flex h-9 items-center rounded-lg bg-[#0B172A] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0F6E6E] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E6E] focus-visible:ring-offset-2"
            >
              Enroll Now
            </a>
          </div>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#contact"
            onClick={onEnrollClick}
            className="inline-flex h-9 items-center rounded-lg bg-[#0B172A] px-3.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#0F6E6E]"
          >
            Enroll Now
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#0B172A]/12 bg-white text-[#0B172A] transition-colors duration-150 hover:bg-[#F1F4F8]"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden border-t border-[#0B172A]/10 bg-white px-6 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#EDF7F6] text-[#0F6E6E]'
                      : 'text-[#3E4C63] hover:bg-[#F1F4F8] hover:text-[#0B172A]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => {
                handleLinkClick();
                onEnrollClick();
              }}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-lg bg-[#0B172A] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0F6E6E]"
            >
              Enroll Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
