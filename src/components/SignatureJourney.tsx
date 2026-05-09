"use client";

import React, { useEffect, useState } from 'react';
import { contentService, JourneyStep } from '@/services/contentService';

const SignatureJourney = () => {
  const [steps, setSteps] = useState<JourneyStep[]>([]);

  useEffect(() => {
    setSteps(contentService.getJourney());
  }, []);

  return (
    <section className="py-32 md:py-48 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="text-center mb-24 md:mb-32 space-y-8">
          <h2 className="text-[10px] font-bold tracking-[0.5em] text-slate-400 uppercase">The Signature Process</h2>
          <p className="text-5xl lg:text-7xl font-heading text-slate-900 tracking-tight leading-tight">
            Simple. Seamless. <br className="hidden sm:block" /> 
            <span className="text-slate-300 italic font-serif font-light">Life-Changing.</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-20 lg:gap-32">
          {steps.map((step, i) => (
            <div key={step.id} className="group space-y-12">
              <div className="relative aspect-[3/4] rounded-[100px] overflow-hidden shadow-2xl transition-transform duration-1000 group-hover:scale-[1.02]">
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-10 left-10 w-16 h-16 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center font-heading text-2xl text-slate-900 shadow-xl">
                  0{i + 1}
                </div>
              </div>
              <div className="space-y-6 px-4">
                <h3 className="text-3xl font-heading text-slate-900">{step.title}</h3>
                <p className="text-lg text-slate-500 leading-relaxed font-light tracking-wide">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureJourney;