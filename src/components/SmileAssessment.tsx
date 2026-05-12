"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Camera, Sparkles, CheckCircle2 } from 'lucide-react';

const SmileAssessment = () => {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="relative bg-slate-900 rounded-[3rem] overflow-hidden p-8 lg:p-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.2] tracking-tight max-w-md">
                  Your Future <span className="text-slate-500 italic font-serif">Smile, Visualized.</span>
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed">
                  Take the first step towards your dream smile with our complimentary virtual assessment. It's fast, easy, and completely free.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Camera, text: "Upload 3 photos of your smile" },
                  { icon: Sparkles, text: "Receive a personalized smile report" },
                  { icon: CheckCircle2, text: "Get a custom treatment plan" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-slate-300">
                    <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-slate-400" />
                    </div>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              <Button className="h-16 px-10 bg-white hover:bg-slate-100 text-slate-900 rounded-2xl text-sm font-bold tracking-[0.2em] uppercase group">
                Start Free Assessment
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            <div className="relative hidden lg:block">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden border-8 border-slate-800">
                <img 
                  src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800" 
                  alt="Smile Assessment" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-2xl max-w-[200px]">
                <div className="text-slate-900 font-bold text-sm mb-1">AI Analysis</div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-slate-900"></div>
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Symmetry Score: 85%</div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-slate-800/20 to-transparent"></div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-slate-800/30 blur-[100px] rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default SmileAssessment;