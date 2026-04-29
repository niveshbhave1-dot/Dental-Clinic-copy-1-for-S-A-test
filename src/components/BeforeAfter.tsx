"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const cases = [
  {
    title: "The Signature Smile",
    category: "Full Reconstruction",
    desc: "A 12-unit porcelain restoration designed to correct bite alignment while creating a natural, age-appropriate aesthetic.",
    before: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    stats: ["14 Days", "Zero Pain", "Natural Enamel"]
  },
  {
    title: "Minimalist Veneers",
    category: "Cosmetic Enhancement",
    desc: "Ultra-thin ceramic layers applied with zero-prep technique to preserve natural tooth structure while enhancing symmetry.",
    before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    stats: ["2 Visits", "Hand-Crafted", "Stain Resistant"]
  }
];

const ComparisonSlider = ({ before, after }: { before: string; after: string }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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
      className="relative w-full aspect-[16/10] lg:aspect-[16/9] overflow-hidden cursor-ew-resize select-none rounded-[32px] lg:rounded-[48px] border border-white/10 shadow-2xl"
      onMouseDown={() => setIsResizing(true)}
      onTouchStart={() => setIsResizing(true)}
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover brightness-75 grayscale-[0.3]" />
      </div>

      <div className="absolute inset-y-0 w-[2px] bg-white/50 backdrop-blur-sm z-10" style={{ left: `${sliderPos}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center border-4 border-slate-900">
          <div className="flex gap-1">
            <ChevronLeft size={16} className="text-slate-900" />
            <ChevronRight size={16} className="text-slate-900" />
          </div>
        </div>
      </div>

      <div className="absolute top-6 left-6 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold text-white uppercase tracking-[0.2em] border border-white/10">Before</div>
      <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold text-slate-900 uppercase tracking-[0.2em]">After</div>
    </div>
  );
};

const BeforeAfter = () => {
  return (
    <section id="results" className="py-32 bg-slate-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24 space-y-6">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-amber-400 text-[10px] font-bold tracking-[0.3em] uppercase">
            <Sparkles size={14} />
            <span>The Gallery of Excellence</span>
          </div>
          <h2 className="text-5xl lg:text-7xl font-bold tracking-tighter leading-none">
            Artistry in <br />
            <span className="text-slate-500 italic font-light">Every Detail.</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            We don't just fix teeth; we design smiles that harmonize with your unique features. 
            Slide to reveal the transformation.
          </p>
        </div>

        <div className="space-y-32">
          {cases.map((item, index) => (
            <div key={index} className={`grid lg:grid-cols-12 gap-12 lg:gap-20 items-center ${index % 2 !== 0 ? 'lg:direction-rtl' : ''}`}>
              <div className={`lg:col-span-7 ${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <ComparisonSlider before={item.before} after={item.after} />
              </div>
              
              <div className={`lg:col-span-5 space-y-8 ${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <div className="space-y-4">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.4em]">{item.category}</span>
                  <h3 className="text-3xl lg:text-4xl font-bold tracking-tight">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-lg">{item.desc}</p>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4">
                  {item.stats.map((stat, i) => (
                    <div key={i} className="space-y-1">
                      <div className="h-[1px] w-full bg-white/10 mb-3" />
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat}</p>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="border-white/10 hover:bg-white hover:text-slate-900 rounded-2xl h-14 px-8 text-xs font-bold tracking-widest uppercase transition-all group">
                  View Case Study
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 p-12 lg:p-20 rounded-[48px] bg-gradient-to-br from-slate-900 to-slate-800 border border-white/5 relative overflow-hidden text-center">
          <div className="relative z-10 space-y-8">
            <h3 className="text-4xl lg:text-5xl font-bold tracking-tight">Your transformation starts with a conversation.</h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 rounded-2xl px-12 h-16 text-sm font-bold tracking-widest uppercase shadow-2xl transition-all hover:scale-105">
                Book Consultation
              </Button>
              <p className="text-slate-400 font-medium">Join 500+ happy patients</p>
            </div>
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]" />
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;