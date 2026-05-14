'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { reportSchema, ReportData } from '../lib/schema';
import { defaultPreset } from '../lib/presets';
import { useReportStore } from '../hooks/useReportStore';
import { ExportHeader } from '../components/layout/ExportHeader';
import { FormSidebar } from '../components/form/FormSidebar';
import { LivePreviewPanel } from '../components/preview/LivePreviewPanel';
import { Layers, Eye } from 'lucide-react';

export default function WorkspacePage() {
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form');
  
  // Custom Draggable Split Screen State
  const [sidebarPct, setSidebarPct] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const {
    register,
    control,
    watch,
    setValue,
    getValues,
    reset,
    formState: { errors },
  } = useForm<ReportData>({
    resolver: zodResolver(reportSchema),
    defaultValues: defaultPreset,
    mode: 'onBlur',
  });

  const { lastSavedTime, loadDraft } = useReportStore(() => getValues());

  // Check for saved draft on mount
  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      reset(draft);
    }
  }, []);

  const handleLoadPreset = (presetData: ReportData) => {
    reset(presetData);
  };

  // Dragging event loop registration
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Calculate split allocation proportional to full browser window bounds
      const pct = (e.clientX / window.innerWidth) * 100;
      // Impose responsive multi-column bounds to protect view readability
      if (pct >= 28 && pct <= 72) {
        setSidebarPct(pct);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  // Watch all active form values for real-time paper desk generation
  const currentData = watch();

  return (
    <div className={`flex flex-col h-screen w-screen overflow-hidden bg-slate-100 font-sans select-none ${isDragging ? 'cursor-col-resize' : ''}`}>
      {/* Primary Navigation Toolbar */}
      <ExportHeader
        getCurrentData={() => getValues()}
        onLoadPreset={handleLoadPreset}
        lastSavedTime={lastSavedTime}
      />

      {/* Narrow Screen Switcher Tabs */}
      <div className="flex lg:hidden border-b border-slate-200 bg-white shrink-0">
        <button
          type="button"
          onClick={() => setActiveTab('form')}
          className={`flex-1 py-3 text-xs font-sans flex items-center justify-center space-x-2 border-b-2 transition-all ${
            activeTab === 'form'
              ? 'border-blue-600 text-blue-600 bg-blue-50/50 font-bold'
              : 'border-transparent text-slate-400 hover:text-slate-600 font-medium'
          }`}
        >
          <Layers size={14} />
          <span>Input Form Panels</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-3 text-xs font-sans flex items-center justify-center space-x-2 border-b-2 transition-all ${
            activeTab === 'preview'
              ? 'border-blue-600 text-blue-600 bg-blue-50/50 font-bold'
              : 'border-transparent text-slate-400 hover:text-slate-600 font-medium'
          }`}
        >
          <Eye size={14} />
          <span>Live Visual Desk</span>
        </button>
      </div>

      {/* Split-Screen Interactive Draggable Workspace Container */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Left Side: Form Sidebar Matrix */}
        <div
          style={{ width: `${sidebarPct}%` }}
          className={`w-full h-full shrink-0 absolute lg:relative inset-0 z-10 transition-transform duration-200 lg:transition-none max-lg:!w-full ${
            activeTab === 'form' ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <FormSidebar
            register={register}
            errors={errors}
            control={control}
            setValue={setValue}
            watch={watch}
          />
        </div>

        {/* Central Interactive Column Resizer / Divider Handle */}
        <div
          role="separator"
          aria-orientation="vertical"
          tabIndex={0}
          className="hidden lg:flex items-center justify-center w-3 bg-white border-l border-r border-slate-200 hover:bg-blue-50 hover:border-blue-300 cursor-col-resize relative group transition-all select-none z-30 shrink-0 shadow-2xs"
          onMouseDown={handleMouseDown}
          title="Drag left or right to customize screen partition ratios"
        >
          {/* Inner gripping handle indicator */}
          <div 
            className={`w-1 h-12 rounded-full transition-colors ${
              isDragging ? 'bg-blue-600' : 'bg-slate-300 group-hover:bg-blue-500'
            }`} 
          />

          {/* Absolute target projection accent line */}
          {isDragging && (
            <div className="absolute inset-y-0 w-0.5 bg-blue-600 z-50 pointer-events-none shadow-glow" />
          )}
        </div>

        {/* Right Side: Live HTML Paper Desk Canvas */}
        <div
          style={{ width: `${100 - sidebarPct}%` }}
          className={`w-full h-full absolute lg:relative inset-0 z-20 lg:z-10 transition-transform duration-200 lg:transition-none max-lg:!w-full ${
            activeTab === 'preview' ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
          }`}
        >
          <LivePreviewPanel data={currentData as ReportData} />
        </div>
      </main>
    </div>
  );
}
