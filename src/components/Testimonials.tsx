"use client";

import React from 'react';
import { Star, Quote, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const testimonials = [
  // ... existing testimonial data unchanged
];

const Testimonials = () => {
  return (
    <section className="py-24 md:py-32 bg-[#FAF9F6] relative overflow-hidden">
      {/* Decorative background omitted for brevity */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        {/* Header omitted for brevity */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {/* Testimonial cards omitted for brevity */}
        </div>

        <div className="mt-16 md:mt-24 flex flex-col items-center">
          <div className="bg-white/50 backdrop-blur-sm border border-slate-100 p-8 lg:p-12 rounded-[40px] flex flex-col items-center gap-8 max-w-2xl w-full text-center">
            {/* Avatar strip omitted for brevity */}
            <div className="space-y-3">
              <p className="text-slate-900 font-bold text-2xl lg:text-3xl tracking-tight">Join our community of happy smiles</p>
              <p className="text-slate-500 text-lg">Experience the gold standard in modern dentistry with over 1,200+ verified reviews.</p>
            </div>

            <Link
              to="/reviews"
              className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-white transition-all duration-300 bg-slate-900 rounded-2xl hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-slate-200"
            >
              Read all 1,200+ reviews
              <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;