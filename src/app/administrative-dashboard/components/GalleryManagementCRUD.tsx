'use client';

import { useState, useEffect } from 'react';
import { galleryService } from '@/lib/facilityService';
import { storageService } from '@/lib/storageService';
import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';

interface Gallery {
  id?: string;
  title: string;
  description?: string;
  image_url: string;
  category: string;
  is_published: boolean;
}

export default function GalleryManagementCRUD() {
  const [gallery, setGallery] = useState<Gallery[]>([]);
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

  const [formData, setFormData] = useState<Gallery>({
    title: '',
    description: '',
    image_url: '',
    category: '',
    is_published: true,
  });

  const loadGallery = async () => {
    try {
      setLoading(true);
      const result = await galleryService.getGallery(true);
      if (result.success) {
        setGallery(result.data || []);
      }
    } catch (error) {
      console.error('Load gallery error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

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
      const galleryData = {
        ...formData,
        image_url: finalImageUrl,
      };

      let result;
      if (editingId) {
        result = await galleryService.updateGallery(editingId, galleryData);
        if (result.success) {
          setSuccessMessage('✅ Galeri berhasil diperbarui');
          setEditingId(null);
          await loadGallery();
        } else {
          setSuccessMessage(`Error: ${result.error}`);
        }
      } else {
        result = await galleryService.createGallery(galleryData, adminId || '');
        if (result.success) {
          setSuccessMessage('✅ Galeri berhasil ditambahkan');
          await loadGallery();
        } else {
          setSuccessMessage(`Error: ${result.error}`);
        }
      }

      setTimeout(() => {
        loadGallery();
        
        if (editingId) {
          setFileSelected(false);
        } else {
          setFormData({
            title: '',
            description: '',
            image_url: '',
            category: '',
            is_published: true,
          });
          setImagePreview('');
          setFileSelected(false);
          setEditingId(null);
          setIsFormOpen(false);
        }
        
        try {
          const timestamp = new Date().getTime();
          localStorage.setItem('last_gallery_update', timestamp.toString());
        } catch (e) {
          // Storage write failed, continue anyway
        }
      }, 1500);
    } catch (error) {
      console.error('Submit error:', error);
      setSuccessMessage(`Error: ${error}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus gambar ini?')) return;

    try {
      const result = await galleryService.deleteGallery(id);
      if (result.success) {
        setSuccessMessage('Galeri berhasil dihapus');
        // Reload immediately after successful delete
        await loadGallery();
        setTimeout(() => setSuccessMessage(''), 2000);
      } else {
        setSuccessMessage(`Error: ${result.error}`);
        setTimeout(() => setSuccessMessage(''), 2000);
      }
    } catch (error) {
      console.error('Delete error:', error);
      setSuccessMessage(`Error: ${error}`);
      setTimeout(() => setSuccessMessage(''), 2000);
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
      const result = await storageService.uploadPhoto(file, 'school-photos', 'gallery');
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

  const handleEdit = (item: Gallery) => {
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
        <h2 className="text-2xl font-bold text-gray-900">Manajemen Galeri Sekolah</h2>
        <button
          onClick={() => {
            setFormData({
              title: '',
              description: '',
              image_url: '',
              category: '',
              is_published: true,
            });
            setImagePreview('');
            setEditingId(null);
            setIsFormOpen(!isFormOpen);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <PlusIcon className="w-5 h-5" />
          Tambah Foto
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
            {editingId ? 'Edit Foto' : 'Tambah Foto Baru'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Judul Foto"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <div className="border-t pt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Foto Galeri</label>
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
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Pilih Kategori</option>
              <option value="Acara Sekolah">Acara Sekolah</option>
              <option value="Infrastruktur">Infrastruktur</option>
              <option value="Aktivitas Siswa">Aktivitas Siswa</option>
              <option value="Kegiatan Belajar">Kegiatan Belajar</option>
              <option value="Lainnya">Lainnya</option>
            </select>
            <textarea
              placeholder="Deskripsi"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-20"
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gallery.length === 0 ? (
          <div className="col-span-full text-center text-gray-500 py-8">
            Tidak ada foto
          </div>
        ) : (
          gallery.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              {item.image_url && (
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-xs text-gray-500 mb-3">{item.category}</p>
                {item.description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                )}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex-1 text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    <PencilIcon className="w-4 h-4 inline mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id || '')}
                    className="flex-1 text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    <TrashIcon className="w-4 h-4 inline mr-1" />
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
