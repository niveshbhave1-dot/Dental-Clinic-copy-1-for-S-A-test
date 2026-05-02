"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-24 lg:pb-32 overflow-hidden bg-white">
      {/* Subtle background element to match the 'About' section feel */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="space-y-8 lg:space-y-10 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Now Accepting New Patients
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                A Smile That <br />
                <span className="text-slate-400">Feels Like You.</span>
              </h1>
              
              <p className="text-lg lg:text-xl text-slate-600 max-w-lg leading-relaxed">
                Expert cosmetic dentistry designed to enhance your natural beauty. We focus on texture, light, and personality.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-2xl px-10 h-16 text-sm font-bold tracking-widest uppercase shadow-xl shadow-slate-200 transition-all">
                Book Consultation
              </Button>
              
              <Button variant="ghost" size="lg" className="rounded-2xl h-16 px-8 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-50 group">
                View Gallery
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Patient" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-slate-900">500+ Happy Patients</p>
                <p className="text-slate-500">Rated 4.9/5 on Google</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl z-10">
              <img 
                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800" 
                alt="Natural Smile Transformation" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
              
              {/* Video Play Button Overlay - matches the 'Tech' section vibe */}
              <button className="absolute inset-0 m-auto w-20 h-20 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform group">
                <Play className="fill-white ml-1" />
              </button>
            </div>
            
            {/* Floating Card - matches the 'About' section card style */}
            <div className="absolute -bottom-6 -left-6 lg:-left-12 bg-white p-6 rounded-3xl shadow-xl border border-slate-50 z-20 max-w-[240px] animate-in slide-in-from-bottom-4 duration-1000 delay-500">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Natural Result</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                "It doesn't look like I had work done. It just looks like me."
              </p>
            </div>

            {/* Decorative elements to match the 'SignatureJourney' section */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-slate-100 rounded-full -z-10 blur-3xl opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;