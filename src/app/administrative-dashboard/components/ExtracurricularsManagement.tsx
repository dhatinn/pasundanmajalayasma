'use client';

import { useState, useEffect } from 'react';
import { extracurricularsService } from '@/lib/adminServices';
import { TrashIcon, PencilIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

interface Extracurricular {
  id: string;
  name: string;
  category: string;
  description: string;
  schedule: string;
  location: string;
  sponsor_name: string;
  sponsor_contact: string;
  image_url: string;
  member_count: number;
  is_published: boolean;
  created_at: string;
}

export default function ExtracurricularsManagement() {
  const [items, setItems] = useState<Extracurricular[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Sports',
    description: '',
    schedule: '',
    location: '',
    sponsor_name: '',
    sponsor_contact: '',
    image_url: '',
    member_count: 0,
  });

  const categories = ['Sports', 'Academic', 'Arts', 'Leadership', 'Technology'];

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await extracurricularsService.getAll();
      setItems(data);
    } catch (error) {
      console.error('Error loading extracurriculars:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await extracurricularsService.update(editingId, formData);
      } else {
        await extracurricularsService.create(formData);
      }
      setFormData({
        name: '',
        category: 'Sports',
        description: '',
        schedule: '',
        location: '',
        sponsor_name: '',
        sponsor_contact: '',
        image_url: '',
        member_count: 0,
      });
      setShowForm(false);
      setEditingId(null);
      loadItems();
    } catch (error) {
      console.error('Error saving extracurricular:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus?')) {
      try {
        await extracurricularsService.delete(id);
        loadItems();
      } catch (error) {
        console.error('Error deleting item:', error);
      }
    }
  };

  const handlePublish = async (id: string, isPublished: boolean) => {
    try {
      await extracurricularsService.update(id, { is_published: !isPublished });
      loadItems();
    } catch (error) {
      console.error('Error updating item:', error);
    }
  };

  const handleEdit = (item: Extracurricular) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      category: item.category,
      description: item.description,
      schedule: item.schedule,
      location: item.location,
      sponsor_name: item.sponsor_name,
      sponsor_contact: item.sponsor_contact,
      image_url: item.image_url,
      member_count: item.member_count,
    });
    setShowForm(true);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Sports':
        return 'bg-red-100 text-red-800';
      case 'Academic':
        return 'bg-blue-100 text-blue-800';
      case 'Arts':
        return 'bg-purple-100 text-purple-800';
      case 'Leadership':
        return 'bg-green-100 text-green-800';
      case 'Technology':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">🎯 Manajemen Ekstrakurikuler</h2>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setFormData({
              name: '',
              category: 'Sports',
              description: '',
              schedule: '',
              location: '',
              sponsor_name: '',
              sponsor_contact: '',
              image_url: '',
              member_count: 0,
            });
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          {showForm ? 'Tutup' : '➕ Tambah Ekstrakurikuler'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md h-20"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jadwal</label>
              <input
                type="text"
                placeholder="Senin & Kamis, 15:30 - 17:30"
                value={formData.schedule}
                onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pembimbing</label>
              <input
                type="text"
                value={formData.sponsor_name}
                onChange={(e) => setFormData({ ...formData, sponsor_name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kontak Pembimbing</label>
              <input
                type="text"
                value={formData.sponsor_contact}
                onChange={(e) => setFormData({ ...formData, sponsor_contact: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah Anggota</label>
              <input
                type="number"
                value={formData.member_count}
                onChange={(e) => setFormData({ ...formData, member_count: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">URL Gambar</label>
              <input
                type="url"
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <button
              type="submit"
              className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
            >
              {editingId ? 'Update' : 'Simpan'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              className="flex-1 bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src={item.image_url || 'https://images.unsplash.com/photo-1552664730-d307ca884978'} alt={item.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-gray-900">{item.name}</h3>
                  <span className={`inline-block px-2 py-1 text-xs rounded ${getCategoryColor(item.category)}`}>
                    {item.category}
                  </span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                <div className="text-xs text-gray-500 mt-2 space-y-1">
                  <p>⏰ {item.schedule}</p>
                  <p>📍 {item.location}</p>
                  <p>👨‍🏫 {item.sponsor_name} ({item.sponsor_contact})</p>
                  <p>👥 {item.member_count} anggota</p>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handlePublish(item.id, item.is_published)}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-sm py-1 rounded flex items-center justify-center gap-1"
                  >
                    {item.is_published ? (
                      <>
                        <EyeIcon className="w-4 h-4" /> Unpublish
                      </>
                    ) : (
                      <>
                        <EyeSlashIcon className="w-4 h-4" /> Publish
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white text-sm py-1 rounded flex items-center justify-center gap-1"
                  >
                    <PencilIcon className="w-4 h-4" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm py-1 rounded flex items-center justify-center gap-1"
                  >
                    <TrashIcon className="w-4 h-4" /> Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
