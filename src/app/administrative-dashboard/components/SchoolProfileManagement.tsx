'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { visionMissionService } from '@/lib/schoolService';

interface SchoolProfileData {
  id?: string;
  vision: string;
  mission: string;
  goals: string;
  about_text: string;
}

const DEFAULT_DATA: SchoolProfileData = {
  vision: 'Menjadi sekolah unggul yang menghasilkan lulusan berkarakter, berprestasi, dan berdaya saing global dengan tetap menjaga identitas budaya Sunda dan Indonesia.',
  mission: 'Menyelenggarakan pendidikan berkualitas yang menggabungkan kurikulum nasional dengan nilai-nilai budaya lokal\nMengembangkan potensi akademik dan non-akademik siswa melalui pembelajaran inovatif dan holistik\nMenciptakan lingkungan belajar yang aman, inklusif, dan mendukung setiap siswa untuk mencapai potensi maksimalnya\nMempersiapkan siswa untuk menjadi warga negara yang bijaksana dan berkontribusi positif bagi masyarakat',
  goals: 'Pendirian Sekolah - SMA 1 Pasundan Majalaya resmi didirikan dengan 120 siswa angkatan pertama\nAkreditasi A Pertama - Meraih akreditasi A dari Badan Akreditasi Nasional Sekolah/Madrasah\nPembangunan Gedung Baru - Peresmian gedung berlantai 4 dengan fasilitas laboratorium modern\nProgram Internasional - Meluncurkan program pertukaran pelajar dengan sekolah di Malaysia dan Singapura',
  about_text: 'SMA 1 Pasundan Majalaya adalah institusi pendidikan terkemuka yang menggabungkan tradisi dengan inovasi. Didirikan pada tahun 1980, sekolah ini telah menjadi mercusuar pendidikan berkualitas di wilayah Majalaya dan sekitarnya.'
};

