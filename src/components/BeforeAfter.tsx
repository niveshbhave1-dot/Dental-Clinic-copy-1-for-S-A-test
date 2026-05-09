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
      <div className="absolute inset-y-0 w-[1px] bg-white/50 backdrop-blur-sm z-10" style={{ left: `${sliderPos}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-2xl flex items-center justify-center">
          <div className="flex gap-0.5">
            <ChevronLeft size={12} className="text-slate-400" />
            <ChevronRight size={12} className="text-slate-400" />
          </div>
        </div>
      </div>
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

  const displayTitle = header.title.replace('.', '');

  return (
    <section id="results" className="py-24 md:py-40 bg-[#FAF9F6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="flex flex-col items-center text-center mb-24 space-y-6">
          <div className="text-[10px] font-bold text-slate-400 tracking-[0.4em] uppercase">
            {header.subtitle}
          </div>
          <h2 className="text-5xl lg:text-8xl font-medium text-slate-900 leading-tight font-serif max-w-4xl mx-auto">
            {displayTitle}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {cases.slice(0, 2).map((item) => (
            <div key={item.id} className="space-y-8">
              <div className="rounded-[40px] overflow-hidden shadow-2xl bg-white border border-slate-100">
                <ComparisonSlider before={item.before} after={item.after} />
              </div>
              <div className="px-4 space-y-4 text-center">
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed font-light max-w-md mx-auto">{item.shortDesc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 flex justify-center">
          <Link to="/gallery?tab=cases" className="group flex items-center gap-6 text-[10px] font-bold text-slate-900 tracking-[0.4em] uppercase">
            View All Case Studies
            <div className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center transition-all group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900">
              <ArrowRight size={20} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;