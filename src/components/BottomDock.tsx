"use client";

import React from 'react';

const BottomDock = () => {
  return (
    <div className="relative h-24 md:h-28 bg-[#FAF9F6] flex items-center justify-end px-6 md:px-10 overflow-hidden">
      {/* Subtle architectural anchor that feels like a footer detail */}
      <div className="absolute bottom-0 right-0 w-32 h-32 md:w-40 md:h-40 bg-slate-900/[0.02] rounded-full translate-x-1/4 translate-y-1/4 border border-slate-900/[0.03]" />
      
      <div className="relative z-10 flex flex-col items-end opacity-10 select-none">
        <span className="text-[7px] md:text-[8px] font-bold text-slate-900 tracking-[0.5em] uppercase mb-1">End of Page</span>
        <div className="w-6 md:w-8 h-[1px] bg-slate-900/40" />
      </div>
    </div>
  );
};

export default BottomDock;