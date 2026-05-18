"use client";

import React, { useState, useEffect } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { contentService, FAQItem, SectionHeader } from '@/services/contentService';
import { cn } from '@/lib/utils';
import Section from './Section';

const FAQ = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [header, setHeader] = useState<SectionHeader | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setFaqs(contentService.getFAQs());
    setHeader(contentService.getFAQsHeader());
  }, []);

  if (!header) return null;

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
    <Section id="faq" className="bg-white">
      <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase border border-slate-100">
              <HelpCircle size={12} className="text-slate-400" />
              {header.subtitle}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-[1.1]">
              {renderTitle(header.title)}
            </h2>
            {header.description && <p className="text-base text-slate-500 leading-relaxed">{header.description}</p>}
          </div>
          
          <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 space-y-4">
            <p className="font-bold text-slate-900 text-sm">Still have questions?</p>
            <p className="text-slate-500 text-xs leading-relaxed">We're here to help you understand every step of your journey.</p>
            <a href="#contact" className="inline-flex items-center gap-2 text-slate-900 font-bold text-[10px] tracking-widest uppercase group">
              Contact Support
              <div className="w-7 h-7 rounded-full bg-white border border-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
                <Plus size={12} />
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-4">
          {faqs.length > 0 ? faqs.map((faq) => (
            <div key={faq.id} className={cn("rounded-[24px] sm:rounded-[32px] border transition-all duration-500 overflow-hidden", openId === faq.id ? "bg-slate-50 border-slate-200 shadow-lg" : "bg-white border-slate-100 hover:border-slate-200")}>
              <button onClick={() => setOpenId(openId === faq.id ? null : faq.id)} className="w-full flex items-center justify-between p-6 sm:p-8 text-left">
                <span className="text-base sm:text-lg font-bold text-slate-900 pr-8">{faq.question}</span>
                <div className={cn("w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-500 shrink-0", openId === faq.id ? "bg-slate-900 text-white rotate-180" : "bg-slate-100 text-slate-400")}>
                  {openId === faq.id ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>
              <div className={cn("transition-all duration-500 ease-in-out", openId === faq.id ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0")}>
                <div className="px-6 sm:px-8 pb-6 sm:pb-8 text-slate-500 leading-relaxed text-sm sm:text-base border-t border-slate-200/50 pt-6">
                  {faq.answer}
                </div>
              </div>
            </div>
          )) : (
            <div className="p-20 border-2 border-dashed border-slate-100 rounded-[32px] text-center">
              <p className="text-slate-400 font-medium">No FAQs added yet.</p>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
};

export default FAQ;