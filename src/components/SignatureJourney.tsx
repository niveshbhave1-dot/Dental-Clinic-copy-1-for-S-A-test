"use client";

import React, { useEffect, useState } from 'react';
import { contentService, JourneyStep } from '@/services/contentService';
import { ArrowRight, Sparkles, CheckCircle2, ArrowDown } from 'lucide-react';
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
    <section className="py-24 md:py-32 bg-[#FAF9F6] relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: `radial-gradient(#0f172a 1px, transparent 1px)`, backgroundSize: '40px 40px' }} 
      />

      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/5 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase border border-slate-200">
              <Sparkles size={12} className="text-slate-400" />
              The Path to Your New Smile
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
              A Journey Built Around <br />
              <span className="text-slate-400 italic font-serif">Your Comfort & Care.</span>
            </h2>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center gap-4 text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-widest">Scroll to explore</span>
              <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center animate-bounce">
                <ArrowDown size={16} />
              </div>
            </div>
          </div>
        </div>

        {/* Process Flow */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-slate-200 -z-10 hidden lg:block" />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <div 
                key={step.id} 
                className="group relative bg-white p-8 md:p-10 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Step Number Badge */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-900 text-white font-bold text-xl mb-8 shadow-lg shadow-slate-200 group-hover:scale-110 transition-transform">
                  0{i + 1}
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-slate-900">{step.title}</h3>
                    <p className="text-slate-500 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {/* Visual Element (Smaller & Focused) */}
                  <div className="relative aspect-video rounded-2xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                    <img 
                      src={step.image} 
                      alt={step.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Feature Tag */}
                  <div className="pt-4 flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span>Expert Guidance</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conversion Footer */}
        <div className="mt-20 flex flex-col items-center text-center space-y-8">
          <div className="space-y-2">
            <p className="text-slate-400 text-sm font-medium">Ready to take the first step?</p>
            <h4 className="text-2xl font-bold text-slate-900">Your transformation begins with a conversation.</h4>
          </div>
          <Button 
            onClick={scrollToContact}
            size="lg" 
            className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-12 h-16 text-sm font-bold tracking-widest uppercase shadow-2xl shadow-slate-200 group"
          >
            Start Your Consultation
            <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SignatureJourney;