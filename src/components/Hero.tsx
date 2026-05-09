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
    <section className="relative min-h-screen flex items-center pt-48 pb-32 lg:pt-64 lg:pb-48 overflow-hidden bg-[#FAF9F6]">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white -z-10 hidden lg:block" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-slate-200/30 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full">
        <div className="grid lg:grid-cols-2 gap-24 lg:gap-40 items-center">
          <div className="space-y-16 lg:space-y-24 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="space-y-12">
              <div className="inline-flex items-center gap-4 px-6 py-2.5 rounded-full bg-white text-slate-400 text-[10px] font-bold tracking-[0.5em] uppercase border border-slate-100 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-900 animate-pulse" />
                Bespoke Dental Artistry
              </div>
              
              <h1 className="text-7xl md:text-8xl lg:text-[120px] font-serif font-light text-slate-900 leading-[0.85] tracking-tight">
                {titleParts[0]}
                {titleParts[1] && (
                  <>
                    <br />
                    <span className="text-slate-400 italic font-light block mt-8">
                      {titleParts[1]}
                    </span>
                  </>
                )}
              </h1>
              
              <p className="text-xl lg:text-2xl text-slate-500 max-w-lg leading-relaxed font-light tracking-wide">
                {hero.subtitle}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-12">
              <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-16 h-20 text-[11px] font-bold tracking-[0.4em] uppercase shadow-2xl shadow-slate-200 transition-all hover:scale-105 active:scale-95">
                <a href="#contact">{hero.ctaText}</a>
              </Button>
              <Button asChild variant="ghost" size="lg" className="rounded-full h-20 px-10 text-slate-900 font-bold tracking-[0.4em] uppercase hover:bg-transparent group transition-all">
                <Link to="/gallery?tab=clinic" className="flex items-center gap-5">
                  <Camera size={20} className="text-slate-300 group-hover:text-slate-900 transition-colors" />
                  {hero.secondaryCtaText}
                  <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-3" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[120px] overflow-hidden shadow-[0_100px_150px_-40px_rgba(0,0,0,0.15)] z-10">
              <img src={hero.image} alt="Luxury Smile" className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000" />
            </div>
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white rounded-full -z-10 blur-[120px] opacity-60" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-slate-200 rounded-full -z-10 blur-[120px] opacity-30" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;