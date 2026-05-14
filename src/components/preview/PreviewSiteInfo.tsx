import React from 'react';
import { ReportData } from '../../lib/schema';

interface PreviewSiteInfoProps {
  data: ReportData;
  totalPages: number;
}

export const PreviewSiteInfo: React.FC<PreviewSiteInfoProps> = ({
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

      {/* Centered Premium Title Header */}
      <div className="text-center pt-4">
        <span className="inline-block bg-amber-300/90 font-extrabold text-lg md:text-xl text-slate-900 px-5 py-2 rounded-md shadow-xs border border-amber-400/60 tracking-tight">
          Vibration Analysis Site Information
        </span>
      </div>

      {/* Table 1: Site Parameters Matrix (Modernized Premium UI Grid) */}
      <div className="mt-8 border border-slate-200 rounded-xl overflow-hidden shadow-xs text-xs text-slate-800 bg-white">
        <div className="grid grid-cols-4 border-b border-slate-200 items-center">
          <div className="bg-slate-50/80 font-bold p-3 px-4 border-r border-slate-200 flex items-center col-span-1 text-slate-600 uppercase tracking-wider text-[11px]">
            Customer Anchor
          </div>
          <div className="p-3 px-4 flex items-center col-span-3 font-bold text-slate-900 text-xs">
            {data.siteCustomer || 'M/S. Supreme Nonwoven Ind Pvt Ltd'}
          </div>
        </div>

        <div className="grid grid-cols-4 border-b border-slate-200 items-center">
          <div className="bg-slate-50/80 font-bold p-3 px-4 border-r border-slate-200 flex items-center col-span-1 text-slate-600 uppercase tracking-wider text-[11px]">
            Address Location
          </div>
          <div className="p-3 px-4 flex items-center col-span-3 text-slate-700 leading-relaxed font-medium">
            {[data.siteAddress1, data.siteAddress2, data.siteCityPin]
              .filter(Boolean)
              .join(', ') ||
              'Plot no. 17,18, 22 to 45, Survey no. 46/2, NH 48,Bhilad, Valsad- 396195'}
          </div>
        </div>

        <div className="grid grid-cols-4 border-b border-slate-200 items-center">
          <div className="bg-slate-50/80 font-bold p-3 px-4 border-r border-slate-200 flex items-center col-span-1 text-slate-600 uppercase tracking-wider text-[11px]">
            Contact Authority
          </div>
          <div className="p-3 px-4 flex items-center col-span-3 font-semibold text-slate-900">
            {data.contactPerson || 'Mr. Mahendra Dhodi'}
          </div>
        </div>

        <div className="grid grid-cols-4 border-b border-slate-200 items-center">
          <div className="bg-slate-50/80 font-bold p-3 px-4 border-r border-slate-200 flex items-center col-span-1 text-slate-600 uppercase tracking-wider text-[11px]">
            Direct Phone
          </div>
          <div className="p-3 px-4 flex items-center col-span-3 font-semibold text-slate-800 font-mono">
            {data.contactPhone || '+91 9909963022'}
          </div>
        </div>

        <div className="grid grid-cols-4 border-b border-slate-200 items-center">
          <div className="bg-slate-50/80 font-bold p-3 px-4 border-r border-slate-200 flex items-center col-span-1 text-slate-600 uppercase tracking-wider text-[11px]">
            Electronic Mail
          </div>
          <div className="p-3 px-4 flex items-center col-span-3 font-semibold text-blue-600">
            {data.contactEmail || 'mahendra.dhodi@supremegroup.co.in'}
          </div>
        </div>

        <div className="grid grid-cols-4 items-center">
          <div className="bg-slate-50/80 font-bold p-3 px-4 border-r border-slate-200 flex items-center col-span-1 text-slate-600 uppercase tracking-wider text-[11px]">
            Date Of Visit
          </div>
          <div className="p-3 px-4 flex items-center col-span-3 font-bold text-slate-800 font-mono text-xs">
            {formatDate(data.dateOfVisit, '24.04.2026')}
          </div>
        </div>
      </div>

      {/* Centered Index Header */}
      <div className="text-center mt-8">
        <span className="inline-block bg-amber-200/80 font-bold text-xs uppercase tracking-wider text-slate-800 px-4 py-1 rounded border border-amber-300/50">
          Document Structure Outline
        </span>
      </div>

      {/* Table 2: Index Matrix (Optimized Scope) */}
      <div className="mt-3 border border-slate-200 rounded-xl overflow-hidden shadow-xs text-xs bg-white text-center">
        <div className="grid grid-cols-12 border-b border-slate-200 bg-slate-50/80 font-bold text-slate-600 uppercase tracking-wider text-[11px]">
          <div className="p-2.5 border-r border-slate-200 col-span-2">Sr No.</div>
          <div className="p-2.5 border-r border-slate-200 col-span-7 text-left px-4">Section Description</div>
          <div className="p-2.5 col-span-3">Assigned Sheet</div>
        </div>

        <div className="grid grid-cols-12 border-b border-slate-100 items-center hover:bg-slate-50/30 transition-colors">
          <div className="p-3 border-r border-slate-200 col-span-2 font-semibold text-slate-500">I.</div>
          <div className="p-3 border-r border-slate-200 col-span-7 text-left px-4 font-bold text-slate-900">
            Primary Document Profile & Executive Overview
          </div>
          <div className="p-3 col-span-3 font-mono font-bold text-blue-600">Sheet 01</div>
        </div>

        <div className="grid grid-cols-12 items-center hover:bg-slate-50/30 transition-colors">
          <div className="p-3 border-r border-slate-200 col-span-2 font-semibold text-slate-500">II.</div>
          <div className="p-3 border-r border-slate-200 col-span-7 text-left px-4 font-bold text-slate-900">
            Site Parameters & Core Telemetry Protocols
          </div>
          <div className="p-3 col-span-3 font-mono font-bold text-blue-600">Sheet 02</div>
        </div>
      </div>

      {/* Analyst & Metadata Section */}
      <div className="mt-8 grid grid-cols-2 gap-6 pt-6 border-t border-slate-200/80 text-xs">
        {/* Left Col: Vibration Analyst */}
        <div className="space-y-2.5 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
          <div>
            <span className="inline-block bg-blue-50 font-bold text-blue-700 px-2.5 py-0.5 rounded border border-blue-100 text-[11px] uppercase tracking-wider">
              Vibration Analyst Body
            </span>
          </div>
          <p className="font-bold text-slate-900 uppercase tracking-wide text-xs">
            {data.analystCertLabel || 'CATEGORY II - VIBRATION INSTITUTE USA'}
          </p>
          <div className="space-y-1 text-slate-600 font-medium">
            <p>
              <strong className="text-slate-900">{data.analyst1Name || 'Pawan Gupta'}</strong> • {data.analyst1Phone || '+91 9033174194'}
            </p>
            {data.analyst2Name && (
              <p>
                <strong className="text-slate-900">{data.analyst2Name}</strong> • {data.analyst2Phone || '+91 7904549064'}
              </p>
            )}
          </div>
          <p className="text-slate-500 text-[11px] pt-1 border-t border-slate-200/60">
            <strong className="text-slate-700 font-semibold">Support Email:</strong> {data.analystEmail || 'services@utilitygroup.co.in'}
            <br />
            <strong className="text-slate-700 font-semibold">Web Portal:</strong> {data.analystWebsite || 'www.utilitygroup.co.in'}
          </p>
        </div>

        {/* Right Col: Sensor Info */}
        <div className="space-y-2.5 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
          <div>
            <span className="inline-block bg-amber-50 font-bold text-amber-700 px-2.5 py-0.5 rounded border border-amber-100 text-[11px] uppercase tracking-wider">
              Telemetry Hardware Used
            </span>
          </div>
          <p className="text-slate-600 leading-relaxed font-medium">
            {data.sensorNotes ||
              'The following standard calibrated instrument sets were deployed to capture raw shaft frequency domains.'}
          </p>
          <div className="pt-1 space-y-1 text-slate-800">
            <p className="flex justify-between border-b border-slate-200/40 pb-1">
              <span className="text-slate-500">Transducer Class:</span>
              <strong className="text-slate-900 font-semibold">{data.sensorType || 'Accelerometer'}</strong>
            </p>
            <p className="flex justify-between border-b border-slate-200/40 pb-1">
              <span className="text-slate-500">Sensitivity Calibration:</span>
              <strong className="text-slate-900 font-mono">{data.sensorSensitivity || 100} mV/g</strong>
            </p>
            <p className="flex justify-between">
              <span className="text-slate-500">Unit Serial String:</span>
              <strong className="text-slate-900 font-mono">{data.sensorSerialNumber || '25291564'}</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Page Footer Number */}
      <div className="absolute bottom-4 right-8 font-semibold text-[11px] text-slate-400 font-mono">
        Sheet 2 of {displayTotal}
      </div>
    </div>
  );
};
