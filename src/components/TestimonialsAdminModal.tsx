import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Pencil, Trash2, RotateCcw, Copy, Check, Star } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  testimonials: Testimonial[];
  onSaveTestimonials: (updated: Testimonial[]) => void;
  onResetDefaults: () => void;
}

const EMPTY_FORM: Omit<Testimonial, 'id'> = {
  name: '',
  academicInfo: '',
  academicLevel: 'HSC & SSC',
  hscGpa: '5.00/5.00',
  sscGpa: '5.00/5.00',
  email: '',
  quote: '',
  rating: 5,
  avatarUrl: '',
};

export const TestimonialsAdminModal: React.FC<TestimonialsAdminModalProps> = ({
  isOpen,
  onClose,
  testimonials,
  onSaveTestimonials,
  onResetDefaults,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Testimonial, 'id'>>(EMPTY_FORM);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const startNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const startEdit = (item: Testimonial) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      academicInfo: item.academicInfo,
      academicLevel: item.academicLevel,
      hscGpa: item.hscGpa,
      sscGpa: item.sscGpa,
      email: item.email || '',
      quote: item.quote,
      rating: item.rating,
      avatarUrl: item.avatarUrl || '',
    });
  };

  const handleDelete = (id: string) => {
    const next = testimonials.filter((t) => t.id !== id);
    onSaveTestimonials(next);
    if (editingId === id) {
      startNew();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.quote.trim()) return;

    if (editingId) {
      const updated = testimonials.map((item) =>
        item.id === editingId
          ? {
              ...item,
              ...form,
              name: form.name.trim(),
              academicInfo: form.academicInfo.trim(),
              email: form.email?.trim() || undefined,
              quote: form.quote.trim(),
              avatarUrl: form.avatarUrl?.trim() || undefined,
            }
          : item
      );
      onSaveTestimonials(updated);
      startNew();
    } else {
      const newItem: Testimonial = {
        id: `student-${Date.now()}`,
        ...form,
        name: form.name.trim(),
        academicInfo: form.academicInfo.trim(),
        email: form.email?.trim() || undefined,
        quote: form.quote.trim(),
        avatarUrl: form.avatarUrl?.trim() || undefined,
      };
      onSaveTestimonials([...testimonials, newItem]);
      startNew();
    }
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(testimonials, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cms-modal-title"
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
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-4xl max-h-[90vh] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#0B172A]/12"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#0B172A]/10 px-6 py-4 bg-[#F8F9FB]">
              <div>
                <h3 id="cms-modal-title" className="text-base font-semibold text-[#0B172A]">
                  Manage Student Testimonials
                </h3>
                <p className="text-xs text-[#64748B]">
                  Add, edit, or remove reviews. Changes save automatically in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B172A]/12 bg-white text-[#3E4C63] hover:text-[#0B172A] cursor-pointer"
                aria-label="Close testimonial manager"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Body */}
            <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
              <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#0B172A]/10 p-5 bg-[#F8F9FB] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-xs text-[#64748B]">
                    Reviews ({testimonials.length})
                  </span>
                  <button
                    type="button"
                    onClick={startNew}
                    className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#0B172A] px-3 text-xs font-medium text-white hover:bg-[#0F6E6E] transition-colors duration-150 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Add New
                  </button>
                </div>

                <div className="space-y-2.5">
                  {testimonials.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded-xl border p-3.5 bg-white transition-colors duration-150 ${
                        editingId === item.id ? 'border-[#0F6E6E]' : 'border-[#0B172A]/10'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0B172A] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#64748B] truncate">{item.academicInfo}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEdit(item)}
                            className="rounded-md p-1.5 text-[#3E4C63] hover:bg-[#EDF7F6] hover:text-[#0F6E6E] cursor-pointer"
                            aria-label={`Edit ${item.name}`}
                          >
                            <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            className="rounded-md p-1.5 text-[#3E4C63] hover:bg-red-50 hover:text-red-600 cursor-pointer"
                            aria-label={`Delete ${item.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                      <p className="mt-2 text-xs text-[#3E4C63] line-clamp-2">“{item.quote}”</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 p-6">
                <h4 className="text-sm font-semibold text-[#0B172A]">
                  {editingId ? 'Edit student testimonial' : 'Add new student testimonial'}
                </h4>

                <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#0B172A] mb-1.5">
                        Student name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Mehedi Hassan"
                        className="w-full h-10 rounded-lg border border-[#0B172A]/15 px-3 text-sm text-[#0B172A] focus:border-[#0F6E6E] focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#0B172A] mb-1.5">
                        Academic level
                      </label>
                      <input
                        type="text"
                        value={form.academicLevel}
                        onChange={(e) => setForm({ ...form, academicLevel: e.target.value })}
                        placeholder="HSC & SSC"
                        className="w-full h-10 rounded-lg border border-[#0B172A]/15 px-3 text-sm text-[#0B172A] focus:border-[#0F6E6E] focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#0B172A] mb-1.5">
                        University or institution
                      </label>
                      <input
                        type="text"
                        value={form.academicInfo}
                        onChange={(e) => setForm({ ...form, academicInfo: e.target.value })}
                        placeholder="1st Semester, CSE, BRAC University"
                        className="w-full h-10 rounded-lg border border-[#0B172A]/15 px-3 text-sm text-[#0B172A] focus:border-[#0F6E6E] focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#0B172A] mb-1.5">
                        Student email (optional)
                      </label>
                      <input
                        type="email"
                        value={form.email || ''}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="student@university.edu"
                        className="w-full h-10 rounded-lg border border-[#0B172A]/15 px-3 font-mono-meta text-sm text-[#0B172A] focus:border-[#0F6E6E] focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#0B172A] mb-1.5">
                        HSC GPA
                      </label>
                      <input
                        type="text"
                        value={form.hscGpa}
                        onChange={(e) => setForm({ ...form, hscGpa: e.target.value })}
                        placeholder="5.00/5.00"
                        className="w-full h-10 rounded-lg border border-[#0B172A]/15 px-3 font-mono-meta text-sm text-[#0B172A] focus:border-[#0F6E6E] focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#0B172A] mb-1.5">
                        SSC GPA
                      </label>
                      <input
                        type="text"
                        value={form.sscGpa}
                        onChange={(e) => setForm({ ...form, sscGpa: e.target.value })}
                        placeholder="5.00/5.00"
                        className="w-full h-10 rounded-lg border border-[#0B172A]/15 px-3 font-mono-meta text-sm text-[#0B172A] focus:border-[#0F6E6E] focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#0B172A] mb-1.5">
                        Rating
                      </label>
                      <div className="flex items-center gap-1 h-10">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setForm({ ...form, rating: star })}
                            className="p-0.5 cursor-pointer"
                            aria-label={`Set rating to ${star}`}
                          >
                            <Star
                              className={`h-4 w-4 ${
                                star <= form.rating
                                  ? 'fill-[#0F6E6E] text-[#0F6E6E]'
                                  : 'text-[#0B172A]/15'
                              }`}
                              strokeWidth={1.5}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#0B172A] mb-1.5">
                      Student feedback quote
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.quote}
                      onChange={(e) => setForm({ ...form, quote: e.target.value })}
                      placeholder="Write the student's genuine feedback"
                      className="w-full rounded-lg border border-[#0B172A]/15 p-3 text-sm text-[#0B172A] focus:border-[#0F6E6E] focus:outline-none focus:ring-2 focus:ring-[#0F6E6E]/15"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    {editingId && (
                      <button
                        type="button"
                        onClick={startNew}
                        className="h-9 rounded-lg border border-[#0B172A]/15 px-4 text-xs font-medium text-[#3E4C63] hover:bg-[#F1F4F8] cursor-pointer"
                      >
                        Cancel edit
                      </button>
                    )}
                    <button
                      type="submit"
                      className="h-9 rounded-lg bg-[#0B172A] px-5 text-xs font-medium text-white hover:bg-[#0F6E6E] transition-colors duration-150 cursor-pointer"
                    >
                      {editingId ? 'Save changes' : 'Add testimonial'}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Footer Utility Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0B172A]/10 bg-[#F8F9FB] px-6 py-3.5">
              <button
                type="button"
                onClick={onResetDefaults}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#0B172A] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                Reset to defaults
              </button>

              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#0B172A]/15 bg-white px-3 text-xs font-medium text-[#0B172A] hover:bg-[#F1F4F8] transition-colors duration-150 cursor-pointer"
              >
                {copiedJson ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0F6E6E]" strokeWidth={1.5} />
                    Copied JSON
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#64748B]" strokeWidth={1.5} />
                    Export JSON
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
