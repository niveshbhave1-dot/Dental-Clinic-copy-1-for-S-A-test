"use client";

import React from 'react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-7 z-10">
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-slate-300" />
              <span className="text-xs font-bold tracking-[0.3em] text-slate-400 uppercase">The Dental Studio • City Center</span>
            </div>
            
            <h1 className="text-7xl lg:text-[90px] font-bold text-slate-900 leading-[0.9] tracking-tighter">
              A Smile That <br />
              <span className="text-slate-400 italic font-light">Feels Like</span> <br />
              You.
            </h1>
            
            <p className="text-xl text-slate-600 max-w-lg leading-relaxed font-medium">
              We specialize in natural-looking transformations. Using digital precision to ensure your new smile fits your face, your personality, and your life.
            </p>
            
            <div className="flex flex-wrap gap-6 pt-4">
              <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-12 h-16 text-sm tracking-widest uppercase shadow-2xl shadow-slate-200">
                Book Your Consultation
              </Button>
              <button className="group flex items-center gap-4 text-sm font-bold tracking-widest uppercase text-slate-900">
                <span className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all duration-500">
                  →
                </span>
                See Real Results
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] rounded-[100px] overflow-hidden shadow-[0_80px_120px_-30px_rgba(0,0,0,0.15)] animate-in zoom-in-95 duration-1000 ease-out delay-200 fill-mode-both">
            <img 
              src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800" 
              alt="Natural Smile Transformation" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
          </div>
          
          <div className="absolute -left-12 bottom-20 bg-white p-8 rounded-[40px] shadow-2xl border border-slate-50 hidden xl:block animate-in slide-in-from-left-8 duration-1000 delay-500 fill-mode-both">
            <p className="text-sm font-bold text-slate-900 leading-tight">"It doesn't look like <br />I had work done. <br />It just looks like me."</p>
            <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-3">— Aditi, Patient</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none select-none opacity-[0.03]">
        <span className="text-[300px] font-bold whitespace-nowrap leading-none -mb-20 block">NATURAL</span>
      </div>
    </section>
  );
};

export default Hero;