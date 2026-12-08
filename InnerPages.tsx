import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { PortfolioDTO, ServiceDTO, TestimonialDTO } from '../data/techData';
import { AboutSection } from '../components/sections/AboutSection';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { TechnologySection } from '../components/sections/TechnologySection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { CareersSection } from '../components/sections/CareersSection';
import { BusinessOpportunitiesSection } from '../components/sections/BusinessOpportunitiesSection';
import { PortfolioSection } from '../components/sections/PortfolioSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { ContactSection } from '../components/sections/ContactSection';

const PageBanner: React.FC<{ eyebrow: string; title: string; subtitle: string; pageTitle: string }> = ({
  eyebrow,
  title,
  subtitle,
  pageTitle,
}) => {
  useEffect(() => {
    document.title = `${pageTitle} | Tenacious Techies`;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pageTitle]);

  return (
    <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 bg-[#0B1220] text-white bg-tech-grid-dark overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full blur-3xl opacity-35"
        style={{ background: 'radial-gradient(circle, #2563EB, transparent 70%)' }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-4">
          <Link to="/" className="hover:text-[#06B6D4] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#06B6D4]">{eyebrow}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
};

export const AboutPage: React.FC = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <PageBanner
      pageTitle="About Us"
      eyebrow="About Us"
      title="Building Digital Success Through Technology."
      subtitle="Helping entrepreneurs and businesses across the world establish, grow, and succeed online through strategic IT and digital marketing solutions."
    />
    <AboutSection expanded />
    <WhyChooseUsSection />
    <TechnologySection />
  </motion.div>
);

export const ServicesPage: React.FC<{ services: ServiceDTO[] }> = ({ services }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <PageBanner
      pageTitle="Services"
      eyebrow="Services"
      title="Smart Digital Solutions for Modern Businesses."
      subtitle="Full-stack website engineering, custom web apps, software development, SEO, and growth-focused digital marketing."
    />
    <ServicesSection services={services} />
    <ProcessSection />
    <TechnologySection />
  </motion.div>
);

export const CareersPage: React.FC = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <PageBanner
      pageTitle="IT Careers"
      eyebrow="IT Careers"
      title="Build Your Future in Technology."
      subtitle="Guidance, technical skill development, and career enquiry pathways across web development and digital marketing."
    />
    <CareersSection showForm={true} />
    <TechnologySection />
  </motion.div>
);

export const BusinessGrowthPage: React.FC<{ services: ServiceDTO[] }> = ({ services }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <PageBanner
      pageTitle="Business Growth"
      eyebrow="Business Growth"
      title="Grow Your Business With Tenacious Techies."
      subtitle="Digital transformation, online business development, and marketing systems built for sustainable growth."
    />
    <BusinessOpportunitiesSection />
    <ServicesSection services={services} />
  </motion.div>
);

export const PortfolioPage: React.FC<{
  projects: PortfolioDTO[];
  testimonials: TestimonialDTO[];
}> = ({ projects, testimonials }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <PageBanner
      pageTitle="Portfolio"
      eyebrow="Portfolio"
      title="Turning Ideas Into Digital Experiences."
      subtitle="Demo architecture concepts across web development, web applications, e-commerce, and digital marketing."
    />
    <PortfolioSection projects={projects} />
    <TestimonialsSection testimonials={testimonials} />
  </motion.div>
);

export const ContactPage: React.FC<{ services: ServiceDTO[] }> = ({ services }) => {
  const [params] = useSearchParams();
  const preselected = params.get('service') || '';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageBanner
        pageTitle="Contact Us"
        eyebrow="Contact Us"
        title="Let's Build Something Amazing Together."
        subtitle="Have a business idea or technology project? Reach out and our team will respond promptly."
      />
      <ContactSection services={services} preselectedService={preselected} />
    </motion.div>
  );
};
