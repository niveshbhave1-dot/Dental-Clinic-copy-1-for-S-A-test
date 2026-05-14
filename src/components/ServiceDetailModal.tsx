"use client";

import React from 'react';
import { X, CheckCircle2, Smile, Shield, Sparkles, Zap, HeartPulse, Microscope } from 'lucide-react';
import { Service } from '@/services/contentService';
import { Button } from '@/components/ui/button';

const iconMap: Record<string, any> = { Smile, Shield, Sparkles, Zap, HeartPulse, Microscope };

interface ServiceDetailModalProps {
  service: Service;
  onClose: () => void;
}

const ServiceDetailModal = ({ service, onClose }: ServiceDetailModalProps) => {
  const Icon = iconMap[service.icon] || Smile;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[40px] shadow-2xl animate-in zoom-in-95 duration-300">
        <button onClick={onClose} className="absolute top-8 right-8 w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors z-10">
          <X size={24} />
        </button>
        
        <div className="grid lg:grid-cols-2 gap-0">
          <div className="relative h-64 lg:h-auto">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent lg:hidden" />
          </div>
          
          <div className="p-8 lg:p-16 space-y-8">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-xl">
                <Icon size={28} />
              </div>
              <h2 className="text-4xl font-bold text-slate-900">{service.title}</h2>
              <p className="text-lg text-slate-600 leading-relaxed">{service.desc}</p>
            </div>
            
            {service.expectations && service.expectations.length > 0 && (
              <div className="space-y-4">
                <h4 className="font-bold text-slate-900 uppercase tracking-widest text-xs">What to expect</h4>
                <ul className="space-y-3">
                  {service.expectations.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-500">
                      <CheckCircle2 size={18} className="text-emerald-500" />
                      <span className="text-sm font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-4">
              <Button asChild className="w-full bg-slate-900 hover:bg-slate-800 text-white h-16 rounded-2xl font-bold text-lg shadow-xl shadow-slate-200">
                <a href="#contact" onClick={onClose}>Book This Treatment</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailModal;