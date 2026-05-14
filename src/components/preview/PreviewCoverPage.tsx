import React from 'react';
import { ReportData } from '../../lib/schema';

interface PreviewCoverPageProps {
  data: ReportData;
  totalPages: number;
}

export const PreviewCoverPage: React.FC<PreviewCoverPageProps> = ({
  data,
  totalPages,
}) => {
  const formatDate = (dStr?: string, fallback = '24.04.2026') => {
    if (!dStr) return fallback;
    const parts = dStr.split('-');
    if (parts.length === 3) return `${parts[2]}.${parts[1]}.${parts[0]}`;
    return dStr;
  };

  const displayTotal = totalPages;

  return (
    <div className="w-full bg-white text-slate-900 p-10 min-h-[792px] flex flex-col justify-between relative shadow-paper rounded-lg box-border font-sans select-text transition-all border border-slate-200/60">
      {/* Top Premium Gradient Decorator Bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-blue-500 to-amber-500 rounded-t-lg"></div>

      {/* Main Header Area with Premium Highlights */}
      <div className="pt-6 text-center space-y-3">
        <div>
          <span className="inline-block bg-amber-300/90 font-extrabold text-xl md:text-2xl text-slate-900 px-5 py-2 rounded-md shadow-xs border border-amber-400/60 tracking-tight">
            {data.mainTitle || 'Predictive Maintenance Report'}
          </span>
        </div>
        <div>
          <span className="inline-block bg-amber-200/80 font-bold text-sm md:text-base text-slate-800 px-4 py-1 rounded border border-amber-300/50">
            {data.subTitle || 'Vibration Analysis Diagnostic Studies'}
          </span>
        </div>
      </div>

      {/* Table 1: Customer Parameters Matrix (Premium Modern UI Table) */}
      <div className="mt-8 border border-slate-200 rounded-xl overflow-hidden shadow-xs text-xs text-slate-800 bg-white">
        <div className="grid grid-cols-2 border-b border-slate-200 items-center">
          <div className="bg-slate-50/80 font-bold p-3 px-4 text-left border-r border-slate-200 text-slate-600 uppercase tracking-wider text-[11px]">
            Customer Name
          </div>
          <div className="p-3 px-4 text-left font-bold text-slate-900 text-xs">
            {data.customerName || 'M/S. Supreme Nonwoven Ind Pvt Ltd'}
          </div>
        </div>

        <div className="grid grid-cols-2 border-b border-slate-200 items-center">
          <div className="bg-slate-50/80 font-bold p-3 px-4 text-left border-r border-slate-200 text-slate-600 uppercase tracking-wider text-[11px]">
            Plant / Area Designation
          </div>
          <div className="p-3 px-4 text-left font-bold text-slate-900 text-xs text-blue-600">
            {data.plantArea || 'BHILAD PLANT'}
          </div>
        </div>

        <div className="grid grid-cols-2 border-b border-slate-200 items-center">
          <div className="bg-slate-50/80 font-bold p-3 px-4 text-left border-r border-slate-200 text-slate-600 uppercase tracking-wider text-[11px]">
            Date of Field Visit
          </div>
          <div className="p-3 px-4 text-left font-semibold text-slate-800 font-mono text-xs">
            {formatDate(data.dateOfVisit, '24.04.2026')}
          </div>
        </div>

        <div className="grid grid-cols-2 items-center">
          <div className="bg-slate-50/80 font-bold p-3 px-4 text-left border-r border-slate-200 text-slate-600 uppercase tracking-wider text-[11px]">
            Date of Report Synthesis
          </div>
          <div className="p-3 px-4 text-left font-semibold text-slate-800 font-mono text-xs">
            {formatDate(data.dateOfReport, '25.04.2026')}
          </div>
        </div>
      </div>

      {/* Cover Image Block */}
      <div className="my-6 flex flex-col items-center justify-center">
        {data.coverImage ? (
          <img
            src={data.coverImage}
            alt="Report Cover Photography"
            className="w-full max-w-lg max-h-[240px] object-contain rounded-xl border border-slate-200 p-1 shadow-xs bg-slate-50/50"
          />
        ) : (
          <div className="w-full max-w-lg h-44 bg-slate-50 border border-dashed border-slate-300 rounded-xl flex items-center justify-center text-slate-400 italic text-xs">
            [ Premium Cover Asset / Area Overview Render Target ]
          </div>
        )}
      </div>

      {/* Table 2: Dual Contact & Service Company Matrix */}
      <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs text-xs bg-white">
        <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50/80 font-bold text-center text-slate-600 uppercase tracking-wider text-[11px]">
          <div className="p-2.5 border-r border-slate-200">Authorized Customer Anchor</div>
          <div className="p-2.5">Diagnostic Engineering Body</div>
        </div>

        <div className="grid grid-cols-2 text-center items-stretch divide-x divide-slate-200">
          {/* Left Cell: Client Info */}
          <div className="p-4 flex flex-col justify-center items-center leading-relaxed">
            <span className="font-bold text-slate-900 text-xs">
              {data.customerName || 'M/S. Supreme Nonwoven Ind Pvt Ltd'}
            </span>
            <span className="mt-1 text-slate-500 text-[11px]">
              {[
                data.customerAddress1 || 'Plot no. 17,18, 22 to 45',
                data.customerAddress2 || 'Survey no. 46/2, NH 48,Bhilad',
                data.customerCityPin || 'Valsad- 396195',
              ]
                .filter(Boolean)
                .join(', ')}
            </span>
          </div>

          {/* Right Cell: Service Provider Info */}
          <div className="p-4 flex flex-col justify-center items-center leading-relaxed">
            <span className="font-bold text-slate-900 text-xs text-blue-600">
              {data.companyName || 'M/S. Utility Group'}
            </span>
            <span className="mt-1 text-slate-500 text-[11px]">
              {[
                data.companyAddress1 || '206, Hakimji Business Centre Opposite Ashopalav Hotel',
                data.companyAddress2 || 'GIDC Vapi',
                data.companyCityPin || 'Pin - 396195, Gujarat',
              ]
                .filter(Boolean)
                .join(', ')}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Collected By Metadata Block */}
      <div className="bg-slate-50/80 border border-slate-100 rounded-xl p-3 text-center font-sans text-xs space-y-1 text-slate-700 mt-6 shadow-2xs">
        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Field Assessment Conductor</p>
        <p className="font-extrabold text-slate-900 text-xs">{data.collectedByName || 'Babu Paikaray'}</p>
        <div className="text-slate-500 text-[11px] pt-0.5 flex items-center justify-center space-x-3">
          <span><strong className="text-slate-700 font-semibold">Email:</strong> {data.collectorEmail || 'services@utilitygroup.co.in'}</span>
          <span className="text-slate-300">•</span>
          <span><strong className="text-slate-700 font-semibold">Mobile:</strong> {data.collectorMobile || '+9196646 56171'}</span>
        </div>
      </div>

      {/* Page Footer Number */}
      <div className="absolute bottom-4 right-8 font-semibold text-[11px] text-slate-400 font-mono">
        Sheet 1 of {displayTotal}
      </div>
    </div>
  );
};
