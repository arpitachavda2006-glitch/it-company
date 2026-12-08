import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../../data/techData';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !ref.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.tt-process-wrap',
              start: 'top 76%',
              end: 'bottom 66%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.tt-process-step', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.tt-process-wrap', start: 'top 78%', once: true },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative py-24 sm:py-28 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#2563EB] font-semibold mb-3">
            <span className="h-[2px] w-7 bg-[#2563EB]" />
            Our Work Process
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1220]">
            Our Process.{' '}
            <span className="text-tech-gradient">Your Digital Success.</span>
          </h2>
        </div>

        <div className="tt-process-wrap relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-9 left-8 right-8 h-[2px] bg-[#0B1220]/10"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((s) => (
              <div key={s.step} className="tt-process-step group relative">
                <div className="relative z-10 mb-5 inline-flex">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-1 translate-y-1 rounded-2xl bg-[#2563EB]/25 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"
                  />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0B1220] text-[#06B6D4] font-mono text-xl font-bold shadow-md border border-[#2563EB]/30">
                    {s.step}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#0B1220]/10 bg-[#F5F7FB] p-6 h-[calc(100%-5.5rem)] group-hover:bg-white group-hover:border-[#2563EB]/35 group-hover:shadow-tech-glass transition-all">
                  <h3 className="font-display text-xl font-bold text-[#0B1220] mb-2">{s.title}</h3>
                  <p className="text-sm font-medium text-[#0B1220]/85 mb-2">{s.description}</p>
                  <p className="text-xs text-[#0B1220]/65 leading-relaxed">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
