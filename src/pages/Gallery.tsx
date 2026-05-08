"use client";

import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { contentService, CaseStudy, GalleryImage, Service } from '@/services/contentService';
import { ChevronLeft, ChevronRight, Sparkles, Camera, ArrowLeft, Clock, CheckCircle2, X } from 'lucide-react';
import { cn } from '@/lib/utils';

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
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Duration</p>
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Clock size={16} />
                  {caseStudy.duration}
                </div>
              </div>
              <div className="p-6 bg-slate-50 rounded-3xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Category</p>
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Sparkles size={16} />
                  {caseStudy.category}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-slate-900">{caseStudy.title}</h2>
              <p className="text-lg text-slate-600 leading-relaxed">{caseStudy.detailedDesc}</p>
            </div>

            <div className="space-y-6">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Procedure Steps</h4>
              <div className="grid gap-4">
                {caseStudy.procedure.map((step, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </div>
                    <span className="font-medium text-slate-700">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link to="/#contact" onClick={onClose} className="block w-full bg-slate-900 text-white text-center py-6 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all">
              Book a Similar Transformation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const Gallery = () => {
  const [searchParams] = useSearchParams();
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [activeTab, setActiveTab] = useState<'cases' | 'clinic' | 'treatments'>('cases');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    setCases(contentService.getCases());
    setGallery(contentService.getGallery());
    setServices(contentService.getServices());
    
    const tab = searchParams.get('tab');
    if (tab === 'treatments') setActiveTab('treatments');
    else if (tab === 'clinic') setActiveTab('clinic');
    
    window.scrollTo(0, 0);
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SEO title="Gallery | The Dental Studio Results" />
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-20">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors text-xs font-bold uppercase tracking-widest mb-12">
            <ArrowLeft size={14} />
            Back to Home
          </Link>

          <div className="space-y-6 mb-16">
            <div className="inline-flex items-center gap-3 text-slate-400 text-[10px] font-bold tracking-[0.3em] uppercase">
              <Sparkles size={14} className="text-amber-400" />
              Visual Excellence
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1]">
              The Art of <br />
              <span className="text-slate-400 italic font-serif">Transformation.</span>
            </h1>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-16 border-b border-slate-200 overflow-x-auto no-scrollbar">
            {[
              { id: 'cases', label: 'Case Studies' },
              { id: 'treatments', label: 'Treatments' },
              { id: 'clinic', label: 'Studio Gallery' }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "pb-6 px-4 text-sm font-bold uppercase tracking-widest transition-all relative whitespace-nowrap",
                  activeTab === tab.id ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
                )}
              >
                {tab.label}
                {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-900 rounded-t-full" />}
              </button>
            ))}
          </div>

          {activeTab === 'cases' && (
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
              {cases.map((item) => (
                <div key={item.id} className="space-y-8 group">
                  <ComparisonSlider before={item.before} after={item.after} />
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest bg-white border border-slate-100 px-4 py-1.5 rounded-full shadow-sm">
                        {item.category}
                      </span>
                      <div className="h-[1px] flex-1 bg-slate-200" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                    <button 
                      onClick={() => setSelectedCase(item)}
                      className="flex items-center gap-3 text-sm font-bold text-slate-900 group/btn"
                    >
                      View Case Details 
                      <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover/btn:bg-slate-900 group-hover/btn:text-white transition-all">
                        <ChevronRight size={14} />
                      </div>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'treatments' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div key={service.id} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
                  <div className="aspect-video rounded-3xl overflow-hidden mb-8">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                  <p className="text-slate-500 leading-relaxed mb-8">{service.desc}</p>
                  <Link to="/#contact" className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-widest group/link">
                    Inquire Now
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover/link:bg-slate-900 group-hover/link:text-white transition-all">
                      <ChevronRight size={14} />
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'clinic' && (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
              {gallery.map((img) => (
                <div key={img.id} className="break-inside-avoid group relative rounded-[32px] overflow-hidden shadow-lg">
                  <img src={img.url} alt={img.caption} className="w-full h-auto transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <div className="text-white">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300 mb-1">{img.category}</p>
                      <p className="font-bold text-lg">{img.caption}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {selectedCase && <CaseDetailModal caseStudy={selectedCase} onClose={() => setSelectedCase(null)} />}
      <Footer />
    </div>
  );
};

export default Gallery;