'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: string;
}

interface TimelineSectionProps {
  className?: string;
}

const DEFAULT_MILESTONES: Milestone[] = [
  {
    year: '1981',
    title: 'Didirikan pada 20 Mei 1981',
    description: 'SMA Pasundan Majalaya resmi berdiri berdasarkan Surat Keputusan Yayasan Pendidikan Pasundan. Pendirian ini menjadi tonggak awal hadirnya sekolah menengah atas berbasis budaya Sunda di wilayah Majalaya.',
    icon: 'FlagIcon',
  },
  {
    year: '1981',
    title: 'Bernaung di bawah Yayasan Pendidikan Pasundan',
    description: 'Sejak awal berdiri, sekolah ini berada di bawah YPDM Pasundan yang dikenal menjaga nilai-nilai budaya Sunda. Hal ini memengaruhi identitas sekolah yang kuat pada nilai Nyantri, Nyakola, Nyunda.',
    icon: 'BuildingOffice2Icon',
  },
  {
    year: '1982',
    title: 'Mulai Operasional Tahun 1982',
    description: 'Setelah pendirian tahun 1981, sekolah mulai beroperasi pada tahun ajaran 1982, ditandai dengan adanya kepala sekolah pertama dan pembukaan pendaftaran siswa.',
    icon: 'ComputerDesktopIcon',
  },
  {
    year: '2025',
    title: 'Mengalami 8 Kali Pergantian Kepala Sekolah',
    description: 'Hingga tahun 2025, sekolah telah dipimpin oleh 8 kepala sekolah sejak awal berdiri. Setiap periode kepemimpinan membawa perkembangan baru dalam bidang sarana, kurikulum, dan budaya sekolah.',
    icon: 'StarIcon',
  },
  {
    year: '2023',
    title: 'Mencapai Akreditasi A (Unggul)',
    description: 'SMA Pasundan Majalaya berhasil meraih akreditasi A (Unggul) dari BAN-PDM melalui SK No. 112/BAN-PDM/SK/2023. Hal ini menunjukkan kualitas manajemen, pembelajaran, dan layanan pendidikan yang sangat baik.',
    icon: 'TrophyIcon',
  },
  {
    year: '2025',
    title: 'Berkembang menjadi Sekolah Favorit di Majalaya',
    description: 'Dengan usia lebih dari 40 tahun, SMA Pasundan Majalaya telah menghasilkan banyak alumni yang diterima di PTN, PTS, TNI-POLRI, serta dunia kerja. Hal ini menjadikan sekolah sebagai salah satu sekolah swasta favorit di wilayah Kecamatan Majalaya.',
    icon: 'GlobeAltIcon',
  },
];

export default function TimelineSection({ className = '' }: TimelineSectionProps) {
  const [milestones, setMilestones] = useState<Milestone[]>(DEFAULT_MILESTONES);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem('schoolProfile');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        if (parsed.historyText) {
          const parsedMilestones = parseHistoryText(parsed.historyText);
          if (parsedMilestones.length > 0) {
            setMilestones(parsedMilestones);
          }
        }
      } catch (error) {
        console.error('Error loading school profile history:', error);
      }
    }
    setIsHydrated(true);
  }, []);

  const parseHistoryText = (text: string): Milestone[] => {
    const lines = text.split('\n').filter(line => line.trim());
    const icons = ['FlagIcon', 'StarIcon', 'BuildingOffice2Icon', 'GlobeAltIcon', 'ComputerDesktopIcon', 'TrophyIcon'];
    
    return lines.map((line, index) => {
      const parts = line.split(':');
      if (parts.length >= 2) {
        const year = parts[0].trim();
        const titleAndDesc = parts.slice(1).join(':').trim();
        const titleParts = titleAndDesc.split(' - ');
        const title = titleParts[0].trim();
        const description = titleParts[1]?.trim() || '';
        
        return {
          year,
          title,
          description,
          icon: icons[index % icons.length]
        };
      }
      return null;
    }).filter((m): m is Milestone => m !== null);
  };

  if (!isHydrated) {
    return (
      <section className={`py-16 lg:py-24 bg-surface ${className}`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-headline font-bold text-primary mb-4">
              Perjalanan Sejarah Kami
            </h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Lebih dari 40 tahun mengabdi untuk pendidikan berkualitas
            </p>
          </div>
          <div className="h-96 flex items-center justify-center">
            <div className="text-text-secondary">Memuat timeline...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-16 lg:py-24 bg-surface ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold text-primary mb-4">
            Perjalanan Sejarah Kami
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Lebih dari 40 tahun mengabdi untuk pendidikan berkualitas
          </p>
        </div>

        <div className="relative">
          {/* Vertical Timeline Line - Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary/50 to-primary/30 transform -translate-x-1/2" />
          
          {/* Vertical Timeline Line - Mobile */}
          <div className="lg:hidden absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary/50 to-primary/30" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex flex-col lg:flex-row items-start lg:items-center group ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                  <div className="bg-white rounded-lg shadow-elevation-md p-6 hover:shadow-elevation-lg transition-all duration-300 ml-16 lg:ml-0 border-l-4 border-primary hover:border-l-8 hover:-translate-y-1">
                    <div className="text-sm font-bold text-primary uppercase tracking-widest mb-2 opacity-80">Tahun {milestone.year}</div>
                    <h3 className="text-xl font-semibold text-primary mb-3 group-hover:text-secondary transition-colors">{milestone.title}</h3>
                    <p className="text-text-secondary leading-relaxed text-sm lg:text-base">{milestone.description}</p>
                  </div>
                </div>

                {/* Center Circle Icon with Connecting Lines */}
                <div className="absolute left-8 lg:left-1/2 transform lg:-translate-x-1/2 flex items-center justify-center">
                  {/* Horizontal line connectors - Desktop only */}
                  <div className={`hidden lg:block absolute w-12 h-1 bg-gradient-to-r ${index % 2 === 0 ? 'from-primary/40 to-transparent right-16' : 'from-transparent to-primary/40 left-16'}`} />
                  
                  {/* Main Circle Icon */}
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full shadow-elevation-lg z-10 ring-4 ring-white hover:shadow-elevation-xl hover:scale-110 transition-all duration-300">
                    <Icon name={milestone.icon as any} size={28} variant="solid" className="text-white" />
                  </div>
                </div>

                {/* Hidden spacer for flex layout */}
                <div className="hidden lg:block w-5/12" />

                {/* Optional: Add index number on hover */}
                <div className="absolute left-5 -top-2 lg:left-1/2 lg:top-auto lg:transform lg:-translate-x-1/2 lg:-translate-y-8 text-xs font-bold text-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>
            ))}
          </div>

          {/* Decorative bottom circle */}
          <div className="absolute left-8 lg:left-1/2 bottom-0 transform lg:-translate-x-1/2 translate-y-1/2">
            <div className="w-4 h-4 bg-primary rounded-full shadow-elevation-md ring-4 ring-white" />
          </div>
        </div>
      </div>
    </section>
  );
}