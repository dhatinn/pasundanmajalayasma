import { supabase } from './supabaseClient';
import { createDemoAdmin } from './createDemoAdmin';

// ===== SEED DATA UNTUK SEMUA FITUR =====

const seedAchievements = [
  {
    student_name: 'Ahmad Fauzi',
    achievement_title: 'Juara 1 Olimpiade Sains Nasional',
    competition_name: 'Olimpiade Sains Nasional 2024 - Fisika',
    level: 'National',
    achievement_date: '2024-11-15',
    description: 'Meraih medali emas dalam kompetisi Olimpiade Sains Nasional bidang Fisika',
    image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97',
    category: 'Academic',
    medal: 'Gold',
    is_published: true,
  },
  {
    student_name: 'Siti Nurhaliza',
    achievement_title: 'Juara 2 Kompetisi Debat Bahasa Indonesia',
    competition_name: 'Kompetisi Debat Nasional 2024',
    level: 'National',
    achievement_date: '2024-10-20',
    description: 'Menjadi juara 2 dalam kompetisi debat bahasa Indonesia tingkat nasional',
    image_url: 'https://images.unsplash.com/photo-1552664730-d307ca884978',
    category: 'Academic',
    medal: 'Silver',
    is_published: true,
  },
  {
    student_name: 'Budi Santoso',
    achievement_title: 'Juara Turnamen Basket Regional',
    competition_name: 'Turnamen Basket Se-Jawa Barat',
    level: 'Provincial',
    achievement_date: '2024-09-10',
    description: 'Tim basket sekolah memenangkan turnamen basket se-Jawa Barat',
    image_url: 'https://images.unsplash.com/photo-1546519638-68a109b08b9b',
    category: 'Sports',
    medal: 'Gold',
    is_published: true,
  },
  {
    student_name: 'Rina Wijaya',
    achievement_title: 'Juara Lomba Tari Tradisional',
    competition_name: 'Lomba Tari Tradisional Tingkat Kabupaten',
    level: 'District',
    achievement_date: '2024-08-25',
    description: 'Meraih juara 1 dalam lomba tari Sunda tradisional',
    image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
    category: 'Arts',
    medal: 'Gold',
    is_published: true,
  },
];

const seedGallery = [
  {
    title: 'Upacara Bendera Hari Kemerdekaan',
    description: 'Seluruh siswa dan guru mengikuti upacara bendera memperingati hari kemerdekaan Indonesia',
    image_url: 'https://images.unsplash.com/photo-1552664730-d307ca884978',
    category: 'School Event',
    is_published: true,
  },
  {
    title: 'Gedung Sekolah Modern',
    description: 'Fasilitas bangunan sekolah yang modern dan terawat',
    image_url: 'https://images.unsplash.com/photo-1427504494785-cda0518dc4c7',
    category: 'Infrastructure',
    is_published: true,
  },
  {
    title: 'Laboratorium Komputer',
    description: 'Laboratorium komputer dengan peralatan terkini untuk pembelajaran siswa',
    image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97',
    category: 'Infrastructure',
    is_published: true,
  },
  {
    title: 'Kegiatan Ekstrakurikuler',
    description: 'Siswa mengikuti berbagai kegiatan ekstrakurikuler sesuai minat',
    image_url: 'https://images.unsplash.com/photo-1523521191144-f49b14221fc5',
    category: 'Student Activity',
    is_published: true,
  },
  {
    title: 'Perpustakaan Sekolah',
    description: 'Perpustakaan dengan koleksi buku yang lengkap dan modern',
    image_url: 'https://images.unsplash.com/photo-1507842217343-583f7270bfba',
    category: 'Infrastructure',
    is_published: true,
  },
  {
    title: 'Lapangan Olahraga',
    description: 'Lapangan olahraga yang luas untuk menunjang kegiatan ekstrakurikuler',
    image_url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211',
    category: 'Infrastructure',
    is_published: true,
  },
];

