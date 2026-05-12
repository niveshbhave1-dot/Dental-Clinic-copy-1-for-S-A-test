"use client";

import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const header = {
    badge: "Patient Stories",
    title: "Real People.Real Results."
  };

  const testimonials = [
    {
      name: "Ananya Sharma",
      role: "Fashion Designer",
      content: "The level of care and attention to detail at The Dental Studio is unmatched. My new smile has given me so much confidence.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Vikram Reddy",
      role: "Entrepreneur",
      content: "I was always nervous about dental visits, but the team here made me feel completely at ease. The results are incredible.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Priya Kapoor",
      role: "Marketing Executive",
      content: "The best dental experience I've ever had. From the luxury environment to the professional staff, everything was perfect.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <section id="results" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 lg:mb-24">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-[1px] bg-slate-300"></div>
              <span className="text-xs font-bold tracking-[0.3em] text-slate-400 uppercase">{header.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.2] max-w-md">
              {header.title.split('.')[0]} <span className="text-slate-400 italic font-serif">{header.title.split('.')[1] || 'Results.'}</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-6 py-3 rounded-full">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-sm font-bold text-slate-900">4.9/5 Rating</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="group p-8 lg:p-10 rounded-[2.5rem] bg-slate-50 hover:bg-slate-900 transition-all duration-500"
            >
              <Quote className="w-10 h-10 text-slate-200 group-hover:text-slate-800 mb-8 transition-colors" />
              <p className="text-lg text-slate-600 group-hover:text-slate-300 leading-relaxed mb-8 transition-colors">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-slate-900 group-hover:text-white transition-colors">{testimonial.name}</div>
                  <div className="text-xs font-medium text-slate-400 group-hover:text-slate-500 transition-colors">{testimonial.role}</div>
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