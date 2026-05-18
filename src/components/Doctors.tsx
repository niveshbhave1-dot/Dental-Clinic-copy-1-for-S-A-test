"use client";

import React, { useEffect, useState } from 'react';
import { contentService, Doctor, SectionHeader } from '@/services/contentService';
import { GraduationCap, Award, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Section from './Section';

const Doctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [header, setHeader] = useState<SectionHeader | null>(null);

  useEffect(() => {
    setDoctors(contentService.getDoctors());
    setHeader(contentService.getDoctorsHeader());
  }, []);

  if (!header || doctors.length === 0) return null;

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
    <Section id="doctors" className="bg-white">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16 md:mb-24">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase border border-slate-100">
            <Sparkles size={12} className="text-amber-400" />
            {header.subtitle}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
            {renderTitle(header.title)}
          </h2>
          {header.description && <p className="text-lg text-slate-500 leading-relaxed">{header.description}</p>}
        </div>
        {header.ctaText && (
          <Link to={header.ctaLink || "/portfolio?tab=team"} className="hidden lg:flex group items-center gap-3 text-slate-900 font-bold tracking-widest uppercase text-sm hover:text-slate-600 transition-colors">
            {header.ctaText}
            <div className="w-10 h-10 rounded-full bg-white border border-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-10 lg:gap-16">
        {doctors.slice(0, 3).map((doctor) => (
          <div key={doctor.id} className="w-full md:w-[calc(50%-20px)] lg:w-[calc(33.333%-43px)] max-w-[400px] group space-y-8">
            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-xl bg-slate-100 border border-slate-100">
              <img 
                src={doctor.image} 
                alt={doctor.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            <div className="space-y-6 px-4">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{doctor.name}</h3>
                <p className="text-blue-600 font-bold text-xs uppercase tracking-widest">{doctor.role}</p>
              </div>
              
              <p className="text-slate-500 leading-relaxed">{doctor.bio}</p>
              
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
                    <GraduationCap size={16} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Qualifications</p>
                    <p className="text-slate-700 text-sm font-medium">{doctor.qualifications}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 shrink-0">
                    <Award size={16} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Experience</p>
                    <p className="text-slate-700 text-sm font-medium">{doctor.experience}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {header.ctaText && (
        <div className="mt-16 flex lg:hidden justify-center">
          <Link to={header.ctaLink || "/portfolio?tab=team"} className="group flex items-center gap-3 text-slate-900 font-bold tracking-widest uppercase text-sm hover:text-slate-600 transition-colors">
            {header.ctaText}
            <div className="w-12 h-12 rounded-full bg-white border border-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all shadow-sm">
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      )}
    </Section>
  );
};

export default Doctors;