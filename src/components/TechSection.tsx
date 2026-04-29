"use client";

import React from 'react';
import { ShieldCheck, Zap, Monitor, Sparkles } from 'lucide-react';

const TechSection = () => {
  const techs = [
    {
      icon: <Monitor className="h-8 w-8" />,
      title: "Digital Diagnostics",
      desc: "We use high-definition imaging to show you exactly what we see, ensuring you are fully informed before any treatment begins."
    },
    {
      icon: <ShieldCheck className="h-8 w-8" />,
      title: "Hospital-Grade Safety",
      desc: "Our sterilization protocols exceed international standards, providing a safe and pristine environment for every procedure."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Minimally Invasive Tools",
      desc: "We invest in modern instruments designed to minimize discomfort and significantly reduce recovery time."
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "Premium Materials",
      desc: "We only use world-class ceramics and composites known for their durability and natural light-reflecting properties."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              Modern Standards. <br />
              <span className="text-slate-400">Proven Results.</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Technology is only as good as the hands that use it. We combine advanced clinical tools with years of expertise to make your visit efficient and comfortable.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {techs.map((tech, i) => (
                <div key={i} className="space-y-4">
                  <div className="text-slate-900">{tech.icon}</div>
                  <h3 className="text-xl font-bold text-slate-900">{tech.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-[60px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Dental Clinic" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechSection;