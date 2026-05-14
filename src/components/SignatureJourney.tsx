"use client";

import React, { useEffect, useState } from 'react';
import { contentService, JourneyStep } from '@/services/contentService';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SignatureJourney = () => {
  const [steps, setSteps] = useState<JourneyStep[]>([]);

  useEffect(() => {
    setSteps(contentService.getJourney());
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 md:py-40 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-slate-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-50/30 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-20 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-20 md:mb-32">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-8 shadow-lg shadow-slate-200">
            <Sparkles size={12} className="text-blue-400" />
            The Process
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1]">
            <span className="block">Simple. Seamless.</span>
            <span className="block text-slate-400 italic font-serif">Life-Changing.</span>
          </h2>
          <p className="mt-8 text-lg text-slate-500 max-w-xl leading-relaxed">
            We've refined the dental experience into a three-step journey designed around your comfort, your goals, and your ultimate transformation.
          </p>
        </div>

        {/* Journey Steps Grid */}
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-slate-100 -z-10 hidden lg:block" />

          {steps.map((step, i) => (
            <div 
              key={step.id} 
              className={`group relative flex flex-col ${i === 1 ? 'lg:mt-16' : ''} transition-all duration-700`}
            >
              {/* Step Number & Image Container */}
              <div className="relative mb-10">
                <div className="relative aspect-[4/5] rounded-[48px] overflow-hidden shadow-2xl shadow-slate-200/50 group-hover:shadow-blue-200/50 transition-all duration-500">
                  <img 
                    src={step.image} 
                    alt={step.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                {/* Floating Step Indicator */}
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-white rounded-full shadow-xl flex items-center justify-center z-20 border border-slate-50">
                  <div className="w-14 h-14 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-xl">
                    0{i + 1}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4 px-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{step.title}</h3>
                  <div className="h-px flex-1 bg-slate-100 group-hover:bg-blue-100 transition-colors" />
                </div>
                <p className="text-slate-500 leading-relaxed text-lg">
                  {step.desc}
                </p>
                
                {/* Step Feature (Visual Polish) */}
                <div className="pt-4 flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                  <CheckCircle2 size={14} className="text-emerald-500" />
                  <span>Premium Experience</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Conversion Footer */}
        <div className="mt-24 md:mt-32 p-10 md:p-16 rounded-[48px] bg-slate-50 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="space-y-4 text-center md:text-left">
            <h4 className="text-2xl md:text-3xl font-bold text-slate-900">Ready to start your story?</h4>
            <p className="text-slate-500 max-w-md">Join 5,000+ patients who chose a better way to smile. Your first consultation is the first step.</p>
          </div>
          <Button 
            onClick={scrollToContact}
            size="lg" 
            className="bg-slate-900 hover:bg-slate-800 text-white rounded-2xl px-10 h-16 text-sm font-bold tracking-widest uppercase shadow-xl shadow-slate-200 group"
          >
            Begin Your Journey
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SignatureJourney;