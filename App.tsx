import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/sections/Footer';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  BusinessGrowthPage,
  CareersPage,
  ContactPage,
  PortfolioPage,
  ServicesPage,
} from './pages/InnerPages';
import { AdminPage } from './pages/AdminPage';
import { PortfolioDTO, ServiceDTO, TestimonialDTO } from './data/techData';
import { api } from './lib/api';

gsap.registerPlugin(ScrollTrigger);

function AppRoutes({
  services,
  projects,
  testimonials,
  refreshData,
}: {
  services: ServiceDTO[];
  projects: PortfolioDTO[];
  testimonials: TestimonialDTO[];
  refreshData: () => Promise<void>;
}) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (location.pathname === '/') {
      document.title = 'Tenacious Techies | IT Solutions, Web Development & Digital Marketing';
    }
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={<HomePage services={services} projects={projects} testimonials={testimonials} />}
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage services={services} />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/business-growth" element={<BusinessGrowthPage services={services} />} />
        <Route
          path="/portfolio"
          element={<PortfolioPage projects={projects} testimonials={testimonials} />}
        />
        <Route path="/contact" element={<ContactPage services={services} />} />
        <Route path="/admin" element={<AdminPage onDataUpdated={refreshData} />} />
        <Route
          path="*"
          element={<HomePage services={services} projects={projects} testimonials={testimonials} />}
        />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  const [loaded, setLoaded] = useState(false);
  const [services, setServices] = useState<ServiceDTO[]>([]);
  const [projects, setProjects] = useState<PortfolioDTO[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialDTO[]>([]);

  const refreshData = useCallback(async () => {
    try {
      const [s, p, t] = await Promise.all([
        api.getServices(),
        api.getPortfolio(),
        api.getTestimonials(),
      ]);
      setServices(s);
      setProjects(p);
      setTestimonials(t);
    } catch {
      // Backend handles seeding and availability; errors appear clearly in Admin/Form calls
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F5F7FB] text-[#0B1220] flex flex-col">
        {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
        <CustomCursor />
        <Navbar />
        <main className="flex-1">
          <AppRoutes
            services={services}
            projects={projects}
            testimonials={testimonials}
            refreshData={refreshData}
          />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
