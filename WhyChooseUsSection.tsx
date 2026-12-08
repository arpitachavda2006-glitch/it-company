import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_CHOOSE_ITEMS } from '../../data/techData';

gsap.registerPlugin(ScrollTrigger);

export const WhyChooseUsSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.tt-why-card', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.tt-why-grid', start: 'top 78%', once: true },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative py-24 sm:py-28 bg-[#0B1220] text-white overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, #7C3AED, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full blur-3xl opacity-25"
        style={{ background: 'radial-gradient(circle, #06B6D4, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#06B6D4] font-semibold mb-3">
            <span className="h-[2px] w-7 bg-[#06B6D4]" />
            Why Choose Us?
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Your Technology Partner for{' '}
            <span className="bg-gradient-to-r from-[#06B6D4] to-[#60A5FA] bg-clip-text text-transparent">
              Digital Growth.
            </span>
          </h2>
        </div>

        <div className="tt-why-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.number}
              className="tt-why-card group rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md transition-all duration-300 hover:border-[#06B6D4]/45 hover:-translate-y-1.5"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-sm font-bold text-[#06B6D4]">{item.number}</span>
                <span className="rounded-full border border-[#2563EB]/40 bg-[#2563EB]/15 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-blue-200">
                  {item.tag}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2.5 group-hover:text-[#06B6D4] transition-colors">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
