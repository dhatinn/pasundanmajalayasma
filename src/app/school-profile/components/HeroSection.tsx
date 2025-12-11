import AppImage from '@/components/ui/AppImage';

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = '' }: HeroSectionProps) {
  return (
    <section className={`relative h-[400px] lg:h-[500px] overflow-hidden ${className}`}>
      <div className="absolute inset-0">
        <AppImage
          src="/assets/images/background.jpeg"
          alt="SMA 1 Pasundan Majalaya building"
          className="w-full h-full object-cover"
          priority />

        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      </div>
      
      <div className="relative h-full max-w-7xl mx-auto px-4 lg:px-8 flex items-center">
        <div className="max-w-2xl">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-white mb-4">
            Profil SMA 1 Pasundan Majalaya
          </h1>
          <p className="text-lg lg:text-xl text-white/90 leading-relaxed">
            Keunggulan Pendidikan yang Berakar pada Nilai-Nilai Budaya Indonesia
          </p>
        </div>
      </div>
    </section>);

}