"use client";

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { contentService, Doctor } from '@/services/contentService';
import { GraduationCap, Award, ArrowLeft, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Team = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    setDoctors(contentService.getDoctors());
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <SEO title="Our Medical Team | The Dental Studio" />
      <Navbar />
      
      <main className="pt-24 sm:pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors text-[10px] font-bold uppercase tracking-widest mb-10 sm:mb-16">
            <ArrowLeft size={12} /> Back to Home
          </Link>

          <div className="space-y-6 mb-16 sm:mb-24">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase">
              <Sparkles size={12} className="text-amber-400" />
              The Specialists
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tighter leading-[1.05]">
              Clinical Excellence. <br />
              <span className="text-slate-400 italic font-serif font-light">Personal Care.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-500 max-w-2xl leading-relaxed">
              Meet the dedicated professionals behind your transformation. Our team combines decades of experience with a passion for aesthetic perfection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="group space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl bg-slate-100 border border-slate-100">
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
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Team;