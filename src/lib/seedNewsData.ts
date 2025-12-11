import { supabase } from './supabaseClient';

const mockNewsData = [
  {
    title: "Siswa SMA Pasundan Raih Juara 1 Olimpiade Sains Nasional 2024",
    excerpt: "Prestasi membanggakan diraih oleh Ahmad Fauzi, siswa kelas XI IPA 2, yang berhasil meraih medali emas dalam Olimpiade Sains Nasional bidang Fisika.",
    content: "Prestasi membanggakan diraih oleh Ahmad Fauzi, siswa kelas XI IPA 2, yang berhasil meraih medali emas dalam Olimpiade Sains Nasional bidang Fisika. Pencapaian ini merupakan hasil kerja keras dan dedikasi tinggi dalam mempersiapkan kompetisi tingkat nasional. Ahmad Fauzi telah mempersiapkan diri selama berbulan-bulan dengan bimbingan intensif dari guru-guru berpengalaman di sekolah kami.",
    category: "Prestasi",
    image_url: "https://img.rocket.new/generatedImages/rocket_gen_img_1bf1d7b28-1763296068649.png",
    author_name: "Tim Redaksi",
    read_time: "3 menit",
    is_published: true,
    published_at: new Date('2024-11-28').toISOString(),
  },
  {
    title: "Peringatan Hari Pahlawan dengan Upacara Bendera Khidmat",
    excerpt: "Seluruh warga SMA Pasundan Majalaya menggelar upacara bendera dalam rangka memperingati Hari Pahlawan.",
    content: "Seluruh warga SMA Pasundan Majalaya menggelar upacara bendera dalam rangka memperingati Hari Pahlawan. Kegiatan ini dihadiri oleh kepala sekolah, guru, dan seluruh siswa dengan penuh khidmat untuk mengenang jasa para pahlawan bangsa. Dalam kesempatan ini, kepala sekolah menyampaikan pentingnya menghargai pengorbanan para pahlawan dan memahami nilai-nilai nasionalisme.",
    category: "Kegiatan",
    image_url: "https://images.unsplash.com/photo-1552664730-d307ca884978",
    author_name: "Tim Redaksi",
    read_time: "2 menit",
    is_published: true,
    published_at: new Date('2024-11-20').toISOString(),
  },
  {
    title: "Dibuka Pendaftaran PPDB untuk Tahun Ajaran 2025/2026",
    excerpt: "SMA Pasundan Majalaya telah membuka pendaftaran Penerimaan Peserta Didik Baru (PPDB) untuk tahun ajaran 2025/2026.",
    content: "SMA Pasundan Majalaya telah membuka pendaftaran Penerimaan Peserta Didik Baru (PPDB) untuk tahun ajaran 2025/2026. Pendaftaran dapat dilakukan melalui portal online resmi sekolah atau datang langsung ke kantor tata usaha. Calon siswa baru harus memenuhi persyaratan akademik dan administratif yang telah ditentukan oleh sekolah.",
    category: "Pengumuman",
    image_url: "https://images.unsplash.com/photo-1427504494785-cda0518dc4c7",
    author_name: "Tim Redaksi",
    read_time: "2 menit",
    is_published: true,
    published_at: new Date('2024-11-15').toISOString(),
  },
  {
    title: "Kunjungan Edukatif ke Museum Geologi Bandung",
    excerpt: "Siswa kelas X mengadakan kunjungan ke Museum Geologi Bandung sebagai bagian dari program pembelajaran sains.",
    content: "Siswa kelas X mengadakan kunjungan ke Museum Geologi Bandung sebagai bagian dari program pembelajaran sains. Kegiatan ini memberikan pengalaman langsung kepada siswa tentang sejarah geologi bumi dan berbagai jenis batuan. Dengan metode pembelajaran out-of-school ini, diharapkan siswa dapat lebih memahami materi geologi dengan cara yang lebih menyenangkan dan interaktif.",
    category: "Kegiatan",
    image_url: "https://images.unsplash.com/photo-1608484755191-f0efad0ae861",
    author_name: "Tim Redaksi",
    read_time: "3 menit",
    is_published: true,
    published_at: new Date('2024-11-10').toISOString(),
  },
  {
    title: "Program Beasiswa Penuh untuk Siswa Berprestasi 2024",
    excerpt: "SMA Pasundan Majalaya menawarkan program beasiswa penuh bagi siswa-siswa berprestasi yang masuk di tahun ajaran mendatang.",
    content: "SMA Pasundan Majalaya menawarkan program beasiswa penuh bagi siswa-siswa berprestasi yang masuk di tahun ajaran mendatang. Beasiswa ini mencakup biaya pendidikan, seragam, dan perlengkapan sekolah. Untuk mendaftar, calon siswa harus menunjukkan prestasi akademik yang unggul dan lulus seleksi yang ketat.",
    category: "Beasiswa",
    image_url: "https://images.unsplash.com/photo-1523521191144-f49b14221fc5",
    author_name: "Tim Redaksi",
    read_time: "3 menit",
    is_published: true,
    published_at: new Date('2024-11-05').toISOString(),
  },
  {
    title: "Peluncuran Program Literasi Digital untuk Siswa",
    excerpt: "SMA Pasundan Majalaya meluncurkan program literasi digital untuk meningkatkan kemampuan siswa dalam menggunakan teknologi.",
    content: "SMA Pasundan Majalaya meluncurkan program literasi digital untuk meningkatkan kemampuan siswa dalam menggunakan teknologi dengan bijak. Program ini meliputi pelatihan coding, cybersecurity, dan digital citizenship. Dengan program ini, diharapkan siswa dapat menjadi generasi yang paham teknologi namun tetap mempertahankan nilai-nilai moral dan etika.",
    category: "Berita Sekolah",
    image_url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
    author_name: "Tim Redaksi",
    read_time: "4 menit",
    is_published: true,
    published_at: new Date('2024-10-28').toISOString(),
  },
];

export const seedNewsData = async (adminId: string) => {
  try {
    const newsToInsert = mockNewsData.map(news => ({
      ...news,
      author_id: adminId,
    }));

    const { data, error } = await supabase
      .from('news')
      .insert(newsToInsert)
      .select();

    if (error) throw error;

    console.log(`✅ Berhasil menambahkan ${data?.length || 0} berita ke database`);
    return data;
  } catch (error) {
    console.error('❌ Error seeding news data:', error);
    throw error;
  }
};

// Fungsi untuk clear berita yang sudah ada
export const clearNewsData = async () => {
  try {
    const { error } = await supabase
      .from('news')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete semua

    if (error) throw error;

    console.log('✅ Semua berita berhasil dihapus');
    return { success: true };
  } catch (error) {
    console.error('❌ Error clearing news data:', error);
    throw error;
  }
};
