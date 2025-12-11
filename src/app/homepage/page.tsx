import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HomepageInteractive from './components/HomepageInteractive';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Beranda - SMA Pasundan Majalaya',
  description: 'Selamat datang di SMA Pasundan Majalaya. Portal digital yang menampilkan informasi sekolah, berita terkini, prestasi siswa, dan informasi PPDB. Membangun generasi unggul dengan pendidikan berkualitas yang berakar pada nilai-nilai budaya Sunda.',
};

export default function Homepage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <HomepageInteractive />
      </main>
      <Footer />
    </div>
  );
}