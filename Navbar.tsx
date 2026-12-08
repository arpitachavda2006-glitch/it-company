import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/techData';
import { TenaciousLogo } from './TenaciousLogo';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2.5 px-4 sm:px-6 lg:px-10' : 'py-4 px-4 sm:px-6 lg:px-10'
        }`}
      >
        <nav
          aria-label="Main Navigation"
          className={`mx-auto max-w-7xl flex items-center justify-between rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'glass-light px-4 sm:px-6 py-2.5 shadow-tech-glass'
              : 'bg-white/75 backdrop-blur-md border border-[#2563EB]/12 px-4 sm:px-6 py-3'
          }`}
        >
          <Link to="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xl">
            <TenaciousLogo size={38} withWordmark={true} darkText={true} />
          </Link>

          <ul className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative px-3.5 py-2 text-sm font-semibold rounded-xl transition-colors ${
                      isActive
                        ? 'text-[#2563EB] bg-[#2563EB]/10'
                        : 'text-[#0B1220]/75 hover:text-[#2563EB] hover:bg-[#2563EB]/5'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <Link
              to="/contact"
              data-cursor="Start"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-blue-glow transition-all duration-300 hover:brightness-110 group"
            >
              <span>Get Started</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B1220]/15 bg-white text-[#0B1220]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed inset-0 z-40 xl:hidden bg-[#0B1220]/96 backdrop-blur-xl pt-28 pb-10 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-2">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 border-b border-white/10 text-xl font-display font-semibold ${
                      isActive ? 'text-[#06B6D4]' : 'text-white'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#2563EB]" />
                </NavLink>
              ))}
              <NavLink
                to="/admin"
                className="flex items-center justify-between py-3.5 border-b border-white/10 text-base font-mono text-white/70"
              >
                <span>Admin Dashboard</span>
                <ArrowUpRight className="w-4 h-4 text-[#7C3AED]" />
              </NavLink>
            </div>

            <Link
              to="/contact"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-6 py-4 text-base font-bold text-white"
            >
              Get Started
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
