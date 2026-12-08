import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TenaciousLogo } from './TenaciousLogo';

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(
      () => {
        setVisible(false);
        window.setTimeout(onComplete, prefersReduced ? 80 : 450);
      },
      prefersReduced ? 280 : 1200
    );
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B1220] text-white overflow-hidden"
          aria-label="Loading Tenacious Techies"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(37,99,235,0.35), rgba(124,58,237,0.18) 45%, transparent 72%)',
            }}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="relative flex flex-col items-center"
          >
            <TenaciousLogo size={72} withWordmark={false} darkText={false} />
            <p className="mt-5 font-display text-2xl font-bold tracking-tight">
              Tenacious <span className="text-[#06B6D4]">Techies</span>
            </p>
            <p className="mt-1.5 text-[11px] font-mono uppercase tracking-[0.24em] text-white/65">
              Empowering Digital Innovation
            </p>
            <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
