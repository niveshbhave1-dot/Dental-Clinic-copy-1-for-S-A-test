"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const steps = [
  {
    question: "What is your primary clinical concern?",
    options: ["Aesthetic Enhancement", "Functional Restoration", "Missing Tooth Replacement", "Full Mouth Reconstruction"]
  },
  {
    question: "What is your desired timeline for completion?",
    options: ["Urgent (Special Event)", "Standard (1-3 Months)", "Long-term Planning", "Just Researching"]
  },
  {
    question: "Have you had previous complex dental work?",
    options: ["Yes, looking for revision", "No, this is my first major case", "Only routine maintenance"]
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
        showSuccess("Analysis request received. A clinical coordinator will contact you.");
      }
      setIsAnimating(false);
    }, 300);
  };

  return (
    <section className="py-32 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-widest uppercase">
              <Sparkles size={14} className="text-amber-400" />
              <span>Clinical Triage Tool</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-bold leading-tight">
              Preliminary <br />
              <span className="text-slate-500">Aesthetic Analysis.</span>
            </h2>
            <p className="text-xl text-slate-400 leading-relaxed">
              Provide your clinical history to receive a tailored diagnostic overview and priority consultation slot.
            </p>
            
            <div className="space-y-4 pt-4">
              {["Specialist Case Review", "Predictable Treatment Roadmap", "Direct Clinical Coordination"].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-500" size={20} />
                  <span className="text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-[40px] p-10 lg:p-16 text-slate-900 shadow-2xl relative z-10 min-h-[500px] flex flex-col justify-center">
              {!isFinished ? (
                <div className={`space-y-8 transition-all duration-300 ${isAnimating ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}`}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">Phase 0{currentStep + 1} / 03</span>
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <div key={i} className={`h-1 w-8 rounded-full transition-colors ${i <= currentStep ? 'bg-slate-900' : 'bg-slate-100'}`} />
                      ))}
                    </div>
                  </div>
                  
                  <h3 className="text-3xl font-bold">{steps[currentStep].question}</h3>
                  
                  <div className="grid gap-4">
                    {steps[currentStep].options.map((option, i) => (
                      <button 
                        key={i}
                        onClick={handleNext}
                        className="w-full text-left p-6 rounded-2xl border border-slate-100 hover:border-slate-900 hover:bg-slate-50 transition-all group flex justify-between items-center"
                      >
                        <span className="font-bold text-slate-700">{option}</span>
                        <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-6 py-10 animate-in zoom-in-95 duration-500">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-3xl font-bold">Analysis Submitted</h3>
                  <p className="text-slate-500">Our clinical coordinator will review your data and contact you within 2 business hours.</p>
                  <Button onClick={() => setIsFinished(false)} className="bg-slate-900 rounded-full px-10 h-14">Return to Home</Button>
                </div>
              )}
            </div>
            
            <div className="absolute -inset-4 bg-gradient-to-tr from-slate-800 to-slate-700 rounded-[50px] -z-10 blur-2xl opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmileAssessment;