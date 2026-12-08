import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TECHNOLOGY_GROUPS, TechGroup } from '../../data/techData';

export const TechnologySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | TechGroup['category']>('All');

  const visibleGroups =
    activeTab === 'All'
      ? TECHNOLOGY_GROUPS
      : TECHNOLOGY_GROUPS.filter((g) => g.category === activeTab);

  return (
    <section className="relative py-24 sm:py-28 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#2563EB] font-semibold mb-3">
              <span className="h-[2px] w-7 bg-[#2563EB]" />
              Our Technology
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1220]">
              Technologies We <span className="text-tech-gradient">Work With.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'Frontend', 'Backend', 'Database', 'Tools'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === tab
                    ? 'bg-[#0B1220] text-white shadow-sm'
                    : 'bg-[#F5F7FB] text-[#0B1220]/70 hover:text-[#2563EB]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          {visibleGroups.map((group) => (
            <div key={group.category}>
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: group.accent }}
                />
                <h3 className="font-display text-lg font-bold text-[#0B1220]">
                  {group.category}
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {group.items.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.04 }}
                    whileHover={{ y: -5 }}
                    className="group rounded-2xl border border-[#0B1220]/10 bg-[#F5F7FB] p-5 transition-all duration-300 hover:bg-white hover:border-[#2563EB]/35 hover:shadow-tech-glass"
                  >
                    <div
                      className="mb-3.5 inline-flex h-11 w-11 items-center justify-center rounded-xl font-mono text-xs font-bold text-white shadow-sm"
                      style={{
                        background: `linear-gradient(135deg, ${group.accent}, #0B1220)`,
                      }}
                    >
                      {tech.code}
                    </div>
                    <p className="font-bold text-sm text-[#0B1220] group-hover:text-[#2563EB] transition-colors">
                      {tech.name}
                    </p>
                    <p className="mt-1 text-[11px] text-[#0B1220]/60 leading-snug">{tech.role}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
