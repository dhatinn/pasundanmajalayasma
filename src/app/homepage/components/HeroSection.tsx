import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface HeroSlide {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
  ctaText: string;
  ctaLink: string;
}

interface HeroSectionProps {
  slides: HeroSlide[];
  currentSlide: number;
  backgroundSlide: number;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  onSlideChange: (index: number) => void;
}

const HeroSection = ({ slides, currentSlide, backgroundSlide, onPrevSlide, onNextSlide, onSlideChange }: HeroSectionProps) => {
  const backgroundImages = [
    '/assets/images/background1.jpg',
    '/assets/images/background2.jpg',
    '/assets/images/background3.jpg'
  ];

  return (
    <section 
      className="relative h-[500px] lg:h-[600px] overflow-hidden bg-cover bg-center transition-all duration-1000"
      style={{
        backgroundImage: `url('${backgroundImages[backgroundSlide]}')`,
      }}
    >
      {/* Slides */}
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div className="absolute inset-0">
              <AppImage
                src={slide.image}
                alt={slide.alt}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
            </div>

            <div className="relative h-full flex items-center">
              <div className="w-full px-4 lg:px-8 max-w-7xl mx-auto">
                <div className="max-w-2xl text-white animate-fade-in">
                  <h1 className="text-4xl lg:text-6xl font-headline font-bold mb-4 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg lg:text-xl mb-8 text-white/90 leading-relaxed">
                    {slide.description}
                  </p>
                  <Link
                    href={slide.ctaLink}
                    className="inline-flex items-center space-x-2 px-8 py-4 bg-brand-red text-white rounded-lg text-base font-semibold hover:bg-brand-red/90 transition-smooth shadow-elevation-lg hover:shadow-elevation-md"
                  >
                    <span>{slide.ctaText}</span>
                    <Icon name="ArrowRightIcon" size={20} variant="outline" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={onPrevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-smooth"
        aria-label="Previous slide"
      >
        <Icon name="ChevronLeftIcon" size={24} variant="outline" />
      </button>

      <button
        onClick={onNextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-smooth"
        aria-label="Next slide"
      >
        <Icon name="ChevronRightIcon" size={24} variant="outline" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => onSlideChange(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white w-8' :'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;