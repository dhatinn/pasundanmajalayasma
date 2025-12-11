'use client';

import { useState, useEffect } from 'react';
import { visionMissionService } from '@/lib/schoolService';
import { PencilIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface VisionMission {
  id?: string;
  vision: string;
  mission: string;
  goals: string;
}

export default function VisionMissionManagementCRUD() {
  const [data, setData] = useState<VisionMission | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [adminId] = useState(
    typeof window !== 'undefined' ? localStorage.getItem('user_id') : ''
  );

  const [formData, setFormData] = useState({
    vision: '',
    mission: '',
    goals: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await visionMissionService.getVisionMission();
      if (result.success && result.data) {
        setData(result.data);
        setFormData({
          vision: result.data.vision,
          mission: result.data.mission,
          goals: result.data.goals,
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
        const result = await visionMissionService.createVisionMission(formData, adminId || '');
        if (result.success) {
          setSuccessMessage('Data visi misi berhasil ditambahkan');
          setData(result.data);
        }
      } else {
        const result = await visionMissionService.updateVisionMission(data.id, formData, adminId || '');
        if (result.success) {
          setSuccessMessage('Data visi misi berhasil diperbarui');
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
        <h2 className="text-2xl font-bold text-gray-900">Manajemen Visi Misi</h2>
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
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Visi Sekolah
              </label>
              <textarea
                value={formData.vision}
                onChange={(e) => setFormData({ ...formData, vision: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Misi Sekolah
              </label>
              <textarea
                value={formData.mission}
                onChange={(e) => setFormData({ ...formData, mission: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Tujuan Sekolah
              </label>
              <textarea
                value={formData.goals}
                onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
                required
              />
            </div>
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
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">Visi</h3>
            <p className="text-blue-700 leading-relaxed">{data?.vision}</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg border border-green-200">
            <h3 className="text-lg font-semibold text-green-900 mb-3">Misi</h3>
            <p className="text-green-700 leading-relaxed">{data?.mission}</p>
          </div>
          <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
            <h3 className="text-lg font-semibold text-purple-900 mb-3">Tujuan</h3>
            <p className="text-purple-700 leading-relaxed">{data?.goals}</p>
          </div>
        </div>
      )}
    </div>
  );
}
