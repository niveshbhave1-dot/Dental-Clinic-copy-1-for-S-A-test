"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#FDFCFB]">
      {/* Luxury Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F7F3F0] -z-10 hidden lg:block" />
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-amber-100/30 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-amber-200 bg-amber-50/50 text-amber-800 text-xs font-bold tracking-[0.2em] uppercase">
                <Sparkles size={14} />
                <span>The Art of Aesthetic Excellence</span>
              </div>
              <h1 className="text-7xl lg:text-[100px] font-light text-slate-900 leading-[0.9] tracking-tighter">
                Crafting <br />
                <span className="font-serif italic text-amber-700">Masterpiece</span> <br />
                Smiles.
              </h1>
            </div>
            
            <p className="text-xl text-slate-600 max-w-lg leading-relaxed font-light">
              Where clinical precision meets artistic vision. We don't just treat teeth; we design the most important feature of your identity.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-none px-12 h-16 text-lg tracking-widest uppercase transition-all hover:gap-6 group">
                Book Your Design Session
                <ArrowRight className="ml-2 h-5 w-5 transition-all group-hover:translate-x-2" />
              </Button>
              <button className="text-slate-900 font-bold tracking-widest uppercase text-sm border-b-2 border-slate-900 pb-1 hover:text-amber-700 hover:border-amber-700 transition-all">
                Explore the Gallery
              </button>
            </div>

            <div className="flex items-center gap-12 pt-12 border-t border-slate-200">
              <div>
                <p className="text-3xl font-light text-slate-900">98<span className="text-amber-600">%</span></p>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Success Rate</p>
              </div>
              <div className="h-10 w-[1px] bg-slate-200" />
              <div>
                <p className="text-3xl font-light text-slate-900">15<span className="text-amber-600">+</span></p>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Global Awards</p>
              </div>
              <div className="h-10 w-[1px] bg-slate-200" />
              <div>
                <p className="text-3xl font-light text-slate-900">24<span className="text-amber-600">/</span>7</p>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Concierge Care</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] overflow-hidden shadow-[40px_40px_0px_0px_rgba(212,175,55,0.1)]">
              <img 
                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800" 
                alt="Luxury Smile Design" 
                className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000 scale-110 hover:scale-100"
              />
              <div className="absolute inset-0 border-[20px] border-white/20 pointer-events-none" />
            </div>
            
            {/* Floating Luxury Badge */}
            <div className="absolute -bottom-10 -left-10 bg-white p-8 shadow-2xl border border-slate-50 max-w-[200px]">
              <p className="text-[10px] uppercase tracking-[0.3em] text-amber-600 font-bold mb-2">Certified</p>
              <p className="text-lg font-serif italic text-slate-900 leading-tight">
                Digital Smile Design Center
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;