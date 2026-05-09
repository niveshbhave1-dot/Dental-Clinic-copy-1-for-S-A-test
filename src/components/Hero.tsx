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
    <section className="relative min-h-[85vh] flex items-center pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-white">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="space-y-8 lg:space-y-10 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase border border-slate-200/50">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Now Accepting New Patients
              </div>
              <h1 className="text-5xl lg:text-8xl font-extrabold text-slate-900 leading-[0.95] tracking-tighter">
                {titleParts[0]}
                {titleParts[1] && (
                  <>
                    <br />
                    <span className="text-slate-400 italic font-serif font-normal">{titleParts[1]}</span>
                  </>
                )}
              </h1>
              <p className="text-lg lg:text-xl text-slate-600 max-w-lg leading-relaxed font-medium">
                {hero.subtitle}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-2xl px-10 h-16 text-sm font-bold tracking-widest uppercase shadow-xl shadow-slate-200 transition-all">
                <a href="#contact">{hero.ctaText}</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-2xl h-16 px-8 border-slate-200 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-50 hover:border-slate-900 group transition-all">
                <Link to="/gallery?tab=clinic" className="flex items-center gap-3">
                  <Camera size={18} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
                  {hero.secondaryCtaText}
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative mt-12 lg:mt-0">
            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl z-10">
              <img src={hero.image} alt="Natural Smile" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-slate-900 rounded-3xl -z-10 hidden md:block" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;