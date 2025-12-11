'use client';

import { useState, useEffect } from 'react';
import NewsCard from './NewsCard';
import AchievementCard from './AchievementCard';
import FilterBar from './FilterBar';
import StatsSection from './StatsSection';
import ImageLightbox from './ImageLightbox';
import Icon from '@/components/ui/AppIcon';
import { newsService } from '@/lib/newsService';
import { achievementsService } from '@/lib/schoolService';
import { useAutoRefresh } from '@/lib/hooks/useAutoRefresh';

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

interface Achievement {
  id: number;
  studentName: string;
  achievement: string;
  competition: string;
  level: string;
  date: string;
  image: string;
  alt: string;
  category: string;
  medal: string;
}

const mockNews: NewsItem[] = [];


const mockAchievements: Achievement[] = [];


export default function NewsAchievementsInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');
  const [selectedYear, setSelectedYear] = useState('Semua Tahun');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      // Load news
      const newsResult = await newsService.getPublishedNews();
      if (Array.isArray(newsResult)) {
        const mappedNews = newsResult.map((news: any) => ({
          id: news.id,
          title: news.title,
          excerpt: news.excerpt,
          category: news.category || 'Umum',
          date: new Date(news.created_at).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          }),
          image: news.image_url || 'https://images.unsplash.com/photo-1692330828121-b2ff69a0e894',
          alt: news.title,
          author: news.author_name || 'Tim Redaksi',
          readTime: news.read_time || '3 menit'
        }));
        setNewsItems(mappedNews);
      }

      // Load achievements
      const achResult = await achievementsService.getPublishedAchievements();
      if (achResult.success && achResult.data) {
        const mappedAch = achResult.data.map((ach: any) => ({
          id: ach.id,
          studentName: ach.student_name,
          achievement: ach.achievement_title,
          competition: ach.competition_name,
          level: ach.level,
          date: new Date(ach.achievement_date).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long'
          }),
          image: ach.image_url || 'https://images.unsplash.com/photo-1709049396269-eed371880efb',
          alt: ach.achievement_title,
          category: 'Prestasi',
          medal: ach.medal || 'Juara'
        }));
        setAchievements(mappedAch);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
      setIsHydrated(true);
    }
  };

  // Initial load
  useEffect(() => {
    loadData();
  }, []);

  // Listen untuk updates dari admin page via localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      console.log('🔄 Detected update from admin, refreshing data...');
      loadData();
    };

    // Check for achievement updates
    const checkForUpdates = () => {
      const lastUpdate = localStorage.getItem('last_achievement_update');
      if (lastUpdate) {
        handleStorageChange();
        localStorage.removeItem('last_achievement_update');
      }
    };

    // Check immediately and then periodically
    checkForUpdates();
    const interval = setInterval(checkForUpdates, 2000);

    return () => clearInterval(interval);
  }, []);

  // Auto-refresh data setiap 5 detik
  useAutoRefresh(loadData, 5000);

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="w-full px-4 lg:px-8 py-8">
          <div className="h-64 bg-surface animate-pulse rounded-lg mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) =>
            <div key={i} className="h-96 bg-surface animate-pulse rounded-lg" />
            )}
          </div>
        </div>
      </div>);

  }

  const filteredNews = newsItems.filter((news) => {
    const matchesTab = activeTab === 'all' || activeTab === 'news';
    const matchesCategory = selectedCategory === 'Semua Kategori' || news.category === selectedCategory;
    const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    news.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesCategory && matchesSearch;
  });

  const filteredAchievements = achievements.filter((achievement) => {
    const matchesTab = activeTab === 'all' || activeTab === 'achievements';
    const matchesCategory = selectedCategory === 'Semua Kategori' || achievement.category === selectedCategory;
    const matchesSearch = achievement.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    achievement.achievement.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesCategory && matchesSearch;
  });

  const showNews = activeTab === 'all' || activeTab === 'news';
  const showAchievements = activeTab === 'all' || activeTab === 'achievements';

  return (
    <div className="w-full">
      <StatsSection />

      <FilterBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedYear={selectedYear}
        onYearChange={setSelectedYear}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery} />


      {/* News Section */}
      {showNews && filteredNews.length > 0 &&
      <div className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Icon name="NewspaperIcon" size={24} variant="solid" className="text-primary" />
            <h2 className="text-2xl font-bold text-text-primary">Berita Terkini</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((news) =>
          <NewsCard key={news.id} news={news} />
          )}
          </div>
        </div>
      }

      {/* Achievements Section */}
      {showAchievements && filteredAchievements.length > 0 &&
      <div className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Icon name="TrophyIcon" size={24} variant="solid" className="text-brand-gold" />
            <h2 className="text-2xl font-bold text-text-primary">Prestasi Siswa</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredAchievements.map((achievement) =>
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
            onImageClick={setSelectedAchievement} />

          )}
          </div>
        </div>
      }

      {/* No Results */}
      {filteredNews.length === 0 && filteredAchievements.length === 0 &&
      <div className="text-center py-16">
          <Icon name="MagnifyingGlassIcon" size={48} variant="outline" className="text-text-secondary mx-auto mb-4" />
          <h3 className="text-xl font-bold text-text-primary mb-2">Tidak Ada Hasil</h3>
          <p className="text-text-secondary">Coba ubah filter atau kata kunci pencarian Anda</p>
        </div>
      }

      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-primary to-brand-blue rounded-lg p-8 text-center text-white">
        <Icon name="EnvelopeIcon" size={48} variant="outline" className="mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2">Dapatkan Update Terbaru</h3>
        <p className="mb-6 opacity-90">Berlangganan newsletter kami untuk mendapatkan berita dan prestasi terbaru</p>
        <div className="max-w-md mx-auto flex gap-2">
          <input
            type="email"
            placeholder="Masukkan email Anda"
            className="flex-1 px-4 py-3 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-white" />

          <button className="px-6 py-3 bg-white text-primary rounded-md font-semibold hover:bg-gray-100 transition-smooth">
            Berlangganan
          </button>
        </div>
      </div>

      <ImageLightbox achievement={selectedAchievement} onClose={() => setSelectedAchievement(null)} />
    </div>);

}