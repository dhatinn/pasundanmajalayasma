'use client';

import { useState, useEffect } from 'react';
import { achievementsService, ACHIEVEMENT_CATEGORIES, ACHIEVEMENT_LEVELS, ACHIEVEMENT_MEDALS } from '@/lib/schoolService';
import { storageService } from '@/lib/storageService';
import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';

interface Achievement {
  id?: string;
  student_name: string;
  achievement_title: string;
  competition_name: string;
  level: string;
  achievement_date: string;
  description: string;
  image_url?: string;
  category: string;
  medal: string;
  is_published: boolean;
}

export default function AchievementsManagementCRUD() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const [fileSelected, setFileSelected] = useState(false);
  const [adminId] = useState(
    typeof window !== 'undefined' ? localStorage.getItem('user_id') : ''
  );

  const [formData, setFormData] = useState<Achievement>({
    student_name: '',
    achievement_title: '',
    competition_name: '',
    level: '',
    achievement_date: '',
    description: '',
    image_url: '',
    category: '',
    medal: '',
    is_published: false,
  });

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    try {
      setLoading(true);
      const result = await achievementsService.getAchievements(true);
      if (result.success) {
        setAchievements(result.data || []);
      }
    } catch (error) {
      console.error('Load achievements error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Jika file sudah dipilih dan berhasil diupload, gunakan URL dari storage
    // Jika tidak ada file dipilih, gunakan URL manual (opsional)
    let finalImageUrl = '';
    
    if (fileSelected && formData.image_url) {
      // File sudah diupload ke storage
      finalImageUrl = formData.image_url;
    } else if (!fileSelected && formData.image_url) {
      // Menggunakan URL manual
      finalImageUrl = formData.image_url;
    }

    try {
      const achievementData = {
        ...formData,
        image_url: finalImageUrl,
      };

      if (editingId) {
        const result = await achievementsService.updateAchievement(editingId, achievementData);
        if (result.success) {
          setSuccessMessage('✅ Prestasi berhasil diperbarui');
          setEditingId(null);
        }
      } else {
        const result = await achievementsService.createAchievement(achievementData, adminId || '');
        if (result.success) {
          setSuccessMessage('✅ Prestasi berhasil ditambahkan');
        }
      }

      setTimeout(() => {
        loadAchievements();
        
        if (editingId) {
          // Saat edit, jangan tutup form - biarkan user lihat data yang diupdate
          // Reset hanya fileSelected untuk prevent re-upload
          setFileSelected(false);
          // editingId akan di-clear setelah form di-close/batal
        } else {
          // Hanya saat tambah baru, reset form dan tutup
          setFormData({
            student_name: '',
            achievement_title: '',
            competition_name: '',
            level: '',
            achievement_date: '',
            description: '',
            image_url: '',
            category: '',
            medal: '',
            is_published: false,
          });
          setImagePreview('');
          setFileSelected(false);
          setEditingId(null);
          setIsFormOpen(false);
        }
        
        // Force refresh public page dengan window.location.reload simulasi
        // atau broadcast ke public pages via localStorage
        try {
          const timestamp = new Date().getTime();
          localStorage.setItem('last_achievement_update', timestamp.toString());
        } catch (e) {
          // Storage write failed, continue anyway
        }
      }, 1500);
    } catch (error) {
      console.error('Submit error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus prestasi ini?')) return;

    try {
      const result = await achievementsService.deleteAchievement(id);
      if (result.success) {
        setSuccessMessage('Prestasi berhasil dihapus');
        loadAchievements();
        setTimeout(() => setSuccessMessage(''), 2000);
      }
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validasi tipe file
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      setSuccessMessage('❌ Format file harus JPG, PNG, atau GIF');
      return;
    }

    // Validasi ukuran file (5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setSuccessMessage('❌ Ukuran file maksimal 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const preview = reader.result as string;
      setImagePreview(preview);
      setFileSelected(true);
      // Langsung upload tanpa menunggu
      handlePhotoUploadNew(file);
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoUploadNew = async (file: File) => {
    try {
      setUploading(true);
      const result = await storageService.uploadPhoto(file, 'school-photos', 'achievements');
      if (result.success) {
        // Update form data dengan URL dari storage
        setFormData({ ...formData, image_url: result.publicUrl || '' });
        // Update imagePreview dengan URL baru (bukan base64 lokal)
        setImagePreview(result.publicUrl || '');
        setSuccessMessage('✅ Foto berhasil diunggah');
      } else {
        setSuccessMessage(`❌ Gagal mengunggah foto: ${result.error}`);
      }
    } catch (error: any) {
      setSuccessMessage(`❌ Error: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (achievement: Achievement) => {
    setFormData(achievement);
    setImagePreview(achievement.image_url || '');
    setFileSelected(false);
    setEditingId(achievement.id || null);
    setIsFormOpen(true);
  };

  if (loading) {
    return <div className="p-4 text-center">Memuat data...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Manajemen Prestasi Siswa</h2>
        <button
          onClick={() => {
            setFormData({
              student_name: '',
              achievement_title: '',
              competition_name: '',
              level: '',
              achievement_date: '',
              description: '',
              image_url: '',
              category: '',
              medal: '',
              is_published: false,
            });
            setImagePreview('');
            setFileSelected(false);
            setEditingId(null);
            setIsFormOpen(!isFormOpen);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <PlusIcon className="w-5 h-5" />
          Tambah Prestasi
        </button>
      </div>

      {successMessage && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
          {successMessage}
        </div>
      )}

      {isFormOpen && (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
          <h3 className="text-xl font-semibold mb-4">
            {editingId ? 'Edit Prestasi' : 'Tambah Prestasi Baru'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Nama Siswa"
              value={formData.student_name}
              onChange={(e) => setFormData({ ...formData, student_name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Judul Prestasi"
              value={formData.achievement_title}
              onChange={(e) => setFormData({ ...formData, achievement_title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Nama Kompetisi"
              value={formData.competition_name}
              onChange={(e) => setFormData({ ...formData, competition_name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <select
              value={formData.level}
              onChange={(e) => setFormData({ ...formData, level: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Pilih Tingkat</option>
              {ACHIEVEMENT_LEVELS.map((level) => (
                <option key={level.id} value={level.name}>
                  {level.name}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={formData.achievement_date}
              onChange={(e) => setFormData({ ...formData, achievement_date: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Pilih Kategori</option>
              {ACHIEVEMENT_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
            <select
              value={formData.medal}
              onChange={(e) => setFormData({ ...formData, medal: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Pilih Medali</option>
              {ACHIEVEMENT_MEDALS.map((medal) => (
                <option key={medal.id} value={medal.name}>
                  {medal.name}
                </option>
              ))}
            </select>
            <textarea
              placeholder="Deskripsi"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
            />
            
            <div className="border-t pt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Foto Prestasi</label>
              <input
                type="file"
                accept="image/jpeg,image/png,image/gif"
                onChange={handleFileSelect}
                disabled={uploading}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 disabled:opacity-50"
              />
              <p className="text-xs text-gray-500 mt-1">JPG, PNG, GIF (Max 5MB)</p>
              {uploading && <p className="text-sm text-blue-600 mt-2">🔄 Sedang mengunggah...</p>}
              {fileSelected && !uploading && (
                <p className="text-sm text-green-600 mt-2">✅ Foto berhasil diunggah</p>
              )}
              {imagePreview && (
                <div className="mt-4">
                  <p className="text-xs text-gray-600 mb-2">Preview Foto:</p>
                  <img src={imagePreview} alt="Preview" className="max-w-xs h-auto rounded-lg border border-gray-300" />
                </div>
              )}
            </div>

            <div className="border-t pt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL Gambar <span className="text-xs text-gray-500">(Opsional - jika tidak ada upload file)</span>
              </label>
              <input
                type="text"
                placeholder="https://example.com/image.jpg"
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                disabled={fileSelected}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
              {fileSelected && (
                <p className="text-xs text-blue-600 mt-1">💾 Menggunakan foto yang diunggah dari file</p>
              )}
            </div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_published}
                onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm font-medium">Publikasikan</span>
            </label>
            <div className="flex gap-4">
              <button
                type="submit"
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Simpan
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsFormOpen(false);
                  setImagePreview('');
                }}
                className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Nama Siswa
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Prestasi
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Tingkat
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Medali
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {achievements.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                    Tidak ada prestasi
                  </td>
                </tr>
              ) : (
                achievements.map((achievement) => (
                  <tr key={achievement.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{achievement.student_name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {achievement.achievement_title}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{achievement.level}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="px-2 py-1 rounded text-xs font-semibold bg-yellow-100 text-yellow-800">
                        {achievement.medal}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          achievement.is_published
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {achievement.is_published ? 'Dipublikasikan' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm flex gap-2">
                      <button
                        onClick={() => handleEdit(achievement)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <PencilIcon className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(achievement.id || '')}
                        className="text-red-600 hover:text-red-800"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
