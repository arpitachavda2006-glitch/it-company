import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Rocket, TrendingUp } from 'lucide-react';
import { BUSINESS_OPPORTUNITIES } from '../../data/techData';

export const BusinessOpportunitiesSection: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-28 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="rounded-[2rem] bg-gradient-to-br from-[#0B1220] via-[#0F1B33] to-[#1E1B4B] text-white p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-2xl">
          <div
            className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full blur-3xl opacity-35"
            style={{ background: 'radial-gradient(circle, #06B6D4, transparent 70%)' }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#06B6D4]/30 bg-white/5 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.18em] text-[#06B6D4]">
                <Rocket className="w-3.5 h-3.5" />
                Business Opportunities
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1]">
                Grow Your Business With{' '}
                <span className="text-[#06B6D4]">Tenacious Techies.</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Helping entrepreneurs and businesses discover digital opportunities, strengthen their
                online presence and achieve sustainable growth.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact?service=Business%20Growth%20Solutions"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-6 py-3.5 text-sm font-semibold text-white shadow-blue-glow hover:brightness-110 transition-all"
                >
                  <span>Discuss Growth Strategy</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BUSINESS_OPPORTUNITIES.map((item, idx) => (
                <div
                  key={item.title}
                  className={`rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-md hover:border-[#06B6D4]/45 transition-colors ${
                    idx === BUSINESS_OPPORTUNITIES.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <TrendingUp className="w-4 h-4 text-[#06B6D4] shrink-0" />
                    <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
