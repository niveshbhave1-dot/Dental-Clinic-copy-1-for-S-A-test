"use client";

import React from 'react';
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

const Index = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] selection:bg-slate-900 selection:text-white">
      <SEO />
      <Navbar />
      <main>
        <Hero />
        <SignatureJourney />
        <Services />
        <BeforeAfter />
        <SmileAssessment />
        <TechSection />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default Index;