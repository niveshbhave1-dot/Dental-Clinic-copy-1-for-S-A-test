"use client";

import React, { useEffect, useState } from 'react';
import { contentService, JourneyStep } from '@/services/contentService';

const SignatureJourney = () => {
  const [steps, setSteps] = useState<JourneyStep[]>([]);

  useEffect(() => {
    setSteps(contentService.getJourney());
  }, []);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="text-center mb-16 md:mb-24 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-slate-400 text-[10px] font-bold tracking-[0.2em] uppercase border border-slate-100">
            Your Experience
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto">
            Simple. Seamless. <br className="hidden sm:block" />
            <span className="text-slate-400 italic font-serif">Life-Changing.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {steps.map((step, i) => (
            <div key={step.id} className="group space-y-8">
              <div className="relative aspect-[3/4] rounded-[60px] overflow-hidden">
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-8 left-8 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center font-bold text-slate-900 shadow-lg">
                  0{i + 1}
                </div>
              </div>
              <div className="space-y-4 px-4">
                <h3 className="text-2xl font-bold text-slate-900">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureJourney;