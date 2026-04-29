"use client";

import React from 'react';

const steps = [
  {
    title: "01. Diagnostic Phase",
    desc: "3D intraoral scanning and high-definition photography to analyze facial proportions and bite mechanics.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "02. Digital Mock-up",
    desc: "We create a physical 'wax-up' of your new smile, allowing you to visualize the final result in your own mouth.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "03. Precision Delivery",
    desc: "Final restorations are bonded using microscopic protocols to ensure seamless margins and maximum longevity.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400"
  }
];

const SignatureJourney = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-4">
          <h2 className="text-xs font-bold tracking-[0.4em] text-slate-400 uppercase">The Protocol</h2>
          <p className="text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight">Predictable Excellence.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {steps.map((step, i) => (
            <div key={i} className="group space-y-8">
              <div className="relative aspect-[3/4] rounded-[60px] overflow-hidden">
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              <div className="space-y-4 px-4">
                <h3 className="text-2xl font-bold text-slate-900">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureJourney;