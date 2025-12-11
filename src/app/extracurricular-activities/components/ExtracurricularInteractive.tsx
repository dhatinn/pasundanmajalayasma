'use client';

import { useState, useEffect } from 'react';
import ActivityCard from './ActivityCard';
import CategoryFilter from './CategoryFilter';
import ActivityGallery from './ActivityGallery';
import InterestForm from './InterestForm';
import AchievementHighlight from './AchievementHighlight';
import Icon from '@/components/ui/AppIcon';
import { extracurricularService } from '@/lib/facilityService';
import { achievementsService, EXTRACURRICULAR_CATEGORIES } from '@/lib/schoolService';
import { galleryService } from '@/lib/facilityService';
import { useAutoRefresh } from '@/lib/hooks/useAutoRefresh';

interface Activity {
  id: number;
  name: string;
  category: string;
  description: string;
  schedule: string;
  location: string;
  sponsor: string;
  sponsorContact: string;
  image: string;
  alt: string;
  achievements: string[];
  requirements: string[];
  memberCount: number;
}

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  caption: string;
  activity: string;
}

interface Achievement {
  id: number;
  title: string;
  activity: string;
  date: string;
  level: string;
  description: string;
  image: string;
  alt: string;
}

interface FormData {
  studentName: string;
  studentClass: string;
  studentPhone: string;
  parentPhone: string;
  reason: string;
}

export default function ExtracurricularInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedActivity, setSelectedActivity] = useState<number | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      // Load extracurriculars
      const extResult = await extracurricularService.getExtracurriculars();
      if (extResult.success && extResult.data) {
        const mappedExtras = extResult.data.map((ext: any) => ({
          id: ext.id,
          name: ext.name,
          category: ext.category,
          description: ext.description,
          schedule: ext.schedule || 'Jadwal menyusul',
          location: ext.location || 'Lokasi menyusul',
          sponsor: ext.sponsor_name || 'Sponsor menyusul',
          sponsorContact: ext.sponsor_contact || '-',
          image: ext.image_url || '',
          alt: ext.name,
          achievements: [],
          requirements: [],
          memberCount: ext.member_count || 0
        }));
        setActivities(mappedExtras);
      }

      // Load achievements
      const achResult = await achievementsService.getAchievements();
      if (achResult.success && achResult.data) {
        const mappedAch = achResult.data.map((ach: any) => ({
          id: ach.id,
          title: ach.achievement_title,
          activity: 'Ekstrakurikuler',
          date: new Date(ach.achievement_date).toLocaleDateString('id-ID'),
          level: ach.level,
          description: ach.description || ach.achievement_title,
          image: ach.image_url || 'https://images.unsplash.com/photo-1709049396269-eed371880efb',
          alt: ach.achievement_title
        }));
        setAchievements(mappedAch);
      }

      // Load gallery
      const galResult = await galleryService.getGallery();
      if (galResult.success && galResult.data) {
        const mappedGal = galResult.data.map((gal: any) => ({
          id: gal.id,
          src: gal.image_url,
          alt: gal.title,
          caption: gal.description,
          activity: gal.category
        }));
        setGalleryImages(mappedGal);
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

  // Auto-refresh data setiap 5 detik
  useAutoRefresh(loadData, 5000);

  const categories = ['Semua', ...EXTRACURRICULAR_CATEGORIES];

  const filteredActivities = activeCategory === 'Semua' ?
  activities :
  activities.filter((activity) => activity.category === activeCategory);

  const handleRegisterInterest = (activityId: number) => {
    if (!isHydrated) return;
    setSelectedActivity(activityId);
  };

  const handleFormSubmit = (formData: FormData) => {
    if (!isHydrated) return;

    console.log('Form submitted:', formData);
    setSelectedActivity(null);
    setShowSuccessMessage(true);

    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 5000);
  };

  const selectedActivityData = activities.find((a) => a.id === selectedActivity);

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="animate-pulse space-y-8 p-8">
          <div className="h-64 bg-muted rounded-lg" />
          <div className="h-12 bg-muted rounded-lg w-1/3" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) =>
            <div key={i} className="h-96 bg-muted rounded-lg" />
            )}
          </div>
        </div>
      </div>);

  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-brand-blue to-brand-forest text-white py-20 cultural-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Icon name="SparklesIcon" size={20} variant="solid" className="text-heritage-gold" />
              <span className="text-sm font-semibold">Pengembangan Holistik Siswa</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold mb-6">
              Ekstrakurikuler SMA Pasundan Majalaya
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8">
              Temukan passion Anda dan kembangkan potensi diri melalui berbagai kegiatan ekstrakurikuler yang menggabungkan tradisi dengan inovasi.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <Icon name="UserGroupIcon" size={20} variant="solid" />
                <span className="font-semibold">{activities.length} Ekstrakurikuler</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <Icon name="TrophyIcon" size={20} variant="solid" />
                <span className="font-semibold">{achievements.length} Prestasi</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <Icon name="AcademicCapIcon" size={20} variant="solid" />
                <span className="font-semibold">{activities.reduce((sum, act) => sum + act.memberCount, 0)} Anggota Aktif</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory} />

        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-headline font-bold text-foreground mb-2">
              {activeCategory === 'Semua' ? 'Semua Ekstrakurikuler' : `Ekstrakurikuler ${activeCategory}`}
            </h2>
            <p className="text-text-secondary">
              Menampilkan {filteredActivities.length} ekstrakurikuler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredActivities.map((activity) =>
            <ActivityCard
              key={activity.id}
              activity={activity}
              onRegisterInterest={handleRegisterInterest} />

            )}
          </div>
        </div>
      </section>

      {/* Recent Achievements */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full mb-4">
              <Icon name="TrophyIcon" size={20} variant="solid" className="text-accent" />
              <span className="text-sm font-semibold text-accent">Prestasi Terkini</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-4">
              Pencapaian Gemilang Siswa Kami
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Kebanggaan SMA Pasundan Majalaya dalam berbagai kompetisi tingkat kabupaten, provinsi, hingga nasional
            </p>
          </div>

          {achievements.length > 0 ? (
            <AchievementHighlight achievements={achievements} />
          ) : (
            <div className="text-center py-8">
              <p className="text-text-secondary">Tidak ada prestasi yang ditampilkan</p>
            </div>
          )}
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
              <Icon name="PhotoIcon" size={20} variant="solid" className="text-primary" />
              <span className="text-sm font-semibold text-primary">Galeri Kegiatan</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground mb-4">
              Momen Berharga Ekstrakurikuler
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Dokumentasi kegiatan dan pencapaian siswa dalam berbagai ekstrakurikuler
            </p>
          </div>

          {galleryImages.length > 0 ? (
            <ActivityGallery images={galleryImages} />
          ) : (
            <div className="text-center py-8">
              <p className="text-text-secondary">Tidak ada galeri yang ditampilkan</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-brand-red via-accent to-brand-red/80 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Icon name="HandRaisedIcon" size={48} variant="solid" className="mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">
            Siap Bergabung dengan Ekstrakurikuler?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Jangan lewatkan kesempatan untuk mengembangkan bakat dan minat Anda. Daftarkan minat Anda sekarang dan jadilah bagian dari komunitas berprestasi!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center space-x-2 px-8 py-3 bg-white text-brand-red rounded-md text-base font-semibold hover:bg-white/90 transition-smooth shadow-elevation-md">

              <Icon name="ArrowUpIcon" size={20} variant="outline" />
              <span>Lihat Semua Ekstrakurikuler</span>
            </button>
          </div>
        </div>
      </section>

      {/* Interest Form Modal */}
      {selectedActivity && selectedActivityData &&
      <InterestForm
        activityName={selectedActivityData.name}
        onClose={() => setSelectedActivity(null)}
        onSubmit={handleFormSubmit} />

      }

      {/* Success Message */}
      {showSuccessMessage &&
      <div className="fixed bottom-8 right-8 z-50 animate-slide-up">
          <div className="bg-success text-white px-6 py-4 rounded-lg shadow-elevation-lg flex items-center space-x-3">
            <Icon name="CheckCircleIcon" size={24} variant="solid" />
            <div>
              <p className="font-semibold">Formulir Berhasil Dikirim!</p>
              <p className="text-sm text-white/90">Kami akan menghubungi Anda segera.</p>
            </div>
          </div>
        </div>
      }
    </>);

}