"use client";

import React from 'react';

const BottomDock = () => {
  return (
    <div className="relative h-[100px] md:h-[120px] bg-[#FAF9F6] flex items-center justify-end px-6 md:px-10 overflow-hidden border-t border-slate-200/60">
      {/* Minimal architectural anchor for the FAB landing */}
      <div className="absolute bottom-0 right-0 w-32 h-32 md:w-40 md:h-40 bg-slate-900/[0.03] rounded-full translate-x-1/4 translate-y-1/4 border border-slate-900/5" />
      
      <div className="relative z-10 flex flex-col items-end opacity-20 select-none">
        <span className="text-[8px] md:text-[9px] font-bold text-slate-900 tracking-[0.4em] uppercase mb-1">Secure Channel</span>
        <div className="w-8 md:w-10 h-[1px] bg-slate-900/30" />
      </div>
    </div>
  );
};

export default BottomDock;