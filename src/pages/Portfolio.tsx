"use client";

import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import ServiceDetailModal from '@/components/ServiceDetailModal';
import { contentService, CaseStudy, GalleryImage, Service, TechItem, Doctor } from '@/services/contentService';
import { ChevronLeft, ChevronRight, ArrowLeft, Clock, BarChart3, X, Monitor, ShieldCheck, Zap, Smile, Sparkles, HeartPulse, Microscope, ArrowUpRight, GraduationCap, Award } from 'lucide-react';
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
      className="relative w-full aspect-[4/3] overflow-hidden cursor-ew-resize select-none rounded-[24px] sm:rounded-[32px] border border-white/20 shadow-xl"
      onMouseDown={() => setIsResizing(true)}
      onTouchStart={() => setIsResizing(true)}
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 w-full h-full overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
        <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover grayscale-[0.2]" />
      </div>
      <div className="absolute inset-y-0 w-[1.5px] bg-white/60 backdrop-blur-sm z-10" style={{ left: `${sliderPos}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-white rounded-full shadow-xl flex items-center justify-center border border-slate-100">
          <div className="flex gap-0.5">
            <ChevronLeft size={12} className="text-slate-400" />
            <ChevronRight size={12} className="text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

const CaseDetailModal = ({ caseStudy, onClose }: { caseStudy: CaseStudy; onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[32px] sm:rounded-[48px] shadow-2xl animate-in zoom-in-95 duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 sm:top-8 sm:right-8 w-10 h-10 sm:w-12 sm:h-12 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors z-10">
          <X size={20} />
        </button>
        
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 p-6 sm:p-12 lg:p-16">
          <div className="space-y-6 sm:space-y-8">
            <ComparisonSlider before={caseStudy.before} after={caseStudy.after} />
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="p-5 sm:p-6 bg-slate-50 rounded-2xl sm:rounded-3xl">
                <Clock className="text-slate-400 mb-2" size={18} />
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Duration</p>
                <p className="text-slate-900 font-bold text-sm sm:text-base">{caseStudy.duration}</p>
              </div>
              <div className="p-5 sm:p-6 bg-slate-50 rounded-2xl sm:rounded-3xl">
                <BarChart3 className="text-slate-400 mb-2" size={18} />
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Complexity</p>
                <p className="text-slate-900 font-bold text-sm sm:text-base">{caseStudy.complexity}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">
                {caseStudy.category}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">{caseStudy.title}</h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{caseStudy.longDesc}</p>
            </div>
            
            <div className="pt-6 sm:pt-8 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4">Clinical Goals</h4>
              <ul className="space-y-3">
                {['Restored function', 'Natural aesthetics', 'Long-term stability'].map((goal, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-500 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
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

const Portfolio = () => {
  const [searchParams] = useSearchParams();
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [tech, setTech] = useState<TechItem[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [activeTab, setActiveTab] = useState<'clinic' | 'cases' | 'services' | 'tech' | 'team'>('clinic');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    setCases(contentService.getCases());
    setGallery(contentService.getGallery());
    setServices(contentService.getServices());
    setTech(contentService.getTech());
    setDoctors(contentService.getDoctors());
    
    const tab = searchParams.get('tab');
    if (tab === 'cases') setActiveTab('cases');
    else if (tab === 'services') setActiveTab('services');
    else if (tab === 'tech') setActiveTab('tech');
    else if (tab === 'team') setActiveTab('team');
    else setActiveTab('clinic');
    
    window.scrollTo(0, 0);
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SEO title="Portfolio | The Dental Studio" />
      <Navbar />
      
      <main className="pt-24 sm:pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors text-[10px] font-bold uppercase tracking-widest mb-10 sm:mb-16">
            <ArrowLeft size={12} /> Back to Home
          </Link>

          <div className="space-y-4 sm:space-y-6 mb-12 sm:mb-20">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tighter leading-[1.05]">
              The Art of <br />
              <span className="text-slate-400 italic font-serif font-light">Transformation.</span>
            </h1>
          </div>

          {/* Premium Segmented Control Navigation */}
          <div className="flex justify-center mb-12 sm:mb-20">
            <div className="inline-flex p-2 bg-slate-100/50 backdrop-blur-sm rounded-full border border-slate-200/60 overflow-x-auto no-scrollbar max-w-full">
              {[
                { id: 'clinic', label: 'Studio' },
                { id: 'team', label: 'Team' },
                { id: 'cases', label: 'Cases' },
                { id: 'services', label: 'Treatments' },
                { id: 'tech', label: 'Technology' }
              ].map((tab) => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "px-8 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[0.15em] transition-all whitespace-nowrap",
                    activeTab === tab.id 
                      ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/50" 
                      : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clinic Gallery */}
          {activeTab === 'clinic' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 animate-in fade-in duration-700">
              {gallery.map((img) => (
                <div key={img.id} className="group relative rounded-[32px] sm:rounded-[40px] overflow-hidden aspect-[4/5] transition-all duration-700 hover:shadow-2xl cursor-pointer isolate">
                  <div className="absolute inset-0 z-0">
                    <img src={img.url} alt={img.caption} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  </div>
                  <div className="relative z-10 h-full p-8 sm:p-10 flex flex-col justify-end">
                    <p className="text-[9px] font-bold text-white/50 uppercase tracking-[0.3em] mb-2">Studio Space</p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{img.caption}</h3>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Team View */}
          {activeTab === 'team' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 animate-in fade-in duration-700">
              {doctors.map((doctor) => (
                <div key={doctor.id} className="group space-y-8">
                  <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl bg-slate-100 border border-slate-100">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  
                  <div className="space-y-6 px-4">
                    <div className="space-y-2">
                      <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{doctor.name}</h3>
                      <p className="text-blue-600 font-bold text-xs uppercase tracking-widest">{doctor.role}</p>
                    </div>
                    
                    <p className="text-slate-500 leading-relaxed">{doctor.bio}</p>
                    
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
                          <GraduationCap size={16} />
                        </div>
                        <div className="space-y-1">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Qualifications</p>
                          <p className="text-slate-700 text-sm font-medium">{doctor.qualifications}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
                          <Award size={16} />
                        </div>
                        <div className="space-y-1">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Experience</p>
                          <p className="text-slate-700 text-sm font-medium">{doctor.experience}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Case Studies */}
          {activeTab === 'cases' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 animate-in fade-in duration-700">
              {cases.map((item) => (
                <div key={item.id} className="group bg-white rounded-[32px] sm:rounded-[48px] p-4 sm:p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-700 cursor-pointer" onClick={() => setSelectedCase(item)}>
                  <ComparisonSlider before={item.before} after={item.after} />
                  <div className="p-6 sm:p-8 space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold text-slate-900 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                        {item.category}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500">
                        <ArrowUpRight size={18} />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{item.title}</h3>
                      <p className="text-slate-500 text-sm sm:text-base leading-relaxed line-clamp-2">{item.shortDesc}</p>
                    </div>
                    <div className="pt-2">
                      <span className="text-[9px] font-bold text-slate-900 uppercase tracking-[0.3em] border-b border-slate-900/10 pb-1 group-hover:border-slate-900 transition-colors">
                        View Case Details
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Treatments */}
          {activeTab === 'services' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 animate-in fade-in duration-700">
              {services.map((service) => {
                const Icon = iconMap[service.icon] || Smile;
                return (
                  <div 
                    key={service.id} 
                    onClick={() => setSelectedService(service)}
                    className="group relative rounded-[32px] sm:rounded-[40px] overflow-hidden border border-slate-100 aspect-[4/5] transition-all duration-700 hover:shadow-xl cursor-pointer isolate"
                  >
                    <div className="absolute inset-0 z-0">
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                    </div>

                    <div className="relative z-10 h-full p-8 sm:p-10 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-xl backdrop-blur-md border border-white/10 bg-white/5 text-white">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0">
                          <ArrowUpRight size={18} />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {service.title}
                        </h3>
                        <p className="text-slate-300 leading-relaxed text-xs sm:text-sm line-clamp-3 font-light">
                          {service.desc}
                        </p>
                        <div className="pt-2">
                          <span className="text-[9px] font-bold text-white uppercase tracking-[0.3em] border-b border-white/20 pb-1 group-hover:border-white transition-colors">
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

          {/* Technology */}
          {activeTab === 'tech' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 animate-in fade-in duration-700">
              {tech.map((item) => {
                const Icon = iconMap[item.icon] || Monitor;
                return (
                  <div key={item.id} className="group bg-white rounded-[32px] sm:rounded-[40px] p-8 sm:p-10 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-700 flex flex-col justify-between aspect-[4/5]">
                    <div className="space-y-8">
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110", item.color)}>
                        <Icon size={28} />
                      </div>
                      <div className="space-y-4">
                        <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">{item.title}</h3>
                        <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-light">{item.desc}</p>
                      </div>
                    </div>
                    <div className="pt-6 border-t border-slate-50">
                      <span className="text-[9px] font-bold text-slate-900 uppercase tracking-[0.3em] border-b border-slate-900/10 pb-1 group-hover:border-slate-900 transition-colors">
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

export default Portfolio;