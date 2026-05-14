import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface SectionCardProps {
  number: string;
  title: string;
  summary: string;
  defaultExpanded?: boolean;
  children: React.ReactNode;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  number,
  title,
  summary,
  defaultExpanded = false,
  children,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-xl overflow-hidden transition-all duration-200">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-5 py-4 bg-slate-50 flex items-center justify-between text-left transition-colors hover:bg-slate-100/80"
      >
        <div className="flex items-center space-x-3 overflow-hidden">
          <span className="text-blue-600 font-mono font-bold text-sm bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
            {number}
          </span>
          <div className="truncate">
            <h3 className="text-slate-900 font-sans font-semibold text-sm truncate">
              {title}
            </h3>
            {!isExpanded && summary && (
              <p className="text-xs text-slate-500 truncate mt-0.5">{summary}</p>
            )}
          </div>
        </div>
        <div className="text-slate-400 ml-2 shrink-0">
          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {isExpanded && (
        <div className="p-6 border-t border-slate-200 space-y-5 animate-fadeIn">
          {children}
        </div>
      )}
    </div>
  );
};
