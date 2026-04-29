"use client";

import React from 'react';

const steps = [
  {
    number: "01",
    title: "Digital Analysis",
    desc: "We use 3D facial scanning to analyze your unique features and bone structure."
  },
  {
    number: "02",
    title: "Smile Simulation",
    desc: "See your future smile in 3D before we even touch a single tooth."
  },
  {
    number: "03",
    title: "Artistic Crafting",
    desc: "Our master ceramists hand-finish every restoration for natural perfection."
  },
  {
    number: "04",
    title: "The Reveal",
    desc: "Walk out with a smile that feels as natural as it looks beautiful."
  }
];

const Process = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-20">
          <div className="lg:col-span-4 space-y-6">
            <h2 className="text-5xl font-light text-slate-900 leading-tight">
              The <span className="font-serif italic text-amber-700">Architecture</span> of a Smile.
            </h2>
            <p className="text-lg text-slate-500 font-light leading-relaxed">
              Our proprietary 4-step process ensures that your new smile isn't just beautiful—it's uniquely yours.
            </p>
            <div className="pt-8">
              <div className="w-20 h-[1px] bg-amber-600" />
            </div>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-12 gap-y-20">
            {steps.map((step, i) => (
              <div key={i} className="space-y-6 group">
                <span className="text-6xl font-serif italic text-slate-100 group-hover:text-amber-50 transition-colors duration-500">
                  {step.number}
                </span>
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{step.title}</h3>
                  <p className="text-slate-500 leading-relaxed font-light">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;