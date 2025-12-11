import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface CTASectionProps {
  className?: string;
}

export default function CTASection({ className = '' }: CTASectionProps) {
  return (
    <section className={`py-16 lg:py-24 bg-primary ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold text-white mb-4">
            Bergabunglah dengan Keluarga Besar SMA 1 Pasundan Majalaya
          </h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-8">
            Daftarkan putra-putri Anda untuk menjadi bagian dari institusi pendidikan terkemuka yang menggabungkan tradisi dengan inovasi
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/ppdb-information"
              className="flex items-center space-x-2 px-8 py-4 bg-brand-red text-white rounded-lg text-lg font-semibold hover:bg-brand-red/90 transition-smooth shadow-elevation-lg hover:shadow-elevation-md"
            >
              <span>Informasi PPDB</span>
              <Icon name="ArrowRightIcon" size={20} variant="outline" />
            </Link>
            <Link
              href="/homepage"
              className="flex items-center space-x-2 px-8 py-4 bg-white text-primary rounded-lg text-lg font-semibold hover:bg-white/90 transition-smooth shadow-elevation-lg"
            >
              <Icon name="HomeIcon" size={20} variant="outline" />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}