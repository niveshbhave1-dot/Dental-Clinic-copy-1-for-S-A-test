"use client";

import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 tracking-tight">Trusted by <br className="hidden sm:block" /> Thousands</h2>
          <p className="text-slate-500 max-w-xl">
            Our patients travel from across the country for the unique "Dental Studio" experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Ananya Sharma",
              role: "Fashion Designer",
              text: "I was terrified of dentists until I found The Dental Studio. The technology they use is mind-blowing, and I didn't feel a thing during my root canal."
            },
            {
              name: "Vikram Malhotra",
              role: "CEO, Tech Solutions",
              text: "The smile makeover changed how I present myself in boardrooms. It's not just dentistry; it's a confidence booster. Highly recommended."
            },
            {
              name: "Dr. Priya Iyer",
              role: "Medical Professional",
              text: "As a doctor myself, I am very picky about sterilization and clinical standards. This clinic exceeds international protocols. Truly world-class."
            }
          ].map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm relative group hover:shadow-xl transition-all duration-500">
              <Quote className="absolute top-8 right-8 text-slate-100 h-12 w-12 group-hover:text-slate-200 transition-colors" />
              <div className="space-y-6 relative z-10">
                <p className="text-lg text-slate-600 leading-relaxed italic">"{item.text}"</p>
                <div>
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-400">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;