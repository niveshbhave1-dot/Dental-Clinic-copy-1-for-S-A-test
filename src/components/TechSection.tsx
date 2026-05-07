"use client";

import React from 'react';
import { ShieldCheck, Zap, Monitor, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TechSection = () => {
  const techs = [
    {
      icon: <Monitor className="h-6 w-6" />,
      title: "Digital Diagnostics",
      desc: "High-definition imaging for complete transparency before treatment.",
      color: "bg-blue-500/10 text-blue-600"
    },
    // ... other tech items unchanged
  ];

  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative elements omitted for brevity */}
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-12">
            {/* Header omitted for brevity */}
            <div className="grid sm:grid-cols-2 gap-6">
              {techs.map((tech, i) => (
                <div key={i} className="group p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 hover:-translate-y-1">
                  {/* Content omitted for brevity */}
                </div>
              ))}
            </div>

            <Link
              to="/technology"
              className="group flex items-center gap-4 text-sm font-bold text-slate-900 tracking-widest uppercase"
            >
              Explore Our Technology
              <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center transition-all group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900">
                <ArrowRight size={18} />
              </div>
            </Link>
          </div>

          {/* Image side omitted for brevity */}
        </div>
      </div>
    </section>
  );
};

export default TechSection;