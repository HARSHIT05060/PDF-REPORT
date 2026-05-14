import React from 'react';
import { UseFormRegister, FieldErrors, Control, UseFormSetValue } from 'react-hook-form';
import { ReportData } from '../../lib/schema';
import { CoverPageSection } from './CoverPageSection';
import { SiteInfoSection } from './SiteInfoSection';

interface FormSidebarProps {
  register: UseFormRegister<ReportData>;
  errors: FieldErrors<ReportData>;
  control: Control<ReportData>;
  setValue: UseFormSetValue<ReportData>;
  watch: (field: keyof ReportData) => any;
}

export const FormSidebar: React.FC<FormSidebarProps> = ({
  register,
  errors,
  control,
  setValue,
  watch,
}) => {
  return (
    <div className="w-full bg-slate-50 border-r border-slate-200 flex flex-col h-[calc(100vh-60px)] shrink-0 select-none">
      {/* Panel Info Banner */}
      <div className="px-6 py-4 bg-white border-b border-slate-200 flex items-center justify-between shrink-0 shadow-xs">
        <div>
          <span className="text-xs font-sans uppercase tracking-wider text-blue-600 font-bold px-2 py-0.5 bg-blue-50 border border-blue-100 rounded">
            Input Form Matrix
          </span>
          <p className="text-xs text-slate-500 mt-1">
            Real-time document configuration parameters
          </p>
        </div>
        <span className="text-xs text-slate-400 font-mono bg-slate-50 px-2 py-1 rounded border border-slate-100">
          Primary Document Profile
        </span>
      </div>

      {/* Scrolling Sections Area with generous breathable spacing */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        <CoverPageSection
          register={register}
          errors={errors}
          control={control}
          watch={watch}
        />

        <SiteInfoSection
          register={register}
          errors={errors}
          setValue={setValue}
          watch={watch}
        />

        <div className="pt-4 text-center">
          <p className="text-xs text-slate-400 font-sans">
            Industrial PDF Compiler • Optimized Light Workspace
          </p>
        </div>
      </div>
    </div>
  );
};
