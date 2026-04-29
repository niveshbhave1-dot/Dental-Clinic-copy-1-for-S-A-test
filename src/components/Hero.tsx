"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, ShieldCheck, Award, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#F8FAFC]">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 -z-10 w-2/3 h-full bg-gradient-to-l from-slate-100 to-transparent rounded-l-[120px] hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 font-medium text-sm">
              <ShieldCheck size={16} className="text-emerald-500" />
              <span>Advanced Digital Dentistry & Care</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight">
              Your Journey to a <span className="text-slate-500 italic">Perfect Smile</span> Starts Here.
            </h1>
            
            <p className="text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Experience world-class dental care in a luxury setting. We combine cutting-edge technology with a gentle touch to give you the smile you deserve.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8 h-16 text-lg shadow-xl shadow-slate-200 group">
                <Calendar className="mr-2 h-5 w-5" />
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-slate-200 text-slate-900 hover:bg-white rounded-full px-8 h-16 text-lg bg-white/50 backdrop-blur-sm">
                View Our Results
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-200">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-slate-900">15k+</p>
                <p className="text-sm text-slate-500">Happy Patients</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-slate-900">12+</p>
                <p className="text-sm text-slate-500">Years Exp.</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-slate-900">4.9/5</p>
                <div className="flex items-center gap-1">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  <p className="text-sm text-slate-500">Rating</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-[12px] border-white transform hover:scale-[1.01] transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern Dental Clinic Interior" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-white/50 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl">
                    <Award className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">ISO Certified Clinic</p>
                    <p className="text-sm text-slate-500">Highest standards of sterilization</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-slate-200 rounded-full -z-10 blur-3xl opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;