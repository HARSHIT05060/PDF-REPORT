import React from 'react';
import { UseFormRegister } from 'react-hook-form';
import { ReportData } from '../../lib/schema';
import { SectionCard } from './SectionCard';

interface StandardsSectionProps {
  register: UseFormRegister<ReportData>;
  watch: (field: keyof ReportData) => any;
}

export const StandardsSection: React.FC<StandardsSectionProps> = ({
  register,
  watch,
}) => {
  const contentVal = watch('standardsContent');
  const summaryText = contentVal
    ? 'Standard diagnostic references loaded'
    : 'No standard guidelines defined';

  return (
    <SectionCard
      number="03"
      title="Vibration Diagnostic Standards"
      summary={summaryText}
    >
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-medium text-gray-400">
            Standard References & Guidelines Content
          </label>
          <span className="text-[10px] text-secondary font-mono">Page 03-04</span>
        </div>
        <textarea
          {...register('standardsContent')}
          rows={10}
          placeholder="Paste ISO 10816 / ISO 20816 reference grids or diagnostic parameters here..."
          className="w-full p-3 bg-form-fieldBg border border-form-border rounded text-xs text-darkText font-mono focus:outline-none focus:border-form-borderFocus transition-all placeholder:text-gray-600 leading-relaxed"
        />
        <p className="text-[10px] text-gray-500">
          This content renders verbatim on the standard reference pages preceding the
          individual machine evaluations.
        </p>
      </div>
    </SectionCard>
  );
};
