'use client';

import { useState, useEffect } from 'react';
import { newsService, NEWS_CATEGORIES } from '@/lib/newsService';
import { storageService } from '@/lib/storageService';
import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';

interface News {
  id?: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image_url?: string;
  author_id: string;
  author_name: string;
  read_time: string;
  is_published: boolean;
}

export default function NewsManagement() {
  const [newsList, setNewsList] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const [fileSelected, setFileSelected] = useState(false);
  const [adminData, setAdminData] = useState({
    id: '',
    name: '',
  });

  const [formData, setFormData] = useState<News>({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    image_url: '',
    author_id: '',
    author_name: '',
    read_time: '',
    is_published: false,
  });

  useEffect(() => {
    // Get admin data from localStorage
    if (typeof window !== 'undefined') {
      const userId = localStorage.getItem('user_id');
      const userName = localStorage.getItem('user_name');
      setAdminData({
        id: userId || '',
        name: userName || '',
      });
    }
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const newsResult = await newsService.getAllNews(adminData.id || '');

      setNewsList(Array.isArray(newsResult) ? newsResult : []);
    } catch (error) {
      console.error('Load data error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validasi field wajib
    if (!formData.title || !formData.excerpt || !formData.content || !formData.category) {
      setSuccessMessage('Error: Semua field wajib diisi!');
      return;
    }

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
      const newsData = {
        ...formData,
        image_url: finalImageUrl,
        author_id: adminData.id || 'anonymous',
        author_name: adminData.name || 'Admin',
      };

      console.log('Submitting news data:', newsData);

      if (editingId) {
        const result = await newsService.updateNews(editingId, newsData);
        console.log('Update result:', result);
        setSuccessMessage('✅ Berita berhasil diperbarui');
        setEditingId(null);
      } else {
        const result = await newsService.createNews(newsData);
        console.log('Create result:', result);
        setSuccessMessage('✅ Berita berhasil ditambahkan');
      }

      setTimeout(() => {
        loadData();
        
        if (editingId) {
          setFileSelected(false);
        } else {
          setFormData({
            title: '',
            excerpt: '',
            content: '',
            category: '',
            image_url: '',
            author_id: '',
            author_name: '',
            read_time: '',
            is_published: false,
          });
          setImagePreview('');
          setFileSelected(false);
          setEditingId(null);
          setIsFormOpen(false);
        }
        
        try {
          const timestamp = new Date().getTime();
          localStorage.setItem('last_news_update', timestamp.toString());
        } catch (e) {
          // Storage write failed, continue anyway
        }
      }, 2000);
    } catch (error: any) {
      console.error('Submit error:', error);
      setSuccessMessage(`❌ Error: ${error.message || 'Gagal menyimpan berita'}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus berita ini?')) return;

    try {
      await newsService.deleteNews(id);
      setSuccessMessage('Berita berhasil dihapus');
      loadData();
      setTimeout(() => setSuccessMessage(''), 2000);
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
      const result = await storageService.uploadPhoto(file, 'school-photos', 'news');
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

  const handleEdit = (news: News) => {
    setFormData(news);
    setEditingId(news.id || null);
    setImagePreview(news.image_url || '');
    setFileSelected(false);
    setIsFormOpen(true);
  };

  if (loading) {
    return <div className="p-4 text-center">Memuat data...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Manajemen Berita</h2>
        <button
          onClick={() => {
            setFormData({
              title: '',
              excerpt: '',
              content: '',
              category: '',
              image_url: '',
              author_id: '',
              author_name: '',
              read_time: '',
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
          Tambah Berita
        </button>
      </div>

      {successMessage && (
        <div className={`p-4 border rounded-lg ${
          successMessage.includes('❌') || successMessage.includes('Error')
            ? 'bg-red-50 border-red-200 text-red-700'
            : 'bg-green-50 border-green-200 text-green-700'
        }`}>
          {successMessage}
        </div>
      )}

      {isFormOpen && (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
          <h3 className="text-xl font-semibold mb-4">
            {editingId ? 'Edit Berita' : 'Tambah Berita Baru'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Judul"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <textarea
              placeholder="Ringkasan"
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-20"
              required
            />
            <textarea
              placeholder="Konten"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
              required
            />
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Pilih Kategori</option>
              {NEWS_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
            
            <div className="border-t pt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Foto Berita</label>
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
            <input
              type="text"
              placeholder="Waktu Baca (misal: 5 menit)"
              value={formData.read_time}
              onChange={(e) => setFormData({ ...formData, read_time: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Judul</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Kategori</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Penulis</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {newsList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                    Tidak ada berita
                  </td>
                </tr>
              ) : (
                newsList.map((news) => (
                  <tr key={news.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{news.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{news.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{news.author_name}</td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          news.is_published
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {news.is_published ? 'Dipublikasikan' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm flex gap-2">
                      <button
                        onClick={() => handleEdit(news)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <PencilIcon className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(news.id || '')}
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
