"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService, HeroContent } from '@/services/contentService';

const Hero = () => {
  const [hero, setHero] = useState<HeroContent | null>(null);

  useEffect(() => {
    setHero(contentService.getHero());
  }, []);

  if (!hero) return null;

  // We remove the split logic and just use the full title
  const displayTitle = hero.title.replace('.', '');

  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full">
        <div className="flex flex-col items-center text-center space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          <div className="space-y-8 max-w-4xl">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white text-slate-400 text-[10px] font-bold tracking-[0.4em] uppercase border border-slate-100 shadow-sm mx-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-900 animate-pulse" />
              Bespoke Dental Artistry
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-[110px] font-medium text-slate-900 leading-[0.9] tracking-tight font-serif">
              {displayTitle}
            </h1>
            
            <p className="text-lg lg:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-light">
              {hero.subtitle}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-4">
            <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-14 h-16 text-[10px] font-bold tracking-[0.3em] uppercase shadow-2xl shadow-slate-200 transition-all hover:scale-105 active:scale-95">
              <a href="#contact">{hero.ctaText}</a>
            </Button>
            <Link to="/gallery?tab=clinic" className="group flex items-center gap-4 text-[10px] font-bold tracking-[0.3em] uppercase text-slate-400 hover:text-slate-900 transition-colors">
              <Camera size={18} className="opacity-50 group-hover:opacity-100 transition-opacity" />
              {hero.secondaryCtaText}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
            </Link>
          </div>
        </div>

        <div className="mt-24 relative max-w-5xl mx-auto">
          <div className="aspect-[21/9] rounded-[40px] overflow-hidden shadow-2xl">
            <img src={hero.image} alt="Luxury Studio" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-slate-200/30 rounded-full blur-3xl -z-10" />
        </div>
      </div>
    </section>
  );
};

export default Hero;