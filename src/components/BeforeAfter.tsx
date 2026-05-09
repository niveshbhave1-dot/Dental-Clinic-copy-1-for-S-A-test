"use client";

import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { contentService, CaseStudy, SectionHeader } from '@/services/contentService';
import { Link } from 'react-router-dom';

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
      className="relative w-full aspect-[4/3] overflow-hidden cursor-ew-resize select-none group"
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-2xl flex items-center justify-center border border-slate-100">
          <div className="flex gap-1">
            <ChevronLeft size={18} className="text-slate-400" />
            <ChevronRight size={18} className="text-slate-400" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md px-6 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase text-slate-900 shadow-lg">Before</div>
      <div className="absolute bottom-8 right-8 bg-slate-900/90 backdrop-blur-md px-6 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase text-white shadow-lg">After</div>
    </div>
  );
};

const BeforeAfter = () => {
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });

  useEffect(() => {
    setCases(contentService.getCases());
    setHeader(contentService.getCasesHeader());
  }, []);

  const titleParts = header.title.split('.');

  return (
    <section id="results" className="py-48 lg:py-64 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-32 gap-16">
          <div className="max-w-4xl space-y-10">
            <div className="inline-flex items-center gap-4 text-slate-400 text-[10px] font-bold tracking-[0.5em] uppercase">
              <Sparkles size={14} className="text-amber-400" />
              {header.subtitle}
            </div>
            <h2 className="text-7xl lg:text-[110px] font-heading text-slate-900 leading-[0.9] tracking-tight">
              {titleParts[0]}
              {titleParts[1] && (
                <>
                  <br />
                  <span className="text-slate-300 italic font-serif font-light block mt-8">{titleParts[1]}</span>
                </>
              )}
            </h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32">
          {cases.slice(0, 2).map((item) => (
            <div key={item.id} className="group space-y-12">
              <div className="rounded-[100px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] bg-white border border-slate-100 transition-all duration-700 group-hover:shadow-3xl">
                <ComparisonSlider before={item.before} after={item.after} />
              </div>
              <div className="px-10 space-y-6">
                <h3 className="text-4xl font-heading text-slate-900">{item.title}</h3>
                <p className="text-xl text-slate-500 leading-relaxed font-light tracking-wide">{item.shortDesc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-48 flex justify-center">
          <Link to="/gallery?tab=cases" className="group flex items-center gap-10 text-[12px] font-bold text-slate-900 tracking-[0.5em] uppercase">
            View All Case Studies
            <div className="w-20 h-20 rounded-full bg-slate-900 text-white flex items-center justify-center transition-all group-hover:scale-110 group-hover:translate-x-4 shadow-2xl shadow-slate-200">
              <ArrowRight size={28} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;