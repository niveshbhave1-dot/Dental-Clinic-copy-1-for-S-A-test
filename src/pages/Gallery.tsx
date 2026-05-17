"use client";

import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import ServiceDetailModal from '@/components/ServiceDetailModal';
import { contentService, CaseStudy, GalleryImage, Service, TechItem } from '@/services/contentService';
import { ChevronLeft, ChevronRight, ArrowLeft, Clock, BarChart3, X, Monitor, ShieldCheck, Zap, Smile, Sparkles, HeartPulse, Microscope, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap: Record<string, any> = { Monitor, ShieldCheck, Zap, Smile, Sparkles, HeartPulse, Microscope };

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
      className="relative w-full aspect-[4/3] overflow-hidden cursor-ew-resize select-none rounded-[32px] border border-white/20 shadow-2xl"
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
      <div className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[48px] shadow-2xl animate-in zoom-in-95 duration-300">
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

const Gallery = () => {
  const [searchParams] = useSearchParams();
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [tech, setTech] = useState<TechItem[]>([]);
  const [activeTab, setActiveTab] = useState<'clinic' | 'cases' | 'services' | 'tech'>('clinic');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    setCases(contentService.getCases());
    setGallery(contentService.getGallery());
    setServices(contentService.getServices());
    setTech(contentService.getTech());
    
    const tab = searchParams.get('tab');
    if (tab === 'cases') setActiveTab('cases');
    else if (tab === 'services') setActiveTab('services');
    else if (tab === 'tech') setActiveTab('tech');
    else setActiveTab('clinic');
    
    window.scrollTo(0, 0);
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SEO title="Portfolio | The Dental Studio" />
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-20">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors text-xs font-bold uppercase tracking-widest mb-12">
            <ArrowLeft size={14} /> Back to Home
          </Link>

          <div className="space-y-6 mb-16">
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1]">
              The Art of <br />
              <span className="text-slate-400 italic font-serif">Transformation.</span>
            </h1>
          </div>

          <div className="flex gap-4 mb-16 border-b border-slate-200 overflow-x-auto no-scrollbar">
            {[
              { id: 'clinic', label: 'Studio Gallery' },
              { id: 'cases', label: 'Case Studies' },
              { id: 'services', label: 'Treatments' },
              { id: 'tech', label: 'Technology' }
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

          {activeTab === 'clinic' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {gallery.map((img) => (
                <div key={img.id} className="group relative rounded-[48px] overflow-hidden aspect-[4/5] transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 cursor-pointer isolate">
                  <div className="absolute inset-0 z-0">
                    <img src={img.url} alt={img.caption} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  </div>
                  <div className="relative z-10 h-full p-10 flex flex-col justify-end">
                    <p className="text-xs font-bold text-white/60 uppercase tracking-[0.3em] mb-2">Studio Space</p>
                    <h3 className="text-2xl font-bold text-white tracking-tight">{img.caption}</h3>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'cases' && (
            <div className="grid md:grid-cols-2 gap-12">
              {cases.map((item) => (
                <div key={item.id} className="group bg-white rounded-[48px] p-6 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-700 cursor-pointer" onClick={() => setSelectedCase(item)}>
                  <ComparisonSlider before={item.before} after={item.after} />
                  <div className="p-8 space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest bg-slate-50 px-4 py-1.5 rounded-full border border-slate-100">
                        {item.category}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-3xl font-bold text-slate-900">{item.title}</h3>
                      <p className="text-slate-500 leading-relaxed line-clamp-2">{item.shortDesc}</p>
                    </div>
                    <div className="pt-4">
                      <span className="text-[10px] font-bold text-slate-900 uppercase tracking-[0.3em] border-b border-slate-900/20 pb-1 group-hover:border-slate-900 transition-colors">
                        View Case Details
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'services' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => {
                const Icon = iconMap[service.icon] || Smile;
                return (
                  <div 
                    key={service.id} 
                    onClick={() => setSelectedService(service)}
                    className="group relative rounded-[48px] overflow-hidden border border-slate-100 aspect-[4/5] transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 cursor-pointer isolate"
                  >
                    <div className="absolute inset-0 z-0 overflow-hidden rounded-[48px]">
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                    </div>

                    <div className="relative z-10 h-full p-10 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl backdrop-blur-md border border-white/20 bg-white/10 text-white">
                          <Icon className="h-7 w-7" />
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white tracking-tight">
                          {service.title}
                        </h3>
                        <p className="text-slate-300 leading-relaxed text-sm line-clamp-3">
                          {service.desc}
                        </p>
                        <div className="pt-4">
                          <span className="text-[10px] font-bold text-white uppercase tracking-[0.3em] border-b border-white/30 pb-1 group-hover:border-white transition-colors">
                            Explore Treatment
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'tech' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {tech.map((item) => {
                const Icon = iconMap[item.icon] || Monitor;
                return (
                  <div key={item.id} className="group bg-white rounded-[48px] p-10 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-700 flex flex-col justify-between aspect-[4/5]">
                    <div className="space-y-8">
                      <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110", item.color)}>
                        <Icon size={32} />
                      </div>
                      <div className="space-y-4">
                        <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{item.title}</h3>
                        <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                    <div className="pt-8 border-t border-slate-50">
                      <span className="text-[10px] font-bold text-slate-900 uppercase tracking-[0.3em] border-b border-slate-900/20 pb-1 group-hover:border-slate-900 transition-colors">
                        Clinical Standards
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {selectedCase && <CaseDetailModal caseStudy={selectedCase} onClose={() => setSelectedCase(null)} />}
      {selectedService && <ServiceDetailModal service={selectedService} onClose={() => setSelectedService(null)} />}
      <Footer />
    </div>
  );
};

export default Gallery;