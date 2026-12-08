import React, { useCallback, useEffect, useState } from 'react';
import {
  Briefcase,
  Database,
  FolderKanban,
  LogOut,
  Mail,
  MessageSquareQuote,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
  Wrench,
} from 'lucide-react';
import {
  CareerInquiryDTO,
  ContactInquiryDTO,
  PortfolioDTO,
  ServiceDTO,
  TestimonialDTO,
} from '../data/techData';
import { api, getAdminToken, setAdminToken } from '../lib/api';

type Tab = 'contacts' | 'careers' | 'services' | 'portfolio' | 'testimonials';

interface AdminPageProps {
  onDataUpdated: () => Promise<void>;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onDataUpdated }) => {
  const [token, setToken] = useState<string | null>(getAdminToken());
  const [email, setEmail] = useState('admin@tenacioustechies.local');
  const [password, setPassword] = useState('Tenacious@2026');
  const [authError, setAuthError] = useState('');
  const [dbEngine, setDbEngine] = useState<string>('Checking...');

  const [tab, setTab] = useState<Tab>('contacts');
  const [loading, setLoading] = useState(false);

  const [services, setServices] = useState<ServiceDTO[]>([]);
  const [projects, setProjects] = useState<PortfolioDTO[]>([]);
  const [contacts, setContacts] = useState<ContactInquiryDTO[]>([]);
  const [careers, setCareers] = useState<CareerInquiryDTO[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialDTO[]>([]);

  // Quick Add Forms
  const [newService, setNewService] = useState({
    title: '',
    short_description: '',
    full_description: '',
    featuresText: '',
    icon_key: 'website',
    accent: 'blue' as 'blue' | 'purple' | 'cyan',
  });

  const [newProject, setNewProject] = useState({
    title: '',
    category: 'Website Development',
    demo_label: 'Demo Project',
    summary: '',
    architecture_notes: '',
    techText: 'React, Node.js, MySQL',
    preview_type: 'webapp-ui' as PortfolioDTO['preview_type'],
  });

  const [newTestimonial, setNewTestimonial] = useState({
    client_name: '',
    company_name: '',
    feedback: '',
    rating: 5,
    is_placeholder: false,
  });

  useEffect(() => {
    document.title = 'Admin CMS Dashboard | Tenacious Techies';
    api.getHealth().then((h) => setDbEngine(h.dbEngine)).catch(() => setDbEngine('Unavailable'));
  }, []);

  const loadAll = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [s, p, t, c, cr] = await Promise.all([
        api.getServices(),
        api.getPortfolio(),
        api.getTestimonials(),
        api.getContacts(),
        api.getCareers(),
      ]);
      setServices(s);
      setProjects(p);
      setTestimonials(t);
      setContacts(c);
      setCareers(cr);
    } catch (err) {
      if (err instanceof Error && err.message.toLowerCase().includes('unauthorized')) {
        setAdminToken(null);
        setToken(null);
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await api.loginAdmin(email, password);
      setAdminToken(res.token);
      setToken(res.token);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed.');
    }
  };

  const handleLogout = () => {
    setAdminToken(null);
    setToken(null);
  };

  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newService.title.trim()) return;
    await api.createService({
      slug: newService.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newService.title,
      short_description: newService.short_description,
      full_description: newService.full_description || newService.short_description,
      features: newService.featuresText.split(',').map((s) => s.trim()).filter(Boolean),
      icon_key: newService.icon_key,
      accent: newService.accent,
      sort_order: services.length + 1,
    });
    setNewService({
      title: '',
      short_description: '',
      full_description: '',
      featuresText: '',
      icon_key: 'website',
      accent: 'blue',
    });
    await Promise.all([loadAll(), onDataUpdated()]);
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title.trim()) return;
    await api.createPortfolio({
      title: newProject.title,
      category: newProject.category,
      demo_label: newProject.demo_label,
      summary: newProject.summary,
      architecture_notes: newProject.architecture_notes || newProject.summary,
      tech_stack: newProject.techText.split(',').map((s) => s.trim()).filter(Boolean),
      image_url: '',
      preview_type: newProject.preview_type,
      sort_order: projects.length + 1,
    });
    setNewProject({
      title: '',
      category: 'Website Development',
      demo_label: 'Demo Project',
      summary: '',
      architecture_notes: '',
      techText: 'React, Node.js, MySQL',
      preview_type: 'webapp-ui',
    });
    await Promise.all([loadAll(), onDataUpdated()]);
  };

  const handleCreateTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestimonial.client_name.trim() || !newTestimonial.feedback.trim()) return;
    await api.createTestimonial(newTestimonial);
    setNewTestimonial({
      client_name: '',
      company_name: '',
      feedback: '',
      rating: 5,
      is_placeholder: false,
    });
    await Promise.all([loadAll(), onDataUpdated()]);
  };

  if (!token) {
    return (
      <section className="min-h-screen pt-32 pb-20 bg-[#0B1220] text-white flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-white/[0.05] p-8 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED]">
              <Shield className="w-5 h-5" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold">Admin CMS Portal</h1>
              <p className="text-xs font-mono text-[#06B6D4]">DB Engine: {dbEngine}</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="adm-email" className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                Admin Email
              </label>
              <input
                id="adm-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0B1220] px-4 py-3 text-sm text-white focus:border-[#06B6D4] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="adm-pass" className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                Password
              </label>
              <input
                id="adm-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0B1220] px-4 py-3 text-sm text-white focus:border-[#06B6D4] focus:outline-none"
              />
            </div>
            {authError && <p className="text-xs text-rose-400">{authError}</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] py-3.5 text-sm font-bold text-white hover:brightness-110 transition"
            >
              Sign In to Admin Dashboard
            </button>
          </form>

          <p className="mt-5 text-[11px] text-slate-400 leading-relaxed">
            Default local credentials are pre-filled for verification. Change `ADMIN_EMAIL`,
            `ADMIN_PASSWORD`, and `JWT_SECRET` in `.env` before deploying.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen pt-28 pb-20 bg-[#F5F7FB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Admin Bar */}
        <div className="rounded-3xl bg-[#0B1220] text-white p-6 sm:p-8 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#06B6D4] mb-1">
              <Database className="w-3.5 h-3.5" />
              <span>Connected Engine: {dbEngine}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Tenacious Techies CMS Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadAll}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold hover:bg-white/10"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold hover:bg-rose-700"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { id: 'contacts' as Tab, label: 'Contact Enquiries', count: contacts.length, icon: Mail },
            { id: 'careers' as Tab, label: 'Career Enquiries', count: careers.length, icon: Briefcase },
            { id: 'services' as Tab, label: 'Services', count: services.length, icon: Wrench },
            { id: 'portfolio' as Tab, label: 'Portfolio', count: projects.length, icon: FolderKanban },
            { id: 'testimonials' as Tab, label: 'Testimonials', count: testimonials.length, icon: MessageSquareQuote },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-2xl p-4 text-left border transition-all ${
                  active
                    ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-blue-glow'
                    : 'bg-white text-[#0B1220] border-[#0B1220]/10 hover:border-[#2563EB]/40'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className="w-4 h-4 opacity-80" />
                  <span className="font-mono text-lg font-bold">{item.count}</span>
                </div>
                <p className="text-xs font-semibold">{item.label}</p>
              </button>
            );
          })}
        </div>

        {/* Tab Views */}
        {tab === 'contacts' && (
          <div className="rounded-3xl bg-white border border-[#0B1220]/10 p-6 space-y-4">
            <h2 className="font-display text-xl font-bold">Contact Enquiries</h2>
            {contacts.length === 0 ? (
              <p className="text-sm text-slate-500 py-6">No contact enquiries submitted yet.</p>
            ) : (
              <div className="space-y-3">
                {contacts.map((c) => (
                  <div key={c.id} className="rounded-2xl border border-[#0B1220]/10 bg-[#F5F7FB] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#0B1220]">{c.full_name}</span>
                        <span className="text-xs font-mono text-[#2563EB]">{c.email}</span>
                        {c.company_name && <span className="text-xs text-slate-500">({c.company_name})</span>}
                      </div>
                      <p className="text-xs font-semibold text-[#7C3AED]">Service: {c.service_required}</p>
                      <p className="text-sm text-[#0B1220]/75">{c.message}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={c.status}
                        onChange={async (e) => {
                          await api.updateContactStatus(c.id, e.target.value as ContactInquiryDTO['status']);
                          loadAll();
                        }}
                        className="rounded-xl border border-[#0B1220]/15 bg-white px-3 py-2 text-xs font-semibold"
                      >
                        <option value="New">New</option>
                        <option value="In Review">In Review</option>
                        <option value="Responded">Responded</option>
                      </select>
                      <button
                        type="button"
                        aria-label="Delete contact inquiry"
                        onClick={async () => {
                          await api.deleteContact(c.id);
                          loadAll();
                        }}
                        className="p-2 rounded-xl text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'careers' && (
          <div className="rounded-3xl bg-white border border-[#0B1220]/10 p-6 space-y-4">
            <h2 className="font-display text-xl font-bold">IT Career Enquiries</h2>
            {careers.length === 0 ? (
              <p className="text-sm text-slate-500 py-6">No career enquiries submitted yet.</p>
            ) : (
              <div className="space-y-3">
                {careers.map((cr) => (
                  <div key={cr.id} className="rounded-2xl border border-[#0B1220]/10 bg-[#F5F7FB] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold">{cr.full_name}</span>
                        <span className="text-xs font-mono text-[#2563EB]">{cr.email}</span>
                        <span className="text-xs rounded-full bg-white px-2.5 py-0.5 border">{cr.experience_level}</span>
                      </div>
                      <p className="text-xs font-semibold text-[#7C3AED]">Track: {cr.track}</p>
                      <p className="text-sm text-[#0B1220]/75">{cr.message}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={cr.status}
                        onChange={async (e) => {
                          await api.updateCareerStatus(cr.id, e.target.value as CareerInquiryDTO['status']);
                          loadAll();
                        }}
                        className="rounded-xl border border-[#0B1220]/15 bg-white px-3 py-2 text-xs font-semibold"
                      >
                        <option value="New">New</option>
                        <option value="Reviewed">Reviewed</option>
                        <option value="Contacted">Contacted</option>
                      </select>
                      <button
                        type="button"
                        aria-label="Delete career inquiry"
                        onClick={async () => {
                          await api.deleteCareer(cr.id);
                          loadAll();
                        }}
                        className="p-2 rounded-xl text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'services' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleCreateService} className="lg:col-span-5 rounded-3xl bg-white border border-[#0B1220]/10 p-6 space-y-3">
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#2563EB]" /> Add Service
              </h2>
              <input
                type="text"
                placeholder="Service Title"
                value={newService.title}
                onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                className="w-full rounded-xl border bg-[#F5F7FB] px-3.5 py-2.5 text-sm"
              />
              <textarea
                placeholder="Short description"
                rows={2}
                value={newService.short_description}
                onChange={(e) => setNewService({ ...newService, short_description: e.target.value })}
                className="w-full rounded-xl border bg-[#F5F7FB] px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Features (comma-separated)"
                value={newService.featuresText}
                onChange={(e) => setNewService({ ...newService, featuresText: e.target.value })}
                className="w-full rounded-xl border bg-[#F5F7FB] px-3.5 py-2.5 text-sm"
              />
              <button type="submit" className="w-full rounded-xl bg-[#2563EB] py-2.5 text-sm font-semibold text-white">
                Save Service
              </button>
            </form>

            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#0B1220]/10 p-6 space-y-3">
              <h2 className="font-display text-lg font-bold">Active Services ({services.length})</h2>
              {services.map((s) => (
                <div key={s.id} className="rounded-2xl bg-[#F5F7FB] p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-sm">{s.title}</p>
                    <p className="text-xs text-slate-600">{s.short_description}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Delete ${s.title}`}
                    onClick={async () => {
                      await api.deleteService(s.id);
                      await Promise.all([loadAll(), onDataUpdated()]);
                    }}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'portfolio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleCreateProject} className="lg:col-span-5 rounded-3xl bg-white border border-[#0B1220]/10 p-6 space-y-3">
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#2563EB]" /> Add Portfolio Project
              </h2>
              <input
                type="text"
                placeholder="Project Title"
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                className="w-full rounded-xl border bg-[#F5F7FB] px-3.5 py-2.5 text-sm"
              />
              <select
                value={newProject.category}
                onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                className="w-full rounded-xl border bg-[#F5F7FB] px-3.5 py-2.5 text-sm"
              >
                <option>Website Development</option>
                <option>Web Applications</option>
                <option>Digital Marketing</option>
                <option>Business Websites</option>
                <option>E-commerce Solutions</option>
              </select>
              <input
                type="text"
                placeholder="Label (e.g. Demo Project or Verified Case Study)"
                value={newProject.demo_label}
                onChange={(e) => setNewProject({ ...newProject, demo_label: e.target.value })}
                className="w-full rounded-xl border bg-[#F5F7FB] px-3.5 py-2.5 text-sm"
              />
              <textarea
                placeholder="Summary"
                rows={2}
                value={newProject.summary}
                onChange={(e) => setNewProject({ ...newProject, summary: e.target.value })}
                className="w-full rounded-xl border bg-[#F5F7FB] px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Tech stack (comma-separated)"
                value={newProject.techText}
                onChange={(e) => setNewProject({ ...newProject, techText: e.target.value })}
                className="w-full rounded-xl border bg-[#F5F7FB] px-3.5 py-2.5 text-sm"
              />
              <button type="submit" className="w-full rounded-xl bg-[#2563EB] py-2.5 text-sm font-semibold text-white">
                Save Project
              </button>
            </form>

            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#0B1220]/10 p-6 space-y-3">
              <h2 className="font-display text-lg font-bold">Portfolio Items ({projects.length})</h2>
              {projects.map((p) => (
                <div key={p.id} className="rounded-2xl bg-[#F5F7FB] p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-sm">{p.title}</p>
                    <p className="text-xs text-slate-600">{p.category} • {p.demo_label}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Delete ${p.title}`}
                    onClick={async () => {
                      await api.deletePortfolio(p.id);
                      await Promise.all([loadAll(), onDataUpdated()]);
                    }}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'testimonials' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleCreateTestimonial} className="lg:col-span-5 rounded-3xl bg-white border border-[#0B1220]/10 p-6 space-y-3">
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#2563EB]" /> Add Verified Testimonial
              </h2>
              <input
                type="text"
                placeholder="Client Name"
                value={newTestimonial.client_name}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, client_name: e.target.value })}
                className="w-full rounded-xl border bg-[#F5F7FB] px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Company Name"
                value={newTestimonial.company_name}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, company_name: e.target.value })}
                className="w-full rounded-xl border bg-[#F5F7FB] px-3.5 py-2.5 text-sm"
              />
              <textarea
                placeholder="Client Feedback"
                rows={3}
                value={newTestimonial.feedback}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, feedback: e.target.value })}
                className="w-full rounded-xl border bg-[#F5F7FB] px-3.5 py-2.5 text-sm"
              />
              <button type="submit" className="w-full rounded-xl bg-[#2563EB] py-2.5 text-sm font-semibold text-white">
                Save Testimonial
              </button>
            </form>

            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#0B1220]/10 p-6 space-y-3">
              <h2 className="font-display text-lg font-bold">Testimonials ({testimonials.length})</h2>
              {testimonials.map((t) => (
                <div key={t.id} className="rounded-2xl bg-[#F5F7FB] p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-sm">{t.client_name} — {t.company_name}</p>
                    <p className="text-xs text-slate-600 line-clamp-2">{t.feedback}</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Delete testimonial"
                    onClick={async () => {
                      await api.deleteTestimonial(t.id);
                      await Promise.all([loadAll(), onDataUpdated()]);
                    }}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