const seedExtracurriculars = [
  {
    name: 'Basket',
    category: 'Sports',
    description: 'Ekstrakurikuler basket untuk mengembangkan kemampuan atletik dan kerja sama tim',
    schedule: 'Senin & Kamis, 15:30 - 17:30',
    location: 'Lapangan Basket Sekolah',
    sponsor_name: 'Bapak Dedi Kurniawan, S.Pd',
    sponsor_contact: '0812-3456-7890',
    image_url: 'https://images.unsplash.com/photo-1546519638-68a109b08b9b',
    member_count: 25,
    is_published: true,
  },
  {
    name: 'Pramuka',
    category: 'Leadership',
    description: 'Melatih kepemimpinan dan disiplin melalui kegiatan alam',
    schedule: 'Jumat, 14:00 - 16:00',
    location: 'Lapangan Sekolah',
    sponsor_name: 'Ibu Eka Suryani, S.Pd',
    sponsor_contact: '0813-4567-8901',
    image_url: 'https://images.unsplash.com/photo-1552664730-d307ca884978',
    member_count: 45,
    is_published: true,
  },
  {
    name: 'Debat Bahasa',
    category: 'Academic',
    description: 'Mengasah kemampuan berbicara dan berpikir kritis',
    schedule: 'Rabu, 14:30 - 16:00',
    location: 'Ruang Kelas X',
    sponsor_name: 'Bapak Ahmad Ridho, S.Pd',
    sponsor_contact: '0814-5678-9012',
    image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97',
    member_count: 20,
    is_published: true,
  },
  {
    name: 'Tari Sunda',
    category: 'Arts',
    description: 'Melestarikan budaya Sunda melalui tarian tradisional',
    schedule: 'Selasa & Kamis, 15:30 - 17:00',
    location: 'Aula Sekolah',
    sponsor_name: 'Ibu Siti Nurhaliza, S.Pd',
    sponsor_contact: '0815-6789-0123',
    image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
    member_count: 30,
    is_published: true,
  },
  {
    name: 'Robotika',
    category: 'Academic',
    description: 'Belajar robotika dan programming untuk persiapan kompetisi',
    schedule: 'Senin & Rabu, 14:00 - 15:30',
    location: 'Lab Komputer',
    sponsor_name: 'Bapak Budi Santoso, S.Pd',
    sponsor_contact: '0816-7890-1234',
    image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64',
    member_count: 18,
    is_published: true,
  },
  {
    name: 'Voli',
    category: 'Sports',
    description: 'Melatih teknik permainan voli untuk kompetisi antar sekolah',
    schedule: 'Selasa & Jumat, 15:30 - 17:30',
    location: 'Lapangan Voli',
    sponsor_name: 'Ibu Rina Wijaya, S.Pd',
    sponsor_contact: '0817-8901-2345',
    image_url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211',
    member_count: 28,
    is_published: true,
  },
];

const seedFacilities = [
  {
    name: 'Ruang Kelas Modern',
    description: 'Ruang kelas yang dilengkapi dengan projector dan papan tulis interaktif',
    type: 'Classroom',
    condition: 'Good',
    image_url: 'https://images.unsplash.com/photo-1427504494785-cda0518dc4c7',
    location: 'Gedung Utama Lantai 1-3',
    is_published: true,
  },
  {
    name: 'Laboratorium IPA',
    description: 'Lab IPA lengkap dengan peralatan untuk praktikum Fisika, Kimia, dan Biologi',
    type: 'Laboratory',
    condition: 'Good',
    image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97',
    location: 'Gedung Utama Lantai 2',
    is_published: true,
  },
  {
    name: 'Laboratorium Komputer',
    description: 'Lab komputer dengan 30 unit PC dan koneksi internet cepat',
    type: 'Laboratory',
    condition: 'Good',
    image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64',
    location: 'Gedung Utama Lantai 3',
    is_published: true,
  },
  {
    name: 'Perpustakaan',
    description: 'Perpustakaan dengan koleksi lebih dari 5000 buku dan fasilitas digital',
    type: 'Library',
    condition: 'Good',
    image_url: 'https://images.unsplash.com/photo-1507842217343-583f7270bfba',
    location: 'Gedung Perpustakaan',
    is_published: true,
  },
  {
    name: 'Lapangan Olahraga Utama',
    description: 'Lapangan multi-fungsi untuk olahraga seperti basket, voli, dan sepak bola',
    type: 'Sports',
    condition: 'Good',
    image_url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211',
    location: 'Belakang Gedung Utama',
    is_published: true,
  },
  {
    name: 'Aula Sekolah',
    description: 'Aula besar dengan kapasitas 500 orang untuk acara sekolah dan kelas besar',
    type: 'Auditorium',
    condition: 'Good',
    image_url: 'https://images.unsplash.com/photo-1519167758993-57f38aa2a01a',
    location: 'Gedung Aula',
    is_published: true,
  },
  {
    name: 'UKS (Unit Kesehatan Sekolah)',
    description: 'Ruang kesehatan dengan peralatan medis lengkap dan tenaga kesehatan',
    type: 'Health Center',
    condition: 'Good',
    image_url: 'https://images.unsplash.com/photo-1576091160550-112173f31446',
    location: 'Gedung Utama Lantai 1',
    is_published: true,
  },
];

