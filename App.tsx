import React, { useState, useEffect } from 'react';
import { Navbar } from './src/components/Navbar';
import { HeroSection } from './src/components/HeroSection';
import { CoursesSection } from './src/components/CoursesSection';
import { CourseDetailModal } from './src/components/CourseDetailModal';
import { ExperienceSection } from './src/components/ExperienceSection';
import { TestimonialsSection } from './src/components/TestimonialsSection';
import { TestimonialsAdminModal } from './src/components/TestimonialsAdminModal';
import { ContactSection } from './src/components/ContactSection';
import { Footer } from './src/components/Footer';
import { INITIAL_TESTIMONIALS } from './src/data/siteConfig';
import { CourseId, CourseItem, Testimonial } from './src/types';

const TESTIMONIALS_STORAGE_KEY = 'jimverse_testimonials_v1';

const App: React.FC = () => {
  const [selectedCourseModal, setSelectedCourseModal] = useState<CourseItem | null>(null);
  const [selectedProgram, setSelectedProgram] = useState<CourseId>('hsc-a-level');
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    try {
      const saved = localStorage.getItem(TESTIMONIALS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default testimonials
    }
    return INITIAL_TESTIMONIALS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(TESTIMONIALS_STORAGE_KEY, JSON.stringify(testimonials));
    } catch {
      // Ignore storage quota errors
    }
  }, [testimonials]);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickEnroll = (courseId: CourseId) => {
    setSelectedProgram(courseId);
    scrollToContact();
  };

  const handleResetTestimonials = () => {
    setTestimonials(INITIAL_TESTIMONIALS);
    try {
      localStorage.removeItem(TESTIMONIALS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E2432]">
      {/* 1. Navigation Bar */}
      <Navbar onEnrollClick={scrollToContact} />

      {/* Main Content — Exact Section Order */}
      <main className="flex-1">
        {/* 2. Hero Section */}
        <HeroSection onJoinClassesClick={scrollToContact} />

        {/* 3. Available Courses */}
        <CoursesSection
          onSelectCourse={setSelectedCourseModal}
          onQuickEnroll={handleQuickEnroll}
        />

        {/* 4. My Teaching Experience */}
        <ExperienceSection />

        {/* 5. Student Testimonials / Former Students' Feedback */}
        <TestimonialsSection testimonials={testimonials} />

        {/* 6. Contact / Enrollment Section */}
        <ContactSection
          selectedProgram={selectedProgram}
          onProgramChange={setSelectedProgram}
        />
      </main>

      {/* 7. Footer */}
      <Footer
        onSelectCourse={setSelectedCourseModal}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Course Details Modal */}
      <CourseDetailModal
        course={selectedCourseModal}
        onClose={() => setSelectedCourseModal(null)}
        onEnroll={handleQuickEnroll}
      />

      {/* Lightweight Testimonials CMS Modal */}
      <TestimonialsAdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        testimonials={testimonials}
        onSaveTestimonials={setTestimonials}
        onResetDefaults={handleResetTestimonials}
      />
    </div>
  );
};

export default App;
