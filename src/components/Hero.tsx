"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-7 z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-slate-300" />
              <span className="text-xs font-bold tracking-[0.3em] text-slate-400 uppercase">Est. 2012 • Luxury Dental Care</span>
            </div>
            
            <h1 className="text-7xl lg:text-[110px] font-bold text-slate-900 leading-[0.85] tracking-tighter">
              Artistry <br />
              <span className="text-slate-300 italic font-light">in every</span> <br />
              Detail.
            </h1>
            
            <p className="text-xl text-slate-500 max-w-lg leading-relaxed font-medium">
              Where clinical precision meets aesthetic perfection. We don't just treat teeth; we curate your most powerful asset—your smile.
            </p>
            
            <div className="flex flex-wrap gap-6 pt-4">
              <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-12 h-16 text-sm tracking-widest uppercase shadow-2xl shadow-slate-200">
                Start Your Transformation
              </Button>
              <button className="group flex items-center gap-4 text-sm font-bold tracking-widest uppercase text-slate-900">
                <span className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all duration-500">
                  →
                </span>
                View Smile Gallery
              </button>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-5 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative aspect-[4/5] rounded-[100px] overflow-hidden shadow-[0_80px_120px_-30px_rgba(0,0,0,0.2)]"
          >
            <img 
              src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800" 
              alt="Luxury Smile" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
          </motion.div>
          
          {/* Floating Stats */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute -right-8 top-1/4 bg-white p-8 rounded-[40px] shadow-2xl border border-slate-50 hidden xl:block"
          >
            <p className="text-4xl font-bold text-slate-900">98%</p>
            <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-1">Success Rate</p>
          </motion.div>
        </div>
      </div>

      {/* Background Text */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none select-none opacity-[0.02]">
        <span className="text-[300px] font-bold whitespace-nowrap leading-none -mb-20 block">EXCELLENCE</span>
      </div>
    </section>
  );
};

export default Hero;