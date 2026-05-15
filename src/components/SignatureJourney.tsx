"use client";

import React, { useEffect, useState } from 'react';
import { contentService, JourneyStep } from '@/services/contentService';
import { ArrowRight, Sparkles, CheckCircle2, Calendar } from 'lucide-react';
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
    <section className="py-20 md:py-32 lg:py-40 bg-white relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-slate-50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-60" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-blue-50/50 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 opacity-40" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
            <Sparkles size={12} className="text-slate-400" />
            The Patient Experience
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
            Your Path to a <br />
            <span className="text-slate-400 italic font-serif">Confident New Smile.</span>
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed max-w-xl">
            We've simplified the process into three clear steps, ensuring you feel informed, comfortable, and cared for at every stage.
          </p>
        </div>

        {/* Journey Steps - Responsive Timeline */}
        <div className="relative space-y-12 md:space-y-0 md:grid md:grid-cols-3 md:gap-8 lg:gap-12">
          {/* Connecting Line (Desktop Only) */}
          <div className="absolute top-24 left-0 w-full h-px bg-slate-100 -z-10 hidden md:block" />

          {steps.map((step, i) => (
            <div key={step.id} className="group relative">
              {/* Step Number & Icon */}
              <div className="flex items-center md:flex-col md:items-start gap-6 md:gap-8 mb-6 md:mb-10">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-2xl font-bold shadow-xl shadow-slate-200 group-hover:scale-110 transition-transform duration-500">
                  0{i + 1}
                </div>
                <div className="h-px flex-1 bg-slate-100 md:hidden" />
              </div>

              {/* Content Card */}
              <div className="bg-white rounded-[32px] p-2 transition-all duration-500">
                <div className="aspect-[4/3] rounded-[24px] overflow-hidden mb-8 shadow-sm group-hover:shadow-xl transition-all duration-500">
                  <img 
                    src={step.image} 
                    alt={step.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                
                <div className="px-2 space-y-4">
                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-slate-700 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 leading-relaxed">
                    {step.desc}
                  </p>
                  
                  <div className="pt-2 flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span>Personalized Care</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Conversion Footer */}
        <div className="mt-24 md:mt-32 relative">
          <div className="absolute inset-0 bg-slate-900 rounded-[40px] md:rounded-[60px] -rotate-1 scale-[1.02] opacity-5" />
          <div className="relative bg-slate-900 rounded-[40px] md:rounded-[60px] p-8 md:p-16 lg:p-20 overflow-hidden">
            {/* Decorative elements inside CTA */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
              <div className="text-center lg:text-left space-y-6 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/80 text-[10px] font-bold tracking-[0.2em] uppercase">
                  <Calendar size={12} />
                  Book Your Visit
                </div>
                <h4 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  Ready to begin your <br className="hidden md:block" />
                  transformation?
                </h4>
                <p className="text-slate-400 text-lg">
                  Schedule your initial consultation today and take the first step towards the smile you've always wanted.
                </p>
              </div>

              <div className="flex-shrink-0">
                <Button 
                  onClick={scrollToContact}
                  size="lg" 
                  className="bg-white hover:bg-slate-100 text-slate-900 rounded-full px-10 md:px-12 h-16 md:h-20 text-sm md:text-base font-bold tracking-widest uppercase shadow-2xl group transition-all hover:scale-105"
                >
                  Start Your Journey
                  <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignatureJourney;