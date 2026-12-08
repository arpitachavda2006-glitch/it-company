import React from 'react';
import { motion } from 'framer-motion';
import { PortfolioDTO, ServiceDTO, TestimonialDTO } from '../data/techData';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { TechnologySection } from '../components/sections/TechnologySection';
import { CareersSection } from '../components/sections/CareersSection';
import { BusinessOpportunitiesSection } from '../components/sections/BusinessOpportunitiesSection';
import { PortfolioSection } from '../components/sections/PortfolioSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { ContactSection } from '../components/sections/ContactSection';

interface HomePageProps {
  services: ServiceDTO[];
  projects: PortfolioDTO[];
  testimonials: TestimonialDTO[];
}

export const HomePage: React.FC<HomePageProps> = ({ services, projects, testimonials }) => {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <HeroSection onScrollToServices={scrollToServices} />
      <AboutSection />
      <ServicesSection services={services} />
      <WhyChooseUsSection />
      <TechnologySection />
      <CareersSection showForm={true} />
      <BusinessOpportunitiesSection />
      <PortfolioSection projects={projects} />
      <ProcessSection />
      <TestimonialsSection testimonials={testimonials} />
      <ContactSection services={services} />
    </motion.div>
  );
};
