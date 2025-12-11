'use client';

import { useState } from 'react';
import { seedNewsData, clearNewsData } from '@/lib/seedNewsData';

export default function DataSeedPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const handleSeedNews = async () => {
    setLoading(true);
    try {
      const adminId = localStorage.getItem('admin_id');
      if (!adminId) {
        setMessageType('error');
        setMessage('Admin ID tidak ditemukan. Silakan login kembali.');
        return;
      }

      await seedNewsData(adminId);
      setMessageType('success');
      setMessage('✅ 6 berita berhasil ditambahkan ke database!');
    } catch (error) {
      setMessageType('error');
      setMessage('❌ Gagal menambahkan berita ke database. Pastikan Supabase sudah dikonfigurasi.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearNews = async () => {
    if (!confirm('Yakin ingin menghapus semua berita?')) return;
    
    setLoading(true);
    try {
      await clearNewsData();
      setMessageType('success');
      setMessage('✅ Semua berita berhasil dihapus dari database!');
    } catch (error) {
      setMessageType('error');
      setMessage('❌ Gagal menghapus berita dari database.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-onBackground mb-2">Setup Data Berita</h2>
        <p className="text-onBackground/70">
          Gunakan halaman ini untuk mengimport data berita demo ke database Supabase Anda.
        </p>
      </div>

      {message && (
        <div className={`p-4 rounded-lg ${
          messageType === 'success'
            ? 'bg-green-50 border border-green-200 text-green-700'
            : 'bg-red-50 border border-red-200 text-red-700'
        }`}>
          {message}
        </div>
      )}

      <div className="bg-white rounded-lg p-6 space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-700">
            <strong>ℹ️ Info:</strong> Ini akan menambahkan 6 berita contoh ke tabel <code>news</code> di database Supabase Anda. 
            Pastikan Anda sudah menjalankan SQL schema terlebih dahulu.
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleSeedNews}
            disabled={loading}
            className="flex-1 px-6 py-3 bg-brand-forest text-white rounded-lg font-semibold hover:bg-brand-forest/90 disabled:opacity-50 transition-smooth"
          >
            {loading ? '⏳ Sedang Memproses...' : '📥 Import Berita Demo'}
          </button>

          <button
            onClick={handleClearNews}
            disabled={loading}
            className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 disabled:opacity-50 transition-smooth"
          >
            {loading ? '⏳ Sedang Memproses...' : '🗑️ Hapus Semua Berita'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-semibold text-onBackground">Data Berita Yang Akan Diimport:</h3>
        
        <div className="space-y-3">
          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <p className="font-semibold text-onBackground">1. Siswa SMA Pasundan Raih Juara 1 Olimpiade Sains Nasional 2024</p>
            <p className="text-sm text-onBackground/70">Kategori: Prestasi</p>
          </div>

          <div className="border-l-4 border-green-500 pl-4 py-2">
            <p className="font-semibold text-onBackground">2. Peringatan Hari Pahlawan dengan Upacara Bendera Khidmat</p>
            <p className="text-sm text-onBackground/70">Kategori: Kegiatan</p>
          </div>

          <div className="border-l-4 border-yellow-500 pl-4 py-2">
            <p className="font-semibold text-onBackground">3. Dibuka Pendaftaran PPDB untuk Tahun Ajaran 2025/2026</p>
            <p className="text-sm text-onBackground/70">Kategori: Pengumuman</p>
          </div>

          <div className="border-l-4 border-purple-500 pl-4 py-2">
            <p className="font-semibold text-onBackground">4. Kunjungan Edukatif ke Museum Geologi Bandung</p>
            <p className="text-sm text-onBackground/70">Kategori: Kegiatan</p>
          </div>

          <div className="border-l-4 border-pink-500 pl-4 py-2">
            <p className="font-semibold text-onBackground">5. Program Beasiswa Penuh untuk Siswa Berprestasi 2024</p>
            <p className="text-sm text-onBackground/70">Kategori: Beasiswa</p>
          </div>

          <div className="border-l-4 border-indigo-500 pl-4 py-2">
            <p className="font-semibold text-onBackground">6. Peluncuran Program Literasi Digital untuk Siswa</p>
            <p className="text-sm text-onBackground/70">Kategori: Berita Sekolah</p>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-sm text-yellow-700">
          <strong>⚠️ Perhatian:</strong> Jangan lupa untuk menjalankan SQL schema di Supabase SQL Editor terlebih dahulu. 
          Copy-paste isi file <code>supabase_admin_schema.sql</code> ke Supabase SQL Editor dan jalankan sebelum mengimport data.
        </p>
      </div>
    </div>
  );
}
