import React, { useRef } from 'react';
import { Upload, X } from 'lucide-react';

interface ImageUploadZoneProps {
  label: string;
  value?: string;
  onChange: (base64Str: string) => void;
  error?: string;
}

export const ImageUploadZone: React.FC<ImageUploadZoneProps> = ({
  label,
  value,
  onChange,
  error,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (< 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size exceeds 5MB limit. Please select a smaller file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      onChange(result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div>
      <span className="block text-xs font-semibold text-slate-700 mb-1.5">
        {label}
      </span>
      <div
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all ${
          error
            ? 'border-red-500 bg-red-50'
            : 'border-slate-300 hover:border-blue-500 bg-slate-50 hover:bg-slate-100/50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />

        {value ? (
          <div className="relative inline-block w-full">
            <div className="flex items-center space-x-3 bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
              <img
                src={value}
                alt="Uploaded thumbnail"
                className="w-12 h-12 object-cover rounded shrink-0"
              />
              <div className="text-left truncate text-xs">
                <p className="text-slate-900 font-medium truncate">
                  cover_image_embedded
                </p>
                <p className="text-slate-500 text-[10px]">Click to replace</p>
              </div>
              <button
                type="button"
                onClick={handleRemove}
                className="ml-auto p-1.5 text-slate-400 hover:text-red-500 transition-colors shrink-0"
                title="Remove image"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div className="py-3 flex flex-col items-center justify-center space-y-2">
            <div className="p-2.5 bg-blue-50 rounded-full text-blue-600">
              <Upload size={18} />
            </div>
            <div className="text-xs text-slate-600">
              <span className="text-blue-600 font-semibold">Click to upload</span>{' '}
              or drag and drop
            </div>
            <p className="text-[10px] text-slate-400">JPG, PNG, WEBP up to 5MB</p>
          </div>
        )}
      </div>
      {error && <span className="text-[11px] text-red-500 mt-1 block">{error}</span>}
    </div>
  );
};
