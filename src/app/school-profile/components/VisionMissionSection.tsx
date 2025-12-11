'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import { visionMissionService } from '@/lib/schoolService';
import { useAutoRefresh } from '@/lib/hooks/useAutoRefresh';

interface VisionMissionSectionProps {
  className?: string;
}

interface VisionMissionData {
  vision?: string;
  mission?: string;
  goals?: string;
}

const DEFAULT_DATA: VisionMissionData = {
  vision: 'Keunggulan dalam Pendidikan, Berakar pada Nilai-Nilai',
  mission: 'Mempersiapkan Warga Global dengan Kearifan Lokal'
};

const DEFAULT_VISION_POINTS = [
  'Menjadi institusi pendidikan terkemuka yang menghasilkan lulusan berkualitas',
  'Memadukan nilai-nilai budaya lokal dengan standar pendidikan global',
  'Menciptakan lingkungan belajar yang inovatif dan inklusif'
];

const ICON_POOL = ['BookOpenIcon', 'UserGroupIcon', 'SparklesIcon', 'GlobeAsiaAustraliaIcon', 'LightBulbIcon', 'HeartIcon'];

const DEFAULT_MISSION_POINTS = [
  {
    icon: 'BookOpenIcon',
    title: 'Pendidikan Berkualitas',
    description: 'Menyelenggarakan proses pembelajaran yang berkualitas dengan kurikulum yang relevan dan metode pengajaran inovatif'
  },
  {
    icon: 'UserGroupIcon',
    title: 'Pengembangan Karakter',
    description: 'Membentuk karakter siswa yang berakhlak mulia, bertanggung jawab, dan memiliki jiwa kepemimpinan'
  },
  {
    icon: 'SparklesIcon',
    title: 'Kreativitas & Inovasi',
    description: 'Mendorong kreativitas dan inovasi siswa melalui berbagai kegiatan ekstrakurikuler dan kompetisi'
  },
  {
    icon: 'GlobeAsiaAustraliaIcon',
    title: 'Wawasan Global',
    description: 'Mempersiapkan siswa dengan wawasan global sambil tetap menjaga identitas budaya Indonesia'
  }
];

