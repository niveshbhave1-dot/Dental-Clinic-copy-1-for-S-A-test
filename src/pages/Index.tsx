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

  // Map IDs to Components
  const componentMap: Record<string, React.ReactNode> = {
    hero: <Hero />,
    journey: <SignatureJourney />,
    services: <Services />,
    results: <BeforeAfter />,
    assessment: <SmileAssessment />,
    tech: <TechSection />,
    about: <About />,
    testimonials: <Testimonials />,
    faq: <FAQ />,
    contact: <Contact />
  };

  // Spacing Multipliers
  const getSpacingClass = (val: number) => {
    const map: Record<number, string> = {
      0: 'py-0',
      1: 'py-4 md:py-6',
      2: 'py-8 md:py-12',
      3: 'py-12 md:py-16',
      4: 'py-16 md:py-24',
      5: 'py-20 md:py-32',
      6: 'py-24 md:py-40',
      7: 'py-28 md:py-48',
      8: 'py-32 md:py-56',
      9: 'py-36 md:py-64',
      10: 'py-40 md:py-72'
    };
    return map[val] || 'py-20 md:py-32';
  };

  const getHorizontalPadding = (val: number) => {
    const map: Record<number, string> = {
      1: 'px-4 md:px-8',
      2: 'px-6 md:px-12',
      3: 'px-6 md:px-20',
      4: 'px-8 md:px-24',
      5: 'px-10 md:px-32'
    };
    return map[val] || 'px-6 md:px-20';
  };

  const getRadiusClass = (val: string) => {
    const map: Record<string, string> = {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      full: 'rounded-[40px]'
    };
    return map[val] || 'rounded-xl';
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
          <div 
            key={section.id} 
            className={`${getSpacingClass(section.spacingTop)} ${getHorizontalPadding(theme.horizontalPadding)}`}
          >
            {componentMap[section.id]}
          </div>
        ))}
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default Index;