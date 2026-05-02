"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import BeforeAfter from '@/components/BeforeAfter';
import SmileAssessment from '@/components/SmileAssessment';
import SignatureJourney from '@/components/SignatureJourney';
import TechSection from '@/components/TechSection';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFAB from '@/components/WhatsAppFAB';
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] selection:bg-slate-900 selection:text-white">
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
        <Contact />
      </main>
      <Footer />
      <MadeWithDyad />
      <WhatsAppFAB />
    </div>
  );
};

export default Index;