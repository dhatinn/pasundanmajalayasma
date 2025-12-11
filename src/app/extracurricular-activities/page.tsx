import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ExtracurricularInteractive from './components/ExtracurricularInteractive';

export const metadata: Metadata = {
  title: 'Ekstrakurikuler - SMA Pasundan Majalaya',
  description: 'Jelajahi berbagai kegiatan ekstrakurikuler di SMA Pasundan Majalaya yang menggabungkan tradisi dengan inovasi untuk pengembangan holistik siswa dalam bidang olahraga, seni budaya, akademik, kepemimpinan, dan teknologi.',
};

export default function ExtracurricularActivitiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <ExtracurricularInteractive />
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-headline font-bold mb-4">SMA Pasundan Majalaya</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Lembaga pendidikan yang mengutamakan keunggulan akademik dan pengembangan karakter berbasis nilai-nilai budaya Sunda.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-headline font-bold mb-4">Kontak</h3>
              <div className="space-y-2 text-sm text-white/80">
                <p>Jl. Raya Majalaya – Cipaku No. 316</p>
                <p>Kecamatan Majalaya, Kabupaten Bandung</p>
                <p>Telp: (022) 5950-1234</p>
                <p>Email: sma_pasma@yahoo.com</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-headline font-bold mb-4">Jam Operasional</h3>
              <div className="space-y-2 text-sm text-white/80">
                <p>Senin - Jumat: 07:00 - 16:00</p>
                <p>Sabtu: 07:00 - 14:00</p>
                <p>Minggu & Libur: Tutup</p>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/20 text-center text-sm text-white/80">
            <p>&copy; {new Date().getFullYear()} SMA Pasundan Majalaya. Hak Cipta Dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}