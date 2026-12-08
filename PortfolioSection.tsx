import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Layers, ShoppingBag, TrendingUp, X } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PortfolioDTO } from '../../data/techData';

const ProjectPreviewVisual: React.FC<{ project: PortfolioDTO }> = ({ project }) => {
  if (project.image_url && project.preview_type === 'image') {
    return (
      <img
        src={project.image_url}
        alt={`${project.title} preview`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    );
  }

  if (project.preview_type === 'ecommerce-ui') {
    return (
      <div className="h-full w-full bg-gradient-to-br from-[#0B1220] via-[#13223F] to-[#2563EB] p-6 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-mono text-[#06B6D4]">
            E-COMMERCE UI CONCEPT
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3 my-auto py-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="rounded-xl bg-white/10 border border-white/10 p-3 space-y-2">
              <div className="h-14 rounded-lg bg-gradient-to-br from-[#2563EB]/60 to-[#06B6D4]/50 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white/90" />
              </div>
              <div className="h-2 w-3/4 rounded bg-white/30" />
              <div className="h-2 w-1/2 rounded bg-[#06B6D4]/60" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.preview_type === 'marketing-ui') {
    return (
      <div className="h-full w-full bg-gradient-to-br from-[#1E1B4B] via-[#0B1220] to-[#0E7490] p-6 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#06B6D4]">
            Digital Campaign Console
          </span>
          <TrendingUp className="w-4 h-4 text-[#A78BFA]" />
        </div>
        <div className="grid grid-cols-2 gap-3 my-auto py-3">
          <div className="rounded-xl bg-white/10 border border-white/10 p-4 space-y-2">
            <div className="text-[11px] text-slate-300">SEO &amp; Content Reach</div>
            <div className="flex items-end gap-1.5 h-14">
              <span className="w-1/4 h-5 rounded bg-[#2563EB]" />
              <span className="w-1/4 h-8 rounded bg-[#7C3AED]" />
              <span className="w-1/4 h-11 rounded bg-[#06B6D4]" />
              <span className="w-1/4 h-14 rounded bg-white/80" />
            </div>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/10 p-4 flex flex-col justify-between">
            <div className="text-[11px] text-slate-300">Social Channels</div>
            <div className="space-y-2">
              <div className="h-2.5 w-full rounded-full bg-[#2563EB]" />
              <div className="h-2.5 w-4/5 rounded-full bg-[#7C3AED]" />
              <div className="h-2.5 w-3/5 rounded-full bg-[#06B6D4]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-gradient-to-br from-[#0B1220] via-[#172554] to-[#7C3AED]/70 p-6 flex flex-col justify-between text-white">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#06B6D4]">
          Responsive Web Architecture
        </span>
        <Layers className="w-4 h-4 text-[#06B6D4]" />
      </div>
      <div className="rounded-xl border border-white/15 bg-white/10 p-4 space-y-2.5 my-auto">
        <div className="h-3 w-2/3 rounded bg-white/40" />
        <div className="h-2 w-full rounded bg-white/20" />
        <div className="h-2 w-5/6 rounded bg-white/20" />
        <div className="pt-2 flex gap-2">
          <span className="h-6 w-20 rounded-lg bg-[#2563EB]" />
          <span className="h-6 w-20 rounded-lg bg-white/20" />
        </div>
      </div>
    </div>
  );
};

export const PortfolioSection: React.FC<{ projects: PortfolioDTO[] }> = ({ projects }) => {
  const [category, setCategory] = useState('All');
  const [active, setActive] = useState<PortfolioDTO | null>(null);

  const filtered =
    category === 'All' ? projects : projects.filter((p) => p.category === category);

  return (
    <section id="portfolio" className="relative py-24 sm:py-28 bg-[#F5F7FB] bg-tech-grid">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#2563EB] font-semibold mb-3">
            <span className="h-[2px] w-7 bg-[#2563EB]" />
            Our Work / Portfolio
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1220]">
            Turning Ideas Into{' '}
            <span className="text-tech-gradient">Digital Experiences.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#0B1220]/70 max-w-2xl">
            Sample concepts clearly labeled as demo projects to showcase our technical architecture
            and UI capabilities until verified client case studies are added via the Admin Dashboard.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {PORTFOLIO_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                category === cat
                  ? 'bg-[#0B1220] text-white shadow-sm'
                  : 'bg-white text-[#0B1220]/70 border border-[#0B1220]/10 hover:text-[#2563EB]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="group rounded-3xl border border-[#0B1220]/10 bg-white overflow-hidden shadow-sm hover:shadow-blue-glow hover:border-[#2563EB]/35 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 overflow-hidden bg-[#0B1220]">
                    <ProjectPreviewVisual project={project} />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#0B1220]/85 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-white">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-[#2563EB]/90 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-white">
                        {project.demo_label}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-[#0B1220] group-hover:text-[#2563EB] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#0B1220]/70 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech_stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg bg-[#F5F7FB] px-2.5 py-1 text-[11px] font-mono font-medium text-[#0B1220]/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => setActive(project)}
                    data-cursor="View"
                    className="inline-flex w-full items-center justify-between rounded-xl border border-[#0B1220]/10 bg-[#F5F7FB] px-4 py-3 text-sm font-bold text-[#0B1220] group-hover:bg-[#0B1220] group-hover:text-white transition-colors"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/75 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl overflow-hidden bg-white shadow-2xl"
            >
              <div className="relative h-64 bg-[#0B1220]">
                <ProjectPreviewVisual project={active} />
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B1220]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-mono font-semibold text-[#2563EB]">
                    {active.category}
                  </span>
                  <span className="rounded-full bg-[#7C3AED]/10 px-3 py-1 text-xs font-mono font-semibold text-[#7C3AED]">
                    {active.demo_label}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0B1220]">{active.title}</h3>
                <p className="text-sm sm:text-base text-[#0B1220]/75 leading-relaxed">{active.summary}</p>
                <div className="rounded-2xl bg-[#F5F7FB] p-4">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
                    Technical Architecture
                  </p>
                  <p className="text-sm text-[#0B1220]/75">{active.architecture_notes}</p>
                </div>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {active.tech_stack.map((t) => (
                      <span key={t} className="rounded-lg border border-[#0B1220]/10 px-2.5 py-1 text-xs font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/contact?service=${encodeURIComponent(active.category)}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#7C3AED] transition-colors"
                  >
                    Build Similar Project
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
