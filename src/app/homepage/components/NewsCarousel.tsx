import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  date: string;
  category: string;
  link: string;
}

interface NewsCarouselProps {
  news: NewsItem[];
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
}

const NewsCarousel = ({ news, currentIndex, onPrev, onNext }: NewsCarouselProps) => {
  const visibleNews = news.slice(currentIndex, currentIndex + 3);

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl lg:text-3xl font-headline font-bold text-text-primary">
          Berita & Pengumuman Terbaru
        </h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="w-10 h-10 flex items-center justify-center bg-surface rounded-lg text-text-primary hover:bg-primary hover:text-white transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Previous news"
          >
            <Icon name="ChevronLeftIcon" size={20} variant="outline" />
          </button>
          <button
            onClick={onNext}
            disabled={currentIndex >= news.length - 3}
            className="w-10 h-10 flex items-center justify-center bg-surface rounded-lg text-text-primary hover:bg-primary hover:text-white transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next news"
          >
            <Icon name="ChevronRightIcon" size={20} variant="outline" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleNews.map((item) => (
          <Link
            key={item.id}
            href={item.link}
            className="bg-white rounded-lg overflow-hidden shadow-elevation-sm hover:shadow-elevation-md transition-smooth group"
          >
            <div className="relative h-48 overflow-hidden">
              <AppImage
                src={item.image}
                alt={item.alt}
                fill
                className="object-cover group-hover:scale-105 transition-smooth duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-brand-red text-white text-xs font-semibold rounded-full">
                  {item.category}
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center space-x-2 text-xs text-text-secondary mb-3">
                <Icon name="CalendarIcon" size={14} variant="outline" />
                <span>{item.date}</span>
              </div>
              <h3 className="text-lg font-bold text-text-primary mb-2 line-clamp-2 group-hover:text-primary transition-smooth">
                {item.title}
              </h3>
              <p className="text-sm text-text-secondary line-clamp-3 leading-relaxed">
                {item.excerpt}
              </p>
              <div className="flex items-center space-x-2 mt-4 text-primary font-semibold text-sm">
                <span>Baca Selengkapnya</span>
                <Icon name="ArrowRightIcon" size={16} variant="outline" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NewsCarousel;