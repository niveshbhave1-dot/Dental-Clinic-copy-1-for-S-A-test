"use client";

import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService, CaseStudy, SectionHeader } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import Section from './Section';

const Results = () => {
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [header, setHeader] = useState<SectionHeader | null>(null);

  useEffect(() => {
    setCases(contentService.getCases());
    setHeader(contentService.getCasesHeader());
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
    <Section id="results" className="bg-white">
      <div className="flex flex-col items-center text-center mb-16 md:mb-24 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase border border-slate-100">
          <Sparkles size={12} className="text-amber-400" />
          {header.subtitle}
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1] max-w-3xl">
          {renderTitle(header.title)}
        </h2>
        {header.description && <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">{header.description}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {cases.length > 0 ? cases.slice(0, 2).map((item) => (
          <div key={item.id} className="group space-y-8">
            <div className="relative aspect-[16/10] rounded-[48px] overflow-hidden shadow-2xl">
              <div className="absolute inset-0 grid grid-cols-2">
                <div className="relative overflow-hidden border-r border-white/20">
                  <img src={item.before} alt="Before" className="w-full h-full object-cover" />
                  <div className="absolute bottom-6 left-6 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full text-white text-[10px] font-bold uppercase tracking-widest">Before</div>
                </div>
                <div className="relative overflow-hidden">
                  <img src={item.after} alt="After" className="w-full h-full object-cover" />
                  <div className="absolute bottom-6 right-6 px-4 py-2 bg-emerald-500/80 backdrop-blur-md rounded-full text-white text-[10px] font-bold uppercase tracking-widest">After</div>
                </div>
              </div>
            </div>
            <div className="px-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-bold text-slate-900">{item.title}</h3>
                <span className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-widest">{item.category}</span>
              </div>
              <p className="text-slate-500 text-lg leading-relaxed">{item.shortDesc}</p>
              <Link to={`/portfolio?tab=cases&id=${item.id}`} className="inline-flex items-center gap-3 text-slate-900 font-bold tracking-widest uppercase text-sm group/link">
                View Case Details
                <ArrowRight size={18} className="transition-transform group-hover/link:translate-x-2" />
              </Link>
            </div>
          </div>
        )) : (
          <div className="col-span-full p-20 border-2 border-dashed border-slate-100 rounded-[48px] text-center">
            <ImageIcon className="mx-auto h-12 w-12 text-slate-200 mb-4" />
            <p className="text-slate-400 font-medium">No case studies added yet.</p>
            <Link to="/admin/cases" className="text-slate-900 font-bold underline mt-2 inline-block">Add Cases in Admin</Link>
          </div>
        )}
      </div>

      {header.ctaText && (
        <div className="mt-20 flex justify-center">
          <Button asChild className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-10 h-16 text-sm font-bold tracking-widest uppercase shadow-xl shadow-slate-200 transition-all group">
            <Link to={header.ctaLink || "/portfolio?tab=cases"}>
              {header.ctaText}
              <ArrowRight className="ml-3 transition-transform group-hover:translate-x-1" size={18} />
            </Link>
          </Button>
        </div>
      )}
    </Section>
  );
};

export default Results;