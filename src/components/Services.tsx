"use client";

import React from 'react';
import { ArrowUpRight, Smile, Shield, Sparkles, Zap, HeartPulse, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: "Smile Design",
    desc: "See your new smile in 3D before we even touch a tooth. No surprises, just predictable beauty.",
    icon: <Smile className="h-6 w-6" />,
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600",
    size: "lg",
    color: "bg-blue-500"
  },
  {
    title: "Natural Veneers",
    desc: "Ultra-thin ceramics that mimic real enamel texture.",
    icon: <Shield className="h-6 w-6" />,
    image: "https://images.unsplash.com/photo-1519494026892-80bd... (truncated)",
    size: "sm",
    color: "bg-slate-900"
  },
  // ... other services unchanged
];

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        {/* Header omitted for brevity */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:auto-rows-[320px]">
          {services.map((service, i) => (
            <div
              key={i}
              className={`group relative rounded-[40px] overflow-hidden bg-slate-50 transition-all duration-700 hover:shadow-2xl hover:shadow-slate-200 ${
                service.size === 'lg' ? 'lg:row-span-2' : ''
              }`}
            >
              {/* Image and content omitted for brevity */}
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            to="/treatments"
            className="group flex items-center gap-4 text-sm font-bold text-slate-900 tracking-widest uppercase"
          >
            View All Treatments
            <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-2">
              <ArrowUpRight size={20} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;