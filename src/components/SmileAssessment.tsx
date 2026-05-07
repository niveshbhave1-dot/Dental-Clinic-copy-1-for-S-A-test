"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight, Sparkles, Wand2 } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const steps = [
  {
    question: "What would you like to improve?",
    options: ["The color of my teeth", "The shape or alignment", "Replacing a missing tooth", "A complete makeover"]
  },
  {
    question: "What is most important to you?",
    options: ["A natural look", "A bright 'Hollywood' look", "Fixing pain or function", "Speed of treatment"]
  },
  {
    question: "How can we best help you today?",
    options: ["I'm ready to book a visit", "I want a price estimate", "I have a few questions first"]
  }
];

const SmileAssessment = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleNext = () => {
    setIsAnimating(true);
    setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setIsFinished(true);
        showSuccess("Thank you! We'll reach out to help you take the next step.");
      }
      setIsAnimating(false);
    }, 300);
  };

  return (
    <section className="py-24 md:py-32 bg-slate-950 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-amber-400 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-sm">
              <Wand2 size={14} />
              <span>Interactive Discovery</span>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-5xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                Your Future <br />
                <span className="text-slate-500 italic font-serif">Smile, Visualized.</span>
              </h2>
              <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
                Take a moment to define your goals. Our specialists use these insights to craft a treatment plan as unique as your signature.
              </p>
            </div>
            
            <div className="grid gap-6">
              {[
                { title: "Precision Planning", desc: "Tailored to your facial symmetry." },
                { title: "Expert Consultation", desc: "Direct access to lead specialists." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  <div className="mt-1 w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-white/[0.03] backdrop-blur-2xl rounded-[60px] border border-white/10 p-8 lg:p-16 shadow-2xl relative z-10 min-h-[600px] flex flex-col">
              {!isFinished ? (
                <div className={`flex-1 flex flex-col transition-all duration-500 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                  <div className="flex justify-between items-center mb-12">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-500 tracking-[0.3em] uppercase">Step 0{currentStep + 1}</p>
                      <div className="flex gap-1.5">
                        {[0, 1, 2].map((i) => (
                          <div key={i} className={`h-1 w-10 rounded-full transition-all duration-500 ${i <= currentStep ? 'bg-amber-400' : 'bg-white/10'}`} />
                        ))}
                      </div>
                    </div>
                    <Sparkles className="text-amber-400/50" size={20} />
                  </div>
                  
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mb-10 leading-tight">
                    {steps[currentStep].question}
                  </h3>
                  
                  <div className="grid gap-4 mt-auto">
                    {steps[currentStep].options.map((option, i) => (
                      <button 
                        key={i}
                        onClick={handleNext}
                        className="w-full text-left p-6 rounded-[24px] bg-white/5 border border-white/5 hover:border-amber-400/50 hover:bg-white/10 transition-all group flex justify-between items-center"
                      >
                        <span className="font-medium text-slate-300 group-hover:text-white transition-colors">{option}</span>
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-slate-950 transition-all">
                          <ArrowRight size={16} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 py-10 animate-in zoom-in-95 duration-700">
                  <div className="relative">
                    <div className="absolute inset-0 bg-emerald-500 blur-3xl opacity-20 animate-pulse" />
                    <div className="w-24 h-24 bg-emerald-500 text-white rounded-full flex items-center justify-center relative z-10 shadow-2xl shadow-emerald-500/20">
                      <CheckCircle2 size={48} />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-4xl font-bold text-white">Discovery Complete</h3>
                    <p className="text-slate-400 max-w-xs mx-auto leading-relaxed">
                      We've analyzed your preferences. A patient coordinator will contact you within 24 hours to discuss your path forward.
                    </p>
                  </div>
                  <Button 
                    onClick={() => setIsFinished(false)} 
                    className="bg-white text-slate-950 hover:bg-slate-200 rounded-full px-12 h-16 text-lg font-bold transition-all hover:scale-105"
                  >
                    Return to Studio
                  </Button>
                </div>
              )}
            </div>
            
            {/* Decorative Ring */}
            <div className="absolute -inset-10 border border-white/5 rounded-[80px] -z-10 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmileAssessment;