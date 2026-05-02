"use client";

import React from 'react';

const BottomDock = () => {
  return (
    <div className="relative bg-slate-950 py-12 overflow-hidden border-t border-white/5">
      {/* Ambient glow specifically positioned for the FAB landing */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-[10px] font-bold text-blue-500 tracking-[0.4em] uppercase mb-2">Status</span>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-400 text-xs font-medium">Consultants available for immediate chat</span>
          </div>
        </div>

        <div className="hidden lg:block text-right mr-32">
          <p className="text-white/10 text-4xl font-serif italic select-none">Your journey starts here.</p>
        </div>
      </div>
    </div>
  );
};

export default BottomDock;