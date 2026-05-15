"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, ArrowRight, Sparkles, Wand2, User, Phone } from 'lucide-react';
import { showSuccess } from '@/utils/toast';
import { contentService, AssessmentStep, AssessmentSuccessContent } from '@/services/contentService';

const SmileAssessment = () => {
  const [steps, setSteps] = useState<AssessmentStep[]>([]);
  const [successContent, setSuccessContent] = useState<AssessmentSuccessContent | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [answers, setAnswers] = useState<{ question: string; answer: string }[]>([]);
  const [contact, setContact] = useState({ name: '', phone: '' });

  useEffect(() => {
    setSteps(contentService.getAssessment());
    setSuccessContent(contentService.getAssessmentSuccess());
  }, []);

  const handleNext = (option: string) => {
    const newAnswers = [...answers, { question: steps[currentStep].question, answer: option }];
    setAnswers(newAnswers);
    
    setIsAnimating(true);
    setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setShowContactForm(true);
      }
      setIsAnimating(false);
    }, 300);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contentService.addDiscoveryLead(contact, answers);
    setIsFinished(true);
    showSuccess("Discovery complete! We'll be in touch.");
  };

  const handleReset = () => {
    setIsFinished(false);
    setShowContactForm(false);
    setCurrentStep(0);
    setAnswers([]);
    setContact({ name: '', phone: '' });
  };

  if (steps.length === 0 || !successContent) return null;

  return (
    <section id="discovery" className="py-24 md:py-32 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-amber-400 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-sm">
              <Wand2 size={14} />
              <span>Interactive Discovery</span>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1] tracking-tight">
                <span className="block">Your Future.</span>
                <span className="block text-slate-500 italic font-serif">Smile Visualized.</span>
              </h2>
              <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
                Take a moment to define your goals. Our specialists use these insights to craft a treatment plan as unique as your signature.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white/[0.03] backdrop-blur-2xl rounded-[60px] border border-white/10 p-8 lg:p-16 shadow-2xl relative z-10 min-h-[600px] flex flex-col">
              {!isFinished ? (
                <div className={`flex-1 flex flex-col transition-all duration-500 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                  {!showContactForm ? (
                    <>
                      <div className="flex justify-between items-center mb-12">
                        <div className="space-y-1">
                          <p className="text-[10px] font-bold text-slate-500 tracking-[0.3em] uppercase">Step 0{currentStep + 1}</p>
                          <div className="flex gap-1.5">
                            {steps.map((_, i) => (
                              <div key={i} className={`h-1 w-10 rounded-full transition-all duration-500 ${i <= currentStep ? 'bg-amber-400' : 'bg-white/10'}`} />
                            ))}
                            <div className="h-1 w-10 rounded-full bg-white/10" />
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
                            onClick={() => handleNext(option)}
                            className="w-full text-left p-6 rounded-[24px] bg-white/5 border border-white/5 hover:border-amber-400/50 hover:bg-white/10 transition-all group flex justify-between items-center"
                          >
                            <span className="font-medium text-slate-300 group-hover:text-white transition-colors">{option}</span>
                            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-slate-950 transition-all">
                              <ArrowRight size={16} />
                            </div>
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="flex-1 flex flex-col">
                      <div className="mb-12">
                        <p className="text-[10px] font-bold text-slate-500 tracking-[0.3em] uppercase mb-1">Final Step</p>
                        <h3 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                          Where should we send your results?
                        </h3>
                      </div>
                      
                      <form onSubmit={handleContactSubmit} className="space-y-6 mt-auto">
                        <div className="space-y-4">
                          <div className="relative">
                            <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <Input 
                              placeholder="Your Name" 
                              value={contact.name}
                              onChange={(e) => setContact({...contact, name: e.target.value})}
                              className="bg-white/5 border-white/10 h-16 rounded-2xl pl-14 text-white focus:bg-white/10 focus:border-amber-400/50 transition-all"
                              required
                            />
                          </div>
                          <div className="relative">
                            <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <Input 
                              placeholder="Phone Number" 
                              value={contact.phone}
                              onChange={(e) => setContact({...contact, phone: e.target.value})}
                              className="bg-white/5 border-white/10 h-16 rounded-2xl pl-14 text-white focus:bg-white/10 focus:border-amber-400/50 transition-all"
                              required
                            />
                          </div>
                        </div>
                        <Button type="submit" className="w-full bg-amber-400 text-slate-950 hover:bg-amber-300 h-16 rounded-2xl font-bold text-lg shadow-xl shadow-amber-400/10">
                          Get My Smile Plan
                          <ArrowRight className="ml-2" size={20} />
                        </Button>
                      </form>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 py-10 animate-in zoom-in-95 duration-700">
                  <div className="w-24 h-24 bg-emerald-500 text-white rounded-full flex items-center justify-center relative z-10 shadow-2xl shadow-emerald-500/20">
                    <CheckCircle2 size={48} />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-4xl font-bold text-white">{successContent.title}</h3>
                    <p className="text-slate-400 max-w-xs mx-auto leading-relaxed">
                      {successContent.description}
                    </p>
                  </div>
                  <Button onClick={handleReset} className="bg-white text-slate-950 hover:bg-slate-200 rounded-full px-12 h-16 text-lg font-bold">
                    {successContent.buttonText}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmileAssessment;