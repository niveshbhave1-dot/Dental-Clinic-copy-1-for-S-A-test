"use client";

import React from 'react';

const SignatureJourney = () => {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      description: "A comprehensive consultation to understand your goals and analyze your unique facial features."
    },
    {
      number: "02",
      title: "Design",
      description: "Using Digital Smile Design to create a 3D preview of your future smile for your approval."
    },
    {
      number: "03",
      title: "Creation",
      description: "Our master ceramists hand-craft your restorations with meticulous attention to detail."
    },
    {
      number: "04",
      title: "Reveal",
      description: "The final placement of your new smile, ensuring perfect fit, function, and aesthetics."
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="space-y-6 mb-16 lg:mb-24">
          <div className="flex items-center gap-3">
            <div className="w-12 h-[1px] bg-slate-300"></div>
            <span className="text-xs font-bold tracking-[0.3em] text-slate-400 uppercase">The Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.2] max-w-md">
            Simple. Seamless. <span className="text-slate-400 italic font-serif">Life-Changing.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="text-6xl lg:text-8xl font-bold text-slate-50 mb-6 transition-colors group-hover:text-slate-100">
                {step.number}
              </div>
              <div className="space-y-4 relative z-10">
                <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-[1px] bg-slate-100 -z-10"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureJourney;