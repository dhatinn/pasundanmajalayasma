'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface InterestFormProps {
  activityName: string;
  onClose: () => void;
  onSubmit: (formData: FormData) => void;
}

interface FormData {
  studentName: string;
  studentClass: string;
  studentPhone: string;
  parentPhone: string;
  reason: string;
}

export default function InterestForm({ activityName, onClose, onSubmit }: InterestFormProps) {
  const [formData, setFormData] = useState<FormData>({
    studentName: '',
    studentClass: '',
    studentPhone: '',
    parentPhone: '',
    reason: '',
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Nama siswa wajib diisi';
    }

    if (!formData.studentClass.trim()) {
      newErrors.studentClass = 'Kelas wajib diisi';
    }

    if (!formData.studentPhone.trim()) {
      newErrors.studentPhone = 'Nomor telepon siswa wajib diisi';
    } else if (!/^[0-9]{10,13}$/.test(formData.studentPhone)) {
      newErrors.studentPhone = 'Nomor telepon tidak valid (10-13 digit)';
    }

    if (!formData.parentPhone.trim()) {
      newErrors.parentPhone = 'Nomor telepon orang tua wajib diisi';
    } else if (!/^[0-9]{10,13}$/.test(formData.parentPhone)) {
      newErrors.parentPhone = 'Nomor telepon tidak valid (10-13 digit)';
    }

    if (!formData.reason.trim()) {
      newErrors.reason = 'Alasan bergabung wajib diisi';
    } else if (formData.reason.trim().length < 20) {
      newErrors.reason = 'Alasan minimal 20 karakter';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-card rounded-lg shadow-elevation-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-headline font-bold text-foreground">
              Formulir Minat Ekstrakurikuler
            </h2>
            <p className="text-sm text-text-secondary mt-1">{activityName}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface rounded-full transition-smooth"
            aria-label="Close form"
          >
            <Icon name="XMarkIcon" size={24} variant="outline" className="text-text-secondary" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label htmlFor="studentName" className="block text-sm font-semibold text-foreground mb-2">
              Nama Lengkap Siswa <span className="text-error">*</span>
            </label>
            <input
              type="text"
              id="studentName"
              value={formData.studentName}
              onChange={(e) => handleChange('studentName', e.target.value)}
              className={`w-full px-4 py-2.5 border rounded-md text-sm focus:outline-none focus:ring-2 transition-smooth ${
                errors.studentName 
                  ? 'border-error focus:ring-error/20' :'border-input focus:ring-ring/20'
              }`}
              placeholder="Contoh: Ahmad Fauzi"
            />
            {errors.studentName && (
              <p className="mt-1 text-xs text-error flex items-center space-x-1">
                <Icon name="ExclamationCircleIcon" size={14} variant="solid" />
                <span>{errors.studentName}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="studentClass" className="block text-sm font-semibold text-foreground mb-2">
              Kelas <span className="text-error">*</span>
            </label>
            <select
              id="studentClass"
              value={formData.studentClass}
              onChange={(e) => handleChange('studentClass', e.target.value)}
              className={`w-full px-4 py-2.5 border rounded-md text-sm focus:outline-none focus:ring-2 transition-smooth ${
                errors.studentClass 
                  ? 'border-error focus:ring-error/20' :'border-input focus:ring-ring/20'
              }`}
            >
              <option value="">Pilih Kelas</option>
              <option value="X IPA 1">X IPA 1</option>
              <option value="X IPA 2">X IPA 2</option>
              <option value="X IPS 1">X IPS 1</option>
              <option value="X IPS 2">X IPS 2</option>
              <option value="XI IPA 1">XI IPA 1</option>
              <option value="XI IPA 2">XI IPA 2</option>
              <option value="XI IPS 1">XI IPS 1</option>
              <option value="XI IPS 2">XI IPS 2</option>
              <option value="XII IPA 1">XII IPA 1</option>
              <option value="XII IPA 2">XII IPA 2</option>
              <option value="XII IPS 1">XII IPS 1</option>
              <option value="XII IPS 2">XII IPS 2</option>
            </select>
            {errors.studentClass && (
              <p className="mt-1 text-xs text-error flex items-center space-x-1">
                <Icon name="ExclamationCircleIcon" size={14} variant="solid" />
                <span>{errors.studentClass}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="studentPhone" className="block text-sm font-semibold text-foreground mb-2">
              Nomor Telepon Siswa <span className="text-error">*</span>
            </label>
            <input
              type="tel"
              id="studentPhone"
              value={formData.studentPhone}
              onChange={(e) => handleChange('studentPhone', e.target.value.replace(/\D/g, ''))}
              className={`w-full px-4 py-2.5 border rounded-md text-sm focus:outline-none focus:ring-2 transition-smooth ${
                errors.studentPhone 
                  ? 'border-error focus:ring-error/20' :'border-input focus:ring-ring/20'
              }`}
              placeholder="08123456789"
              maxLength={13}
            />
            {errors.studentPhone && (
              <p className="mt-1 text-xs text-error flex items-center space-x-1">
                <Icon name="ExclamationCircleIcon" size={14} variant="solid" />
                <span>{errors.studentPhone}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="parentPhone" className="block text-sm font-semibold text-foreground mb-2">
              Nomor Telepon Orang Tua <span className="text-error">*</span>
            </label>
            <input
              type="tel"
              id="parentPhone"
              value={formData.parentPhone}
              onChange={(e) => handleChange('parentPhone', e.target.value.replace(/\D/g, ''))}
              className={`w-full px-4 py-2.5 border rounded-md text-sm focus:outline-none focus:ring-2 transition-smooth ${
                errors.parentPhone 
                  ? 'border-error focus:ring-error/20' :'border-input focus:ring-ring/20'
              }`}
              placeholder="08123456789"
              maxLength={13}
            />
            {errors.parentPhone && (
              <p className="mt-1 text-xs text-error flex items-center space-x-1">
                <Icon name="ExclamationCircleIcon" size={14} variant="solid" />
                <span>{errors.parentPhone}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="reason" className="block text-sm font-semibold text-foreground mb-2">
              Alasan Bergabung <span className="text-error">*</span>
            </label>
            <textarea
              id="reason"
              value={formData.reason}
              onChange={(e) => handleChange('reason', e.target.value)}
              rows={4}
              className={`w-full px-4 py-2.5 border rounded-md text-sm focus:outline-none focus:ring-2 transition-smooth resize-none ${
                errors.reason 
                  ? 'border-error focus:ring-error/20' :'border-input focus:ring-ring/20'
              }`}
              placeholder="Jelaskan mengapa Anda tertarik bergabung dengan ekstrakurikuler ini..."
            />
            <div className="flex items-center justify-between mt-1">
              {errors.reason ? (
                <p className="text-xs text-error flex items-center space-x-1">
                  <Icon name="ExclamationCircleIcon" size={14} variant="solid" />
                  <span>{errors.reason}</span>
                </p>
              ) : (
                <p className="text-xs text-text-secondary">Minimal 20 karakter</p>
              )}
              <p className="text-xs text-text-secondary">{formData.reason.length} karakter</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 pt-4 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-2.5 border border-border rounded-md text-sm font-semibold text-text-primary hover:bg-surface transition-smooth"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-2.5 bg-brand-red text-white rounded-md text-sm font-semibold hover:bg-brand-red/90 transition-smooth shadow-elevation-sm hover:shadow-elevation-md"
            >
              Kirim Formulir
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}