"use client";

import React from 'react';

const BottomDock = () => {
  return (
    <div className="relative h-32 bg-[#FAF9F6] flex items-center justify-end px-8 overflow-hidden border-t border-slate-100">
      {/* The "Landing Pad" visual - a subtle architectural anchor */}
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-slate-900/[0.02] rounded-full translate-x-1/4 translate-y-1/4 border border-slate-900/5" />
      
      <div className="relative z-10 flex flex-col items-end opacity-30 select-none">
        <span className="text-[9px] font-bold text-slate-900 tracking-[0.5em] uppercase mb-1">Direct Line</span>
        <div className="w-12 h-[1px] bg-slate-900/20" />
      </div>
    </div>
  );
};

export default BottomDock;