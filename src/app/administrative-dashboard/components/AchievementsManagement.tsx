'use client';

import { useState, useEffect } from 'react';
import { achievementsService } from '@/lib/adminServices';
import { PencilIcon, TrashIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

export default function AchievementsManagement() {
  const [achievements, setAchievements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<any>({
    student_name: '',
    achievement_title: '',
    competition_name: '',
    level: 'National',
    description: '',
    image_url: '',
    category: 'Academic',
    medal: 'Gold',
  });

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    try {
      const data = await achievementsService.getAll();
      setAchievements(data || []);
    } catch (error) {
      console.error('Error loading achievements:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const adminId = localStorage.getItem('admin_id');
      await achievementsService.create({
        ...formData,
        created_by: adminId,
      });
      alert('Prestasi berhasil ditambahkan');
      loadAchievements();
      setShowForm(false);
      setFormData({
        student_name: '',
        achievement_title: '',
        competition_name: '',
        level: 'National',
        description: '',
        image_url: '',
        category: 'Academic',
        medal: 'Gold',
      });
    } catch (error) {
      alert('Gagal menambahkan prestasi');
      console.error(error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus prestasi ini?')) return;
    try {
      await achievementsService.delete(id);
      loadAchievements();
    } catch (error) {
      alert('Gagal menghapus prestasi');
    }
  };

  const handlePublish = async (id: string) => {
    try {
      await achievementsService.publish(id);
      loadAchievements();
    } catch (error) {
      alert('Gagal mempublikasikan prestasi');
    }
  };

  const handleUnpublish = async (id: string) => {
    try {
      await achievementsService.unpublish(id);
      loadAchievements();
    } catch (error) {
      alert('Gagal membatalkan publikasi prestasi');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-onBackground">Kelola Prestasi</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-brand-forest text-white rounded-lg font-semibold"
        >
          + Tambah Prestasi
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg p-6 space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Nama Siswa"
              value={formData.student_name}
              onChange={(e) => setFormData({ ...formData, student_name: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg"
            />
            <input
              type="text"
              placeholder="Judul Prestasi"
              value={formData.achievement_title}
              onChange={(e) => setFormData({ ...formData, achievement_title: e.target.value })}
              required
              className="w-full px-4 py-2 border border-border rounded-lg"
            />
            <input
              type="text"
              placeholder="Nama Kompetisi"
              value={formData.competition_name}
              onChange={(e) => setFormData({ ...formData, competition_name: e.target.value })}
              required
              className="w-full px-4 py-2 border border-border rounded-lg"
            />
            <select
              value={formData.level}
              onChange={(e) => setFormData({ ...formData, level: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg"
            >
              <option>District</option>
              <option>Provincial</option>
              <option>National</option>
              <option>International</option>
            </select>
            <select
              value={formData.medal}
              onChange={(e) => setFormData({ ...formData, medal: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg"
            >
              <option>Gold</option>
              <option>Silver</option>
              <option>Bronze</option>
            </select>
            <textarea
              placeholder="Deskripsi"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={2}
              className="w-full px-4 py-2 border border-border rounded-lg"
            />
            <input
              type="url"
              placeholder="URL Gambar"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              className="w-full px-4 py-2 border border-border rounded-lg"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-brand-forest text-white rounded-lg font-semibold"
              >
                Simpan
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 px-4 py-2 border border-border rounded-lg"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-surface border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Siswa</th>
              <th className="px-4 py-3 text-left font-semibold">Prestasi</th>
              <th className="px-4 py-3 text-left font-semibold">Level</th>
              <th className="px-4 py-3 text-center font-semibold">Status</th>
              <th className="px-4 py-3 text-center font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {achievements.map((item) => (
              <tr key={item.id} className="hover:bg-surface/50">
                <td className="px-4 py-3">{item.student_name}</td>
                <td className="px-4 py-3">{item.achievement_title}</td>
                <td className="px-4 py-3">{item.level}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    item.is_published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {item.is_published ? 'Dipublikasikan' : 'Draft'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2 justify-center">
                    {item.is_published ? (
                      <button onClick={() => handleUnpublish(item.id)} className="p-2 text-yellow-600 hover:bg-yellow-50 rounded">
                        <EyeSlashIcon width={18} height={18} />
                      </button>
                    ) : (
                      <button onClick={() => handlePublish(item.id)} className="p-2 text-green-600 hover:bg-green-50 rounded">
                        <EyeIcon width={18} height={18} />
                      </button>
                    )}
                    <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded">
                      <TrashIcon width={18} height={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
