"use client";

import React from 'react';
import { Coffee, Tv, Wind, Music } from 'lucide-react';

const Experience = () => {
  const amenities = [
    { icon: <Coffee />, title: "Gourmet Lounge", desc: "Premium coffee and refreshments while you wait." },
    { icon: <Tv />, title: "Netflix & Chill", desc: "Watch your favorite shows during your procedure." },
    { icon: <Wind />, title: "Aromatherapy", desc: "Calming scents to ensure a stress-free environment." },
    { icon: <Music />, title: "Noise-Canceling", desc: "Premium headphones for a peaceful experience." }
  ];

  return (
    <section className="py-32 bg-[#0F172A] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
          <h2 className="text-5xl font-light tracking-tight">
            A <span className="font-serif italic text-amber-500">Spa-Like</span> Sanctuary.
          </h2>
          <p className="text-xl text-slate-400 font-light">
            We've eliminated "dental anxiety" by redesigning the entire patient experience from the ground up.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-12">
          {amenities.map((item, i) => (
            <div key={i} className="text-center space-y-6 group">
              <div className="w-20 h-20 mx-auto rounded-full border border-slate-700 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all duration-500">
                {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 rounded-[40px] overflow-hidden relative h-[500px] group">
          <img 
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200" 
            alt="Luxury Clinic Interior" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
          <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
            <div className="space-y-2">
              <p className="text-amber-500 font-bold tracking-widest uppercase text-xs">The Studio</p>
              <p className="text-3xl font-light">Designed for your absolute comfort.</p>
            </div>
            <button className="bg-white text-slate-900 px-8 py-4 rounded-none font-bold tracking-widest uppercase text-xs hover:bg-amber-500 hover:text-white transition-all">
              Take a Virtual Tour
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;