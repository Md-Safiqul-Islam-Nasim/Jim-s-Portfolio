import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
  Check,
  MapPin,
  Clock,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { CONTACT_INFO, COURSES } from '../data/siteConfig';
import { CourseId, EnrollmentFormData } from '../types';

interface ContactSectionProps {
  selectedProgram: CourseId;
  onProgramChange: (program: CourseId) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedProgram,
  onProgramChange,
}) => {
  const [formData, setFormData] = useState<EnrollmentFormData>({
    studentName: '',
    program: selectedProgram,
    subjectInterest: 'Both Biology & Chemistry',
    phone: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, program: selectedProgram }));
  }, [selectedProgram]);

  const selectedCourseTitle =
    COURSES.find((c) => c.id === formData.program)?.title ?? 'HSC Program & A Level Program';

  const buildWhatsAppUrl = (customText?: string) => {
    const text =
      customText ??
      `Hello Jimlearn, I am interested in enrolling in ${selectedCourseTitle} (${formData.subjectInterest}). Could you please share batch details?`;
    return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoUrl = () => {
    const subject = `New Jimlearn Enrollment Inquiry — ${formData.studentName} (${selectedCourseTitle})`;
    const body = [
      `Student Name: ${formData.studentName}`,
      `Phone / WhatsApp: ${formData.phone}`,
      `Email: ${formData.email || 'Not provided'}`,
      `Academic Program: ${selectedCourseTitle}`,
      `Subject Focus: ${formData.subjectInterest}`,
      `Notes: ${formData.message || 'None'}`,
    ].join('\n');
    return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName.trim() || !formData.phone.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/enroll', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          studentName: formData.studentName.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          programTitle: selectedCourseTitle,
          subjectInterest: formData.subjectInterest,
          message: formData.message.trim(),
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.error || 'Could not send automatically right now. Please use Email or WhatsApp below.'
        );
      }

      setSubmitted(true);
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Could not send automatically right now. Please send directly via Email or WhatsApp below.';
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setSubmitError(null);
    setFormData({
      studentName: '',
      program: selectedProgram,
      subjectInterest: 'Both Biology & Chemistry',
      phone: '',
      email: '',
      message: '',
    });
  };

  return (
    <section id="contact" className="bg-[#F8F9FB] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Monograph Section Header */}
        <div className="flex flex-col gap-4 border-b border-[#0B172A]/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-meta text-xs text-[#0F6E6E]">04 / Contact &amp; Enrollment</p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-[-0.02em] text-[#0B172A] sm:text-4xl">
              Ready to Start Your Learning Journey?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3E4C63] sm:text-[15px]">
            Take the next step towards academic excellence. Join Jimlearn and make Biology and
            Chemistry easier to understand.
          </p>
        </div>

        {/* Two-column layout: Direct Contact Ledger + Enrollment Form */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column — Direct Contact Panel */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#0B172A] p-7 sm:p-8 text-white border border-[#0B172A]"
          >
            <div>
              <p className="font-mono-meta text-xs text-[#99D6D6]">Direct channels</p>
              <h3 className="mt-2 font-editorial text-2xl font-medium text-white">
                Reach out for batch schedules
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                Contact directly via WhatsApp, phone, or email for upcoming HSC, A Level, SSC, and
                O Level Biology &amp; Chemistry batches.
              </p>

              {/* Primary WhatsApp CTA */}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0F6E6E] px-4 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors duration-150 hover:bg-[#149191] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                Message on WhatsApp
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>

              {/* Structured Contact List */}
              <div className="mt-8 divide-y divide-white/10 border-t border-white/10">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center justify-between gap-3 py-4 transition-colors duration-150 hover:text-[#99D6D6]"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-white/60 shrink-0" strokeWidth={1.5} />
                    <div>
                      <p className="text-xs text-white/55">Phone</p>
                      <p className="mt-0.5 font-mono-meta text-sm text-white">
                        {CONTACT_INFO.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/40" strokeWidth={1.5} />
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center justify-between gap-3 py-4 transition-colors duration-150 hover:text-[#99D6D6]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 text-white/60 shrink-0" strokeWidth={1.5} />
                    <div className="min-w-0">
                      <p className="text-xs text-white/55">Email</p>
                      <p className="mt-0.5 text-sm text-white truncate">{CONTACT_INFO.email}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/40 shrink-0" strokeWidth={1.5} />
                </a>

                {CONTACT_INFO.linkedinUrl && (
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 py-4 transition-colors duration-150 hover:text-[#99D6D6]"
                  >
                    <div className="flex items-center gap-3">
                      <svg
                        className="h-4 w-4 fill-current text-white/60 shrink-0"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                      <div>
                        <p className="text-xs text-white/55">LinkedIn</p>
                        <p className="mt-0.5 text-sm text-white">
                          {CONTACT_INFO.linkedinHandle || 'LinkedIn Profile'}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/40" strokeWidth={1.5} />
                  </a>
                )}

                {CONTACT_INFO.facebookUrl && (
                  <a
                    href={CONTACT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 py-4 transition-colors duration-150 hover:text-[#99D6D6]"
                  >
                    <div className="flex items-center gap-3">
                      <svg
                        className="h-4 w-4 fill-current text-white/60 shrink-0"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                      </svg>
                      <div>
                        <p className="text-xs text-white/55">Facebook page</p>
                        <p className="mt-0.5 text-sm text-white">{CONTACT_INFO.facebookHandle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/40" strokeWidth={1.5} />
                  </a>
                )}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 space-y-2 text-xs text-white/60">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-white/50 shrink-0" strokeWidth={1.5} />
                {CONTACT_INFO.location}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-white/50 shrink-0" strokeWidth={1.5} />
                {CONTACT_INFO.responseHours}
              </p>
            </div>
          </motion.div>

          {/* Right Column — Student Inquiry / Enrollment Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-2xl border border-[#0B172A]/10 bg-white p-7 sm:p-8 shadow-[0_1px_2px_rgba(11,23,42,0.05)]"
          >
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF7F6] text-[#0F6E6E]">
                  <Check className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-editorial text-2xl font-medium text-[#0B172A]">
                  Enrollment inquiry received
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#3E4C63]">
                  Thank you, <span className="font-medium text-[#0B172A]">{formData.studentName}</span>.
                  Your inquiry for{' '}
                  <span className="font-medium text-[#0F6E6E]">{selectedCourseTitle}</span> (
                  {formData.subjectInterest}) has been emailed to{' '}
                  <span className="font-mono-meta text-xs text-[#0B172A]">{CONTACT_INFO.email}</span>.
                  You can also message directly on WhatsApp for the fastest response.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Jimlearn, my name is ${formData.studentName}. I would like to enroll in ${selectedCourseTitle} (${formData.subjectInterest}). Phone: ${formData.phone}.${formData.message ? ` Note: ${formData.message}` : ''}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0B172A] px-5 text-sm font-medium text-white hover:bg-[#0F6E6E] transition-colors duration-150"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                    Send details on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="h-11 rounded-lg border border-[#0B172A]/15 px-5 text-sm font-medium text-[#3E4C63] hover:bg-[#F1F4F8] hover:text-[#0B172A] transition-colors duration-150 cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="font-mono-meta text-xs text-[#64748B]">Enrollment form</p>
                <h3 className="mt-1 font-editorial text-2xl font-medium text-[#0B172A]">
                  Student inquiry &amp; registration
                </h3>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="studentName"
                        className="block text-xs font-medium text-[#0B172A] mb-1.5"
                      >
                        Student full name
                      </label>
                      <input
                        id="studentName"
                        type="text"
                        required
                        value={formData.studentName}
                        onChange={(e) =>
                          setFormData({ ...formData, studentName: e.target.value })
                        }
                        placeholder="Full name"
                        className="w-full h-11 rounded-lg border border-[#0B172A]/15 bg-[#F8F9FB] px-3.5 text-sm text-[#0B172A] placeholder:text-[#64748B]/75 focus:border-[#0F6E6E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15 transition-colors duration-150"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="studentPhone"
                        className="block text-xs font-medium text-[#0B172A] mb-1.5"
                      >
                        Phone or WhatsApp number
                      </label>
                      <input
                        id="studentPhone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+880 1XXX-XXXXXX"
                        className="w-full h-11 rounded-lg border border-[#0B172A]/15 bg-[#F8F9FB] px-3.5 font-mono-meta text-sm text-[#0B172A] placeholder:text-[#64748B]/75 focus:border-[#0F6E6E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15 transition-colors duration-150"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="academicProgram"
                        className="block text-xs font-medium text-[#0B172A] mb-1.5"
                      >
                        Academic program
                      </label>
                      <select
                        id="academicProgram"
                        value={formData.program}
                        onChange={(e) => {
                          const nextProgram = e.target.value as CourseId;
                          setFormData({ ...formData, program: nextProgram });
                          onProgramChange(nextProgram);
                        }}
                        className="w-full h-11 rounded-lg border border-[#0B172A]/15 bg-[#F8F9FB] px-3.5 text-sm text-[#0B172A] focus:border-[#0F6E6E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15 transition-colors duration-150"
                      >
                        {COURSES.map((course) => (
                          <option key={course.id} value={course.id}>
                            {course.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="subjectInterest"
                        className="block text-xs font-medium text-[#0B172A] mb-1.5"
                      >
                        Subject focus
                      </label>
                      <select
                        id="subjectInterest"
                        value={formData.subjectInterest}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            subjectInterest: e.target.value as EnrollmentFormData['subjectInterest'],
                          })
                        }
                        className="w-full h-11 rounded-lg border border-[#0B172A]/15 bg-[#F8F9FB] px-3.5 text-sm text-[#0B172A] focus:border-[#0F6E6E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15 transition-colors duration-150"
                      >
                        <option value="Both Biology & Chemistry">Both Biology &amp; Chemistry</option>
                        <option value="Biology">Biology</option>
                        <option value="Chemistry">Chemistry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="studentEmail"
                      className="block text-xs font-medium text-[#0B172A] mb-1.5"
                    >
                      Email address (optional)
                    </label>
                    <input
                      id="studentEmail"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="student@example.com"
                      className="w-full h-11 rounded-lg border border-[#0B172A]/15 bg-[#F8F9FB] px-3.5 text-sm text-[#0B172A] placeholder:text-[#64748B]/75 focus:border-[#0F6E6E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15 transition-colors duration-150"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="studentMessage"
                      className="block text-xs font-medium text-[#0B172A] mb-1.5"
                    >
                      School, college, or specific topics (optional)
                    </label>
                    <textarea
                      id="studentMessage"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Current class, board (NCTB / Cambridge / Edexcel), or topics you want to focus on"
                      className="w-full rounded-lg border border-[#0B172A]/15 bg-[#F8F9FB] p-3.5 text-sm text-[#0B172A] placeholder:text-[#64748B]/75 focus:border-[#0F6E6E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15 transition-colors duration-150"
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50/70 p-3.5 text-xs text-red-700 space-y-2.5"
                    >
                      <p className="flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span>{submitError}</span>
                      </p>
                      <div className="flex flex-wrap gap-2 pl-6">
                        <a
                          href={buildMailtoUrl()}
                          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-white border border-red-200 px-3 font-medium text-[#0B172A] hover:bg-[#F8F9FB]"
                        >
                          <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
                          Open Email App
                        </a>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello Jimlearn, my name is ${formData.studentName}. I would like to enroll in ${selectedCourseTitle} (${formData.subjectInterest}). Phone: ${formData.phone}.${formData.message ? ` Note: ${formData.message}` : ''}`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#0B172A] px-3 font-medium text-white hover:bg-[#0F6E6E]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                          Send on WhatsApp
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0B172A] px-6 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-150 hover:bg-[#0F6E6E] active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
                        Sending Enrollment Inquiry...
                      </>
                    ) : (
                      'Submit Enrollment Inquiry'
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