export default function SchoolProfileManagement() {
  const [data, setData] = useState<SchoolProfileData>(DEFAULT_DATA);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaved, setIsSaved] = useState(true);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const result = await visionMissionService.getVisionMission();
      if (result.success && result.data) {
        setData({
          id: result.data.id,
          vision: result.data.vision || DEFAULT_DATA.vision,
          mission: result.data.mission || DEFAULT_DATA.mission,
          goals: result.data.goals || DEFAULT_DATA.goals,
          about_text: result.data.about_text || DEFAULT_DATA.about_text,
        });
      } else {
        setData(DEFAULT_DATA);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      setData(DEFAULT_DATA);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: keyof SchoolProfileData, value: string) => {
    if (field !== 'id') {
      setData(prev => ({
        ...prev,
        [field]: value
      }));
      setIsSaved(false);
    }
  };

  const handleSave = async () => {
    try {
      setMessage('Menyimpan...');
      const adminData = localStorage.getItem('adminData');
      let adminId = 'system';
      if (adminData) {
        try {
          const parsed = JSON.parse(adminData);
          adminId = parsed.user_id || 'system';
        } catch (e) {
          console.error('Error parsing adminData:', e);
        }
      }

      let result;
      if (data.id) {
        // Update existing
        result = await visionMissionService.updateVisionMission(data.id, {
          vision: data.vision,
          mission: data.mission,
          goals: data.goals,
          about_text: data.about_text
        }, adminId);
      } else {
        // Create new
        result = await visionMissionService.createVisionMission({
          vision: data.vision,
          mission: data.mission,
          goals: data.goals,
          about_text: data.about_text
        }, adminId);
      }

      if (result.success) {
        setIsSaved(true);
        setMessage('✅ Data profil sekolah berhasil disimpan!');
        await loadData();
        setTimeout(() => setMessage(''), 3000);
        setIsEditing(false);
      } else {
        setMessage(`❌ ${result.error}`);
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error saving data:', error);
      setMessage('❌ Gagal menyimpan data profil sekolah');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleCancel = () => {
    loadData();
    setIsEditing(false);
    setIsSaved(true);
  };

  const handleReset = () => {
    if (confirm('Apakah Anda yakin ingin mereset ke data default? Data yang ada akan dihapus.')) {
      setData(DEFAULT_DATA);
      localStorage.removeItem('schoolProfile');
      setIsSaved(true);
      setMessage('✅ Data direset ke default');
      setTimeout(() => setMessage(''), 3000);
      setIsEditing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Manajemen Profil Sekolah</h2>
          <p className="text-text-secondary mt-1">Kelola konten Tentang Kami dan Sejarah untuk tab School Profile</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-smooth ${
            isEditing
              ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              : 'bg-primary text-white hover:bg-primary/90'
          }`}
        >
          <Icon name={isEditing ? 'XMarkIcon' : 'PencilIcon'} size={20} variant="outline" />
          <span>{isEditing ? 'Batalkan' : 'Ubah'}</span>
        </button>
      </div>

      {/* Message */}
      {message && (
        <div className={`p-4 rounded-lg ${
          message.includes('✅')
            ? 'bg-green-100 text-green-800 border border-green-300'
            : 'bg-red-100 text-red-800 border border-red-300'
        }`}>
          {message}
        </div>
      )}

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visi */}
        <div className="bg-white rounded-lg p-8 shadow-elevation-md">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="SparklesIcon" size={24} variant="solid" className="text-primary" />
            <h3 className="text-xl font-bold text-text-primary">Visi</h3>
          </div>
          
          <div className="h-80">
            {isEditing ? (
              <textarea
                value={data.vision}
                onChange={(e) => handleChange('vision', e.target.value)}
                className="w-full h-full p-4 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                placeholder="Masukkan visi sekolah..."
              />
            ) : (
              <div className="p-4 bg-gray-50 rounded-lg text-text-primary leading-relaxed whitespace-pre-wrap overflow-y-auto h-full border border-border">
                {data.vision}
              </div>
            )}
          </div>
        </div>

        {/* Misi */}
        <div className="bg-white rounded-lg p-8 shadow-elevation-md">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="CheckCircleIcon" size={24} variant="solid" className="text-secondary" />
            <h3 className="text-xl font-bold text-text-primary">Misi</h3>
          </div>
          
          <div className="h-80">
            {isEditing ? (
              <textarea
                value={data.mission}
                onChange={(e) => handleChange('mission', e.target.value)}
                className="w-full h-full p-4 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                placeholder="Masukkan misi sekolah (gunakan enter untuk setiap poin)..."
              />
            ) : (
              <div className="p-4 bg-gray-50 rounded-lg text-text-primary leading-relaxed whitespace-pre-wrap overflow-y-auto h-full border border-border">
                {data.mission}
              </div>
            )}
          </div>
        </div>

        {/* Tujuan & Sejarah */}
        <div className="bg-white rounded-lg p-8 shadow-elevation-md lg:col-span-2">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="ClockIcon" size={24} variant="solid" className="text-accent" />
            <h3 className="text-xl font-bold text-text-primary">Tujuan & Pencapaian Sekolah</h3>
          </div>
          
          <div className="h-64">
            {isEditing ? (
              <textarea
                value={data.goals}
                onChange={(e) => handleChange('goals', e.target.value)}
                className="w-full h-full p-4 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none font-mono text-sm"
                placeholder="Masukkan timeline tujuan (gunakan format: Tahun: Deskripsi)"
              />
            ) : (
              <div className="p-4 bg-gray-50 rounded-lg text-text-primary leading-relaxed whitespace-pre-wrap overflow-y-auto h-full border border-border font-mono text-sm">
                {data.goals}
              </div>
            )}
          </div>
        </div>

        {/* Tentang Kami */}
        <div className="bg-white rounded-lg p-8 shadow-elevation-md lg:col-span-2">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="InformationCircleIcon" size={24} variant="solid" className="text-blue-500" />
            <h3 className="text-xl font-bold text-text-primary">Tentang Kami (Deskripsi Singkat)</h3>
          </div>
          
          <div className="h-48">
            {isEditing ? (
              <textarea
                value={data.about_text}
                onChange={(e) => handleChange('about_text', e.target.value)}
                className="w-full h-full p-4 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                placeholder="Masukkan deskripsi singkat tentang sekolah untuk ditampilkan di halaman School Profile..."
              />
            ) : (
              <div className="p-4 bg-gray-50 rounded-lg text-text-primary leading-relaxed whitespace-pre-wrap overflow-y-auto h-full border border-border">
                {data.about_text}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Preview Section */}
      {!isEditing && (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg border border-blue-200">
          <h4 className="text-lg font-bold text-text-primary mb-4">Preview Tentang Kami</h4>
          <p className="text-text-secondary leading-relaxed whitespace-pre-wrap line-clamp-5">
            {data.about_text}
          </p>
          <p className="text-sm text-text-secondary mt-4 italic">
            Teks lengkap akan ditampilkan di halaman School Profile
          </p>
        </div>
      )}

      {/* Action Buttons */}
      {isEditing && (
        <div className="flex items-center justify-between">
          <button
            onClick={handleReset}
            className="px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-smooth font-semibold"
          >
            Reset ke Default
          </button>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={handleCancel}
              className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-smooth font-semibold"
            >
              Batal
            </button>
            <button
              onClick={handleSave}
              disabled={isSaved}
              className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-semibold transition-smooth ${
                isSaved
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-primary text-white hover:bg-primary/90'
              }`}
            >
              <Icon name="CheckIcon" size={20} variant="solid" />
              <span>Simpan Perubahan</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
