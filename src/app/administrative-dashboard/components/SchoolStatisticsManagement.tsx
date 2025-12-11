'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { schoolStatisticsService } from '@/lib/schoolService';
import { useAutoRefresh } from '@/lib/hooks/useAutoRefresh';

interface SchoolStatistics {
  active_students: number;
  active_teachers: number;
  total_achievements: number;
  academic_achievements: number;
  non_academic_achievements: number;
  international_achievements: number;
  years_established: number;
}

const DEFAULT_STATS: SchoolStatistics = {
  active_students: 1200,
  active_teachers: 85,
  total_achievements: 150,
  academic_achievements: 0,
  non_academic_achievements: 0,
  international_achievements: 0,
  years_established: 45,
};

export default function SchoolStatisticsManagement() {
  const [stats, setStats] = useState<SchoolStatistics>(DEFAULT_STATS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadStatistics();
  }, []);

  // Auto-refresh data setiap 5 detik jika tidak sedang edit
  useAutoRefresh(() => {
    if (!isEditing) {
      loadStatistics();
    }
  }, 5000);

  const loadStatistics = async () => {
    try {
      setIsLoading(true);
      const data = await schoolStatisticsService.getStatistics();
      if (data) {
        setStats({
          active_students: data.active_students || DEFAULT_STATS.active_students,
          active_teachers: data.active_teachers || DEFAULT_STATS.active_teachers,
          total_achievements: data.total_achievements || DEFAULT_STATS.total_achievements,
          academic_achievements: data.academic_achievements || DEFAULT_STATS.academic_achievements,
          non_academic_achievements: data.non_academic_achievements || DEFAULT_STATS.non_academic_achievements,
          international_achievements: data.international_achievements || DEFAULT_STATS.international_achievements,
          years_established: data.years_established || DEFAULT_STATS.years_established,
        });
      }
    } catch (error) {
      console.error('Error loading statistics:', error);
      setMessage('❌ Gagal memuat data statistik');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: keyof SchoolStatistics, value: number) => {
    setStats(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setMessage('⏳ Menyimpan data...');
      
      // Log nilai yang akan disimpan
      console.log('🔵 handleSave() called');
      console.log('📊 Stats to save:', stats);
      
      const result = await schoolStatisticsService.updateStatistics(stats, 'admin');
      console.log('✅ Save result:', result);
      
      // Tunggu 500ms untuk database fully commit
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Reload dari database
      console.log('🔄 Reloading statistics from database...');
      await loadStatistics();
      
      console.log('✅ handleSave() completed successfully');
      setMessage('✅ Statistik sekolah berhasil disimpan!');
      setIsEditing(false);
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      console.error('❌ Error in handleSave:', error);
      const errorMessage = error.message || 'Gagal menyimpan statistik sekolah';
      setMessage(`❌ ${errorMessage}`);
      setTimeout(() => setMessage(''), 5000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    loadStatistics();
    setIsEditing(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-text-secondary">Memuat data statistik...</div>
      </div>
    );
  }

  const StatField = ({ label, value, onChange, field }: any) => (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-text-primary">{label}</label>
      {isEditing ? (
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(field, Number(e.target.value))}
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      ) : (
        <div className="text-3xl font-bold text-primary">{value.toLocaleString('id-ID')}</div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Statistik Sekolah</h2>
          <p className="text-text-secondary mt-1">Kelola data statistik yang ditampilkan di public website</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-smooth ${
            isEditing
              ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              : 'bg-primary text-white hover:bg-primary/90'
          }`}
        >
          <Icon name={isEditing ? 'XMarkIcon' : 'PencilIcon'} size={20} variant="outline" />
          <span>{isEditing ? 'Batalkan' : 'Ubah'}</span>
        </button>
      </div>

      {/* Message */}
      {message && (
        <div className={`p-4 rounded-lg ${
          message.includes('✅')
            ? 'bg-green-100 text-green-800 border border-green-300'
            : 'bg-red-100 text-red-800 border border-red-300'
        }`}>
          {message}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-elevation-md border border-border">
          <StatField
            label="Siswa Aktif"
            value={stats.active_students}
            onChange={handleChange}
            field="active_students"
          />
          {!isEditing && (
            <p className="text-xs text-text-secondary mt-2">Jumlah siswa aktif saat ini</p>
          )}
        </div>

        <div className="bg-white rounded-lg p-6 shadow-elevation-md border border-border">
          <StatField
            label="Tenaga Pengajar"
            value={stats.active_teachers}
            onChange={handleChange}
            field="active_teachers"
          />
          {!isEditing && (
            <p className="text-xs text-text-secondary mt-2">Jumlah guru dan tenaga pendidik</p>
          )}
        </div>

        <div className="bg-white rounded-lg p-6 shadow-elevation-md border border-border">
          <StatField
            label="Total Prestasi"
            value={stats.total_achievements}
            onChange={handleChange}
            field="total_achievements"
          />
          {!isEditing && (
            <p className="text-xs text-text-secondary mt-2">Total prestasi yang dicapai</p>
          )}
        </div>

        <div className="bg-white rounded-lg p-6 shadow-elevation-md border border-border">
          <StatField
            label="Tahun Berdiri"
            value={stats.years_established}
            onChange={handleChange}
            field="years_established"
          />
          {!isEditing && (
            <p className="text-xs text-text-secondary mt-2">Masa berdiri sekolah</p>
          )}
        </div>
      </div>

      {/* Achievement Breakdown - Hidden */}

      {/* Action Buttons */}
      {isEditing && (
        <div className="flex items-center justify-end space-x-3">
          <button
            onClick={handleCancel}
            className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-smooth font-semibold"
          >
            Batal
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-semibold transition-smooth ${
              isSaving
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-primary text-white hover:bg-primary/90'
            }`}
          >
            <Icon name="CheckIcon" size={20} variant="solid" />
            <span>{isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
