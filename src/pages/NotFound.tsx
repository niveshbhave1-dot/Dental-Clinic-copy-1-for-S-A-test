"use client";

import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, Sparkles, Stethoscope, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex items-center justify-center px-6 py-32">
        <div className="max-w-2xl w-full text-center space-y-12">
          <div className="relative inline-block">
            <div className="absolute -top-10 -right-10 animate-pulse">
              <Sparkles className="text-amber-400 h-12 w-12" />
            </div>
            <h1 className="text-[120px] sm:text-[180px] font-bold text-slate-900 leading-none tracking-tighter opacity-5">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 bg-white rounded-full shadow-2xl flex items-center justify-center border border-slate-100">
                <Stethoscope className="text-slate-900 h-10 w-10" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
              Page Not. <br />
              <span className="text-slate-400 italic font-serif font-light">Found.</span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed max-w-md mx-auto">
              The path you're looking for seems to have vanished. Let's get you back to the studio.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-10 h-16 text-sm font-bold tracking-widest uppercase shadow-xl shadow-slate-200 transition-all group">
              <Link to="/" className="flex items-center gap-3">
                <Home size={18} />
                Return Home
              </Link>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="rounded-full h-16 px-10 border-slate-200 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-50 transition-all">
              <Link to="/portfolio" className="flex items-center gap-3">
                View Portfolio
              </Link>
            </Button>
          </div>

          <div className="pt-12 border-t border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">
              Error Code: DS-404-LOST
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;