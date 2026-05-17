"use client";

import React, { useEffect, useState } from 'react';
import { contentService, JourneyContent } from '@/services/contentService';
import { ArrowRight, Sparkles, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Section from './Section';

const SignatureJourney = () => {
  const [content, setContent] = useState<JourneyContent | null>(null);

  useEffect(() => {
    setContent(contentService.getJourney());
  }, []);

  if (!content) return null;

  const renderTitle = (title: string) => {
    const parts = title.split('.');
    if (parts.length > 1 && parts[1].trim()) {
      return (
        <>
          {parts[0]} <br />
          <span className="text-slate-400 italic font-serif">{parts[1].trim()}</span>
        </>
      );
    }
    return title;
  };

  return (
    <Section id="journey" className="bg-white relative overflow-hidden">
      <div className="max-w-3xl mb-16 md:mb-24">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
          <Sparkles size={12} className="text-slate-400" />
          {content.tag}
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
          {renderTitle(content.title)}
        </h2>
        <p className="text-lg text-slate-500 leading-relaxed max-w-xl">
          {content.description}
        </p>
      </div>

      <div className="relative space-y-12 md:space-y-0 md:grid md:grid-cols-3 md:gap-8 lg:gap-12">
        <div className="absolute top-24 left-0 w-full h-px bg-slate-100 -z-10 hidden md:block" />
        {content.steps.map((step, i) => (
          <div key={step.id} className="group relative">
            <div className="flex items-center md:flex-col md:items-start gap-6 md:gap-8 mb-6 md:mb-10">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-2xl font-bold shadow-xl shadow-slate-200 group-hover:scale-110 transition-transform duration-500">
                0{i + 1}
              </div>
              <div className="h-px flex-1 bg-slate-100 md:hidden" />
            </div>
            <div className="bg-white rounded-[32px] p-2 transition-all duration-500">
              <div className="aspect-[4/3] rounded-[24px] overflow-hidden mb-8 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <img src={step.image} alt={step.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="px-2 space-y-4">
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-slate-700 transition-colors">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 md:mt-28 relative">
        <div className="relative bg-slate-900 rounded-[32px] md:rounded-[48px] p-8 md:p-12 lg:p-16 overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 relative z-10">
            <div className="text-center lg:text-left space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/80 text-[10px] font-bold tracking-[0.2em] uppercase">
                <Calendar size={12} />
                {content.ctaBadge}
              </div>
              <h4 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">{content.ctaTitle}</h4>
              <p className="text-slate-400 text-base md:text-lg">{content.ctaDescription}</p>
            </div>
            <Button asChild size="lg" className="bg-white hover:bg-slate-100 text-slate-900 rounded-full px-8 h-14 text-sm font-bold tracking-widest uppercase shadow-xl group transition-all hover:scale-105">
              <a href={content.ctaButtonLink}>
                {content.ctaButtonText}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default SignatureJourney;