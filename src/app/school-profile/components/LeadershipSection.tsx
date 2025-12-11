'use client';

import { useState, useEffect, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { leadershipPhotosService, LeadershipMember } from '@/lib/schoolService';
import { useAutoRefresh } from '@/lib/hooks/useAutoRefresh';

interface LeadershipSectionProps {
  className?: string;
}

const DEFAULT_PRINCIPAL: LeadershipMember = {
  name: 'Yanyan Sofyan Fadilah, S.Ag.',
  position: 'Kepala Sekolah',
  education: 'Sarjana Agama (S.Ag.)',
  photo_url: "https://rugby.vlaanderen/wp-content/uploads/2018/03/Anonymous-Profile-pic.jpg",
  email: 'kepala.sekolah@smapasundan-majalaya.sch.id'
};

const DEFAULT_VICE_PRINCIPALS: LeadershipMember[] = [
  {
    name: 'Iwa Kurniawan, S.Pd.I., M.Pd.',
    position: 'Wakil Kepala Sekolah',
    bidang: 'Kurikulum',
    education: 'S.Pd.I. (Sarjana Pendidikan Islam) dan M.Pd. (Magister Pendidikan)',
    photo_url: "https://rugby.vlaanderen/wp-content/uploads/2018/03/Anonymous-Profile-pic.jpg",
    email: 'wakil.kurikulum@smapasundan-majalaya.sch.id'
  },
  {
    name: 'Dudu Abdulah, S.Pd.',
    position: 'Wakil Kepala Sekolah',
    bidang: 'Sarana Prasarana',
    education: 'S.Pd. (Sarjana Pendidikan)',
    photo_url: "https://rugby.vlaanderen/wp-content/uploads/2018/03/Anonymous-Profile-pic.jpg",
    email: 'wakil.sarana@smapasundan-majalaya.sch.id'
  },
  {
    name: 'Syarif Hidayat, S.Pd., M.M.',
    position: 'Wakil Kepala Sekolah',
    bidang: 'Humas',
    education: 'S.Pd. (Sarjana Pendidikan) dan M.M. (Magister Manajemen)',
    photo_url: "https://rugby.vlaanderen/wp-content/uploads/2018/03/Anonymous-Profile-pic.jpg",
    email: 'wakil.humas@smapasundan-majalaya.sch.id'
  },
  {
    name: 'Zulian Deris, S.Pd.',
    position: 'Wakil Kepala Sekolah',
    bidang: 'Kesiswaan',
    education: 'S.Pd. (Sarjana Pendidikan)',
    photo_url: "https://rugby.vlaanderen/wp-content/uploads/2018/03/Anonymous-Profile-pic.jpg",
    email: 'wakil.kesiswaan@smapasundan-majalaya.sch.id'
  }
];

export default function LeadershipSection({ className = '' }: LeadershipSectionProps) {
  const [principal, setPrincipal] = useState<LeadershipMember | null>(DEFAULT_PRINCIPAL);
  const [vicePrincipals, setVicePrincipals] = useState<LeadershipMember[]>(DEFAULT_VICE_PRINCIPALS);
  const [isHydrated, setIsHydrated] = useState(false);

  // Use useCallback to prevent creating new function on every render
  const loadData = useCallback(async () => {
    try {
      console.log('🔄 LeadershipSection: Loading photos from database...');
      // Add timestamp to bypass any caching
      const timestamp = new Date().getTime();
      const result = await leadershipPhotosService.getPhotos();
      
      console.log('📊 LeadershipSection: Got result:', result);
      
      if (result.success && result.data && result.data.length > 0) {
        console.log('✅ LeadershipSection: Got valid data, updating state');
        
        // Separate principal from vice principals
        const principalData = result.data.find(p => p.member_position === 'Kepala Sekolah');
        const vicePrincipalsData = result.data.filter(p => p.member_position !== 'Kepala Sekolah');
        
        if (principalData) {
          const principal: LeadershipMember = {
            name: principalData.member_name,
            position: principalData.member_position,
            // Add cache-busting parameter to force fresh image load
            photo_url: principalData.photo_url_primary 
              ? `${principalData.photo_url_primary}?t=${timestamp}`
              : DEFAULT_PRINCIPAL.photo_url,
            education: principalData.education || '',
            email: principalData.email || ''
          };
          console.log('👨‍💼 LeadershipSection: Setting principal:', principal.name);
          console.log('📸 Principal photo URL:', principal.photo_url);
          console.log('📸 Photo URL Primary from DB:', principalData.photo_url_primary);
          setPrincipal(principal);
        }
        
        if (vicePrincipalsData.length > 0) {
          const vps: LeadershipMember[] = vicePrincipalsData.map(vp => ({
            name: vp.member_name,
            position: vp.member_position,
            bidang: vp.member_bidang,
            // Add cache-busting parameter to force fresh image load
            photo_url: vp.photo_url_primary 
              ? `${vp.photo_url_primary}?t=${timestamp}`
              : DEFAULT_PRINCIPAL.photo_url,
            education: vp.education || '',
            email: vp.email || ''
          }));
          console.log('👥 LeadershipSection: Setting vice_principals count:', vps.length);
          vps.forEach((vp, idx) => {
            console.log(`  [${idx}] ${vp.name} - ${vp.bidang} - Photo: ${vp.photo_url}`);
          });
          setVicePrincipals(vps);
        }
      } else {
        console.warn('⚠️ LeadershipSection: No data returned, using defaults');
      }
    } catch (error) {
      console.error('❌ Error loading leadership photos:', error);
    }
  }, []);

  useEffect(() => {
    loadData();
    setIsHydrated(true);

    // Listen untuk visibility changes - refresh saat tab kembali aktif
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        console.log('👀 LeadershipSection: Tab menjadi aktif, refresh data...');
        loadData();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [loadData]);

  // Listen untuk storage changes dari admin dashboard
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'leadership_updated') {
        console.log('📡 LeadershipSection: Leadership data updated, reloading...');
        console.log('Previous value:', e.oldValue, 'New value:', e.newValue);
        loadData();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [loadData]);

  // Auto-refresh setiap 2 detik untuk real-time updates
  useAutoRefresh(loadData, 2000);

  if (!isHydrated) {
    return null;
  }


  return (
    <section className={`py-16 lg:py-24 bg-surface ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold text-primary mb-4">
            Tim Kepemimpinan
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Dipimpin oleh para profesional berpengalaman yang berdedikasi untuk keunggulan pendidikan
          </p>
        </div>

        {/* Kepala Sekolah */}
        {principal && (
          <div className="mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-primary">Kepala Sekolah</h3>
            </div>
            <div className="max-w-md mx-auto">
              <div className="bg-white rounded-xl shadow-elevation-md overflow-hidden hover:shadow-elevation-lg transition-smooth">
                <div className="flex flex-col">
                  <div className="relative w-full h-72 overflow-hidden">
                    <AppImage
                      src={principal.photo_url || ''}
                      alt={principal.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-primary mb-2">{principal.name}</h3>
                    <div className="inline-block px-3 py-1 bg-secondary/10 rounded-full mb-4">
                      <span className="text-sm font-medium text-secondary">{principal.position}</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <Icon name="AcademicCapIcon" size={20} variant="outline" className="text-primary mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-text-secondary">{principal.education}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="EnvelopeIcon" size={20} variant="outline" className="text-primary flex-shrink-0" />
                        <a
                          href={`mailto:${principal.email}`}
                          className="text-sm text-primary hover:underline break-all">
                          {principal.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Wakil Kepala Sekolah */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-primary">Wakil Kepala Sekolah</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vicePrincipals.map((leader, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-elevation-md overflow-hidden hover:shadow-elevation-lg transition-smooth">
                <div className="flex flex-col h-full">
                  <div className="relative w-full h-56 overflow-hidden">
                    <AppImage
                      src={leader.photo_url || ''}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex-1">
                    <h4 className="text-lg font-semibold text-primary mb-2">{leader.name}</h4>
                    {leader.bidang && (
                      <div className="inline-block px-2 py-1 bg-accent/10 rounded-full mb-3">
                        <span className="text-xs font-medium text-accent">{leader.bidang}</span>
                      </div>
                    )}
                    <div className="space-y-2">
                      <div className="flex items-start space-x-2">
                        <Icon name="AcademicCapIcon" size={16} variant="outline" className="text-primary mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-text-secondary line-clamp-2">{leader.education}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="EnvelopeIcon" size={16} variant="outline" className="text-primary flex-shrink-0" />
                        <a
                          href={`mailto:${leader.email}`}
                          className="text-xs text-primary hover:underline break-all">
                          {leader.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}