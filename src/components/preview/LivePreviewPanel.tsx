import React from 'react';
import { ReportData } from '../../lib/schema';
import { PreviewCoverPage } from './PreviewCoverPage';
import { PreviewSiteInfo } from './PreviewSiteInfo';
import { PageBreak } from './PageBreak';
import { Eye } from 'lucide-react';

interface LivePreviewPanelProps {
  data: ReportData;
}

export const LivePreviewPanel: React.FC<LivePreviewPanelProps> = ({ data }) => {
  const totalPages = 2;

  return (
    <div className="w-full bg-slate-200 overflow-y-auto p-6 md:p-10 flex flex-col items-center h-[calc(100vh-60px)] custom-scrollbar select-none">
      {/* Sticky Desktop Tools Ribbon */}
      <div className="w-full max-w-[816px] mb-6 flex items-center justify-between text-slate-600 text-xs shrink-0 bg-white px-4 py-2.5 rounded-xl border border-slate-300 shadow-sm">
        <div className="flex items-center space-x-2">
          <Eye size={14} className="text-blue-600" />
          <span className="font-sans text-slate-900 font-bold">
            Live Visual Desk Canvas
          </span>
          <span className="text-slate-300">|</span>
          <span className="text-[11px] text-slate-500 italic normal-case">
            Instant Document Workspace Output
          </span>
        </div>
        <div className="font-mono text-[11px] bg-slate-50 px-2.5 py-0.5 rounded-md text-slate-600 border border-slate-200">
          Total Generated Sheets: <strong className="text-blue-600 font-bold">{totalPages}</strong>
        </div>
      </div>

      {/* Pages Container Canvas */}
      <div className="w-full max-w-[816px] space-y-0 transition-opacity duration-150">
        {/* Page 1: Cover Page */}
        <PreviewCoverPage data={data} totalPages={totalPages} />

        {/* Page Break to Page 2 */}
        <PageBreak pageNumber={2} />

        {/* Page 2: Site Information */}
        <PreviewSiteInfo data={data} totalPages={totalPages} />
      </div>

      {/* Desk Canvas Ending Divider */}
      <div className="mt-12 text-center text-slate-400 text-xs font-sans pb-8">
        --- End of Rendered Workspace Output ---
      </div>
    </div>
  );
};
