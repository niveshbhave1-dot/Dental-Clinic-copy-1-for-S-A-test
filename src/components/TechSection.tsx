"use client";

import React from 'react';
import { Cpu, Zap, Shield, Sparkles } from 'lucide-react';

const TechSection = () => {
  const header = {
    badge: "Advanced Technology",
    title: "Modern Science.Proven Results."
  };

  const features = [
    {
      icon: Cpu,
      title: "Digital Smile Design",
      description: "See your future smile in 3D before we even begin treatment."
    },
    {
      icon: Zap,
      title: "Laser Dentistry",
      description: "Minimally invasive procedures with faster healing times."
    },
    {
      icon: Shield,
      title: "AI Diagnostics",
      description: "Precision detection for early intervention and better outcomes."
    },
    {
      icon: Sparkles,
      title: "3D Printing",
      description: "Same-day restorations and surgical guides for ultimate accuracy."
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-[1px] bg-slate-700"></div>
                <span className="text-xs font-bold tracking-[0.3em] text-slate-500 uppercase">{header.badge}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.2] tracking-tight max-w-md">
                {header.title.split('.')[0]} <span className="text-slate-500 italic font-serif">{header.title.split('.')[1] || 'Proven Results.'}</span>
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed max-w-lg">
                We invest in the world's most advanced dental technology to ensure your treatments are faster, more comfortable, and incredibly precise.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="space-y-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-slate-400" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg">{feature.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden border border-slate-800 p-4">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1000" 
                alt="Advanced Dental Tech" 
                className="w-full h-full object-cover rounded-[2.5rem]"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-slate-800/20 blur-[120px] -z-10 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechSection;