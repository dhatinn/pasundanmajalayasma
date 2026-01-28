'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import Image from 'next/image';
import Link from 'next/link';

interface NewsTabProps {
  newsItems: any[];
  isLoading?: boolean;
}

const NewsTab = ({ newsItems, isLoading = false }: NewsTabProps) => {
  const [selectedCategory, setSelectedCategory] = useState('semua');

  // Filter news by category
  const filteredNews = selectedCategory === 'semua' 
    ? newsItems 
    : newsItems.filter(item => item.category.toLowerCase() === selectedCategory.toLowerCase());

  // Sort by rawDate (newest first)
  const sortedNews = [...filteredNews].sort((a, b) => {
    const dateA = new Date(a.rawDate).getTime();
    const dateB = new Date(b.rawDate).getTime();
    return dateB - dateA;
  });

  const categories = [
    { value: 'semua', label: 'Semua Berita' },
    { value: 'umum', label: 'Umum' },
    { value: 'pengumuman', label: 'Pengumuman' },
    { value: 'prestasi', label: 'Prestasi' },
    { value: 'kegiatan', label: 'Kegiatan' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-elevation-md p-6 mb-12">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Icon
            name="NewspaperIcon"
            size={28}
            variant="solid"
            className="text-primary"
          />
          <h2 className="text-2xl lg:text-3xl font-bold text-text-primary">
            Berita Terkini
          </h2>
        </div>
        <Link
          href="/news-and-achievements"
          className="text-primary hover:text-primary/80 font-semibold flex items-center space-x-1 transition-smooth"
        >
          <span>Lihat Semua</span>
          <Icon name="ArrowRightIcon" size={18} variant="solid" />
        </Link>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8 pb-6 border-b border-border">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setSelectedCategory(cat.value)}
            className={`px-4 py-2 rounded-full font-medium transition-smooth ${
              selectedCategory === cat.value
                ? 'bg-primary text-white'
                : 'bg-surface text-text-primary hover:bg-surface/80'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* News Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-surface rounded-lg overflow-hidden animate-pulse">
              <div className="w-full h-48 bg-surface-hover" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-surface-hover rounded w-3/4" />
                <div className="h-3 bg-surface-hover rounded w-full" />
                <div className="h-3 bg-surface-hover rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      ) : sortedNews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedNews.map((news) => (
            <Link
              key={news.id}
              href={news.link}
              className="group bg-white border border-border rounded-lg overflow-hidden hover:shadow-elevation-lg transition-smooth hover:-translate-y-1"
            >
              {/* News Image */}
              <div className="relative w-full h-48 overflow-hidden bg-surface">
                {news.image && (
                  <Image
                    src={news.image}
                    alt={news.alt}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                {!news.image && (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-surface to-surface-hover">
                    <Icon
                      name="PhotoIcon"
                      size={48}
                      variant="outline"
                      className="text-text-secondary opacity-50"
                    />
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <span className="inline-block bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {news.category}
                  </span>
                </div>
              </div>

              {/* News Content */}
              <div className="p-4">
                <div className="flex items-center text-text-secondary text-sm mb-2">
                  <Icon
                    name="CalendarDaysIcon"
                    size={14}
                    variant="solid"
                    className="mr-1"
                  />
                  {news.date}
                </div>

                <h3 className="font-bold text-text-primary mb-2 line-clamp-2 group-hover:text-primary transition-smooth">
                  {news.title}
                </h3>

                <p className="text-text-secondary text-sm line-clamp-2">
                  {news.excerpt}
                </p>

                <div className="mt-4 flex items-center text-primary font-semibold text-sm group-hover:space-x-2 transition-smooth">
                  <span>Baca Selengkapnya</span>
                  <Icon
                    name="ArrowRightIcon"
                    size={16}
                    variant="solid"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Icon
            name="NewspaperIcon"
            size={48}
            variant="outline"
            className="mx-auto text-text-secondary mb-4 opacity-50"
          />
          <p className="text-text-secondary text-lg">
            Belum ada berita untuk kategori ini
          </p>
        </div>
      )}
    </div>
  );
};

export default NewsTab;
