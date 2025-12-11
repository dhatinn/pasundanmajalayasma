'use client';

import { useState, useEffect } from 'react';
import { schoolStatsService } from '@/lib/schoolService';
import { PencilIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface Stats {
  id?: string;
  active_teachers: number;
  active_students: number;
  total_alumni: number;
}

export default function StatsManagementCRUD() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [adminId] = useState(
    typeof window !== 'undefined' ? localStorage.getItem('user_id') : ''
  );

  const [formData, setFormData] = useState({
    active_teachers: 0,
    active_students: 0,
    total_alumni: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const result = await schoolStatsService.getStats();
      if (result.success && result.data) {
        setStats(result.data);
        setFormData({
          active_teachers: result.data.active_teachers,
          active_students: result.data.active_students,
          total_alumni: result.data.total_alumni,
        });
      }
    } catch (error) {
      console.error('Load stats error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (!stats?.id) {
        const result = await schoolStatsService.createStats(formData, adminId || '');
        if (result.success) {
          setSuccessMessage('Data statistik berhasil ditambahkan');
          setStats(result.data);
        }
      } else {
        const result = await schoolStatsService.updateStats(stats.id, formData, adminId || '');
        if (result.success) {
          setSuccessMessage('Data statistik berhasil diperbarui');
          setStats(result.data);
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
        <h2 className="text-2xl font-bold text-gray-900">Manajemen Statistik Sekolah</h2>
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
                Jumlah Guru Aktif
              </label>
              <input
                type="number"
                value={formData.active_teachers}
                onChange={(e) =>
                  setFormData({ ...formData, active_teachers: parseInt(e.target.value) })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Jumlah Siswa Aktif
              </label>
              <input
                type="number"
                value={formData.active_students}
                onChange={(e) =>
                  setFormData({ ...formData, active_students: parseInt(e.target.value) })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Total Alumni
              </label>
              <input
                type="number"
                value={formData.total_alumni}
                onChange={(e) =>
                  setFormData({ ...formData, total_alumni: parseInt(e.target.value) })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-600 mb-2">Jumlah Guru Aktif</p>
            <p className="text-3xl font-bold text-blue-600">{stats?.active_teachers || 0}</p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg border border-green-200">
            <p className="text-sm text-gray-600 mb-2">Jumlah Siswa Aktif</p>
            <p className="text-3xl font-bold text-green-600">{stats?.active_students || 0}</p>
          </div>
          <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
            <p className="text-sm text-gray-600 mb-2">Total Alumni</p>
            <p className="text-3xl font-bold text-purple-600">{stats?.total_alumni || 0}</p>
          </div>
        </div>
      )}
    </div>
  );
}
