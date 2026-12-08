import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Globe,
  Megaphone,
  Search,
  TrendingUp,
  X,
} from 'lucide-react';
import { ServiceDTO } from '../../data/techData';

const Service3DBadge: React.FC<{ iconKey: string; accent: ServiceDTO['accent'] }> = ({
  iconKey,
  accent,
}) => {
  const Icon =
    {
      website: Globe,
      webapp: Code2,
      marketing: Megaphone,
      seo: Search,
      software: Cpu,
      growth: TrendingUp,
    }[iconKey] || Globe;

  const grad =
    accent === 'purple'
      ? 'from-[#7C3AED] to-[#2563EB]'
      : accent === 'cyan'
        ? 'from-[#06B6D4] to-[#2563EB]'
        : 'from-[#2563EB] to-[#7C3AED]';

  return (
    <div className="relative flex h-14 w-14 items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl bg-[#2563EB]/15 transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-2.5"
      />
      <div
        className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${grad} text-white shadow-blue-glow transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105`}
      >
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
};

const ServiceTiltCard: React.FC<{
  service: ServiceDTO;
  index: number;
  onExplore: (s: ServiceDTO) => void;
}> = ({ service, index, onExplore }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 240, damping: 24 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 240, damping: 24 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          x.set((e.clientX - r.left) / r.width - 0.5);
          y.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        className="group relative h-full rounded-3xl border border-[#0B1220]/10 bg-white p-7 shadow-sm transition-all duration-300 hover:border-[#2563EB]/35 hover:shadow-blue-glow flex flex-col justify-between overflow-hidden"
      >
        <div>
          <div className="flex items-start justify-between mb-6">
            <Service3DBadge iconKey={service.icon_key} accent={service.accent} />
            <span className="font-mono text-xs font-bold text-[#0B1220]/35">
              0{index + 1}
            </span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1220] mb-2.5 group-hover:text-[#2563EB] transition-colors">
            {service.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#0B1220]/70 mb-5">
            {service.short_description}
          </p>

          <ul className="space-y-2 mb-6">
            {service.features.map((feat) => (
              <li
                key={feat}
                className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0B1220]/85"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4] shrink-0" />
                {feat}
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => onExplore(service)}
          data-cursor="Explore"
          className="inline-flex w-full items-center justify-between pt-4 border-t border-[#0B1220]/8 text-sm font-bold text-[#0B1220] group-hover:text-[#2563EB] transition-colors"
        >
          <span>Explore More</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F7FB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </button>
      </motion.div>
    </motion.article>
  );
};

export const ServicesSection: React.FC<{ services: ServiceDTO[] }> = ({ services }) => {
  const [selected, setSelected] = useState<ServiceDTO | null>(null);
  const navigate = useNavigate();

  const handleRequestService = (serviceTitle: string) => {
    setSelected(null);
    navigate(`/contact?service=${encodeURIComponent(serviceTitle)}`);
  };

  return (
    <section id="services" className="relative py-24 sm:py-28 bg-[#F5F7FB] bg-tech-grid">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#2563EB] font-semibold mb-3">
            <span className="h-[2px] w-7 bg-[#2563EB]" />
            Our Services
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1220] leading-[1.08]">
            Smart Digital Solutions for{' '}
            <span className="text-tech-gradient">Modern Businesses.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#0B1220]/70 max-w-2xl">
            End-to-end engineering, digital marketing, SEO, and strategic growth solutions built to
            help startups and established brands scale online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {services.map((service, idx) => (
            <ServiceTiltCard
              key={service.id}
              service={service}
              index={idx}
              onExplore={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Interactive Service Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/70 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="tt-service-modal-title"
              className="relative w-full max-w-xl rounded-3xl bg-white border border-[#2563EB]/20 p-7 sm:p-9 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-6 right-6 flex h-9 w-9 items-center justify-center rounded-full border border-[#0B1220]/15 text-[#0B1220] hover:bg-[#0B1220] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#2563EB] font-semibold">
                Tenacious Techies Service
              </span>
              <h3 id="tt-service-modal-title" className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1220]">
                {selected.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#0B1220]/75">
                {selected.full_description}
              </p>

              <div className="mt-6 rounded-2xl bg-[#F5F7FB] p-5 border border-[#0B1220]/8">
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#0B1220]/55 mb-3">
                  Included Capabilities
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selected.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm font-medium text-[#0B1220]">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB]/15 text-[#2563EB]">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleRequestService(selected.title)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
                >
                  <span>Request {selected.title}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
