'use client';

import { useState, useEffect } from 'react';
import { contactInfoService } from '@/lib/adminServices';

export default function ContactManagement() {
  const [data, setData] = useState<any>({
    address: '',
    phone_main: '',
    phone_alternative: '',
    email_main: '',
    email_alternative: '',
    website: '',
    whatsapp: '',
    office_hours: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const result = await contactInfoService.get();
      if (result) {
        setData(result);
      }
    } catch (error) {
      console.error('Error loading contact info:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await contactInfoService.update(data);
      alert('Informasi kontak berhasil diperbarui');
    } catch (error) {
      alert('Gagal menyimpan informasi kontak');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-onBackground">Kelola Informasi Kontak</h2>

      <div className="bg-white rounded-lg p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-onBackground mb-2">
              Telepon Utama
            </label>
            <input
              type="tel"
              value={data.phone_main}
              onChange={(e) => handleChange('phone_main', e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-onBackground mb-2">
              Telepon Alternatif
            </label>
            <input
              type="tel"
              value={data.phone_alternative}
              onChange={(e) => handleChange('phone_alternative', e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-onBackground mb-2">
              Email Utama
            </label>
            <input
              type="email"
              value={data.email_main}
              onChange={(e) => handleChange('email_main', e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-onBackground mb-2">
              Email Alternatif
            </label>
            <input
              type="email"
              value={data.email_alternative}
              onChange={(e) => handleChange('email_alternative', e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-onBackground mb-2">
              Website
            </label>
            <input
              type="url"
              value={data.website}
              onChange={(e) => handleChange('website', e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-onBackground mb-2">
              WhatsApp
            </label>
            <input
              type="tel"
              value={data.whatsapp}
              onChange={(e) => handleChange('whatsapp', e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-onBackground mb-2">
            Alamat
          </label>
          <textarea
            value={data.address}
            onChange={(e) => handleChange('address', e.target.value)}
            rows={2}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-onBackground mb-2">
            Jam Kerja
          </label>
          <textarea
            value={data.office_hours}
            onChange={(e) => handleChange('office_hours', e.target.value)}
            rows={2}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full px-4 py-2 bg-brand-forest text-white rounded-lg font-semibold hover:bg-brand-forest/90 disabled:opacity-50"
        >
          {saving ? 'Menyimpan...' : 'Simpan'}
        </button>
      </div>
    </div>
  );
}
