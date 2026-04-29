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
      
      {/* Floating WhatsApp Button for high conversion */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-slate-900 text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      >
        <svg 
          viewBox="0 0 24 24" 
          width="24" 
          height="24" 
          stroke="currentColor" 
          strokeWidth="2" 
          fill="none" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-10.6 8.38 8.38 0 0 1 3.8.9L21 3z"></path>
        </svg>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 font-bold tracking-widest uppercase text-[10px] whitespace-nowrap">
          Concierge Booking
        </span>
      </a>
    </div>
  );
};

export default Index;