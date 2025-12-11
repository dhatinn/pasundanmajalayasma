'use client';

import { useState } from 'react';
import { seedAllData, clearAllData } from '@/lib/seedAllData';

export default function AllDataSeedPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const handleSeedAllData = async () => {
    setLoading(true);
    try {
      const adminId = localStorage.getItem('admin_id');
      if (!adminId) {
        setMessageType('error');
        setMessage('❌ Admin ID tidak ditemukan. Silakan login kembali.');
        setLoading(false);
        return;
      }

      await seedAllData(adminId);
      setMessageType('success');
      setMessage('✅ Semua data berhasil ditambahkan ke database! Termasuk:\n- 4 Prestasi\n- 6 Galeri Foto\n- 6 Ekstrakurikuler\n- 7 Sarana & Prasarana');
    } catch (error: any) {
      setMessageType('error');
      setMessage(`❌ Gagal menambahkan data ke database: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleClearAllData = async () => {
    if (!confirm('⚠️ Apakah Anda yakin ingin menghapus SEMUA data? Tindakan ini tidak dapat dibatalkan!')) {
      return;
    }

    setLoading(true);
    try {
      await clearAllData();
      setMessageType('success');
      setMessage('✅ Semua data berhasil dihapus dari database');
    } catch (error: any) {
      setMessageType('error');
      setMessage(`❌ Gagal menghapus data: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">📥 Seed Semua Data</h1>
        <p className="text-gray-600 mb-6">
          Import semua data demo ke database Supabase termasuk prestasi, galeri, ekstrakurikuler, dan sarana
        </p>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg whitespace-pre-wrap ${
              messageType === 'success'
                ? 'bg-green-50 border border-green-200 text-green-800'
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}
          >
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">📚 Data yang akan di-seed:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✓ 4 Prestasi Siswa</li>
              <li>✓ 6 Foto Galeri Sekolah</li>
              <li>✓ 6 Ekstrakurikuler</li>
              <li>✓ 7 Sarana & Prasarana</li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h3 className="font-semibold text-amber-900 mb-2">⚠️ Catatan Penting:</h3>
            <ul className="text-sm text-amber-800 space-y-1">
              <li>✓ Pastikan SQL Schema sudah dijalankan</li>
              <li>✓ Data akan ditambahkan dengan gambar dari Unsplash</li>
              <li>✓ Anda dapat mengedit atau menghapus data nanti</li>
            </ul>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleSeedAllData}
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            {loading ? '⏳ Sedang memproses...' : '📥 Import Semua Data'}
          </button>

          <button
            onClick={handleClearAllData}
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            {loading ? '⏳ Sedang memproses...' : '🗑️ Hapus Semua Data'}
          </button>
        </div>
      </div>

      {/* Preview Data */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">📋 Preview Data Demo</h2>

        <div className="space-y-6">
          {/* Achievements Preview */}
          <div className="border-t pt-4">
            <h3 className="font-semibold text-lg text-gray-800 mb-3">🏆 Prestasi (4 data)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-gray-50 p-3 rounded">
                <p className="font-semibold text-sm">Ahmad Fauzi</p>
                <p className="text-xs text-gray-600">Juara 1 Olimpiade Sains Nasional - Fisika</p>
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="font-semibold text-sm">Siti Nurhaliza</p>
                <p className="text-xs text-gray-600">Juara 2 Kompetisi Debat Bahasa Indonesia</p>
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="font-semibold text-sm">Budi Santoso</p>
                <p className="text-xs text-gray-600">Juara Turnamen Basket Regional</p>
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="font-semibold text-sm">Rina Wijaya</p>
                <p className="text-xs text-gray-600">Juara Lomba Tari Tradisional</p>
              </div>
            </div>
          </div>

          {/* Gallery Preview */}
          <div className="border-t pt-4">
            <h3 className="font-semibold text-lg text-gray-800 mb-3">📸 Galeri (6 foto)</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                'Upacara Bendera',
                'Gedung Sekolah',
                'Lab Komputer',
                'Ekstrakurikuler',
                'Perpustakaan',
                'Lapangan Olahraga',
              ].map((title, idx) => (
                <div key={idx} className="bg-gray-100 rounded h-20 flex items-center justify-center">
                  <p className="text-xs text-gray-600 text-center">{title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Extracurriculars Preview */}
          <div className="border-t pt-4">
            <h3 className="font-semibold text-lg text-gray-800 mb-3">🎯 Ekstrakurikuler (6 kegiatan)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {['Basket', 'Pramuka', 'Debat Bahasa', 'Tari Sunda', 'Robotika', 'Voli'].map((name, idx) => (
                <div key={idx} className="bg-gray-50 p-3 rounded">
                  <p className="font-semibold text-sm">{name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Facilities Preview */}
          <div className="border-t pt-4">
            <h3 className="font-semibold text-lg text-gray-800 mb-3">🏢 Sarana & Prasarana (7 item)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                'Ruang Kelas Modern',
                'Laboratorium IPA',
                'Laboratorium Komputer',
                'Perpustakaan',
                'Lapangan Olahraga',
                'Aula Sekolah',
                'UKS',
              ].map((name, idx) => (
                <div key={idx} className="bg-gray-50 p-3 rounded">
                  <p className="text-sm">{name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
