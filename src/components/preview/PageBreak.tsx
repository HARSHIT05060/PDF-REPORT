import React from 'react';

interface PageBreakProps {
  pageNumber: number;
}

export const PageBreak: React.FC<PageBreakProps> = ({ pageNumber }) => {
  return (
    <div className="relative my-8 select-none">
      <div className="absolute inset-0 flex items-center" aria-hidden="true">
        <div className="w-full border-t border-dashed border-slate-400"></div>
      </div>
      <div className="relative flex justify-center">
        <span className="bg-white px-3 py-1 text-[10px] font-sans font-semibold uppercase tracking-wider text-slate-500 rounded-full border border-slate-300 shadow-xs">
          Page Break • Next Sheet: Page {pageNumber.toString().padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};
