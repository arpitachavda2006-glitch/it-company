import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, GraduationCap, Sparkles } from 'lucide-react';
import { CAREER_PILLARS } from '../../data/techData';
import { api } from '../../lib/api';

interface CareersSectionProps {
  showForm?: boolean;
}

export const CareersSection: React.FC<CareersSectionProps> = ({ showForm = true }) => {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    track: 'Web Development Careers',
    experience_level: 'Student / Fresher',
    portfolio_url: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.full_name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.message.trim()) {
      setError('Please enter your name, a valid email address, and a brief career enquiry message.');
      return;
    }
    setSubmitting(true);
    try {
      await api.submitCareer(form);
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit career enquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="careers" className="relative py-24 sm:py-28 bg-[#F5F7FB] bg-tech-grid overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#7C3AED] font-semibold mb-3">
              <span className="h-[2px] w-7 bg-[#7C3AED]" />
              IT Careers &amp; Skill Growth
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1220] leading-[1.08]">
              Build Your Future in{' '}
              <span className="text-tech-gradient">Technology.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#0B1220]/72 max-w-2xl">
              Explore structured guidance across web development, software engineering, and digital
              marketing. Submit a general career or internship enquiry below—we review enquiries
              whenever cohort or mentorship opportunities open.
            </p>
          </div>

          {!showForm && (
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 self-start lg:self-end rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-blue-glow hover:brightness-110 transition-all"
            >
              <span>Explore Career Opportunities</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* 6 Career Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {CAREER_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[#0B1220]/10 bg-white p-6 shadow-sm hover:border-[#7C3AED]/35 hover:shadow-tech-glass transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED]">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <span className="font-mono text-xs text-[#0B1220]/35">0{idx + 1}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B1220] mb-2">{pillar.title}</h3>
              <p className="text-sm text-[#0B1220]/70 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Interactive Career Enquiry Form */}
        {showForm && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-3xl bg-[#0B1220] text-white p-8 flex flex-col justify-between relative overflow-hidden">
              <div
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full blur-3xl opacity-35"
                style={{ background: 'radial-gradient(circle, #7C3AED, transparent 70%)' }}
              />
              <div className="relative z-10 space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#06B6D4]/30 bg-white/5 px-3.5 py-1 text-xs font-mono text-[#06B6D4]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Career &amp; Mentorship Desk
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  Explore Career Opportunities
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Whether you are a student exploring IT fundamentals, seeking internship guidance,
                  or growing in web development and digital marketing, share your background with
                  our team.
                </p>
              </div>

              <div className="relative z-10 mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-mono uppercase tracking-wider text-[#06B6D4] mb-1">
                  Transparent Notice
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Enquiries submitted here are stored directly in our database for review when
                  suitable mentorship or internship tracks open. No fabricated vacancies are listed.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-[#0B1220]/10 bg-white p-7 sm:p-9 shadow-tech-glass">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B1220]">
                    Career Enquiry Saved!
                  </h3>
                  <p className="text-sm text-[#0B1220]/70 max-w-md mx-auto">
                    Thank you, <strong>{form.full_name}</strong>. Your interest in{' '}
                    <strong>{form.track}</strong> has been recorded in our database.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        full_name: '',
                        email: '',
                        phone: '',
                        track: 'Web Development Careers',
                        experience_level: 'Student / Fresher',
                        portfolio_url: '',
                        message: '',
                      });
                    }}
                    className="rounded-xl bg-[#0B1220] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="career-name" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="career-name"
                        type="text"
                        value={form.full_name}
                        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-[#0B1220]/15 bg-[#F5F7FB] px-4 py-3 text-sm focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="career-email" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="career-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#0B1220]/15 bg-[#F5F7FB] px-4 py-3 text-sm focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="career-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                        Phone
                      </label>
                      <input
                        id="career-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 / +91 ..."
                        className="w-full rounded-xl border border-[#0B1220]/15 bg-[#F5F7FB] px-4 py-3 text-sm focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="career-track" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                        Interest Area
                      </label>
                      <select
                        id="career-track"
                        value={form.track}
                        onChange={(e) => setForm({ ...form, track: e.target.value })}
                        className="w-full rounded-xl border border-[#0B1220]/15 bg-[#F5F7FB] px-4 py-3 text-sm focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      >
                        <option>Web Development Careers</option>
                        <option>Digital Marketing Careers</option>
                        <option>IT Career Guidance</option>
                        <option>Internship Opportunities</option>
                        <option>Technical Skill Development</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="career-exp" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                        Level
                      </label>
                      <select
                        id="career-exp"
                        value={form.experience_level}
                        onChange={(e) => setForm({ ...form, experience_level: e.target.value })}
                        className="w-full rounded-xl border border-[#0B1220]/15 bg-[#F5F7FB] px-4 py-3 text-sm focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      >
                        <option>Student / Fresher</option>
                        <option>1–2 Years</option>
                        <option>3+ Years</option>
                        <option>Career Switcher</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="career-portfolio" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                      GitHub / LinkedIn / Portfolio URL (Optional)
                    </label>
                    <input
                      id="career-portfolio"
                      type="url"
                      value={form.portfolio_url}
                      onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })}
                      placeholder="https://github.com/username"
                      className="w-full rounded-xl border border-[#0B1220]/15 bg-[#F5F7FB] px-4 py-3 text-sm focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="career-msg" className="block text-xs font-semibold uppercase tracking-wider text-[#0B1220]/70 mb-1.5">
                      Career Goals &amp; Skills *
                    </label>
                    <textarea
                      id="career-msg"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us what technologies or digital marketing areas you are learning or specializing in..."
                      className="w-full rounded-xl border border-[#0B1220]/15 bg-[#F5F7FB] px-4 py-3 text-sm focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-blue-glow hover:brightness-110 disabled:opacity-60 transition-all"
                  >
                    <span>{submitting ? 'Submitting...' : 'Submit Career Enquiry'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
