"use client";

import React from 'react';

const steps = [
  {
    title: "The Discovery",
    desc: "We listen to your goals and use 3D scans to show you what's possible. No messy molds, just a clear vision.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "The Preview",
    desc: "Try on your new smile. We create a temporary version so you can see and feel the result before we finalize it.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "The Reveal",
    desc: "Your custom-crafted smile is placed with precision. You leave with a look that is uniquely, beautifully yours.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400"
  }
];

const SignatureJourney = () => {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="text-center mb-16 md:mb-24 space-y-4">
          <h2 className="text-xs font-bold tracking-[0.4em] text-slate-400 uppercase">Your Experience</h2>
          <p className="text-4xl lg:text-6xl font-bold text-slate-900 tracking-tight">Simple. Seamless. <br className="hidden sm:block" /> Life-Changing.</p>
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
                <div className="absolute top-8 left-8 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center font-bold text-slate-900 shadow-lg">
                  0{i + 1}
                </div>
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