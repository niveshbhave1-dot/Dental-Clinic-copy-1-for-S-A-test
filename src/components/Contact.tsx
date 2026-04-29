"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess("Appointment request sent! We will call you to confirm.");
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 tracking-tight">Get in <br className="hidden sm:block" /> Touch</h2>
              <p className="text-lg text-slate-600">
                Ready for your transformation? Contact us today to book your consultation or ask any questions.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-slate-900 font-bold">
                  <Phone size={20} />
                  <span>Call Us</span>
                </div>
                <p className="text-slate-600">+91 98765 43210</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-slate-900 font-bold">
                  <Mail size={20} />
                  <span>Email Us</span>
                </div>
                <p className="text-slate-600">care@thedentalstudio.com</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-slate-900 font-bold">
                  <MapPin size={20} />
                  <span>Location</span>
                </div>
                <p className="text-slate-600">Suite 402, Medical Plaza, City Center</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-slate-900 font-bold">
                  <Clock size={20} />
                  <span>Hours</span>
                </div>
                <p className="text-slate-600">Mon - Sat: 10 AM - 8 PM</p>
              </div>
            </div>

            <div className="p-8 bg-emerald-50 rounded-[32px] border border-emerald-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-emerald-500 p-3 rounded-xl">
                  <MessageSquare className="text-white h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-emerald-900">WhatsApp Booking</h3>
              </div>
              <p className="text-emerald-800 mb-6">
                Get an instant response and book your slot via WhatsApp.
              </p>
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-full h-14 text-lg shadow-lg shadow-emerald-100">
                Chat with our Front Desk
              </Button>
            </div>
          </div>

          <div className="bg-slate-50 p-8 lg:p-12 rounded-[40px] border border-slate-100 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Request an Appointment</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Name</label>
                  <Input placeholder="Enter your name" className="bg-white border-slate-200 h-12 rounded-xl focus:ring-slate-900" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Phone Number</label>
                  <Input placeholder="+91 ..." className="bg-white border-slate-200 h-12 rounded-xl focus:ring-slate-900" required />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Preferred Service</label>
                <select className="w-full h-12 rounded-xl border border-slate-200 bg-white px-3 text-slate-600 focus:ring-2 focus:ring-slate-900 outline-none">
                  <option>General Checkup</option>
                  <option>Smile Makeover</option>
                  <option>Dental Implants</option>
                  <option>Invisalign</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Message (Optional)</label>
                <Textarea 
                  placeholder="Tell us about your dental concerns..." 
                  className="bg-white border-slate-200 min-h-[120px] rounded-xl focus:ring-slate-900" 
                />
              </div>

              <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-full h-16 text-lg shadow-xl shadow-slate-200">
                Confirm Request
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;