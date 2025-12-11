'use client';

import { useState, useEffect } from 'react';
import { extracurricularService } from '@/lib/facilityService';
import { EXTRACURRICULAR_CATEGORIES } from '@/lib/schoolService';
import { storageService } from '@/lib/storageService';
import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';

interface Extracurricular {
  id?: string;
  name: string;
  category: string;
  description: string;
  schedule: string;
  location: string;
  sponsor_name?: string;
  sponsor_contact?: string;
  image_url?: string;
  member_count: number;
  is_published: boolean;
}

export default function ExtracurricularsManagementCRUD() {
  const [extracurriculars, setExtracurriculars] = useState<Extracurricular[]>([]);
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

  const [formData, setFormData] = useState<Extracurricular>({
    name: '',
    category: '',
    description: '',
    schedule: '',
    location: '',
    sponsor_name: '',
    sponsor_contact: '',
    image_url: '',
    member_count: 0,
    is_published: true,
  });

  useEffect(() => {
    loadExtracurriculars();
  }, []);

  const loadExtracurriculars = async () => {
    try {
      setLoading(true);
      const result = await extracurricularService.getExtracurriculars(true);
      if (result.success) {
        setExtracurriculars(result.data || []);
      }
    } catch (error) {
      console.error('Load extracurriculars error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        const result = await extracurricularService.updateExtracurricular(editingId, formData);
        if (result.success) {
          setSuccessMessage('Ekstrakurikuler berhasil diperbarui');
          setEditingId(null);
        }
      } else {
        const result = await extracurricularService.createExtracurricular(formData, adminId || '');
        if (result.success) {
          setSuccessMessage('Ekstrakurikuler berhasil ditambahkan');
        }
      }

      setTimeout(() => {
        loadExtracurriculars();
        if (editingId) {
          setFileSelected(false);
        } else {
          setFormData({
            name: '',
            category: '',
            description: '',
            schedule: '',
            location: '',
            sponsor_name: '',
            sponsor_contact: '',
            image_url: '',
            member_count: 0,
            is_published: true,
          });
          setImagePreview('');
          setIsFormOpen(false);
        }
        setSuccessMessage('');
        localStorage.setItem('last_extracurricular_update', new Date().getTime().toString());
      }, 1000);
    } catch (error) {
      console.error('Submit error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus ekstrakurikuler ini?')) return;

    try {
      const result = await extracurricularService.deleteExtracurricular(id);
      if (result.success) {
        setSuccessMessage('Ekstrakurikuler berhasil dihapus');
        loadExtracurriculars();
        setTimeout(() => setSuccessMessage(''), 2000);
      }
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const handleEdit = (item: Extracurricular) => {
    setFormData(item);
    setImagePreview(item.image_url || '');
    setEditingId(item.id || null);
    setFileSelected(false);
    setIsFormOpen(true);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
    const maxSize = 5 * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      alert('Format file tidak valid. Gunakan JPG, PNG, atau GIF.');
      return;
    }

    if (file.size > maxSize) {
      alert('Ukuran file terlalu besar. Maksimal 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const imageData = event.target?.result as string;
      setImagePreview(imageData);
      setFileSelected(true);
      handlePhotoUploadNew(file);
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoUploadNew = async (file: File) => {
    setUploading(true);
    try {
      const result = await storageService.uploadPhoto(file, 'school-photos', 'extracurricular');
      setFormData((prev) => ({
        ...prev,
        image_url: result.publicUrl,
      }));
      setImagePreview(result.publicUrl);
      setSuccessMessage('✅ Foto berhasil diunggah');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Upload error:', error);
      setSuccessMessage('❌ Gagal mengunggah foto');
      setTimeout(() => setSuccessMessage(''), 3000);
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return <div className="p-4 text-center">Memuat data...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Manajemen Ekstrakurikuler</h2>
        <button
          onClick={() => {
            setFormData({
              name: '',
              category: '',
              description: '',
              schedule: '',
              location: '',
              sponsor_name: '',
              sponsor_contact: '',
              image_url: '',
              member_count: 0,
              is_published: true,
            });
            setImagePreview('');
            setFileSelected(false);
            setEditingId(null);
            setIsFormOpen(!isFormOpen);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <PlusIcon className="w-5 h-5" />
          Tambah Ekstrakurikuler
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
            {editingId ? 'Edit Ekstrakurikuler' : 'Tambah Ekstrakurikuler Baru'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Nama Ekstrakurikuler"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
              {EXTRACURRICULAR_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <textarea
              placeholder="Deskripsi"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-20"
              required
            />
            <input
              type="text"
              placeholder="Jadwal"
              value={formData.schedule}
              onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Lokasi"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Nama Pembimbing"
              value={formData.sponsor_name}
              onChange={(e) => setFormData({ ...formData, sponsor_name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Kontak Pembimbing"
              value={formData.sponsor_contact}
              onChange={(e) => setFormData({ ...formData, sponsor_contact: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Jumlah Anggota"
              value={formData.member_count}
              onChange={(e) => setFormData({ ...formData, member_count: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_published}
                onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm font-medium">Publikasikan</span>
            </label>

            {/* Photo Upload Section */}
            <div className="border-t pt-4 mt-4">
              <h4 className="font-semibold text-gray-700 mb-3">📸 Foto</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    Pilih Foto
                  </label>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif"
                    onChange={handleFileSelect}
                    disabled={uploading}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Format: JPG, PNG, GIF | Maks: 5MB
                  </p>
                  {uploading && (
                    <p className="text-sm text-blue-600 mt-2">🔄 Mengunggah...</p>
                  )}
                  {successMessage && (
                    <p className="text-sm text-green-600 mt-2">{successMessage}</p>
                  )}
                </div>

                {/* Image Preview */}
                {imagePreview && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-2">Pratinjau:</p>
                    <div className="w-full max-w-md">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-auto rounded-lg border border-gray-300"
                      />
                    </div>
                  </div>
                )}

                {/* URL Fallback */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    atau Masukkan URL Gambar
                  </label>
                  <input
                    type="text"
                    placeholder="https://example.com/image.jpg"
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    disabled={fileSelected}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  />
                  {fileSelected && (
                    <p className="text-xs text-gray-500 mt-1">
                      ℹ️ URL tidak bisa diubah saat file dipilih
                    </p>
                  )}
                </div>
              </div>
            </div>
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
                  setFileSelected(false);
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
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Nama</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Kategori
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Anggota
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {extracurriculars.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                    Tidak ada ekstrakurikuler
                  </td>
                </tr>
              ) : (
                extracurriculars.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.member_count} orang</td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.is_published
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {item.is_published ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <PencilIcon className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id || '')}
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
