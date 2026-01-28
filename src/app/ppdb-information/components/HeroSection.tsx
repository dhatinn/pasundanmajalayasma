import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = '' }: HeroSectionProps) {
  return (
    <section className={`relative bg-gradient-to-br from-primary via-brand-blue to-primary/90 text-white overflow-hidden ${className}`}>
      <div className="cultural-pattern">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in">
              <Icon name="AcademicCapIcon" size={20} variant="solid" />
              <span className="text-sm font-semibold">Tahun Ajaran 2025/2026</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-headline font-bold mb-6 animate-slide-up">
              Informasi Penerimaan Peserta Didik Baru
            </h1>
            
            <p className="text-lg lg:text-xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in">
              Bergabunglah dengan keluarga besar SMA 1 Pasundan Majalaya. Kami membuka kesempatan bagi siswa-siswi berprestasi untuk mengembangkan potensi akademik dan karakter.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-scale-in">
              <button className="flex items-center space-x-2 px-8 py-4 bg-brand-red text-white rounded-lg text-base font-semibold hover:bg-brand-red/90 transition-smooth shadow-elevation-lg hover:shadow-elevation-md w-full sm:w-auto">
                <span>Daftar Sekarang</span>
                <Icon name="ArrowRightIcon" size={20} variant="outline" />
              </button>
              
              <a href="https://forms.gle/923RmDyPU9jtFz33A" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg text-base font-semibold hover:bg-white/20 transition-smooth border border-white/30 w-full sm:w-auto">
                <Icon name="DocumentArrowDownIcon" size={20} variant="outline" />
                <span>Daftar</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}