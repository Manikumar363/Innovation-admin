import React, { useRef, useState } from 'react';
import { FileText, Upload, RefreshCw, X, CheckCircle2, ExternalLink } from 'lucide-react';
import { uploadService } from '../../services/uploadService';
import { normalizeMediaPathForSave, resolveMediaUrl } from '../../lib/mediaUrl';
import { toast } from 'react-toastify';

interface PdfUploadFieldProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  placeholder?: string;
  helperText?: string;
  className?: string;
}

/**
 * Reusable PDF document upload input backed by uploadService.uploadPdf (/api/upload/public).
 */
export const PdfUploadField: React.FC<PdfUploadFieldProps> = ({
  label,
  value,
  onChange,
  folder = 'certificates/pdfs',
  placeholder = 'https://.../certificate.pdf',
  helperText,
  className = '',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      setUploadSuccess(false);
      const url = await uploadService.uploadPdf(file, folder, value);
      onChange(url);
      setUploadSuccess(true);
      toast.success('PDF uploaded successfully!');
      setTimeout(() => setUploadSuccess(false), 3000);
    } catch (err: any) {
      console.error('PDF upload error:', err);
      toast.error(err.message || 'Failed to upload PDF');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleClear = () => {
    onChange('');
    setUploadSuccess(false);
  };

  const fileName = value ? value.split('/').pop()?.split('?')[0] || 'document.pdf' : '';

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-semibold text-white/70 block uppercase tracking-wider">
            {label}
          </label>
          {uploadSuccess && (
            <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-medium">
              <CheckCircle2 className="w-3 h-3" /> PDF uploaded
            </span>
          )}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleFileSelect}
        className="hidden"
      />

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(normalizeMediaPathForSave(e.target.value))}
            placeholder={placeholder}
            className="w-full pl-8 pr-8 py-2 text-xs rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#F68E2D]"
          />
          <FileText className="w-3.5 h-3.5 text-red-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          {value && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
              title="Clear PDF"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <button
          type="button"
          disabled={isUploading}
          onClick={() => fileInputRef.current?.click()}
          className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white border border-red-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shrink-0"
        >
          {isUploading ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Uploading PDF...
            </>
          ) : (
            <>
              <Upload className="w-3.5 h-3.5" /> Upload PDF
            </>
          )}
        </button>
      </div>

      {value && (
        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-4 h-4 text-red-400 shrink-0" />
            <span className="text-xs text-white/80 truncate">{fileName}</span>
          </div>
          <a
            href={resolveMediaUrl(value)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F68E2D] hover:underline shrink-0"
          >
            View PDF <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}

      {helperText && <p className="text-[11px] text-white/40">{helperText}</p>}
    </div>
  );
};
