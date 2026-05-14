import React from 'react';
import { UseFormRegister, FieldErrors, Control, Controller, useFieldArray } from 'react-hook-form';
import { ReportData } from '../../lib/schema';
import { SectionCard } from './SectionCard';
import { ImageUploadZone } from './ImageUploadZone';
import { Plus, Trash2, ChevronRight } from 'lucide-react';

interface DetailedReportSectionProps {
  register: UseFormRegister<ReportData>;
  errors: FieldErrors<ReportData>;
  control: Control<ReportData>;
  watch: (field: keyof ReportData) => any;
}

export const DetailedReportSection: React.FC<DetailedReportSectionProps> = ({
  register,
  errors,
  control,
  watch,
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'detailedRows',
  });

  const rowsVal = watch('detailedRows');
  const summaryText = `${rowsVal?.length || 0} detailed machinery pages configured`;

  const inputClass = (err?: any) =>
    `w-full h-9 px-2.5 bg-form-fieldBg border rounded text-xs text-darkText focus:outline-none focus:ring-1 transition-all placeholder:text-gray-600 ${
      err
        ? 'border-error focus:border-error focus:ring-error'
        : 'border-form-border focus:border-form-borderFocus focus:ring-form-borderFocus'
    }`;

  const labelClass = 'block text-[11px] font-medium text-gray-400 mb-0.5';

  return (
    <SectionCard
      number="05"
      title="Detailed Machinery Evaluations"
      summary={summaryText}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-400">
            Configure standalone per-equipment diagnostic observation sheets.
          </p>
          <span className="text-[10px] text-secondary font-mono">Page 06+</span>
        </div>

        {fields.length === 0 ? (
          <div className="text-center py-6 border border-dashed border-form-border rounded-lg">
            <p className="text-xs text-gray-500 mb-2">No detailed equipment pages</p>
            <button
              type="button"
              onClick={() =>
                append({
                  id: String(Date.now()),
                  equipmentName: '',
                  measurementPoint: '',
                  velocity: '',
                  acceleration: '',
                  bearingCondition: '',
                  spectrumImage: '',
                  observations: '',
                  recommendations: '',
                })
              }
              className="inline-flex items-center space-x-1 text-xs text-secondary hover:underline font-medium"
            >
              <Plus size={14} />
              <span>Add First Machinery Page</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {fields.map((field, index) => {
              const rowErrors = errors.detailedRows?.[index];
              const pageNum = (index + 6).toString().padStart(2, '0');

              return (
                <div
                  key={field.id}
                  className="p-4 bg-shell rounded-lg border border-form-border space-y-4 relative group transition-colors hover:border-gray-600"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-divider">
                    <div className="flex items-center space-x-2">
                      <span className="px-1.5 py-0.5 bg-form-fieldBg text-[10px] font-mono text-secondary rounded">
                        Page {pageNum}
                      </span>
                      <span className="text-xs font-mono font-medium text-darkText truncate max-w-[200px]">
                        {rowsVal?.[index]?.equipmentName || `Equipment #${index + 1}`}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="p-1 text-gray-500 hover:text-error transition-colors"
                      title="Delete equipment evaluation page"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2">
                      <label className={labelClass}>
                        Equipment Name <span className="text-error">*</span>
                      </label>
                      <input
                        {...register(`detailedRows.${index}.equipmentName` as const)}
                        placeholder="e.g. Carding Machine Blower - Line 1"
                        className={inputClass(rowErrors?.equipmentName)}
                      />
                      {rowErrors?.equipmentName && (
                        <span className="text-[10px] text-error mt-0.5 block">
                          {rowErrors.equipmentName.message}
                        </span>
                      )}
                    </div>

                    <div className="col-span-2">
                      <label className={labelClass}>
                        Measurement Point <span className="text-error">*</span>
                      </label>
                      <input
                        {...register(
                          `detailedRows.${index}.measurementPoint` as const
                        )}
                        placeholder="Motor Non-Drive End (H, V, A)"
                        className={inputClass(rowErrors?.measurementPoint)}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Velocity (RMS) <span className="text-error">*</span>
                      </label>
                      <input
                        {...register(`detailedRows.${index}.velocity` as const)}
                        placeholder="4.2 mm/s"
                        className={inputClass(rowErrors?.velocity)}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Acceleration <span className="text-error">*</span>
                      </label>
                      <input
                        {...register(`detailedRows.${index}.acceleration` as const)}
                        placeholder="1.2 g"
                        className={inputClass(rowErrors?.acceleration)}
                      />
                    </div>

                    <div className="col-span-2">
                      <label className={labelClass}>
                        Bearing Health & Noise Condition{' '}
                        <span className="text-error">*</span>
                      </label>
                      <input
                        {...register(
                          `detailedRows.${index}.bearingCondition` as const
                        )}
                        placeholder="Fair / Elevated High Frequency Noise"
                        className={inputClass(rowErrors?.bearingCondition)}
                      />
                    </div>
                  </div>

                  {/* Spectrum Image Upload Controller */}
                  <div className="pt-2 border-t border-divider">
                    <Controller
                      name={`detailedRows.${index}.spectrumImage` as const}
                      control={control}
                      render={({ field: { value, onChange } }) => (
                        <ImageUploadZone
                          label="Spectrum Chart / FFT Waveform Graph"
                          value={value}
                          onChange={onChange}
                        />
                      )}
                    />
                  </div>

                  {/* Observation Textarea */}
                  <div>
                    <label className={labelClass}>
                      Diagnostic Observations <span className="text-error">*</span>
                    </label>
                    <textarea
                      {...register(`detailedRows.${index}.observations` as const)}
                      rows={3}
                      placeholder="Detail underlying spectral characteristics, dominant excitation orders, sidebands, and structural dynamics..."
                      className="w-full p-2 bg-form-fieldBg border border-form-border rounded text-xs text-darkText focus:outline-none focus:border-form-borderFocus transition-all placeholder:text-gray-600 resize-none"
                    />
                  </div>

                  {/* Recommendations Textarea */}
                  <div>
                    <label className={labelClass}>
                      Actionable Recommendations <span className="text-error">*</span>
                    </label>
                    <textarea
                      {...register(
                        `detailedRows.${index}.recommendations` as const
                      )}
                      rows={3}
                      placeholder="1. Inspect base anchor bolts.&#10;2. Schedule internal bearing verification."
                      className="w-full p-2 bg-form-fieldBg border border-form-border rounded text-xs text-darkText focus:outline-none focus:border-form-borderFocus transition-all placeholder:text-gray-600 resize-none"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() =>
            append({
              id: String(Date.now()),
              equipmentName: '',
              measurementPoint: '',
              velocity: '',
              acceleration: '',
              bearingCondition: '',
              spectrumImage: '',
              observations: '',
              recommendations: '',
            })
          }
          className="flex items-center space-x-1 text-xs text-secondary hover:underline font-mono font-medium pt-1"
        >
          <Plus size={14} />
          <span>Add Machinery Evaluation Page</span>
        </button>
      </div>
    </SectionCard>
  );
};
