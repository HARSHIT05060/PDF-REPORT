import React, { useState } from 'react';
import { ReportData, reportSchema } from '../../lib/schema';
import { defaultPreset, emptyPreset } from '../../lib/presets';
import { ReportPDFDocument } from '../pdf/ReportPDFDocument';
import { pdf } from '@react-pdf/renderer';
import { FileText, Download, Check, AlertTriangle, RefreshCcw } from 'lucide-react';

interface ExportHeaderProps {
  getCurrentData: () => ReportData;
  onLoadPreset: (data: ReportData) => void;
  lastSavedTime: string | null;
}

export const ExportHeader: React.FC<ExportHeaderProps> = ({
  getCurrentData,
  onLoadPreset,
  lastSavedTime,
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleExport = async () => {
    setIsExporting(true);
    setValidationError(null);

    try {
      const currentData = getCurrentData();

      // Validate schema strictly before compiling
      const parseResult = reportSchema.safeParse(currentData);
      if (!parseResult.success) {
        const firstErr = parseResult.error.errors[0];
        const pathStr = firstErr.path.join('.');
        setValidationError(`Required field missing: ${firstErr.message} (${pathStr})`);
        setIsExporting(false);
        return;
      }

      // Compile PDF blob client-side on-demand
      const blob = await pdf(<ReportPDFDocument data={parseResult.data} />).toBlob();
      const url = URL.createObjectURL(blob);

      // Create download trigger link
      const clientName = parseResult.data.customerName
        ? parseResult.data.customerName.replace(/[^a-zA-Z0-9]/g, '_')
        : 'Client';
      const dateStr = parseResult.data.dateOfReport || 'Date';
      const fileName = `${clientName}_${dateStr}_Report.pdf`;

      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up object URL after brief timeout
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch (e) {
      console.error('PDF synthesis failed', e);
      setValidationError('PDF compilation engine error. Verify image buffers.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <header className="h-[60px] bg-white border-b border-slate-200 px-4 md:px-6 flex items-center justify-between shrink-0 select-none shadow-xs">
      {/* Branding Logo */}
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-blue-50 rounded-lg border border-blue-100 text-blue-600">
          <FileText size={20} />
        </div>
        <div>
          <h1 className="text-sm font-sans font-bold text-slate-900 tracking-wide flex items-center space-x-2">
            <span>PDF Report Builder</span>
            <span className="text-[10px] bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded font-semibold normal-case">
              Industrial Workspace
            </span>
          </h1>
          <p className="text-[10px] text-slate-500 truncate max-w-[200px] md:max-w-xs">
            Vibration Diagnostic Studies Compiler
          </p>
        </div>
      </div>

      {/* Center Controls & Auto-Save Indication */}
      <div className="hidden md:flex items-center space-x-4 text-xs">
        {lastSavedTime ? (
          <div className="flex items-center space-x-1 text-slate-500">
            <Check size={12} className="text-emerald-600" />
            <span className="text-[11px]">Draft auto-saved at {lastSavedTime}</span>
          </div>
        ) : (
          <span className="text-[11px] text-slate-400 italic">
            Editing local workspace configuration
          </span>
        )}

        <div className="h-4 w-px bg-slate-200"></div>

        {/* Preset Triggers */}
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => onLoadPreset(defaultPreset)}
            className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold border border-slate-200 transition-colors flex items-center space-x-1"
            title="Populates required fields instantly with full sample parameters"
          >
            <span>Load Mock Sample</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (confirm('Clear all fields to reset blank template state?')) {
                onLoadPreset(emptyPreset);
              }
            }}
            className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
            title="Reset blank template"
          >
            <RefreshCcw size={14} />
          </button>
        </div>
      </div>

      {/* Primary Action Button Bar */}
      <div className="flex items-center space-x-3">
        {validationError && (
          <div className="hidden lg:flex items-center space-x-1 bg-red-50 border border-red-100 text-red-600 px-3 py-1.5 rounded-lg text-[11px] max-w-xs truncate animate-pulse font-medium">
            <AlertTriangle size={12} className="shrink-0" />
            <span className="truncate">{validationError}</span>
          </div>
        )}

        <button
          type="button"
          disabled={isExporting}
          onClick={handleExport}
          className={`h-9 px-4 rounded-lg font-sans font-semibold text-xs flex items-center space-x-2 transition-all ${
            isExporting
              ? 'bg-blue-300 text-white cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow'
          }`}
        >
          {isExporting ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Compiling PDF...</span>
            </>
          ) : (
            <>
              <Download size={15} />
              <span>Export PDF</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
