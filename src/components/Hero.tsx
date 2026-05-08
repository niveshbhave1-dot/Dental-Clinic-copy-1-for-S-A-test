"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService, ClinicSettings } from '@/services/contentService';

const Hero = () => {
  const [settings, setSettings] = useState<ClinicSettings | null>(null);

  useEffect(() => {
    setSettings(contentService.getSettings());
  }, []);

  if (!settings) return null;

  return (
    <section className="relative min-h-[85vh] flex items-center pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-white">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="space-y-8 lg:space-y-10 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase">
                Now Accepting New Patients
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                {settings.heroTitle}
              </h1>
              <p className="text-lg lg:text-xl text-slate-600 max-w-lg leading-relaxed">
                {settings.heroSubtitle}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-2xl px-10 h-16 text-sm font-bold tracking-widest uppercase shadow-xl shadow-slate-200 transition-all">
                <a href="#contact">{settings.heroCTA}</a>
              </Button>
              <Button asChild variant="ghost" size="lg" className="rounded-2xl h-16 px-8 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-50 group">
                <Link to="/gallery?tab=clinic">
                  View Gallery
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative mt-12 lg:mt-0">
            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl z-10">
              <img src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800" alt="Natural Smile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;