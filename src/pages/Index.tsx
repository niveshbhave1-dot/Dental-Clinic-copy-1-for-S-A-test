"use client";

import React, { useState, useEffect } from 'react';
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
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import StickyCTA from '@/components/StickyCTA';
import { contentService, CaseStudy } from '@/services/contentService';
import { X, Clock, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react';

const ComparisonSlider = ({ before, after }: { before: string; after: string }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isResizing || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    if (position >= 0 && position <= 100) setSliderPos(position);
  };

  useEffect(() => {
    const handleUp = () => setIsResizing(false);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchend', handleUp);
    return () => {
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchend', handleUp);
    };
  }, [isResizing]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[4/3] overflow-hidden cursor-ew-resize select-none rounded-[32px] border border-slate-100 shadow-xl"
      onMouseDown={() => setIsResizing(true)}
      onTouchStart={() => setIsResizing(true)}
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 w-full h-full overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
        <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover grayscale-[0.2]" />
      </div>
      <div className="absolute inset-y-0 w-[2px] bg-white/50 backdrop-blur-sm z-10" style={{ left: `${sliderPos}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-2xl flex items-center justify-center border border-slate-100">
          <div className="flex gap-0.5">
            <ChevronLeft size={14} className="text-slate-400" />
            <ChevronRight size={14} className="text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

const CaseDetailModal = ({ caseStudy, onClose }: { caseStudy: CaseStudy; onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[40px] shadow-2xl animate-in zoom-in-95 duration-300">
        <button onClick={onClose} className="absolute top-8 right-8 w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors z-10">
          <X size={24} />
        </button>
        
        <div className="grid lg:grid-cols-2 gap-12 p-8 lg:p-16">
          <div className="space-y-8">
            <ComparisonSlider before={caseStudy.before} after={caseStudy.after} />
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-slate-50 rounded-3xl">
                <Clock className="text-slate-400 mb-2" size={20} />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Duration</p>
                <p className="text-slate-900 font-bold">{caseStudy.duration || 'N/A'}</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-3xl">
                <BarChart3 className="text-slate-400 mb-2" size={20} />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Complexity</p>
                <p className="text-slate-900 font-bold">{caseStudy.complexity || 'Moderate'}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-4 py-1.5 rounded-full">
                {caseStudy.category}
              </span>
              <h2 className="text-4xl font-bold text-slate-900">{caseStudy.title}</h2>
              <p className="text-lg text-slate-600 leading-relaxed">{caseStudy.longDesc}</p>
            </div>
            
            <div className="pt-8 border-t border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4">Clinical Goals</h4>
              <ul className="space-y-3">
                {['Restored function', 'Natural aesthetics', 'Long-term stability'].map((goal, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-500">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {goal}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Index = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF9F6] selection:bg-slate-900 selection:text-white">
      <SEO />
      <Navbar />
      <main>
        <Hero />
        <SignatureJourney />
        <Services />
        <BeforeAfter onOpenCase={setSelectedCase} />
        <SmileAssessment />
        <TechSection />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <StickyCTA />
      
      {selectedCase && <CaseDetailModal caseStudy={selectedCase} onClose={() => setSelectedCase(null)} />}
    </div>
  );
};

export default Index;