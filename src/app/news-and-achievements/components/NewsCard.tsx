'use client';

import { useState } from 'react';

import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  alt: string;
  author: string;
  readTime: string;
}

interface NewsCardProps {
  news: NewsItem;
}

export default function NewsCard({ news }: NewsCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Prestasi': 'bg-brand-gold text-gray-800',
      'Kegiatan': 'bg-brand-blue text-white',
      'Pengumuman': 'bg-brand-red text-white',
      'Akademik': 'bg-primary text-white',
      'Budaya': 'bg-heritage-earth text-white'
    };
    return colors[category] || 'bg-muted text-text-primary';
  };

  return (
    <article
      className="bg-card rounded-lg overflow-hidden shadow-elevation-sm hover:shadow-elevation-lg transition-smooth border border-border"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-48 overflow-hidden">
        <AppImage
          src={news.image}
          alt={news.alt}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(news.category)}`}>
            {news.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center space-x-4 text-xs text-text-secondary mb-3">
          <div className="flex items-center space-x-1">
            <Icon name="CalendarIcon" size={14} variant="outline" />
            <span>{news.date}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="ClockIcon" size={14} variant="outline" />
            <span>{news.readTime}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-text-primary mb-2 line-clamp-2 hover:text-primary transition-smooth">
          {news.title}
        </h3>

        <p className="text-sm text-text-secondary mb-4 line-clamp-3">
          {news.excerpt}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <Icon name="UserCircleIcon" size={16} variant="outline" className="text-text-secondary" />
            <span className="text-xs text-text-secondary">{news.author}</span>
          </div>
        </div>
      </div>
    </article>
  );
}