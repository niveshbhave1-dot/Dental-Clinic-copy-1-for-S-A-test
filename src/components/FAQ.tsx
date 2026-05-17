"use client";

import React, { useState, useEffect } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { contentService, FAQItem, SectionHeader } from '@/services/contentService';
import { cn } from '@/lib/utils';
import Section from './Section';

const FAQ = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setFaqs(contentService.getFAQs());
    setHeader(contentService.getFAQsHeader());
  }, []);

  const renderTitle = (title: string) => {
    const parts = title.split('.');
    if (parts.length > 1 && parts[1].trim()) {
      return (
        <>
          {parts[0]} <br />
          <span className="text-slate-400 italic font-serif">{parts[1]}</span>
        </>
      );
    }
    const lastSpaceIndex = title.lastIndexOf(' ');
    if (lastSpaceIndex !== -1) {
      return (
        <>
          {title.substring(0, lastSpaceIndex)} <br />
          <span className="text-slate-400 italic font-serif">{title.substring(lastSpaceIndex + 1)}</span>
        </>
      );
    }
    return title;
  };

  return (
    <Section id="faq" className="bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-slate-400 text-[10px] font-bold tracking-[0.2em] uppercase border border-slate-100">
            <HelpCircle size={14} />
            {header.subtitle}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
            {renderTitle(header.title)}
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id} 
                className={cn(
                  "rounded-[32px] border transition-all duration-500 overflow-hidden",
                  isOpen ? "bg-slate-50 border-slate-200 shadow-sm" : "bg-white border-slate-100 hover:border-slate-200"
                )}
              >
                <button 
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full px-8 py-8 flex items-center justify-between text-left group"
                >
                  <span className={cn(
                    "text-lg font-bold transition-colors",
                    isOpen ? "text-slate-900" : "text-slate-600 group-hover:text-slate-900"
                  )}>
                    {faq.question}
                  </span>
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500",
                    isOpen ? "bg-slate-900 text-white rotate-180" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                  )}>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>
                <div className={cn(
                  "px-8 transition-all duration-500 ease-in-out overflow-hidden",
                  isOpen ? "max-h-96 pb-8 opacity-100" : "max-h-0 opacity-0"
                )}>
                  <p className="text-slate-500 leading-relaxed text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default FAQ;