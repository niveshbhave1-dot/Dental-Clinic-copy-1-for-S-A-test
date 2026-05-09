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

  const titleParts = hero.title.split('.');

  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-[#FAF9F6]">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white -z-10 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-10 lg:space-y-14 animate-in fade-in slide-in-from-left-12 duration-1000">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white text-slate-400 text-[10px] font-bold tracking-[0.3em] uppercase border border-slate-100 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-900"></span>
                </span>
                Bespoke Dental Artistry
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-[100px] font-bold text-slate-900 leading-[0.85] tracking-[-0.04em]">
                {titleParts[0]}
                {titleParts[1] && (
                  <>
                    <br />
                    <span className="text-slate-400 italic font-serif font-light tracking-normal block mt-2">
                      {titleParts[1]}
                    </span>
                  </>
                )}
              </h1>
              
              <p className="text-lg lg:text-xl text-slate-500 max-w-md leading-relaxed font-light">
                {hero.subtitle}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
              <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-12 h-16 text-xs font-bold tracking-[0.2em] uppercase shadow-2xl shadow-slate-200 transition-all hover:scale-105 active:scale-95">
                <a href="#contact">{hero.ctaText}</a>
              </Button>
              <Button asChild variant="ghost" size="lg" className="rounded-full h-16 px-8 text-slate-900 font-bold tracking-[0.2em] uppercase hover:bg-transparent group transition-all">
                <Link to="/gallery?tab=clinic" className="flex items-center gap-3">
                  <Camera size={18} className="text-slate-300 group-hover:text-slate-900 transition-colors" />
                  {hero.secondaryCtaText}
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-2" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] z-10">
              <img src={hero.image} alt="Luxury Smile" className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000" />
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-slate-100 rounded-full -z-10 blur-3xl opacity-50" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-slate-200 rounded-full -z-10 blur-3xl opacity-30" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;