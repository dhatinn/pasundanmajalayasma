'use client';

import { useState, useEffect } from 'react';
import { newsService, News } from '@/lib/newsService';
import { PencilIcon, TrashIcon, EyeIcon, EyeSlashIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function NewsManagement() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingNews, setEditingNews] = useState<News | null>(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      setLoading(true);
      const adminId = localStorage.getItem('admin_id');
      const data = await newsService.getAllNews(adminId || undefined);
      setNews(data);
      setError('');
    } catch (err) {
      setError('Gagal memuat berita');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNews = () => {
    setEditingNews(null);
    setShowModal(true);
  };

  const handleEditNews = (newsItem: News) => {
    setEditingNews(newsItem);
    setShowModal(true);
  };

  const handleDeleteNews = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus berita ini?')) return;

    try {
      await newsService.deleteNews(id);
      setNews(news.filter(n => n.id !== id));
      alert('Berita berhasil dihapus');
    } catch (err) {
      alert('Gagal menghapus berita');
      console.error(err);
    }
  };

  const handlePublish = async (id: string) => {
    try {
      const updated = await newsService.publishNews(id);
      setNews(news.map(n => n.id === id ? updated : n));
    } catch (err) {
      alert('Gagal mempublikasikan berita');
      console.error(err);
    }
  };

  const handleUnpublish = async (id: string) => {
    try {
      const updated = await newsService.unpublishNews(id);
      setNews(news.map(n => n.id === id ? updated : n));
    } catch (err) {
      alert('Gagal membatalkan publikasi berita');
      console.error(err);
    }
  };

  const handleSaveNews = async (newsData: Partial<News>) => {
    try {
      if (editingNews) {
        const updated = await newsService.updateNews(editingNews.id, newsData);
        setNews(news.map(n => n.id === editingNews.id ? updated : n));
        alert('Berita berhasil diperbarui');
      } else {
        const created = await newsService.createNews(newsData);
        setNews([created, ...news]);
        alert('Berita berhasil ditambahkan');
      }
      setShowModal(false);
      setEditingNews(null);
    } catch (err) {
      alert('Gagal menyimpan berita');
      console.error(err);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-onBackground">Manajemen Berita</h2>
        <button
          onClick={handleAddNews}
          className="px-4 py-2 bg-brand-forest text-white rounded-lg font-semibold hover:bg-brand-forest/90 transition-smooth"
        >
          + Tambah Berita
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
          {error}
        </div>
      )}

      {news.length === 0 ? (
        <div className="text-center py-12 bg-surface rounded-lg">
          <p className="text-onBackground/70">Belum ada berita. Mulai dengan membuat berita baru.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-onBackground">Judul</th>
                <th className="px-4 py-3 text-left font-semibold text-onBackground">Kategori</th>
                <th className="px-4 py-3 text-left font-semibold text-onBackground">Penulis</th>
                <th className="px-4 py-3 text-center font-semibold text-onBackground">Status</th>
                <th className="px-4 py-3 text-left font-semibold text-onBackground">Tanggal</th>
                <th className="px-4 py-3 text-center font-semibold text-onBackground">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {news.map((item) => (
                <tr key={item.id} className="hover:bg-surface/50 transition-smooth">
                  <td className="px-4 py-3 font-medium text-onBackground">{item.title}</td>
                  <td className="px-4 py-3 text-onBackground/70">{item.category}</td>
                  <td className="px-4 py-3 text-onBackground/70">{item.author_name}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      item.is_published
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {item.is_published ? 'Dipublikasikan' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-onBackground/70">
                    {new Date(item.created_at).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2 justify-center">
                      {item.is_published ? (
                        <button
                          onClick={() => handleUnpublish(item.id)}
                          className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-smooth"
                          title="Batalkan publikasi"
                        >
                          <EyeSlashIcon width={18} height={18} />
                        </button>
                      ) : (
                        <button
                          onClick={() => handlePublish(item.id)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-smooth"
                          title="Publikasikan"
                        >
                          <EyeIcon width={18} height={18} />
                        </button>
                      )}
                      <button
                        onClick={() => handleEditNews(item)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-smooth"
                        title="Edit"
                      >
                        <PencilIcon width={18} height={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteNews(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-smooth"
                        title="Hapus"
                      >
                        <TrashIcon width={18} height={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-onBackground">
                {editingNews ? 'Edit Berita' : 'Tambah Berita Baru'}
              </h3>
              <button
                onClick={() => {
                  setShowModal(false);
                  setEditingNews(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <XMarkIcon width={24} height={24} />
              </button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                await handleSaveNews({
                  title: formData.get('title') as string,
                  excerpt: formData.get('excerpt') as string,
                  content: formData.get('content') as string,
                  category: formData.get('category') as string,
                  image_url: formData.get('image_url') as string,
                  read_time: formData.get('read_time') as string,
                });
              }}
              className="p-6 space-y-4"
            >
              <input
                type="text"
                name="title"
                placeholder="Judul Berita"
                defaultValue={editingNews?.title || ''}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-forest"
                required
              />
              <input
                type="text"
                name="excerpt"
                placeholder="Ringkasan singkat"
                defaultValue={editingNews?.excerpt || ''}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-forest"
                required
              />
              <textarea
                name="content"
                placeholder="Konten lengkap"
                defaultValue={editingNews?.content || ''}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-forest h-32"
                required
              />
              <select
                name="category"
                defaultValue={editingNews?.category || ''}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-forest"
                required
              >
                <option value="">Pilih Kategori</option>
                <option value="Pengumuman">Pengumuman</option>
                <option value="Berita">Berita</option>
                <option value="Event">Event</option>
                <option value="Tips">Tips</option>
              </select>
              <input
                type="text"
                name="image_url"
                placeholder="URL Gambar"
                defaultValue={editingNews?.image_url || ''}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-forest"
              />
              <input
                type="text"
                name="read_time"
                placeholder="Waktu Baca (mis: 5 menit)"
                defaultValue={editingNews?.read_time || ''}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-forest"
              />
              <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingNews(null);
                  }}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-forest text-white rounded-lg hover:bg-brand-forest/90"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
