import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Cpu, Globe, Instagram, TrendingUp } from 'lucide-react';
import { HeroTech3D } from '../three/HeroTech3D';

export const HeroSection: React.FC<{ onScrollToServices?: () => void }> = ({
  onScrollToServices,
}) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });

  const float1X = useTransform(sx, [-1, 1], [-18, 18]);
  const float1Y = useTransform(sy, [-1, 1], [-14, 14]);
  const float2X = useTransform(sx, [-1, 1], [20, -20]);
  const float2Y = useTransform(sy, [-1, 1], [14, -14]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-32 bg-[#0B1220] text-white bg-tech-grid-dark">
      {/* Animated Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.52, 0.35] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-36 right-0 h-[540px] w-[540px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(37,99,235,0.45) 0%, rgba(124,58,237,0.25) 50%, transparent 75%)',
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.14, 1], opacity: [0.25, 0.42, 0.25] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute bottom-0 -left-24 h-[460px] w-[460px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(6,182,212,0.35) 0%, rgba(37,99,235,0.18) 55%, transparent 75%)',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#06B6D4]/30 bg-white/5 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#06B6D4] animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#06B6D4]">
                Tenacious Techies • Global IT &amp; Digital Solutions
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl xl:text-[3.9rem] font-bold tracking-[-0.03em] leading-[1.06] text-white"
            >
              Empowering Businesses Through{' '}
              <span className="bg-gradient-to-r from-[#06B6D4] via-[#60A5FA] to-[#A78BFA] bg-clip-text text-transparent">
                Technology &amp; Innovation.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-300"
            >
              We help entrepreneurs and businesses grow and succeed online through innovative IT
              solutions, digital marketing strategies and technology-driven services.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              {onScrollToServices ? (
                <button
                  type="button"
                  onClick={onScrollToServices}
                  data-cursor="Explore"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-blue-glow transition-all duration-300 hover:brightness-110 group"
                >
                  <span>Explore Our Services</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              ) : (
                <Link
                  to="/services"
                  data-cursor="Explore"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-blue-glow transition-all duration-300 hover:brightness-110 group"
                >
                  <span>Explore Our Services</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              )}

              <Link
                to="/contact"
                data-cursor="Connect"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#06B6D4] hover:bg-white/10"
              >
                <span>Let&apos;s Talk</span>
                <Globe className="w-4 h-4 text-[#06B6D4]" />
              </Link>
            </motion.div>

            {/* Authentic Tagline Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-400"
            >
              <span className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#06B6D4]" />
                Web, Apps &amp; Custom Software
              </span>
              <span className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#7C3AED]" />
                SEO &amp; Digital Growth Strategy
              </span>
            </motion.div>
          </div>

          {/* Right 3D Interactive Technology Showcase */}
          <div className="lg:col-span-6 relative h-[410px] sm:h-[500px] lg:h-[580px] flex items-center justify-center">
            <div className="relative z-10 w-full h-full">
              <HeroTech3D />
            </div>

            {/* Floating Glass Card 1: Programming / AI Stack */}
            <motion.div
              style={{ x: float1X, y: float1Y }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="hidden sm:flex absolute top-6 left-0 lg:-left-4 z-20 items-center gap-3 rounded-2xl glass-dark px-4 py-3 shadow-2xl"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Full-Stack &amp; AI Systems</p>
                <p className="text-[11px] font-mono text-[#06B6D4]">React • Node • Python • SQL</p>
              </div>
            </motion.div>

            {/* Floating Glass Card 2: Digital Marketing Dashboard Motif */}
            <motion.div
              style={{ x: float2X, y: float2Y }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="hidden sm:block absolute bottom-12 right-0 lg:-right-2 z-20 w-56 rounded-2xl glass-dark p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#06B6D4]">
                  Digital Growth
                </span>
                <Instagram className="w-3.5 h-3.5 text-[#A78BFA]" />
              </div>
              <p className="text-xs font-semibold text-white mb-2">@tenacioustechies</p>
              <div className="flex items-end gap-1.5 h-8">
                <span className="w-1/5 h-3 rounded-sm bg-[#2563EB]/60" />
                <span className="w-1/5 h-5 rounded-sm bg-[#2563EB]/80" />
                <span className="w-1/5 h-4 rounded-sm bg-[#7C3AED]/80" />
                <span className="w-1/5 h-7 rounded-sm bg-[#06B6D4]/85" />
                <span className="w-1/5 h-8 rounded-sm bg-gradient-to-t from-[#2563EB] to-[#06B6D4]" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-10 mt-6 flex items-center justify-between">
        <a
          href="#about"
          onClick={(e) => {
            const target = document.getElementById('about');
            if (target) {
              e.preventDefault();
              target.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-slate-400 hover:text-[#06B6D4] transition-colors group"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 group-hover:border-[#06B6D4]">
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4 h-4" />
            </motion.span>
          </span>
          <span>Scroll to Explore</span>
        </a>
        <span className="hidden sm:inline-block text-xs font-mono text-slate-500">
          WEB • SOFTWARE • SEO • CAREERS
        </span>
      </div>
    </section>
  );
};
