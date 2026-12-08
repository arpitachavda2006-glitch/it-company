import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Compass, Eye, HeartHandshake, ShieldCheck } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../../data/techData';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC<{ expanded?: boolean }> = ({ expanded = false }) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.tt-about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 78%', once: true },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  const cards = [
    {
      icon: Compass,
      title: 'Who We Are',
      text: 'An international-minded IT and digital solutions team helping founders, SMBs, and growing enterprises bridge software engineering with online marketing.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      text: 'To empower entrepreneurs and businesses across the world with accessible, modern, and trustworthy technology that fuels sustainable online growth.',
    },
    {
      icon: HeartHandshake,
      title: 'Our Mission',
      text: 'Deliver clean web architecture, custom software, search visibility, and practical digital strategy focused on real business outcomes.',
    },
    {
      icon: ShieldCheck,
      title: 'Our Values & Why Us',
      text: 'Tenacity in solving complex problems, transparent execution, continuous learning, and long-term client satisfaction.',
    },
  ];

  return (
    <section id="about" ref={ref} className="relative py-24 sm:py-28 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Tech Studio Image */}
          <div className="lg:col-span-6 tt-about-reveal relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#2563EB]/15 shadow-tech-glass bg-[#0B1220]">
              <img
                src="/images/tech-team-office.jpg"
                alt="Tenacious Techies modern international software engineering and digital strategy office"
                loading="lazy"
                className="w-full h-[340px] sm:h-[430px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="inline-block rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-mono uppercase tracking-wider mb-2">
                  Who We Are
                </span>
                <p className="text-lg sm:text-xl font-bold leading-snug">
                  Helping Entrepreneurs &amp; Businesses Across the World to Grow and Succeed Online.
                </p>
              </div>
            </div>
          </div>

          {/* Right Narrative & Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="tt-about-reveal inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#2563EB] font-semibold">
              <span className="h-[2px] w-7 bg-[#2563EB]" />
              About Us
            </div>

            <h2 className="tt-about-reveal font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1220] leading-[1.08]">
              Building Digital Success Through{' '}
              <span className="text-tech-gradient">Technology.</span>
            </h2>

            <p className="tt-about-reveal text-base sm:text-lg leading-relaxed text-[#0B1220]/75">
              Tenacious Techies is focused on helping entrepreneurs and businesses establish, grow
              and succeed in the digital world. We combine technology, creativity and strategic
              thinking to deliver digital solutions that support business growth.
            </p>

            {/* 6 Core Highlights */}
            <div className="tt-about-reveal flex flex-wrap gap-2.5 pt-1">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#F5F7FB] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B1220]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Who We Are / Mission / Vision / Values Cards */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${expanded ? 'mt-16' : 'mt-14'}`}>
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="tt-about-reveal group rounded-2xl border border-[#0B1220]/8 bg-[#F5F7FB] p-6 transition-all duration-300 hover:bg-white hover:border-[#2563EB]/30 hover:shadow-tech-glass"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white shadow-sm group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#0B1220] mb-2">{card.title}</h3>
                <p className="text-sm leading-relaxed text-[#0B1220]/72">{card.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
