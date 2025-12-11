import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import NewsAchievementsInteractive from './components/NewsAchievementsInteractive';
import Footer from '@/app/homepage/components/Footer';

export const metadata: Metadata = {
  title: 'Berita & Prestasi - SMA Pasundan Majalaya',
  description: 'Berita terkini dan prestasi siswa SMA Pasundan Majalaya. Ikuti perkembangan terbaru sekolah dan pencapaian siswa dalam berbagai kompetisi.',
};

export default function NewsAndAchievementsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <NewsAchievementsInteractive />
      </main>
      <Footer />
    </div>
  );
}
