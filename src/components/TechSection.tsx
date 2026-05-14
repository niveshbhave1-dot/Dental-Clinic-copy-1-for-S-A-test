"use client";

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, Monitor, Sparkles, ArrowRight, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService, TechItem, SectionHeader } from '@/services/contentService';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const iconMap: Record<string, any> = { Monitor, ShieldCheck, Zap, Sparkles };

const TechSection = () => {
  const [techs, setTechs] = useState<TechItem[]>([]);
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });

  useEffect(() => {
    setTechs(contentService.getTech());
    setHeader(contentService.getTechHeader());
  }, []);

  const renderTitle = (title: string) => {
    const parts = title.split('.');
    if (parts.length > 1 && parts[1].trim()) {
      return (
        <>
          {parts[0]} <br />
          <span className="text-slate-400 italic font-serif">{parts[1]}</span>
        </>
      );
    }
    const lastSpaceIndex = title.lastIndexOf(' ');
    if (lastSpaceIndex !== -1) {
      return (
        <>
          {title.substring(0, lastSpaceIndex)} <br />
          <span className="text-slate-400 italic font-serif">{title.substring(lastSpaceIndex + 1)}</span>
        </>
      );
    }
    return title;
  };

  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Tech Grid Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Content: Text & Modules */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.3em] uppercase">
                <Cpu size={14} className="text-blue-500 animate-pulse" />
                {header.subtitle}
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                {renderTitle(header.title)}
              </h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {techs.slice(0, 4).map((tech) => {
                const Icon = iconMap[tech.icon] || Monitor;
                return (
                  <div key={tech.id} className="group relative p-8 rounded-[40px] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 overflow-hidden">
                    {/* Subtle Glow Accent */}
                    <div className={cn("absolute -top-10 -right-10 w-24 h-24 blur-3xl opacity-0 group-hover:opacity-20 transition-opacity", tech.color.split(' ')[0])} />
                    
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110", tech.color)}>
                      <Icon size={26} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{tech.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{tech.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-4">
              <Button asChild variant="outline" className="rounded-full px-10 h-16 border-slate-200 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-900 hover:text-white transition-all group shadow-sm hover:shadow-xl">
                <Link to="/gallery?tab=tech" className="flex items-center gap-3">
                  Explore Clinical Edge
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Content: High-Tech Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl z-10 group">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Dental Technology" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              />
              
              {/* HUD Scanning Overlay */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Scanning Line */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-blue-400/50 shadow-[0_0_15px_rgba(96,165,250,0.8)] animate-[scan_4s_linear_infinite]" />
                
                {/* Corner Brackets */}
                <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-white/30 rounded-tl-lg" />
                <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr-lg" />
                <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-white/30 rounded-bl-lg" />
                <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-white/30 rounded-br-lg" />
                
                {/* Digital Data Points */}
                <div className="absolute top-1/4 right-10 text-[8px] font-mono text-white/40 space-y-1 hidden md:block">
                  <p>SCAN_ID: 882-X</p>
                  <p>RESOLUTION: 4K_ULTRA</p>
                  <p>LATENCY: 0.02ms</p>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute bottom-10 left-10 right-10 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-widest">Precision Guaranteed</p>
                    <p className="text-[10px] text-white/60">Sub-millimeter accuracy in every scan.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Background Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          5% { opacity: 1; }
          95% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}} />
    </section>
  );
};

export default TechSection;