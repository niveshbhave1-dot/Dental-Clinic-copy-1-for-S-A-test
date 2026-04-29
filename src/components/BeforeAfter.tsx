"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const cases = [
  {
    title: "Full Mouth Rehabilitation",
    desc: "Restoring function and aesthetics for a complete life change.",
    before: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=400",
    after: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Porcelain Veneers",
    desc: "Achieving the perfect 'Hollywood Smile' with ultra-thin ceramics.",
    before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=400",
    after: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400"
  }
];

const BeforeAfter = () => {
  return (
    <section id="results" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-6xl font-bold tracking-tight">Real Results. <span className="text-slate-500">Real People.</span></h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Browse our gallery of transformations and see the precision of our work.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {cases.map((item, index) => (
            <Card key={index} className="bg-slate-800 border-slate-700 overflow-hidden rounded-[40px] group hover:border-slate-500 transition-colors duration-500">
              <CardContent className="p-0">
                <div className="grid grid-cols-2 gap-[2px] bg-slate-700">
                  <div className="relative overflow-hidden">
                    <img src={item.before} alt="Before treatment" className="w-full h-80 object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Before</div>
                  </div>
                  <div className="relative overflow-hidden">
                    <img src={item.after} alt="After treatment" className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-4 right-4 bg-emerald-500 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">After</div>
                  </div>
                </div>
                <div className="p-8 space-y-2">
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                  <p className="text-slate-400">{item.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800 rounded-full px-10 h-14">
            View Full Smile Gallery
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;