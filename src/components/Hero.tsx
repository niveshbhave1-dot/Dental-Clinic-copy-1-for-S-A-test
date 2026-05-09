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
    <section className="relative min-h-screen flex items-center pt-40 pb-32 md:pt-56 md:pb-48 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full">
        <div className="grid lg:grid-cols-2 gap-24 lg:gap-32 items-center">
          <div className="space-y-12 lg:space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-4 px-5 py-2 rounded-full bg-white text-slate-400 text-[10px] font-bold tracking-[0.4em] uppercase border border-slate-100 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-900 animate-pulse" />
                Bespoke Dental Artistry
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-[90px] font-heading text-slate-900 leading-[1.1] tracking-tight">
                {titleParts[0]}
                {titleParts[1] && (
                  <>
                    <br />
                    <span className="text-slate-400 italic font-serif font-light tracking-normal block mt-4">
                      {titleParts[1]}
                    </span>
                  </>
                )}
              </h1>
              
              <p className="text-lg lg:text-xl text-slate-500 max-w-md leading-relaxed font-light tracking-wide">
                {hero.subtitle}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-8">
              <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-14 h-16 text-[10px] font-bold tracking-[0.3em] uppercase shadow-2xl shadow-slate-200 transition-all hover:scale-105">
                <a href="#contact">{hero.ctaText}</a>
              </Button>
              <Button asChild variant="ghost" size="lg" className="rounded-full h-16 px-8 text-slate-900 font-bold tracking-[0.3em] uppercase hover:bg-transparent group transition-all">
                <Link to="/gallery?tab=clinic" className="flex items-center gap-4">
                  <Camera size={18} className="text-slate-300 group-hover:text-slate-900 transition-colors" />
                  {hero.secondaryCtaText}
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-2" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[80px] overflow-hidden shadow-[0_80px_120px_-30px_rgba(0,0,0,0.1)] z-10">
              <img src={hero.image} alt="Luxury Smile" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-white rounded-full -z-10 blur-3xl opacity-50" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-slate-200 rounded-full -z-10 blur-3xl opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;