export default function VisionMissionSection({ className = '' }: VisionMissionSectionProps) {
  const [data, setData] = useState<VisionMissionData>(DEFAULT_DATA);
  const [isHydrated, setIsHydrated] = useState(false);

  // Parse mission text dari database ke array dengan icon, title, description
  // Format: "1. Title: Description 2. Title: Description" atau "1. Title dan Description 2. ..."
  const parseMissionPoints = (missionText: string | undefined) => {
    if (!missionText) return DEFAULT_MISSION_POINTS;
    
    // Split berdasarkan pattern "digit. " (contoh: "1. ", "2. ", "3. ")
    const missionRegex = /\d+\.\s+(.+?)(?=\d+\.|$)/g;
    const matches = Array.from(missionText.matchAll(missionRegex));
    
    if (matches.length === 0) return DEFAULT_MISSION_POINTS;
    
    // Parse setiap match menjadi { icon, title, description }
    return matches.map((match, index) => {
      const content = match[1].trim();
      
      // Cek apakah ada format "title: description"
      const colonIndex = content.indexOf(':');
      let title = '';
      let description = '';
      
      if (colonIndex > -1) {
        title = content.substring(0, colonIndex).trim();
        description = content.substring(colonIndex + 1).trim();
      } else {
        // Jika tidak ada colon, gunakan content sebagai title dan description
        title = content;
        description = content;
      }
      
      return {
        icon: ICON_POOL[index % ICON_POOL.length],
        title: title || 'Poin Misi',
        description: description || title
      };
    }).slice(0, 4); // Max 4 items
  };

  const parseVisionPoints = (visionText: string | undefined) => {
    if (!visionText) return DEFAULT_VISION_POINTS;
    
    const lines = visionText.split('\n').filter(line => line.trim());
    if (lines.length === 0) return DEFAULT_VISION_POINTS;
    
    return lines.map(line => line.replace(/^[-•]\s*/, '').trim());
  };

  // Parse goals text dari database ke array dengan format numbered points
  // Format: "1. Goal pertama 2. Goal kedua 3. Goal ketiga" dst
  const parseGoalsPoints = (goalsText: string | undefined) => {
    if (!goalsText) return [];
    
    // Split berdasarkan pattern "digit. " (contoh: "1. ", "2. ", "3. ")
    const goalsRegex = /\d+\.\s+(.+?)(?=\d+\.|$)/g;
    const matches = Array.from(goalsText.matchAll(goalsRegex));
    
    if (matches.length === 0) return [];
    
    // Parse setiap match menjadi text point
    return matches.map(match => match[1].trim()).slice(0, 6); // Max 6 items
  };

  const loadData = async () => {
    try {
      const result = await visionMissionService.getVisionMission();
      if (result.success && result.data) {
        setData({
          vision: result.data.vision || DEFAULT_DATA.vision,
          mission: result.data.mission || DEFAULT_DATA.mission,
          goals: result.data.goals
        });
      }
    } catch (error) {
      console.error('Error loading vision mission data:', error);
    }
  };

  useEffect(() => {
    loadData();
    setIsHydrated(true);
  }, []);

  // Auto-refresh setiap 5 detik
  useAutoRefresh(loadData, 5000);

  const visionPoints = parseVisionPoints(data.vision);
  const missionPoints = parseMissionPoints(data.mission);
  const goalsPoints = parseGoalsPoints(data.goals);

  if (!isHydrated) {
    return null;
  }

  return (
    <section className={`py-20 lg:py-32 bg-gradient-to-b from-background via-secondary/5 to-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* VISI SECTION */}
        <div className="mb-24">
          <div>
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-8">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-sm font-bold text-primary uppercase tracking-wider">Visi Kami</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-headline font-bold text-primary mb-8 leading-tight">
              {visionPoints[0] || DEFAULT_DATA.vision}
            </h2>
            
            <div className="space-y-5">
              {visionPoints.slice(1).map((point, index) =>
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center mt-1 group-hover:scale-110 transition-transform">
                    <Icon name="CheckIcon" size={18} variant="solid" className="text-white" />
                  </div>
                  <p className="text-lg text-text-primary leading-relaxed group-hover:text-primary transition-colors">
                    {point}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MISI SECTION */}
        <div className="relative py-16 lg:py-20 mb-20">
          <div className="relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-secondary/10 rounded-full mb-8">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span className="text-sm font-bold text-secondary uppercase tracking-wider">Misi Kami</span>
              </div>
              
              <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-primary mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
              {missionPoints.map((mission, index) =>
                <div
                  key={index}
                  className="group relative bg-transparent rounded-2xl p-8 lg:p-10 
                             border border-primary/20 hover:border-primary/40
                             shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  {/* Animated background glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl mb-6 group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-300">
                      <Icon name={mission.icon as any} size={32} variant="solid" className="text-primary group-hover:scale-110 transition-transform" />
                    </div>
                    
                    <h3 className="text-xl lg:text-2xl font-bold text-primary mb-4 group-hover:translate-x-1 transition-transform">
                      {mission.title}
                    </h3>
                    
                    <p className="text-text-secondary leading-relaxed group-hover:text-text-primary transition-colors">
                      {mission.description}
                    </p>
                    
                    {/* Accent line */}
                    <div className="mt-6 h-1 w-12 bg-gradient-to-r from-primary to-secondary rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* TUJUAN SECTION - jika ada */}
        {data.goals && goalsPoints.length > 0 && (
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-12 lg:p-16 border border-primary/20">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-8">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-sm font-bold text-primary uppercase tracking-wider">Tujuan Kami</span>
            </div>
            
            <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-full mb-8"></div>
            
            <div className="space-y-4">
              {goalsPoints.map((goal, index) =>
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center mt-1 group-hover:scale-110 transition-transform flex-shrink-0">
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  <p className="text-base lg:text-lg text-text-primary leading-relaxed group-hover:text-primary transition-colors pt-1">
                    {goal}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}