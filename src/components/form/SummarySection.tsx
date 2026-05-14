import React from 'react';
import { UseFormRegister, FieldErrors, Control, useFieldArray } from 'react-hook-form';
import { ReportData } from '../../lib/schema';
import { SectionCard } from './SectionCard';
import { Plus, Trash2 } from 'lucide-react';

interface SummarySectionProps {
  register: UseFormRegister<ReportData>;
  errors: FieldErrors<ReportData>;
  control: Control<ReportData>;
  watch: (field: keyof ReportData) => any;
}

export const SummarySection: React.FC<SummarySectionProps> = ({
  register,
  errors,
  control,
  watch,
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'summaryRows',
  });

  const rowsVal = watch('summaryRows');
  const summaryText = `${rowsVal?.length || 0} equipment observations logged`;

  const inputClass = (err?: any) =>
    `w-full h-9 px-2.5 bg-form-fieldBg border rounded text-xs text-darkText focus:outline-none focus:ring-1 transition-all placeholder:text-gray-600 ${
      err
        ? 'border-error focus:border-error focus:ring-error'
        : 'border-form-border focus:border-form-borderFocus focus:ring-form-borderFocus'
    }`;

  const labelClass = 'block text-[11px] font-medium text-gray-400 mb-0.5';

  return (
    <SectionCard number="04" title="Summary Report Table" summary={summaryText}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-400">
            Define high-level operational statuses per evaluated line item.
          </p>
          <span className="text-[10px] text-secondary font-mono">Page 05</span>
        </div>

        {fields.length === 0 ? (
          <div className="text-center py-6 border border-dashed border-form-border rounded-lg">
            <p className="text-xs text-gray-500 mb-2">No summary rows defined</p>
            <button
              type="button"
              onClick={() =>
                append({
                  id: String(Date.now()),
                  equipmentName: '',
                  vibrationReading: '',
                  status: 'NORMAL',
                  recommendation: '',
                })
              }
              className="inline-flex items-center space-x-1 text-xs text-secondary hover:underline font-medium"
            >
              <Plus size={14} />
              <span>Add First Row</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {fields.map((field, index) => {
              const rowErrors = errors.summaryRows?.[index];

              return (
                <div
                  key={field.id}
                  className="relative p-3 bg-shell rounded border border-form-border group transition-colors hover:border-gray-600"
                >
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="p-1 text-gray-500 hover:text-error transition-colors"
                      title="Remove row"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="pr-6 grid grid-cols-12 gap-2">
                    {/* Equipment Name */}
                    <div className="col-span-5">
                      <label className={labelClass}>Equipment Name</label>
                      <input
                        {...register(`summaryRows.${index}.equipmentName` as const)}
                        placeholder="e.g. Carding Machine Blower"
                        className={inputClass(rowErrors?.equipmentName)}
                      />
                    </div>

                    {/* Vibration Reading */}
                    <div className="col-span-4">
                      <label className={labelClass}>Reading</label>
                      <input
                        {...register(
                          `summaryRows.${index}.vibrationReading` as const
                        )}
                        placeholder="4.2 mm/s RMS"
                        className={inputClass(rowErrors?.vibrationReading)}
                      />
                    </div>

                    {/* Status */}
                    <div className="col-span-3">
                      <label className={labelClass}>Status</label>
                      <select
                        {...register(`summaryRows.${index}.status` as const)}
                        className="w-full h-9 px-2 bg-form-fieldBg border border-form-border rounded text-xs text-darkText focus:outline-none focus:border-form-borderFocus"
                      >
                        <option value="NORMAL">NORMAL</option>
                        <option value="ALERT">ALERT</option>
                        <option value="DANGER">DANGER</option>
                      </select>
                    </div>

                    {/* Recommendation */}
                    <div className="col-span-12 mt-1">
                      <label className={labelClass}>Action Recommendation</label>
                      <input
                        {...register(
                          `summaryRows.${index}.recommendation` as const
                        )}
                        placeholder="Check drive belt tension and alignment."
                        className={inputClass(rowErrors?.recommendation)}
                      />
                    </div>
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
              vibrationReading: '',
              status: 'NORMAL',
              recommendation: '',
            })
          }
          className="flex items-center space-x-1 text-xs text-secondary hover:underline font-mono font-medium pt-1"
        >
          <Plus size={14} />
          <span>Add Row</span>
        </button>
      </div>
    </SectionCard>
  );
};
