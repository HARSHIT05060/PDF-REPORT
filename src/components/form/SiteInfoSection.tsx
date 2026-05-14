import React from 'react';
import { UseFormRegister, FieldErrors, UseFormSetValue } from 'react-hook-form';
import { ReportData } from '../../lib/schema';
import { SectionCard } from './SectionCard';
import { RefreshCw } from 'lucide-react';

interface SiteInfoSectionProps {
  register: UseFormRegister<ReportData>;
  errors: FieldErrors<ReportData>;
  setValue: UseFormSetValue<ReportData>;
  watch: (field: keyof ReportData) => any;
}

export const SiteInfoSection: React.FC<SiteInfoSectionProps> = ({
  register,
  errors,
  setValue,
  watch,
}) => {
  const siteCustomerVal = watch('siteCustomer');
  const analyst1Val = watch('analyst1Name');
  const summaryText = `${siteCustomerVal || 'No Site'} • Analyst: ${analyst1Val || 'Unassigned'}`;

  const inputClass = (err?: any) =>
    `w-full h-11 px-4 bg-slate-50/50 border rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400 ${
      err
        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
        : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
    }`;

  const labelClass = 'block text-xs font-semibold text-slate-700 mb-1.5';
  const errorClass = 'text-[11px] text-red-500 mt-1 block';

  const handleSyncCustomer = (e: React.MouseEvent) => {
    e.stopPropagation();
    const custName = watch('customerName');
    const addr1 = watch('customerAddress1');
    const addr2 = watch('customerAddress2');
    const cityPin = watch('customerCityPin');

    if (custName) setValue('siteCustomer', custName, { shouldValidate: true });
    if (addr1) setValue('siteAddress1', addr1, { shouldValidate: true });
    if (addr2) setValue('siteAddress2', addr2, { shouldValidate: true });
    if (cityPin) setValue('siteCityPin', cityPin, { shouldValidate: true });
  };

  return (
    <SectionCard number="02" title="Site & Analyst Information" summary={summaryText}>
      {/* Site Info Table Parameters */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-mono font-semibold text-secondary uppercase tracking-wider">
            Site Location Table
          </h4>
          <button
            type="button"
            onClick={handleSyncCustomer}
            className="flex items-center space-x-1 text-[11px] text-primary hover:underline"
            title="Copy details from cover page customer"
          >
            <RefreshCw size={12} />
            <span>Sync from Cover</span>
          </button>
        </div>

        <div>
          <label className={labelClass}>
            Site Customer Name <span className="text-error">*</span>
          </label>
          <input
            {...register('siteCustomer')}
            placeholder="M/S. Supreme Nonwoven Ind Pvt Ltd"
            className={inputClass(errors.siteCustomer)}
          />
          {errors.siteCustomer && (
            <span className={errorClass}>{errors.siteCustomer.message}</span>
          )}
        </div>

        <div>
          <label className={labelClass}>
            Site Address Line 1 <span className="text-error">*</span>
          </label>
          <input
            {...register('siteAddress1')}
            placeholder="Plot no. 17, 18, 22 to 45"
            className={inputClass(errors.siteAddress1)}
          />
          {errors.siteAddress1 && (
            <span className={errorClass}>{errors.siteAddress1.message}</span>
          )}
        </div>

        <div>
          <label className={labelClass}>Site Address Line 2</label>
          <input
            {...register('siteAddress2')}
            placeholder="Survey no. 46/2, NH 48, Bhilad"
            className={inputClass()}
          />
        </div>

        <div>
          <label className={labelClass}>
            Site City / Pin Code <span className="text-error">*</span>
          </label>
          <input
            {...register('siteCityPin')}
            placeholder="Valsad - 396195"
            className={inputClass(errors.siteCityPin)}
          />
          {errors.siteCityPin && (
            <span className={errorClass}>{errors.siteCityPin.message}</span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 pt-1">
          <div>
            <label className={labelClass}>
              Contact Person <span className="text-error">*</span>
            </label>
            <input
              {...register('contactPerson')}
              placeholder="Mr. Mahendra Dhodi"
              className={inputClass(errors.contactPerson)}
            />
            {errors.contactPerson && (
              <span className={errorClass}>{errors.contactPerson.message}</span>
            )}
          </div>

          <div>
            <label className={labelClass}>
              Contact Phone <span className="text-error">*</span>
            </label>
            <input
              {...register('contactPhone')}
              placeholder="+91 9909963022"
              className={inputClass(errors.contactPhone)}
            />
            {errors.contactPhone && (
              <span className={errorClass}>{errors.contactPhone.message}</span>
            )}
          </div>

          <div>
            <label className={labelClass}>
              Contact Email <span className="text-error">*</span>
            </label>
            <input
              type="email"
              {...register('contactEmail')}
              placeholder="email@example.com"
              className={inputClass(errors.contactEmail)}
            />
            {errors.contactEmail && (
              <span className={errorClass}>{errors.contactEmail.message}</span>
            )}
          </div>
        </div>

        <p className="text-[10px] text-gray-500 italic">
          Note: Date of Visit on Page 2 is auto-synchronized with the Cover Page date.
        </p>
      </div>

      {/* Vibration Analyst Block */}
      <div className="pt-3 border-t border-divider space-y-3">
        <h4 className="text-xs font-mono font-semibold text-secondary uppercase tracking-wider">
          Vibration Analyst Certification
        </h4>

        <div>
          <label className={labelClass}>
            Certification Label <span className="text-error">*</span>
          </label>
          <input
            {...register('analystCertLabel')}
            placeholder="CATEGORY II - VIBRATION INSTITUTE USA"
            className={inputClass(errors.analystCertLabel)}
          />
          {errors.analystCertLabel && (
            <span className={errorClass}>{errors.analystCertLabel.message}</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>
              Analyst 1 Name <span className="text-error">*</span>
            </label>
            <input
              {...register('analyst1Name')}
              placeholder="Pawan Gupta"
              className={inputClass(errors.analyst1Name)}
            />
            {errors.analyst1Name && (
              <span className={errorClass}>{errors.analyst1Name.message}</span>
            )}
          </div>

          <div>
            <label className={labelClass}>
              Analyst 1 Phone <span className="text-error">*</span>
            </label>
            <input
              {...register('analyst1Phone')}
              placeholder="+91 9033174194"
              className={inputClass(errors.analyst1Phone)}
            />
            {errors.analyst1Phone && (
              <span className={errorClass}>{errors.analyst1Phone.message}</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Analyst 2 Name</label>
            <input
              {...register('analyst2Name')}
              placeholder="Babu Paikaray (Optional)"
              className={inputClass()}
            />
          </div>

          <div>
            <label className={labelClass}>Analyst 2 Phone</label>
            <input
              {...register('analyst2Phone')}
              placeholder="+91 7904549064"
              className={inputClass()}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>
              Analyst Email <span className="text-error">*</span>
            </label>
            <input
              type="email"
              {...register('analystEmail')}
              placeholder="services@utilitygroup.co.in"
              className={inputClass(errors.analystEmail)}
            />
            {errors.analystEmail && (
              <span className={errorClass}>{errors.analystEmail.message}</span>
            )}
          </div>

          <div>
            <label className={labelClass}>Company Website</label>
            <input
              {...register('analystWebsite')}
              placeholder="www.utilitygroup.co.in"
              className={inputClass()}
            />
          </div>
        </div>
      </div>

      {/* Sensor Information Block */}
      <div className="pt-3 border-t border-divider space-y-3">
        <h4 className="text-xs font-mono font-semibold text-secondary uppercase tracking-wider">
          Sensor Parameters
        </h4>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className={labelClass}>
              Sensor Type <span className="text-error">*</span>
            </label>
            <input
              {...register('sensorType')}
              placeholder="Accelerometer"
              className={inputClass(errors.sensorType)}
            />
            {errors.sensorType && (
              <span className={errorClass}>{errors.sensorType.message}</span>
            )}
          </div>

          <div>
            <label className={labelClass}>
              Sensitivity (mV/g) <span className="text-error">*</span>
            </label>
            <input
              type="number"
              {...register('sensorSensitivity', { valueAsNumber: true })}
              placeholder="100"
              className={inputClass(errors.sensorSensitivity)}
            />
            {errors.sensorSensitivity && (
              <span className={errorClass}>{errors.sensorSensitivity.message}</span>
            )}
          </div>

          <div>
            <label className={labelClass}>
              Serial Number <span className="text-error">*</span>
            </label>
            <input
              {...register('sensorSerialNumber')}
              placeholder="25291564"
              className={inputClass(errors.sensorSerialNumber)}
            />
            {errors.sensorSerialNumber && (
              <span className={errorClass}>{errors.sensorSerialNumber.message}</span>
            )}
          </div>
        </div>

        <div>
          <label className={labelClass}>Additional Sensor Notes</label>
          <textarea
            {...register('sensorNotes')}
            rows={2}
            placeholder="Notes regarding data collection instrument setups..."
            className="w-full p-3 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all placeholder:text-slate-400 resize-none"
          />
        </div>
      </div>
    </SectionCard>
  );
};
