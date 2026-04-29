"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const cases = [
  {
    title: "Full Mouth Rehabilitation",
    category: "Restorative",
    desc: "A comprehensive approach to restoring both function and natural aesthetics for a life-changing result.",
    before: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Signature Porcelain Veneers",
    category: "Cosmetic",
    desc: "Hand-crafted ceramics designed to match the patient's natural tooth texture and light reflection.",
    before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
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

    if (position >= 0 && position <= 100) {
      setSliderPos(position);
    }
  };

  useEffect(() => {
    const handleUp = () => setIsResizing(false);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchend', handleUp);
    return () => {
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchend', handleUp);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[4/3] overflow-hidden cursor-ew-resize select-none group"
      onMouseDown={() => setIsResizing(true)}
      onTouchStart={() => setIsResizing(true)}
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      {/* After Image (Background) */}
      <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
      
      {/* Before Image (Overlay) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover grayscale-[0.2]" />
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute inset-y-0 w-[2px] bg-white/50 backdrop-blur-sm z-10"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center border border-slate-100">
          <div className="flex gap-1">
            <ChevronLeft size={16} className="text-slate-400" />
            <ChevronRight size={16} className="text-slate-400" />
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">Before</div>
      <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">After</div>
    </div>
  );
};

const BeforeAfter = () => {
  return (
    <section id="results" className="py-32 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-3 text-slate-400 text-[10px] font-bold tracking-[0.3em] uppercase">
              <Sparkles size={14} className="text-amber-400" />
              Clinical Artistry
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1]">
              Real Results. <br />
              <span className="text-slate-400">Proven Transformations.</span>
            </h2>
          </div>
          <p className="text-lg text-slate-500 max-w-md leading-relaxed">
            Every smile we create is a balance of clinical precision and artistic vision. Slide to see the difference our signature approach makes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {cases.map((item, index) => (
            <div key={index} className="group space-y-8">
              <div className="rounded-[40px] overflow-hidden shadow-2xl shadow-slate-200 bg-white border border-slate-100 transition-transform duration-500 group-hover:scale-[1.01]">
                <ComparisonSlider before={item.before} after={item.after} />
              </div>
              
              <div className="px-4 space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest bg-white border border-slate-100 px-4 py-1.5 rounded-full shadow-sm">
                    {item.category}
                  </span>
                  <div className="h-[1px] flex-1 bg-slate-200" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                <button className="flex items-center gap-3 text-sm font-bold text-slate-900 group/btn">
                  View Case Details 
                  <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover/btn:bg-slate-900 group-hover/btn:text-white transition-all">
                    <ArrowRight size={14} />
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 lg:p-20 rounded-[60px] bg-slate-900 text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-center lg:text-left space-y-4">
              <h3 className="text-3xl lg:text-4xl font-bold tracking-tight">Ready for your transformation?</h3>
              <p className="text-slate-400 text-lg">Join 500+ patients who found their perfect smile at The Dental Studio.</p>
            </div>
            <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 rounded-2xl px-12 h-16 text-sm font-bold tracking-widest uppercase transition-all shadow-xl shadow-black/20">
              Book Your Consultation
            </Button>
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full -ml-48 -mb-48 blur-3xl" />
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;