"use client";

import React from 'react';
import { Sparkles, Shield, Zap, Heart, ArrowRight } from 'lucide-react';

const Services = () => {
  const header = {
    badge: "Our Services",
    title: "High Tech.Human Touch."
  };

  const services = [
    {
      icon: Sparkles,
      title: "Cosmetic Dentistry",
      description: "Transform your smile with porcelain veneers, bonding, and professional whitening.",
      features: ["Porcelain Veneers", "Composite Bonding", "Teeth Whitening"]
    },
    {
      icon: Shield,
      title: "Restorative Care",
      description: "Restore function and aesthetics with durable, natural-looking solutions.",
      features: ["Dental Implants", "Crowns & Bridges", "Inlays & Onlays"]
    },
    {
      icon: Zap,
      title: "Orthodontics",
      description: "Achieve perfect alignment discreetly with modern clear aligner technology.",
      features: ["Invisalign®", "Clear Aligners", "Retainers"]
    },
    {
      icon: Heart,
      title: "General Wellness",
      description: "Maintain optimal oral health with comprehensive exams and luxury hygiene.",
      features: ["Luxury Cleaning", "Oral Cancer Screening", "Gum Health"]
    }
  ];

  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 lg:mb-24">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-[1px] bg-slate-300"></div>
              <span className="text-xs font-bold tracking-[0.3em] text-slate-400 uppercase">{header.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.2] max-w-md">
              {header.title.split('.')[0]} <span className="text-slate-400 italic font-serif">{header.title.split('.')[1] || 'Human Touch.'}</span>
            </h2>
          </div>
          <p className="text-lg text-slate-600 max-w-md leading-relaxed">
            We offer a comprehensive range of luxury dental services tailored to your unique needs and aesthetic goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 lg:p-12 rounded-[3rem] bg-slate-50 hover:bg-slate-900 transition-all duration-500 cursor-pointer"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-slate-800 transition-colors">
                  <service.icon className="w-8 h-8 text-slate-900 group-hover:text-white transition-colors" />
                </div>
                <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-slate-700 transition-colors">
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                </div>
              </div>
              
              <div className="space-y-6">
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 group-hover:text-slate-400 leading-relaxed transition-colors">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-3 pt-4">
                  {service.features.map((feature) => (
                    <span 
                      key={feature} 
                      className="text-[10px] font-bold tracking-widest uppercase px-4 py-2 rounded-full bg-white text-slate-400 group-hover:bg-slate-800 group-hover:text-slate-500 transition-colors"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;