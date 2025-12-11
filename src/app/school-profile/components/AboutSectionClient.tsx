'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { schoolStatisticsService, visionMissionService } from '@/lib/schoolService';
import { useAutoRefresh } from '@/lib/hooks/useAutoRefresh';

interface AboutSectionClientProps {
  className?: string;
}

interface Stats {
  active_students: number;
  active_teachers: number;
  total_achievements: number;
  years_established: number;
}

interface VisionMission {
  vision: string;
  mission: string;
  goals: string;
  about_text?: string;
}

const DEFAULT_ABOUT_TEXT = `Didirikan pada tahun 1980, SMA 1 Pasundan Majalaya telah menjadi mercusuar pendidikan berkualitas di wilayah Majalaya dan sekitarnya. Kami berkomitmen untuk menghasilkan lulusan yang tidak hanya unggul secara akademis, tetapi juga memiliki karakter kuat yang berakar pada nilai-nilai budaya Sunda dan Indonesia.

Dengan menggabungkan kurikulum nasional yang komprehensif dengan pendekatan pembelajaran inovatif, kami mempersiapkan siswa untuk menghadapi tantangan global sambil tetap menjaga identitas budaya mereka. Fasilitas modern kami dan tenaga pengajar yang berdedikasi menciptakan lingkungan belajar yang optimal untuk setiap siswa.

Prestasi akademis dan non-akademis siswa kami di tingkat regional dan nasional membuktikan komitmen kami terhadap keunggulan pendidikan. Kami bangga menjadi bagian dari perjalanan pendidikan ribuan siswa yang telah melanjutkan ke universitas terkemuka dan berkontribusi positif bagi masyarakat.`;

const DEFAULT_STATS: Stats = {
  active_students: 1200,
  active_teachers: 85,
  total_achievements: 150,
  years_established: 45,
};

const DEFAULT_VISION_MISSION: VisionMission = {
  vision: 'Menjadi sekolah unggul yang menghasilkan lulusan berkarakter, berprestasi, dan berdaya saing global',
  mission: 'Menyelenggarakan pendidikan berkualitas yang menggabungkan kurikulum nasional dengan nilai-nilai budaya lokal',
  goals: 'Pencapaian akademik dan non-akademik yang gemilang'
};

export default function AboutSectionClient({ className = '' }: AboutSectionClientProps) {
  const [aboutText, setAboutText] = useState(DEFAULT_ABOUT_TEXT);
  const [stats, setStats] = useState<Stats>(DEFAULT_STATS);
  const [visionMission, setVisionMission] = useState<VisionMission>(DEFAULT_VISION_MISSION);
  const [isHydrated, setIsHydrated] = useState(false);

  const loadData = async () => {
    try {
      // Load about text and vision/mission from database
      const vmResult = await visionMissionService.getVisionMission();
      if (vmResult.success && vmResult.data) {
        setAboutText(vmResult.data.about_text || DEFAULT_ABOUT_TEXT);
        setVisionMission({
          vision: vmResult.data.vision || DEFAULT_VISION_MISSION.vision,
          mission: vmResult.data.mission || DEFAULT_VISION_MISSION.mission,
          goals: vmResult.data.goals || DEFAULT_VISION_MISSION.goals,
          about_text: vmResult.data.about_text || DEFAULT_ABOUT_TEXT
        });
      } else {
        setAboutText(DEFAULT_ABOUT_TEXT);
        setVisionMission(DEFAULT_VISION_MISSION);
      }

      // Load statistics from database
      const dbStats = await schoolStatisticsService.getStatistics();
      if (dbStats) {
        setStats({
          active_students: dbStats.active_students || DEFAULT_STATS.active_students,
          active_teachers: dbStats.active_teachers || DEFAULT_STATS.active_teachers,
          total_achievements: dbStats.total_achievements || DEFAULT_STATS.total_achievements,
          years_established: dbStats.years_established || DEFAULT_STATS.years_established,
        });
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsHydrated(true);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Auto-refresh data setiap 5 detik
  useAutoRefresh(loadData, 5000);

  const paragraphs = aboutText.split('\n\n').filter(p => p.trim());

  const statsList = [
    { icon: 'AcademicCapIcon', value: stats.active_students.toLocaleString('id-ID'), label: 'Siswa Aktif' },
    { icon: 'UserGroupIcon', value: stats.active_teachers.toLocaleString('id-ID'), label: 'Tenaga Pengajar' },
    { icon: 'TrophyIcon', value: stats.total_achievements.toLocaleString('id-ID'), label: 'Prestasi Diraih' },
    { icon: 'BuildingLibraryIcon', value: `${stats.years_established}+`, label: 'Tahun Berdiri' },
  ];

  return (
    <section className={`py-16 lg:py-24 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold text-primary mb-4">
            Tentang Kami
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            SMA 1 Pasundan Majalaya adalah institusi pendidikan terkemuka yang menggabungkan tradisi dengan inovasi
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {statsList.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 text-center shadow-elevation-md hover:shadow-elevation-lg transition-smooth"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                <Icon name={stat.icon as any} size={24} variant="solid" className="text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{isHydrated ? stat.value : '...'}</div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-elevation-md p-8 lg:p-12">
          <div className="prose prose-lg max-w-none">
            {isHydrated ? (
              paragraphs.map((paragraph, index) => (
                <p key={index} className="text-text-primary leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))
            ) : (
              <div className="text-text-secondary">Memuat konten...</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
