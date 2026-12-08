import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Facebook, Instagram, Linkedin, Shield } from 'lucide-react';
import { TenaciousLogo } from '../TenaciousLogo';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B1220] text-white pt-20 pb-10 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#2563EB] to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="pb-12 mb-12 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <TenaciousLogo size={46} withWordmark={true} darkText={false} />
            <p className="max-w-md text-sm text-slate-300">
              Helping Entrepreneurs &amp; Businesses Across the World to Grow and Succeed Online.
            </p>
          </div>

          <p className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white max-w-lg leading-snug">
            Innovating Technology. Empowering Businesses.{' '}
            <span className="text-[#06B6D4]">Creating Digital Success.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Footer Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#06B6D4]">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">IT Careers</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#06B6D4]">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link to="/services" className="hover:text-white transition-colors">Website Development</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Software Development</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Digital Marketing</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">SEO</Link></li>
              <li><Link to="/business-growth" className="hover:text-white transition-colors">Business Solutions</Link></li>
            </ul>
          </div>

          {/* Social & Admin */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#06B6D4]">
              Connect &amp; Manage
            </h3>
            <p className="text-sm text-slate-300">
              Email (Placeholder): contact@tenacioustechies-example.com
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://www.instagram.com/tenacioustechies/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold hover:border-[#06B6D4] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#06B6D4]" />
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#footer"
                onClick={(e) => e.preventDefault()}
                aria-label="LinkedIn placeholder"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold hover:border-[#2563EB] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#60A5FA]" />
                <span>LinkedIn</span>
              </a>
              <a
                href="#footer"
                onClick={(e) => e.preventDefault()}
                aria-label="Facebook placeholder"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold hover:border-[#2563EB] transition-colors"
              >
                <Facebook className="w-4 h-4 text-[#60A5FA]" />
                <span>Facebook</span>
              </a>
            </div>
            <div className="pt-2">
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-[#06B6D4] transition-colors"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin CMS Dashboard</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {year} Tenacious Techies. All rights reserved.</p>
          <p>Helping Entrepreneurs &amp; Businesses Across the World to Grow and Succeed Online.</p>
        </div>
      </div>
    </footer>
  );
};
