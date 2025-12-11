'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

interface SchoolStatistics {
  id?: string;
  total_achievements: number;
  academic_achievements: number;
  non_academic_achievements: number;
  international_achievements: number;
  updated_by?: string;
  updated_at?: string;
}

export default function AchievementStatsManagement() {
  const [stats, setStats] = useState<SchoolStatistics>({
    total_achievements: 0,
    academic_achievements: 0,
    non_academic_achievements: 0,
    international_achievements: 0,
  });
  const [originalStats, setOriginalStats] = useState<SchoolStatistics>({
    total_achievements: 0,
    academic_achievements: 0,
    non_academic_achievements: 0,
    international_achievements: 0,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [adminId] = useState(
    typeof window !== 'undefined' ? localStorage.getItem('user_id') : ''
  );

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      setErrorMessage('');
      const { data, error } = await supabase
        .from('school_statistics')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      
      if (data) {
        setStats(data);
        setOriginalStats(data); // Simpan data original untuk referensi
      }
    } catch (error) {
      console.error('Load stats error:', error);
      setErrorMessage('Gagal memuat data statistik');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setSaving(true);

    try {
      const statsData = {
        total_achievements: stats.total_achievements,
        academic_achievements: stats.academic_achievements,
        non_academic_achievements: stats.non_academic_achievements,
        international_achievements: stats.international_achievements,
        updated_by: adminId || 'system',
        updated_at: new Date().toISOString(),
      };

      console.log('Saving stats:', statsData);

      if (stats.id) {
        const { error, data } = await supabase
          .from('school_statistics')
          .update(statsData)
          .eq('id', stats.id)
          .select();

        if (error) {
          console.error('Update error:', error);
          throw error;
        }
        
        console.log('Updated data:', data);
        if (data && data[0]) {
          setStats(data[0]);
          setOriginalStats(data[0]);
        }
        setSuccessMessage('✅ Statistik prestasi berhasil diperbarui');
      } else {
        const { error, data } = await supabase
          .from('school_statistics')
          .insert([statsData])
          .select();

        if (error) {
          console.error('Insert error:', error);
          throw error;
        }
        
        console.log('Inserted data:', data);
        if (data && data[0]) {
          setStats(data[0]);
          setOriginalStats(data[0]);
        }
        setSuccessMessage('✅ Statistik prestasi berhasil ditambahkan');
      }

      // Biarkan pesan sukses muncul lebih lama
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    } catch (error) {
      console.error('Submit error:', error);
      setErrorMessage('❌ Error: ' + (error as any).message);
      // Revert ke data original jika ada error
      setStats(originalStats);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setStats(originalStats);
    setErrorMessage('');
    setSuccessMessage('');
  };

  if (loading) {
    return <div className="p-4 text-center">Memuat data...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Statistik Prestasi Siswa</h2>
        <p className="text-gray-600 text-sm mt-1">Kelola data statistik prestasi siswa untuk ditampilkan di homepage</p>
      </div>

      {successMessage && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {errorMessage}
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Total Prestasi 2024
              </label>
              <input
                type="number"
                value={stats.total_achievements}
                onChange={(e) => setStats({ ...stats, total_achievements: parseInt(e.target.value) })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-2xl font-bold"
                min="0"
              />
              <p className="text-gray-500 text-xs mt-1">Jumlah total prestasi yang diraih siswa dalam tahun 2024</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Prestasi Akademik
              </label>
              <input
                type="number"
                value={stats.academic_achievements}
                onChange={(e) => setStats({ ...stats, academic_achievements: parseInt(e.target.value) })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-2xl font-bold"
                min="0"
              />
              <p className="text-gray-500 text-xs mt-1">Prestasi akademik (Olimpiade, Kompetisi Sains, dll)</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Prestasi Non-Akademik
              </label>
              <input
                type="number"
                value={stats.non_academic_achievements}
                onChange={(e) => setStats({ ...stats, non_academic_achievements: parseInt(e.target.value) })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-2xl font-bold"
                min="0"
              />
              <p className="text-gray-500 text-xs mt-1">Prestasi non-akademik (Olahraga, Seni, Kepemimpinan, dll)</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Tingkat Internasional
              </label>
              <input
                type="number"
                value={stats.international_achievements}
                onChange={(e) => setStats({ ...stats, international_achievements: parseInt(e.target.value) })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-2xl font-bold"
                min="0"
              />
              <p className="text-gray-500 text-xs mt-1">Prestasi tingkat internasional</p>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
            >
              Simpan Perubahan
            </button>
            <button
              type="button"
              onClick={loadStats}
              className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-semibold"
            >
              Batal
            </button>
          </div>
        </form>
      </div>

      {/* Preview Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg border border-blue-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Preview di Homepage</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg text-center shadow-sm border border-blue-100">
            <div className="text-3xl font-bold text-blue-600">{stats.total_achievements}</div>
            <div className="text-sm text-gray-600 mt-2">Total Prestasi 2024</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center shadow-sm border border-green-100">
            <div className="text-3xl font-bold text-green-600">{stats.academic_achievements}</div>
            <div className="text-sm text-gray-600 mt-2">Prestasi Akademik</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center shadow-sm border border-purple-100">
            <div className="text-3xl font-bold text-purple-600">{stats.non_academic_achievements}</div>
            <div className="text-sm text-gray-600 mt-2">Prestasi Non-Akademik</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center shadow-sm border border-orange-100">
            <div className="text-3xl font-bold text-orange-600">{stats.international_achievements}</div>
            <div className="text-sm text-gray-600 mt-2">Tingkat Internasional</div>
          </div>
        </div>
      </div>
    </div>
  );
}
