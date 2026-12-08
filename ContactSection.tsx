import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { ServiceDTO } from '../../data/techData';
import { api } from '../../lib/api';

interface ContactSectionProps {
  services: ServiceDTO[];
  preselectedService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  services,
  preselectedService = '',
}) => {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    company_name: '',
    service_required: preselectedService,
    project_details: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service_required: preselectedService }));
    }
  }, [preselectedService]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.full_name.trim()) e.full_name = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!form.service_required) e.service_required = 'Please choose a service.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      e.message = 'Please share a brief message (at least 10 characters).';
    }
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setSubmitError('');
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await api.submitContact(form);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to submit inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#2563EB] font-semibold mb-3">
                <span className="h-[2px] w-7 bg-[#2563EB]" />
                Contact Us
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1220] leading-[1.08]">
                Let&apos;s Build Something{' '}
                <span className="text-tech-gradient">Amazing Together.</span>
              </h2>
              <p className="mt-4 text-base text-[#0B1220]/75 leading-relaxed">
                Have a business idea or technology project? Connect with Tenacious Techies and
                let&apos;s discuss how we can help you grow.
              </p>
            </div>

            <div className="rounded-3xl border border-[#0B1220]/10 bg-[#F5F7FB] p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/12 text-[#2563EB] shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#0B1220]/55">
                    Email Placeholder
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-[#0B1220]">
                    contact@tenacioustechies-example.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7C3AED]/12 text-[#7C3AED] shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#0B1220]/55">
                    Phone Placeholder
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-[#0B1220]">
                    +1 (000) 000-0000 (Replace with Official Number)
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#0B1220]/10 flex flex-wrap gap-2.5">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('WhatsApp Placeholder: Replace with your official https://wa.me/<number> URL before deployment.');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp (Add Number)</span>
                </a>

                <a
                  href="https://www.instagram.com/tenacioustechies/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2563EB] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#06B6D4]" />
                  <span>@tenacioustechies</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href="#contact"
                  onClick={(e) => e.preventDefault()}
                  aria-label="LinkedIn placeholder"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0B1220]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1220]/75 hover:border-[#2563EB]"
                >
                  <Linkedin className="w-4 h-4 text-[#2563EB]" />
                  <span>LinkedIn (Add URL)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#2563EB]/18 bg-[#F5F7FB] p-7 sm:p-10 shadow-tech-glass">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1220]">
                    Inquiry Submitted Successfully!
                  </h3>
                  <p className="max-w-md mx-auto text-sm sm:text-base text-[#0B1220]/70">
                    Thank you, <strong>{form.full_name}</strong>. Your inquiry for{' '}
                    <strong>{form.service_required}</strong> has been saved to our database and is
                    visible in the Admin Dashboard.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        full_name: '',
                        email: '',
                        phone: '',
                        company_name: '',
                        service_required: '',
                        project_details: '',
                        message: '',
                      });
                    }}
                    className="rounded-xl bg-[#0B1220] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={form.full_name}
                        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full rounded-xl border border-[#0B1220]/15 bg-white px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                      />
                      {errors.full_name && <p className="mt-1 text-xs text-red-600">{errors.full_name}</p>}
                    </div>

                    <div>
                      <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full rounded-xl border border-[#0B1220]/15 bg-white px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (555) 234-5678"
                        className="w-full rounded-xl border border-[#0B1220]/15 bg-white px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="c-company" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                        Company Name
                      </label>
                      <input
                        id="c-company"
                        type="text"
                        value={form.company_name}
                        onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                        placeholder="Company or Startup Name"
                        className="w-full rounded-xl border border-[#0B1220]/15 bg-white px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-service" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                        Service Required *
                      </label>
                      <select
                        id="c-service"
                        value={form.service_required}
                        onChange={(e) => setForm({ ...form, service_required: e.target.value })}
                        className="w-full rounded-xl border border-[#0B1220]/15 bg-white px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                      >
                        <option value="">Select a service...</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Full-Stack Custom Consultation">
                          Full-Stack Custom Consultation
                        </option>
                      </select>
                      {errors.service_required && (
                        <p className="mt-1 text-xs text-red-600">{errors.service_required}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-details" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                        Project Details / Timeline
                      </label>
                      <input
                        id="c-details"
                        type="text"
                        value={form.project_details}
                        onChange={(e) => setForm({ ...form, project_details: e.target.value })}
                        placeholder="e.g. New web app, launch in 6 weeks"
                        className="w-full rounded-xl border border-[#0B1220]/15 bg-white px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe your business goals, features needed, or marketing objectives..."
                      className="w-full rounded-xl border border-[#0B1220]/15 bg-white px-4 py-3 text-sm focus:border-[#2563EB] focus:outline-none"
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                  </div>

                  {submitError && <p className="text-xs font-semibold text-red-600">{submitError}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-8 py-4 text-sm sm:text-base font-bold text-white shadow-blue-glow hover:brightness-110 disabled:opacity-60 transition-all"
                  >
                    <span>{submitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
