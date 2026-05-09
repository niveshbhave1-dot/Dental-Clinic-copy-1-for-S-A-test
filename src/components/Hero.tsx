"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Camera, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService, HeroContent } from '@/services/contentService';

const Hero = () => {
  const [hero, setHero] = useState<HeroContent | null>(null);

  useEffect(() => {
    setHero(contentService.getHero());
  }, []);

  if (!hero) return null;

  const displayTitle = hero.title.replace('.', '');

  return (
    <section className="relative min-h-screen flex items-center bg-[#FAF9F6] overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F3F2EE] -z-10 hidden lg:block" />
      <div className="absolute top-[20%] left-[10%] w-[1px] h-[60%] bg-slate-200 -z-10 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full pt-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-12 z-10">
            <div className="space-y-8">
              <div className="flex items-center gap-4 animate-in fade-in slide-in-from-left-8 duration-700">
                <div className="h-[1px] w-12 bg-slate-900" />
                <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-slate-500">
                  Est. 2014 — Private Practice
                </span>
              </div>
              
              <h1 className="text-7xl md:text-8xl lg:text-[120px] font-medium text-[#1A1A1A] leading-[0.85] tracking-[-0.04em] font-serif animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
                {displayTitle}
              </h1>
              
              <p className="text-xl lg:text-2xl text-slate-500 max-w-lg leading-relaxed font-light animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                {hero.subtitle}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              <Button asChild size="lg" className="bg-[#1A1A1A] hover:bg-black text-white rounded-none px-14 h-16 text-[10px] font-bold tracking-[0.4em] uppercase transition-all hover:scale-105 active:scale-95">
                <a href="#contact">{hero.ctaText}</a>
              </Button>
              
              <Link to="/gallery?tab=clinic" className="group flex items-center gap-4 text-[10px] font-bold tracking-[0.4em] uppercase text-slate-400 hover:text-slate-900 transition-colors">
                <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-slate-900 transition-colors">
                  <Play size={14} className="fill-current ml-1" />
                </div>
                The Experience
              </Link>
            </div>
          </div>

          {/* Image Content */}
          <div className="lg:col-span-5 relative mt-12 lg:mt-0">
            <div className="relative aspect-[3/4] w-full animate-in fade-in zoom-in-95 duration-1000 delay-300">
              {/* Main Image */}
              <div className="absolute inset-0 overflow-hidden shadow-[40px_40px_80px_-20px_rgba(0,0,0,0.1)]">
                <img 
                  src={hero.image} 
                  alt="Luxury Studio" 
                  className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[2000ms]" 
                />
              </div>
              
              {/* Floating Detail Card */}
              <div className="absolute -bottom-10 -left-10 bg-white p-8 shadow-2xl hidden md:block max-w-[240px] border border-slate-50">
                <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-400 mb-4">Signature Result</p>
                <p className="text-sm font-serif italic text-slate-600 leading-relaxed">
                  "A smile should never look like work. It should look like you."
                </p>
              </div>
            </div>
            
            {/* Decorative Frame */}
            <div className="absolute -top-6 -right-6 w-full h-full border border-slate-200 -z-10 hidden lg:block" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;