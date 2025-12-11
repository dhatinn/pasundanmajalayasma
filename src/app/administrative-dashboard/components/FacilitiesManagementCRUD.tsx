'use client';

import { useState, useEffect, useCallback } from 'react';
import { facilityService } from '@/lib/facilityService';
import { storageService } from '@/lib/storageService';
import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';
import { useAutoRefresh } from '@/lib/hooks/useAutoRefresh';

interface Facility {
  id?: string;
  name: string;
  description: string;
  type: string;
  condition: string;
  image_url?: string;
  location: string;
  is_published: boolean;
}

export default function FacilitiesManagementCRUD() {
  const [facilities, setFacilities] = useState<Facility[]>([]);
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

  const [formData, setFormData] = useState<Facility>({
    name: '',
    description: '',
    type: '',
    condition: '',
    image_url: '',
    location: '',
    is_published: true,
  });

  useEffect(() => {
    loadFacilities();
  }, []);

  const loadFacilitiesCallback = useCallback(async () => {
    console.log('🔄 Auto-refreshing facilities...');
    try {
      const result = await facilityService.getFacilities(true);
      if (result.success) {
        setFacilities(result.data || []);
        console.log('✅ Facilities refreshed:', result.data?.length, 'items');
      }
    } catch (error) {
      console.error('Auto-refresh error:', error);
    }
  }, []);

  // Auto-refresh facilities setiap 5 detik dari database
  useAutoRefresh(loadFacilitiesCallback, 5000);

  const loadFacilities = async () => {
    try {
      setLoading(true);
      const result = await facilityService.getFacilities(true);
      if (result.success) {
        setFacilities(result.data || []);
      }
    } catch (error) {
      console.error('Load facilities error:', error);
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
      console.log('🔄 Saving facility:', formData);
      
      // Update formData dengan finalImageUrl sebelum submit
      const finalFormData = { ...formData, image_url: finalImageUrl };
      
      if (editingId) {
        console.log('✏️ Updating facility ID:', editingId);
        const result = await facilityService.updateFacility(editingId, finalFormData);
        console.log('📤 Update result:', result);
        
        if (result.success) {
          setSuccessMessage('✅ Sarana berhasil diperbarui');
          setEditingId(null);
        } else {
          setSuccessMessage('❌ Gagal memperbarui sarana');
        }
      } else {
        console.log('➕ Creating new facility');
        const result = await facilityService.createFacility(finalFormData, adminId || '');
        console.log('📤 Create result:', result);
        
        if (result.success) {
          setSuccessMessage('✅ Sarana berhasil ditambahkan');
        } else {
          setSuccessMessage('❌ Gagal menambahkan sarana');
        }
      }

      setTimeout(() => {
        console.log('🔄 Reloading facilities...');
        loadFacilities();
        
        if (editingId) {
          setFileSelected(false);
        } else {
          setFormData({
            name: '',
            description: '',
            type: '',
            condition: '',
            image_url: '',
            location: '',
            is_published: true,
          });
          setImagePreview('');
          setFileSelected(false);
          setEditingId(null);
          setIsFormOpen(false);
        }
        
        try {
          const timestamp = new Date().getTime();
          localStorage.setItem('last_facility_update', timestamp.toString());
        } catch (e) {
          // Storage write failed, continue anyway
        }
      }, 1000);
    } catch (error) {
      console.error('❌ Submit error:', error);
      setSuccessMessage('❌ Terjadi kesalahan saat menyimpan');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus sarana ini?')) return;

    try {
      const result = await facilityService.deleteFacility(id);
      if (result.success) {
        setSuccessMessage('Sarana berhasil dihapus');
        loadFacilities();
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
      handlePhotoUploadNew(file);
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoUploadNew = async (file: File) => {
    try {
      setUploading(true);
      const result = await storageService.uploadPhoto(file, 'school-photos', 'facilities');
      if (result.success) {
        setFormData({ ...formData, image_url: result.publicUrl || '' });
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

  const handleEdit = (item: Facility) => {
    setFormData(item);
    setImagePreview(item.image_url || '');
    setFileSelected(false);
    setEditingId(item.id || null);
    setIsFormOpen(true);
  };

  if (loading) {
    return <div className="p-4 text-center">Memuat data...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Manajemen Sarana & Prasarana</h2>
        <button
          onClick={() => {
            setFormData({
              name: '',
              description: '',
              type: '',
              condition: '',
              image_url: '',
              location: '',
              is_published: true,
            });
            setImagePreview('');
            setEditingId(null);
            setIsFormOpen(!isFormOpen);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <PlusIcon className="w-5 h-5" />
          Tambah Sarana
        </button>
      </div>

      {successMessage && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
          {successMessage}
        </div>
      )}

      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-screen overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white flex justify-between items-center">
              <h3 className="text-2xl font-bold">
                {editingId ? '✏️ Edit Sarana' : '➕ Tambah Sarana Baru'}
              </h3>
              <button
                onClick={() => {
                  setIsFormOpen(false);
                  setImagePreview('');
                }}
                className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Sarana *</label>
                  <input
                    type="text"
                    placeholder="Contoh: Ruang Kelas 1"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tipe Sarana *</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Pilih Tipe Sarana</option>
                    <option value="Classroom">Ruang Kelas</option>
                    <option value="Laboratory">Laboratorium</option>
                    <option value="Library">Perpustakaan</option>
                    <option value="Sports">Olahraga</option>
                    <option value="Canteen">Kantin</option>
                    <option value="Prayer Room">Musholla</option>
                    <option value="Other">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Kondisi *</label>
                  <select
                    value={formData.condition}
                    onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Pilih Kondisi</option>
                    <option value="Baik">Baik</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Perlu Perbaikan">Perlu Perbaikan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
                  <input
                    type="text"
                    placeholder="Contoh: Gedung Utama Lantai 1"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi *</label>
                <textarea
                  placeholder="Jelaskan detail sarana ini..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
                  required
                />
              </div>

              <div className="border-t pt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Upload Foto Sarana</label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL Gambar <span className="text-xs text-gray-500">(Opsional - jika tidak ada upload file)</span>
                </label>
                <input
                  type="url"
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

              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <input
                  type="checkbox"
                  id="is_published"
                  checked={formData.is_published}
                  onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                  className="w-4 h-4 rounded"
                />
                <label htmlFor="is_published" className="text-sm font-medium text-gray-700 cursor-pointer">
                  ✅ Publikasikan sarana ini ke halaman publik
                </label>
              </div>

              <div className="flex gap-4 pt-4 border-t">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition"
                >
                  💾 Simpan Sarana
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsFormOpen(false);
                    setImagePreview('');
                  }}
                  className="flex-1 px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-semibold transition"
                >
                  ✕ Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Nama</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Tipe</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Kondisi
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Lokasi
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {facilities.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                    Tidak ada sarana
                  </td>
                </tr>
              ) : (
                facilities.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.type}</td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          item.condition === 'Baik'
                            ? 'bg-green-100 text-green-800'
                            : item.condition === 'Sedang'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {item.condition}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.location}</td>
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
