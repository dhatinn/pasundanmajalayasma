'use client';

import { useState, useEffect } from 'react';
import { schoolStatsService } from '@/lib/adminServices';

export default function StatsManagement() {
  const [stats, setStats] = useState<any>({
    active_teachers: 0,
    active_students: 0,
    total_alumni: 0,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await schoolStatsService.getStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: number) => {
    setStats(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await schoolStatsService.updateStats(stats);
      setStats(updated);
      alert('Statistik berhasil diperbarui');
    } catch (error) {
      alert('Gagal menyimpan statistik');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-onBackground">Kelola Statistik Sekolah</h2>

      <div className="bg-white rounded-lg p-6 space-y-6">
        <div>
          <label className="block text-sm font-semibold text-onBackground mb-2">
            Jumlah Guru Aktif
          </label>
          <input
            type="number"
            value={stats.active_teachers}
            onChange={(e) => handleChange('active_teachers', parseInt(e.target.value))}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-onBackground mb-2">
            Jumlah Siswa Aktif
          </label>
          <input
            type="number"
            value={stats.active_students}
            onChange={(e) => handleChange('active_students', parseInt(e.target.value))}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-onBackground mb-2">
            Total Alumni
          </label>
          <input
            type="number"
            value={stats.total_alumni}
            onChange={(e) => handleChange('total_alumni', parseInt(e.target.value))}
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