// Function untuk seed semua data
export const seedAllData = async (adminId?: string) => {
  try {
    console.log('🔄 Mulai seeding semua data...');

    // Get admin ID from admins table
    let actualAdminId = adminId;
    if (!actualAdminId) {
      // First try to find existing admin
      const { data: adminData, error: adminError } = await supabase
        .from('admins')
        .select('id')
        .eq('is_active', true)
        .limit(1)
        .single();

      if (adminError || !adminData) {
        // No admin found, cannot seed data without admin
        throw new Error('Tidak ada admin ditemukan di database. Silakan buat admin terlebih dahulu dengan menjalankan SETUP_ADMIN_USER.sql di Supabase.');
      } else {
        actualAdminId = adminData.id;
        console.log('✅ Found admin:', actualAdminId);
      }
    } else {
      // Verify the provided adminId exists in database
      const { data: verifyAdmin, error: verifyError } = await supabase
        .from('admins')
        .select('id')
        .eq('id', actualAdminId)
        .single();

      if (verifyError || !verifyAdmin) {
        console.log('⚠️ Provided admin ID tidak ditemukan, mencari admin yang ada...');
        const { data: adminData, error: adminError } = await supabase
          .from('admins')
          .select('id')
          .eq('is_active', true)
          .limit(1)
          .single();

        if (adminError || !adminData) {
          throw new Error('Tidak ada admin ditemukan di database. Silakan buat admin terlebih dahulu dengan menjalankan SETUP_ADMIN_USER.sql di Supabase.');
        } else {
          actualAdminId = adminData.id;
        }
      }
    }

    // Seed achievements - delete existing first to avoid duplicates
    console.log('📍 Seeding achievements...');
    await supabase.from('achievements').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    const achievementsWithAuthor = seedAchievements.map(a => ({
      ...a,
      created_by: actualAdminId,
    }));
    const { error: achievementsError } = await supabase
      .from('achievements')
      .insert(achievementsWithAuthor);
    if (achievementsError) throw achievementsError;
    console.log('✅ Achievements berhasil ditambahkan');

    // Seed gallery - delete existing first to avoid duplicates
    console.log('📸 Seeding gallery...');
    await supabase.from('gallery').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    const galleryWithAuthor = seedGallery.map(g => ({
      ...g,
      uploaded_by: actualAdminId,
    }));
    const { error: galleryError } = await supabase
      .from('gallery')
      .insert(galleryWithAuthor);
    if (galleryError) throw galleryError;
    console.log('✅ Gallery berhasil ditambahkan');

    // Seed extracurriculars - delete existing first to avoid duplicates
    console.log('🎯 Seeding extracurriculars...');
    await supabase.from('extracurriculars').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    const extracurricularsWithAuthor = seedExtracurriculars.map(e => ({
      ...e,
      created_by: actualAdminId,
    }));
    const { error: extracurricularsError } = await supabase
      .from('extracurriculars')
      .insert(extracurricularsWithAuthor);
    if (extracurricularsError) throw extracurricularsError;
    console.log('✅ Extracurriculars berhasil ditambahkan');

    // Seed facilities - delete existing first to avoid duplicates
    console.log('🏢 Seeding facilities...');
    await supabase.from('facilities').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    const facilitiesWithAuthor = seedFacilities.map(f => ({
      ...f,
      created_by: actualAdminId,
    }));
    const { error: facilitiesError } = await supabase
      .from('facilities')
      .insert(facilitiesWithAuthor);
    if (facilitiesError) throw facilitiesError;
    console.log('✅ Facilities berhasil ditambahkan');

    console.log('✅ Semua data berhasil di-seed!');
    return {
      success: true,
      message: '✅ Semua data berhasil di-seed! Termasuk:\n- 4 Prestasi\n- 6 Galeri Foto\n- 6 Ekstrakurikuler\n- 7 Sarana & Prasarana',
    };
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    throw error;
  }
};

// Function untuk clear semua data
export const clearAllData = async () => {
  try {
    console.log('🗑️ Mulai menghapus semua data...');

    const tables = ['achievements', 'gallery', 'extracurriculars', 'facilities'];

    for (const table of tables) {
      const { error } = await supabase
        .from(table)
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000');
      if (error) throw error;
      console.log(`✅ ${table} berhasil dihapus`);
    }

    console.log('✅ Semua data berhasil dihapus');
    return { success: true };
  } catch (error) {
    console.error('❌ Error clearing data:', error);
    throw error;
  }
};
