import React from 'react';
import { UseFormRegister, FieldErrors, Control, Controller } from 'react-hook-form';
import { ReportData } from '../../lib/schema';
import { SectionCard } from './SectionCard';
import { ImageUploadZone } from './ImageUploadZone';

interface CoverPageSectionProps {
  register: UseFormRegister<ReportData>;
  errors: FieldErrors<ReportData>;
  control: Control<ReportData>;
  watch: (field: keyof ReportData) => any;
}

export const CoverPageSection: React.FC<CoverPageSectionProps> = ({
  register,
  errors,
  control,
  watch,
}) => {
  const mainTitleVal = watch('mainTitle');
  const custNameVal = watch('customerName');
  const summaryText = `${mainTitleVal || 'Untitled Report'} • ${custNameVal || 'No Client'}`;

  const inputClass = (err?: any) =>
    `w-full h-11 px-4 bg-slate-50/50 border rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400 ${
      err
        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
        : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
    }`;

  const labelClass = 'block text-xs font-semibold text-slate-700 mb-1.5';
  const errorClass = 'text-[11px] text-red-500 mt-1 block';

  return (
    <SectionCard
      number="01"
      title="Cover Page Parameters"
      summary={summaryText}
      defaultExpanded={true}
    >
      {/* Header Block */}
      <div className="space-y-3">
        <h4 className="text-xs font-mono font-semibold text-secondary uppercase tracking-wider">
          Report Header
        </h4>
        <div>
          <label className={labelClass}>
            Main Title <span className="text-error">*</span>
          </label>
          <input
            {...register('mainTitle')}
            placeholder="e.g. Predictive Maintenance Report"
            className={inputClass(errors.mainTitle)}
          />
          {errors.mainTitle && (
            <span className={errorClass}>{errors.mainTitle.message}</span>
          )}
        </div>

        <div>
          <label className={labelClass}>
            Sub Title <span className="text-error">*</span>
          </label>
          <input
            {...register('subTitle')}
            placeholder="e.g. Vibration Analysis Diagnostic Studies"
            className={inputClass(errors.subTitle)}
          />
          {errors.subTitle && (
            <span className={errorClass}>{errors.subTitle.message}</span>
          )}
        </div>
      </div>

      {/* Cover Image Block */}
      <div className="pt-2 border-t border-divider">
        <Controller
          name="coverImage"
          control={control}
          render={({ field: { value, onChange } }) => (
            <ImageUploadZone
              label="Cover Image (Instrument / Equipment View)"
              value={value}
              onChange={onChange}
              error={errors.coverImage?.message}
            />
          )}
        />
      </div>

      {/* Dates Block */}
      <div className="pt-2 border-t border-divider grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>
            Date of Visit <span className="text-error">*</span>
          </label>
          <input
            type="date"
            {...register('dateOfVisit')}
            className={inputClass(errors.dateOfVisit)}
          />
          {errors.dateOfVisit && (
            <span className={errorClass}>{errors.dateOfVisit.message}</span>
          )}
        </div>

        <div>
          <label className={labelClass}>
            Date of Report <span className="text-error">*</span>
          </label>
          <input
            type="date"
            {...register('dateOfReport')}
            className={inputClass(errors.dateOfReport)}
          />
          {errors.dateOfReport && (
            <span className={errorClass}>{errors.dateOfReport.message}</span>
          )}
        </div>
      </div>

      {/* Customer Contact Block */}
      <div className="pt-2 border-t border-divider space-y-3">
        <h4 className="text-xs font-mono font-semibold text-secondary uppercase tracking-wider">
          Customer Info (Left Column)
        </h4>
        <div>
          <label className={labelClass}>
            Customer Name <span className="text-error">*</span>
          </label>
          <input
            {...register('customerName')}
            placeholder="M/S. Supreme Nonwoven Ind Pvt Ltd"
            className={inputClass(errors.customerName)}
          />
          {errors.customerName && (
            <span className={errorClass}>{errors.customerName.message}</span>
          )}
        </div>

        <div>
          <label className={labelClass}>Plant / Area</label>
          <input
            {...register('plantArea')}
            placeholder="e.g. BHILAD PLANT"
            className={inputClass()}
          />
        </div>

        <div>
          <label className={labelClass}>
            Address Line 1 <span className="text-error">*</span>
          </label>
          <input
            {...register('customerAddress1')}
            placeholder="Plot no. 17, 18, 22 to 45"
            className={inputClass(errors.customerAddress1)}
          />
          {errors.customerAddress1 && (
            <span className={errorClass}>{errors.customerAddress1.message}</span>
          )}
        </div>

        <div>
          <label className={labelClass}>Address Line 2</label>
          <input
            {...register('customerAddress2')}
            placeholder="Survey no. 46/2, NH 48, Bhilad"
            className={inputClass()}
          />
        </div>

        <div>
          <label className={labelClass}>
            City / Pin Code <span className="text-error">*</span>
          </label>
          <input
            {...register('customerCityPin')}
            placeholder="Valsad - 396195"
            className={inputClass(errors.customerCityPin)}
          />
          {errors.customerCityPin && (
            <span className={errorClass}>{errors.customerCityPin.message}</span>
          )}
        </div>
      </div>

      {/* Service Company Block */}
      <div className="pt-2 border-t border-divider space-y-3">
        <h4 className="text-xs font-mono font-semibold text-secondary uppercase tracking-wider">
          Service Company (Right Column)
        </h4>
        <div>
          <label className={labelClass}>
            Company Name <span className="text-error">*</span>
          </label>
          <input
            {...register('companyName')}
            placeholder="M/S. Utility Group"
            className={inputClass(errors.companyName)}
          />
          {errors.companyName && (
            <span className={errorClass}>{errors.companyName.message}</span>
          )}
        </div>

        <div>
          <label className={labelClass}>
            Address Line 1 <span className="text-error">*</span>
          </label>
          <input
            {...register('companyAddress1')}
            placeholder="206, Hakimji Business Centre"
            className={inputClass(errors.companyAddress1)}
          />
          {errors.companyAddress1 && (
            <span className={errorClass}>{errors.companyAddress1.message}</span>
          )}
        </div>

        <div>
          <label className={labelClass}>Address Line 2</label>
          <input
            {...register('companyAddress2')}
            placeholder="Opposite Ashopalav Hotel, GIDC Vapi"
            className={inputClass()}
          />
        </div>

        <div>
          <label className={labelClass}>
            City / Pin Code <span className="text-error">*</span>
          </label>
          <input
            {...register('companyCityPin')}
            placeholder="Pin - 396195, Gujarat"
            className={inputClass(errors.companyCityPin)}
          />
          {errors.companyCityPin && (
            <span className={errorClass}>{errors.companyCityPin.message}</span>
          )}
        </div>
      </div>

      {/* Data Collector Block */}
      <div className="pt-2 border-t border-divider space-y-3">
        <h4 className="text-xs font-mono font-semibold text-secondary uppercase tracking-wider">
          Data Collection Personnel
        </h4>
        <div>
          <label className={labelClass}>
            Collected By Name <span className="text-error">*</span>
          </label>
          <input
            {...register('collectedByName')}
            placeholder="Babu Paikaray"
            className={inputClass(errors.collectedByName)}
          />
          {errors.collectedByName && (
            <span className={errorClass}>{errors.collectedByName.message}</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>
              Collector Email <span className="text-error">*</span>
            </label>
            <input
              type="email"
              {...register('collectorEmail')}
              placeholder="services@utilitygroup.co.in"
              className={inputClass(errors.collectorEmail)}
            />
            {errors.collectorEmail && (
              <span className={errorClass}>{errors.collectorEmail.message}</span>
            )}
          </div>

          <div>
            <label className={labelClass}>
              Collector Mobile <span className="text-error">*</span>
            </label>
            <input
              {...register('collectorMobile')}
              placeholder="+91 96646 56171"
              className={inputClass(errors.collectorMobile)}
            />
            {errors.collectorMobile && (
              <span className={errorClass}>{errors.collectorMobile.message}</span>
            )}
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
