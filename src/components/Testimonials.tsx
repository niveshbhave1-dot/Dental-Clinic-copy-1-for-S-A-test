"use client";

import React from 'react';
import { Star, Quote, CheckCircle2, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    name: "Ananya Sharma",
    role: "Fashion Designer",
    text: "I was terrified of dentists until I found The Dental Studio. The technology they use is mind-blowing, and I didn't feel a thing during my root canal. It's truly a different world of care.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Vikram Malhotra",
    role: "CEO, Tech Solutions",
    text: "The smile makeover changed how I present myself in boardrooms. It's not just dentistry; it's a confidence booster. The attention to detail is unparalleled.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Dr. Priya Iyer",
    role: "Medical Professional",
    text: "As a doctor myself, I am very picky about sterilization and clinical standards. This clinic exceeds international protocols. Truly world-class facility and staff.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Rahul Verma",
    role: "Architect",
    text: "The aesthetic of the clinic itself is calming, but the results are what matter. My Invisalign journey was seamless and the results are perfect.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Sneha Kapoor",
    role: "Marketing Director",
    text: "Finally found a place that values my time. Appointments are always on schedule, and the staff is incredibly professional. My teeth have never looked better.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Arjun Mehta",
    role: "Professional Athlete",
    text: "Got my sports guard and some restorative work done here. The precision and care are top-notch. They really understand the needs of high-performance individuals.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 bg-[#FAF9F6] relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-slate-100 rounded-full blur-[120px] opacity-50" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-slate-100 rounded-full blur-[120px] opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        <div className="flex flex-col items-center text-center mb-12 md:mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-100">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[10px] font-bold text-slate-900 tracking-widest uppercase ml-2">4.9/5 Google Rating</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1]">
            Voices of <br />
            <span className="text-slate-400 italic font-serif">Transformation.</span>
          </h2>
          <p className="text-lg lg:text-xl text-slate-500 max-w-2xl leading-relaxed">
            Our patients travel from across the country for the unique "Dental Studio" experience. Here is what they have to say.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {testimonials.map((item, i) => (
            <div 
              key={i} 
              className="break-inside-avoid bg-white p-8 lg:p-10 rounded-[32px] lg:rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group relative"
            >
              <Quote className="absolute top-8 right-8 text-slate-50 h-12 w-12 group-hover:text-slate-100 transition-colors" />
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-14 h-14 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full border-2 border-white">
                      <CheckCircle2 size={10} />
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-lg">{item.name}</p>
                    <p className="text-xs font-bold text-slate-400 tracking-widest uppercase">{item.role}</p>
                  </div>
                </div>

                <p className="text-lg text-slate-600 leading-relaxed font-medium">
                  "{item.text}"
                </p>

                <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={12} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-slate-300 tracking-widest uppercase">Verified Patient</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 md:mt-24 flex flex-col items-center">
          <div className="bg-white/50 backdrop-blur-sm border border-slate-100 p-8 lg:p-12 rounded-[40px] flex flex-col items-center gap-8 max-w-2xl w-full text-center">
            <div className="flex -space-x-3">
              {testimonials.slice(0, 5).map((item, i) => (
                <img 
                  key={i}
                  src={item.image} 
                  alt="" 
                  className="w-12 h-12 rounded-full border-4 border-white object-cover shadow-sm"
                />
              ))}
              <div className="w-12 h-12 rounded-full bg-slate-900 border-4 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                +1.2k
              </div>
            </div>
            
            <div className="space-y-3">
              <p className="text-slate-900 font-bold text-2xl lg:text-3xl tracking-tight">Join our community of happy smiles</p>
              <p className="text-slate-500 text-lg">Experience the gold standard in modern dentistry with over 1,200+ verified reviews.</p>
            </div>

            <button className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-white transition-all duration-300 bg-slate-900 rounded-2xl hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-slate-200">
              Read all 1,200+ reviews
              <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;