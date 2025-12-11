'use client';

import { useState, useEffect } from 'react';
import { visionMissionService } from '@/lib/adminServices';

export default function VisionMissionManagement() {
  const [data, setData] = useState<any>({
    vision: '',
    mission: '',
    goals: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const result = await visionMissionService.get();
      if (result) {
        setData(result);
      }
    } catch (error) {
      console.error('Error loading vision & mission:', error);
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
      const updated = await visionMissionService.update(data);
      setData(updated);
      alert('Visi & Misi berhasil diperbarui');
    } catch (error) {
      alert('Gagal menyimpan Visi & Misi');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-onBackground">Kelola Visi & Misi</h2>

      <div className="bg-white rounded-lg p-6 space-y-6">
        <div>
          <label className="block text-sm font-semibold text-onBackground mb-2">
            Visi
          </label>
          <textarea
            value={data.vision}
            onChange={(e) => handleChange('vision', e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-onBackground mb-2">
            Misi
          </label>
          <textarea
            value={data.mission}
            onChange={(e) => handleChange('mission', e.target.value)}
            rows={4}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-onBackground mb-2">
            Tujuan/Goals
          </label>
          <textarea
            value={data.goals}
            onChange={(e) => handleChange('goals', e.target.value)}
            rows={3}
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
