"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, PlayCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden bg-white">
      {/* Subtle Luxury Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white font-medium text-xs tracking-widest uppercase">
              <Sparkles size={14} className="text-amber-400" />
              <span>The Gold Standard in Aesthetic Dentistry</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold text-slate-900 leading-[0.95] tracking-tighter">
              Confidence <br />
              <span className="text-slate-400 italic font-light">Redefined.</span>
            </h1>
            
            <p className="text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              We don't just fix teeth; we design smiles that change lives. Experience the fusion of world-class artistry and clinical precision.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-10 h-16 text-lg shadow-2xl shadow-slate-200 group">
                Start Your Transformation
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <button className="flex items-center gap-3 px-8 h-16 text-slate-900 font-bold hover:text-slate-600 transition-colors">
                <PlayCircle className="h-10 w-10 text-slate-200" />
                Watch the Experience
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-[1px] border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800" 
                alt="Confident Smile" 
                className="w-full h-[650px] object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </div>
            
            {/* Floating Trust Card */}
            <div className="absolute -bottom-6 -left-6 lg:-left-12 bg-white p-6 rounded-3xl shadow-2xl border border-slate-50 max-w-[240px] animate-bounce-slow">
              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Sparkles key={i} size={14} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm font-bold text-slate-900 leading-tight">
                "The best investment I've ever made for my self-esteem."
              </p>
              <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-widest font-bold">
                — Sarah M., Smile Makeover Patient
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;