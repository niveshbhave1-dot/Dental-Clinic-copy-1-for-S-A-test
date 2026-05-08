"use client";

import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, X, Clock, BarChart3 } from 'lucide-react';
import { contentService, CaseStudy } from '@/services/contentService';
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center border border-slate-100">
          <div className="flex gap-1">
            <ChevronLeft size={16} className="text-slate-400" />
            <ChevronRight size={16} className="text-slate-400" />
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
                <p className="text-slate-900 font-bold">{caseStudy.duration}</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-3xl">
                <BarChart3 className="text-slate-400 mb-2" size={20} />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Complexity</p>
                <p className="text-slate-900 font-bold">{caseStudy.complexity}</p>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-4 py-1.5 rounded-full">{caseStudy.category}</span>
              <h2 className="text-4xl font-bold text-slate-900">{caseStudy.title}</h2>
              <p className="text-lg text-slate-600 leading-relaxed">{caseStudy.longDesc}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BeforeAfter = () => {
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    setCases(contentService.getCases());
  }, []);

  return (
    <section id="results" className="py-24 md:py-32 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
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
          {cases.slice(0, 2).map((item) => (
            <div key={item.id} className="group space-y-8">
              <div className="rounded-[40px] overflow-hidden shadow-2xl shadow-slate-200 bg-white border border-slate-100 transition-transform duration-500 group-hover:scale-[1.01]">
                <ComparisonSlider before={item.before} after={item.after} />
              </div>
              <div className="px-4 space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest bg-white border border-slate-100 px-4 py-1.5 rounded-full shadow-sm">{item.category}</span>
                  <div className="h-[1px] flex-1 bg-slate-200" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.shortDesc}</p>
                <button onClick={() => setSelectedCase(item)} className="flex items-center gap-3 text-sm font-bold text-slate-900 group/btn">
                  View Case Details 
                  <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover/btn:bg-slate-900 group-hover/btn:text-white transition-all">
                    <ArrowRight size={14} />
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link to="/gallery?tab=cases" className="group flex items-center gap-4 text-sm font-bold text-slate-900 tracking-widest uppercase">
            View All Case Studies
            <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-2">
              <ArrowRight size={20} />
            </div>
          </Link>
        </div>
      </div>
      {selectedCase && <CaseDetailModal caseStudy={selectedCase} onClose={() => setSelectedCase(null)} />}
    </section>
  );
};

export default BeforeAfter;