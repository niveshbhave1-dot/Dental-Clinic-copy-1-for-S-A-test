"use client";

import React, { useEffect, useState } from 'react';
import SEO from '@/components/SEO';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import BeforeAfter from '@/components/BeforeAfter';
import SmileAssessment from '@/components/SmileAssessment';
import SignatureJourney from '@/components/SignatureJourney';
import TechSection from '@/components/TechSection';
import Doctors from '@/components/Doctors';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import StickyCTA from '@/components/StickyCTA';
import { contentService, SectionConfig, SiteTheme } from '@/services/contentService';

const Index = () => {
  const [sections, setSections] = useState<SectionConfig[]>([]);
  const [theme, setTheme] = useState<SiteTheme | null>(null);

  useEffect(() => {
    setSections(contentService.getSectionsConfig());
    setTheme(contentService.getTheme());
  }, []);

  if (!theme) return null;

  const componentMap: Record<string, React.ReactNode> = {
    hero: <Hero />,
    journey: <SignatureJourney />,
    services: <Services />,
    results: <BeforeAfter />,
    assessment: <SmileAssessment />,
    doctors: <Doctors />,
    tech: <TechSection />,
    about: <About />,
    testimonials: <Testimonials />,
    faq: <FAQ />,
    contact: <Contact />
  };

  return (
    <div 
      className="min-h-screen bg-[#FAF9F6] selection:bg-slate-900 selection:text-white"
      style={{ 
        '--primary': theme.primaryColor,
        '--accent': theme.accentColor,
        '--radius-custom': theme.borderRadius === 'full' ? '40px' : theme.borderRadius === 'xl' ? '24px' : '12px'
      } as any}
    >
      <SEO />
      <Navbar />
      <main>
        {sections.filter(s => s.isVisible).map((section) => (
          <React.Fragment key={section.id}>
            {componentMap[section.id]}
          </React.Fragment>
        ))}
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default Index;