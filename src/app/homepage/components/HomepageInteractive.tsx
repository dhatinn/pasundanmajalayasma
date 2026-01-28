'use client';

import { useState, useEffect } from 'react';
import HeroSection from './HeroSection';
import QuickStatsCard from './QuickStatsCard';
import QuickNavigationCards from './QuickNavigationCards';
import NewsCarousel from './NewsCarousel';
import NewsTab from './NewsTab';
import AchievementSpotlight from './AchievementSpotlight';
import SidebarInfo from './SidebarInfo';
import SocialProofSection from './SocialProofSection';
import SearchBar from './SearchBar';
import { newsService } from '@/lib/newsService';
import { achievementsService, schoolStatsService } from '@/lib/schoolService';
import { extracurricularService } from '@/lib/facilityService';
import { useAutoRefresh } from '@/lib/hooks/useAutoRefresh';

interface HeroSlide {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
  ctaText: string;
  ctaLink: string;
}

interface QuickStat {
  id: number;
  label: string;
  value: string;
  icon: string;
  color: string;
}

interface NavigationCard {
  id: number;
  title: string;
  description: string;
  icon: string;
  link: string;
  color: string;
}

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  date: string;
  rawDate: Date;
  category: string;
  link: string;
}

interface Achievement {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
  date: string;
  category: string;
}

interface UpcomingEvent {
  id: number;
  title: string;
  date: string;
}

interface EmergencyContact {
  id: number;
  label: string;
  number: string;
}

interface AccreditationBadge {
  id: number;
  name: string;
  icon: string;
}

const HomepageInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [backgroundSlide, setBackgroundSlide] = useState(0);
  const [newsIndex, setNewsIndex] = useState(0);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [quickStats, setQuickStats] = useState<QuickStat[]>([
    { id: 1, label: "Siswa Aktif", value: "...", icon: "UserGroupIcon", color: "blue" },
    { id: 2, label: "Tenaga Pengajar", value: "...", icon: "AcademicCapIcon", color: "green" },
    { id: 3, label: "Prestasi 2024", value: "...", icon: "TrophyIcon", color: "gold" },
    { id: 4, label: "Ekstrakurikuler", value: "...", icon: "SparklesIcon", color: "red" }
  ]);

  const loadData = async () => {
    try {
      // Load news
      const newsResult = await newsService.getPublishedNews(6);
      if (Array.isArray(newsResult)) {
        const mappedNews = newsResult.map((news: any) => {
          const rawDate = new Date(news.created_at);
          return {
            id: news.id,
            title: news.title,
            excerpt: news.excerpt,
            image: news.image_url || 'https://img.rocket.new/generatedImages/rocket_gen_img_1d40e3fdb-1764660298654.png',
            alt: news.title,
            date: rawDate.toLocaleDateString('id-ID', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }),
            rawDate: rawDate,
            category: news.category || 'Umum',
            link: '/news-and-achievements'
          };
        });
        // Sort by rawDate (newest first)
        mappedNews.sort((a, b) => b.rawDate.getTime() - a.rawDate.getTime());
        setNewsItems(mappedNews);
      }

      // Load school statistics untuk siswa aktif dan tenaga pengajar
      const statsResult = await schoolStatsService.getStats();
      if (statsResult.success && statsResult.data) {
        console.log('📊 School stats loaded:', statsResult.data);
        setQuickStats(prev => [
          { id: 1, label: "Siswa Aktif", value: statsResult.data.active_students?.toString() || "0", icon: "UserGroupIcon", color: "blue" },
          { id: 2, label: "Tenaga Pengajar", value: statsResult.data.active_teachers?.toString() || "0", icon: "AcademicCapIcon", color: "green" },
          prev[2],
          prev[3]
        ]);
      }

      // Load achievements untuk prestasi stats
      const achResult = await achievementsService.getAchievements(true);
      if (achResult.success && achResult.data) {
        const achievements = achResult.data;
        const mappedAch = achievements.slice(0, 4).map((ach: any) => ({
          id: ach.id,
          title: ach.achievement_title,
          description: `${ach.student_name} - ${ach.competition_name}`,
          image: ach.image_url || 'https://img.rocket.new/generatedImages/rocket_gen_img_1febdd5e4-1764695197110.png',
          alt: ach.achievement_title,
          date: new Date(ach.achievement_date).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          }),
          category: ach.level
        }));
        setAchievements(mappedAch);

        // Update prestasi count
        const totalAchievements = achievements.length;
        setQuickStats(prev => [
          prev[0],
          prev[1],
          { id: 3, label: "Prestasi 2024", value: totalAchievements.toString(), icon: "TrophyIcon", color: "gold" },
          prev[3]
        ]);
      }

      // Load extracurriculars untuk ekstrakurikuler stats
      const extResult = await extracurricularService.getExtracurriculars(true);
      if (extResult.success && extResult.data) {
        const totalExtracurriculars = extResult.data.length;
        setQuickStats(prev => [
          ...prev.slice(0, 3),
          { id: 4, label: "Ekstrakurikuler", value: totalExtracurriculars.toString(), icon: "SparklesIcon", color: "red" }
        ]);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsHydrated(true);
    }
  };

  // Initial load
  useEffect(() => {
    loadData();
  }, []);

  // Auto-refresh data setiap 5 detik
  useAutoRefresh(loadData, 5000);

  const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "Selamat Datang di SMA Pasundan Majalaya",
    description: "Membangun generasi berkarakter melalui pendidikan berkualitas berbasis nilai Nyantri, Nyakola, Nyunda, dengan dukungan fasilitas memadai dan lingkungan belajar yang kondusif.",
    image: "/assets/images/homepage1.jpg",
    alt: "Students in blue uniforms studying together in modern classroom with natural lighting",
    ctaText: "Daftar PPDB 2025",
    ctaLink: "/ppdb-information"
  },
  {
    id: 2,
    title: "Prestasi Gemilang Siswa SMA Pasundan Majalaya",
    description: "Siswa kami terus mengukir prestasi di bidang akademik, olahraga, seni, dan kepramukaan.",
    image: "/assets/images/homepage2.jpg",
    alt: "Happy students holding gold and silver medals with trophy in science competition",
    ctaText: "Temukan berbagai pencapaian kami",
    ctaLink: "/news-and-achievements"
  },
  {
    id: 3,
    title: "Fasilitas Lengkap untuk Mendukung Pembelajaran Berkualitas",
    description: "Dari laboratorium FIKIBI, ruang komputer, hingga lapangan olahraga. Semua didesain untuk menciptakan pengalaman belajar yang maksimal.",
    image: "/assets/images/homepage3.jpg",
    alt: "Modern science laboratory with microscopes and equipment on clean white tables",
    ctaText: "Jelajahi Fasilitas",
    ctaLink: "/school-profile"
  }];


  const navigationCards: NavigationCard[] = [
  {
    id: 1,
    title: "Informasi PPDB",
    description: "Panduan lengkap pendaftaran siswa baru tahun ajaran 2025/2026",
    icon: "ClipboardDocumentListIcon",
    link: "/ppdb-information",
    color: "red"
  },
  {
    id: 2,
    title: "Profil Sekolah",
    description: "Kenali visi, misi, dan fasilitas SMA Pasundan Majalaya",
    icon: "BuildingLibraryIcon",
    link: "/school-profile",
    color: "blue"
  },
  {
    id: 3,
    title: "Berita & Prestasi",
    description: "Update terkini kegiatan dan pencapaian siswa-siswi kami",
    icon: "NewspaperIcon",
    link: "/news-and-achievements",
    color: "green"
  },
  {
    id: 4,
    title: "Ekstrakurikuler",
    description: "Berbagai pilihan kegiatan untuk mengembangkan bakat dan minat",
    icon: "UserGroupIcon",
    link: "/extracurricular-activities",
    color: "gold"
  }];


  const upcomingEvents: UpcomingEvent[] = [
  { id: 1, title: "Ujian Tengah Semester Genap", date: "20-25 Januari 2025" },
  { id: 2, title: "Pekan Olahraga dan Seni", date: "5-10 Februari 2025" },
  { id: 3, title: "Kunjungan Universitas Terkemuka", date: "15 Februari 2025" },
  { id: 4, title: "Lomba Karya Ilmiah Remaja", date: "1 Maret 2025" }];


  const emergencyContacts: EmergencyContact[] = [
  { id: 1, label: "Kepala Sekolah", number: "0812-3456-7890" },
  { id: 2, label: "Tata Usaha", number: "0813-4567-8901" },
  { id: 3, label: "UKS", number: "0814-5678-9012" }];


  const accreditationBadges: AccreditationBadge[] = [
  { id: 1, name: "Akreditasi A", icon: "ShieldCheckIcon" },
  { id: 2, name: "ISO 9001", icon: "CheckBadgeIcon" },
  { id: 3, name: "Adiwiyata", icon: "SparklesIcon" }];


  const recentAchievements = [
  "Juara 1 Robotika Nasional 2024",
  "Medali Emas Olimpiade Kimia",
  "Penghargaan Adiwiyata Nasional",
  "Juara Umum Festival Seni Sunda"];


  const handlePrevSlide = () => {
    if (!isHydrated) return;
    const prevIndex = currentSlide === 0 ? heroSlides.length - 1 : currentSlide - 1;
    setCurrentSlide(prevIndex);
    setBackgroundSlide(prevIndex); // Sync background dengan slide navigasi
  };

  const handleNextSlide = () => {
    if (!isHydrated) return;
    const nextIndex = currentSlide === heroSlides.length - 1 ? 0 : currentSlide + 1;
    setCurrentSlide(nextIndex);
    setBackgroundSlide(nextIndex); // Sync background dengan slide navigasi
  };

  const handleSlideChange = (index: number) => {
    if (!isHydrated) return;
    setCurrentSlide(index);
    setBackgroundSlide(index); // Sync background dengan slide yang dipilih
  };

  const handleNewsPrev = () => {
    if (!isHydrated) return;
    setNewsIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNewsNext = () => {
    if (!isHydrated) return;
    setNewsIndex((prev) => Math.min(newsItems.length - 3, prev + 1));
  };

  const handleSearch = (query: string, category: string) => {
    if (!isHydrated) return;
    console.log('Search:', query, category);
  };

  useEffect(() => {
    if (!isHydrated) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const nextSlide = prev === heroSlides.length - 1 ? 0 : prev + 1;
        setBackgroundSlide(nextSlide); // Sync background saat slide auto-play
        return nextSlide;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isHydrated]);

  if (!isHydrated) {
    const backgroundImages = [
      '/assets/images/background.jpeg',
      '/assets/images/background2.jpg',
      '/assets/images/background3.jpg'
    ];
    
    return (
      <div className="min-h-screen bg-background">
        <div 
          className="h-[500px] lg:h-[600px] bg-cover bg-center transition-all duration-1000 animate-pulse"
          style={{
            backgroundImage: `url('${backgroundImages[backgroundSlide]}')`,
          }}
        />
        <div className="w-full px-4 lg:px-8 py-12">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="h-32 bg-surface rounded-lg animate-pulse" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) =>
              <div key={i} className="h-32 bg-surface rounded-lg animate-pulse" />
              )}
            </div>
          </div>
        </div>
      </div>);
  }

  return (
    <div className="min-h-screen bg-background">
      <HeroSection
        slides={heroSlides}
        currentSlide={currentSlide}
        backgroundSlide={backgroundSlide}
        onPrevSlide={handlePrevSlide}
        onNextSlide={handleNextSlide}
        onSlideChange={handleSlideChange} />


      <div className="w-full px-4 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <SearchBar onSearch={handleSearch} />
          </div>

          <div className="mb-12">
            <NewsTab newsItems={newsItems} isLoading={!isHydrated} />
          </div>

          <div className="mb-12">
            <QuickStatsCard stats={quickStats} />
          </div>

          <div className="mb-12">
            <QuickNavigationCards cards={navigationCards} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <NewsCarousel
                news={newsItems}
                currentIndex={newsIndex}
                onPrev={handleNewsPrev}
                onNext={handleNewsNext} />

            </div>
            <div>
              <SidebarInfo
                activeTeachers={87}
                recentAchievements={recentAchievements}
                upcomingEvents={upcomingEvents}
                emergencyContacts={emergencyContacts} />

            </div>
          </div>

          <div className="mb-12">
            <AchievementSpotlight achievements={achievements} />
          </div>

          <div>
            <SocialProofSection
              studentCount={parseInt(quickStats[0]?.value || '0')}
              alumniCount={5000}
              accreditationBadges={accreditationBadges} />

          </div>
        </div>
      </div>
    </div>);

};

export default HomepageInteractive;