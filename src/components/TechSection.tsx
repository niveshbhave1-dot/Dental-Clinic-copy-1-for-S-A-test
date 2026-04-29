"use client";

import React from 'react';
import { Microscope, Zap, Cpu, ShieldCheck } from 'lucide-react';

const TechSection = () => {
  const techs = [
    {
      icon: <Cpu className="h-8 w-8" />,
      title: "AI-Driven Diagnostics",
      desc: "We use artificial intelligence to detect issues 2 years before they become visible to the human eye."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Laser Dentistry",
      desc: "Painless, bloodless procedures with faster healing times using advanced Biolase technology."
    },
    {
      icon: <Microscope className="h-8 w-8" />,
      title: "3D Digital Scanning",
      desc: "No more messy impressions. We create a perfect 3D map of your mouth in seconds."
    },
    {
      icon: <ShieldCheck className="h-8 w-8" />,
      title: "Guided Implant Surgery",
      desc: "Computer-guided precision for dental implants that last a lifetime."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              The Future of Dentistry, <br />
              <span className="text-slate-400">Available Today.</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              We invest in the world's most advanced dental technology to ensure your treatments are faster, safer, and completely painless.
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
                alt="Advanced Dental Tech" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-10 -right-10 bg-slate-900 text-white p-10 rounded-[40px] shadow-2xl hidden lg:block">
              <p className="text-5xl font-bold mb-2">0%</p>
              <p className="text-xs uppercase tracking-widest font-bold text-slate-400">Discomfort Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechSection;