'use client';

import { useState, useEffect } from 'react';
import { contactInfoService } from '@/lib/profileService';
import { PencilIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface ContactInfo {
  id?: string;
  address?: string;
  phone_main?: string;
  phone_alternative?: string;
  email_main?: string;
  email_alternative?: string;
  website?: string;
  whatsapp?: string;
  latitude?: number;
  longitude?: number;
  office_hours?: string;
}

export default function ContactInfoManagementCRUD() {
  const [data, setData] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [adminId] = useState(
    typeof window !== 'undefined' ? localStorage.getItem('user_id') : ''
  );

  const [formData, setFormData] = useState({
    address: '',
    phone_main: '',
    phone_alternative: '',
    email_main: '',
    email_alternative: '',
    website: '',
    whatsapp: '',
    office_hours: '',
    latitude: 0,
    longitude: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await contactInfoService.getContactInfo();
      if (result.success && result.data) {
        setData(result.data);
        setFormData({
          address: result.data.address || '',
          phone_main: result.data.phone_main || '',
          phone_alternative: result.data.phone_alternative || '',
          email_main: result.data.email_main || '',
          email_alternative: result.data.email_alternative || '',
          website: result.data.website || '',
          whatsapp: result.data.whatsapp || '',
          office_hours: result.data.office_hours || '',
          latitude: result.data.latitude || 0,
          longitude: result.data.longitude || 0,
        });
      }
    } catch (error) {
      console.error('Load data error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (!data?.id) {
        const result = await contactInfoService.createContactInfo(formData, adminId || '');
        if (result.success) {
          setSuccessMessage('Data kontak berhasil ditambahkan');
          setData(result.data);
        }
      } else {
        const result = await contactInfoService.updateContactInfo(data.id, formData, adminId || '');
        if (result.success) {
          setSuccessMessage('Data kontak berhasil diperbarui');
          setData(result.data);
        }
      }

      setTimeout(() => {
        setIsEditing(false);
        setSuccessMessage('');
      }, 2000);
    } catch (error) {
      console.error('Submit error:', error);
    }
  };

  if (loading) {
    return <div className="p-4 text-center">Memuat data...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Manajemen Kontak & Profil Sekolah</h2>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <PencilIcon className="w-5 h-5" />
            Edit
          </button>
        )}
      </div>

      {successMessage && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
          {successMessage}
        </div>
      )}

      {isEditing ? (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea
              placeholder="Alamat Lengkap"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-20"
            />
            <input
              type="tel"
              placeholder="Telepon Utama"
              value={formData.phone_main}
              onChange={(e) => setFormData({ ...formData, phone_main: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="tel"
              placeholder="Telepon Alternatif"
              value={formData.phone_alternative}
              onChange={(e) => setFormData({ ...formData, phone_alternative: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email Utama"
              value={formData.email_main}
              onChange={(e) => setFormData({ ...formData, email_main: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email Alternatif"
              value={formData.email_alternative}
              onChange={(e) => setFormData({ ...formData, email_alternative: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="url"
              placeholder="Website"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="tel"
              placeholder="WhatsApp"
              value={formData.whatsapp}
              onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Jam Kerja (misal: Senin-Jumat 07:00-15:00)"
              value={formData.office_hours}
              onChange={(e) => setFormData({ ...formData, office_hours: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Latitude"
              step="0.00001"
              value={formData.latitude}
              onChange={(e) => setFormData({ ...formData, latitude: parseFloat(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Longitude"
              step="0.00001"
              value={formData.longitude}
              onChange={(e) => setFormData({ ...formData, longitude: parseFloat(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-4">
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                <CheckIcon className="w-5 h-5" />
                Simpan
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-2 px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
              >
                <XMarkIcon className="w-5 h-5" />
                Batal
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Alamat</h3>
            <p className="text-gray-600">{data?.address || '-'}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Telepon</h3>
            <p className="text-gray-600">
              {data?.phone_main}
              {data?.phone_alternative && ` / ${data.phone_alternative}`}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Email</h3>
            <p className="text-gray-600">
              {data?.email_main}
              {data?.email_alternative && <br />}
              {data?.email_alternative && data.email_alternative}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Website & WhatsApp</h3>
            <p className="text-gray-600">
              {data?.website || '-'}
              <br />
              {data?.whatsapp || '-'}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 md:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Jam Kerja</h3>
            <p className="text-gray-600">{data?.office_hours || '-'}</p>
          </div>
        </div>
      )}
    </div>
  );
}
