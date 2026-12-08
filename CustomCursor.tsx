import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 450, damping: 32 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 32 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tagged = target.closest('[data-cursor]') as HTMLElement | null;
      if (tagged) {
        setLabel(tagged.dataset.cursor || '');
        setActive(true);
        return;
      }
      setLabel('');
      setActive(Boolean(target.closest('a, button, input, select, textarea, [role="button"]')));
    };

    const onLeave = () => {
      mouseX.set(-100);
      mouseY.set(-100);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: label ? 82 : active ? 42 : 28,
          height: label ? 82 : active ? 42 : 28,
          backgroundColor: label
            ? 'rgba(11, 18, 32, 0.92)'
            : active
              ? 'rgba(37, 99, 235, 0.14)'
              : 'rgba(6, 182, 212, 0.05)',
          borderColor: label
            ? 'rgba(6, 182, 212, 0.75)'
            : active
              ? 'rgba(37, 99, 235, 0.8)'
              : 'rgba(11, 18, 32, 0.28)',
        }}
        transition={{ duration: 0.16 }}
        className="pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {label && (
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-white">
            {label}
          </span>
        )}
      </motion.div>
      {!label && (
        <motion.div
          aria-hidden="true"
          style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
          className="pointer-events-none fixed top-0 left-0 z-[91] h-2 w-2 rounded-full bg-[#06B6D4]"
        />
      )}
    </>
  );
};
