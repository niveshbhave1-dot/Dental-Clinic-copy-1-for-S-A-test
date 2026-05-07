"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [values, setValues] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    return values.name.trim() !== '' && values.phone.trim() !== '' && values.service.trim() !== '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      showError('Please fill all required fields');
      return;
    }
    showSuccess('Appointment request sent! We will call you to confirm.');
    // Reset form (optional)
    setValues({ name: '', phone: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left column unchanged */}
          <div className="space-y-10 lg:space-y-12 lg:sticky lg:top-32">
            {/* ... existing left column content ... */}
          </div>

          {/* Right Column: The Form */}
          <div className="relative mt-8 lg:mt-0">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-slate-100 rounded-full blur-3xl opacity-50 -z-10" />
            <div className="bg-slate-50 rounded-[32px] lg:rounded-[40px] p-6 sm:p-8 lg:p-12 border border-slate-100 shadow-sm">
              <div className="mb-10">
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">Request an Appointment</h3>
                <p className="text-slate-500 text-sm">We'll get back to you within 2 hours during business hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Full Name</label>
                    <Input
                      name="name"
                      placeholder="John Doe"
                      value={values.name}
                      onChange={handleChange}
                      className="bg-white border-slate-200 h-14 rounded-xl focus:ring-slate-900 text-base px-5"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Phone Number</label>
                    <Input
                      name="phone"
                      placeholder="+91 ..."
                      value={values.phone}
                      onChange={handleChange}
                      className="bg-white border-slate-200 h-14 rounded-xl focus:ring-slate-900 text-base px-5"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Preferred Service</label>
                  <div className="relative">
                    <select
                      name="service"
                      value={values.service}
                      onChange={handleChange}
                      className="w-full h-14 rounded-xl border border-slate-200 bg-white px-5 text-base text-slate-600 focus:ring-2 focus:ring-slate-900 outline-none appearance-none cursor-pointer"
                      required
                    >
                      <option value="">Select a service</option>
                      <option>General Checkup</option>
                      <option>Smile Makeover</option>
                      <option>Dental Implants</option>
                      <option>Invisalign</option>
                      <option>Other</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ArrowRight size={16} className="rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Message (Optional)</label>
                  <Textarea
                    name="message"
                    placeholder="Tell us about your dental concerns..."
                    value={values.message}
                    onChange={handleChange}
                    className="bg-white border-slate-200 min-h-[120px] rounded-xl focus:ring-slate-900 text-base p-5"
                  />
                </div>

                <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl h-16 text-lg font-bold transition-all hover:scale-[1.01] active:scale-95 group">
                  Confirm Request
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;