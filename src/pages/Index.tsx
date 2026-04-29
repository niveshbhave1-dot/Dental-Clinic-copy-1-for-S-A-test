"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Process from '@/components/Process';
import Services from '@/components/Services';
import BeforeAfter from '@/components/BeforeAfter';
import Experience from '@/components/Experience';
import TechSection from '@/components/TechSection';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#FDFCFB] selection:bg-amber-700 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Process />
        <Services />
        <BeforeAfter />
        <Experience />
        <TechSection />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <MadeWithDyad />
      
      {/* Floating Concierge Button */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-slate-900 text-white px-6 py-4 shadow-2xl hover:bg-amber-700 transition-all duration-300 flex items-center gap-3 group"
      >
        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
        <span className="font-bold tracking-widest uppercase text-xs">
          Private Concierge
        </span>
      </a>
    </div>
  );
};

export default Index;