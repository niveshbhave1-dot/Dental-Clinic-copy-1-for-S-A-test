"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Shield, Zap, HeartPulse, Microscope, Smile } from 'lucide-react';

const services = [
  {
    title: "Smile Design",
    desc: "See your new smile in 3D before we even touch a tooth. No surprises, just predictable beauty.",
    icon: <Smile className="h-8 w-8" />,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Natural Veneers",
    desc: "Ultra-thin ceramics that mimic real enamel. We focus on texture and light to ensure they look 100% real.",
    icon: <Shield className="h-8 w-8" />,
    color: "bg-slate-50 text-slate-600"
  },
  {
    title: "Gentle Implants",
    desc: "Replace missing teeth with computer-guided precision. Faster healing and virtually no discomfort.",
    icon: <Sparkles className="h-8 w-8" />,
    color: "bg-purple-50 text-purple-600"
  },
  {
    title: "Pain-Free Care",
    desc: "From laser treatments to advanced numbing, we've removed the 'fear' from the dentist chair.",
    icon: <Zap className="h-8 w-8" />,
    color: "bg-amber-50 text-amber-600"
  },
  {
    title: "Full Restoration",
    desc: "Rebuilding your bite and your confidence. A comprehensive approach to complex dental needs.",
    icon: <HeartPulse className="h-8 w-8" />,
    color: "bg-rose-50 text-rose-600"
  },
  {
    title: "Invisible Braces",
    desc: "Straighten your teeth discreetly with clear aligners designed for your adult lifestyle.",
    icon: <Microscope className="h-8 w-8" />,
    color: "bg-emerald-50 text-emerald-600"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 tracking-tight">Modern Care, <br className="hidden sm:block" /> Human Touch</h2>
            <p className="text-lg text-slate-600">
              We use the world's best technology so you can spend less time in the chair and more time smiling.
            </p>
          </div>
          <a href="#contact" className="text-slate-900 font-bold border-b-2 border-slate-900 pb-1 hover:text-slate-600 hover:border-slate-600 transition-all">
            Explore Our Services
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300 rounded-[32px] overflow-hidden">
              <CardContent className="p-8 space-y-6">
                <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                  {service.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <button className="text-sm font-bold text-slate-900 group-hover:translate-x-2 transition-transform flex items-center gap-2">
                  Learn More <span>→</span>
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;