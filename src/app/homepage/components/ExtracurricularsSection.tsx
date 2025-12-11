'use client';

import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import { useState, useEffect } from 'react';
import { extracurricularService } from '@/lib/facilityService';

interface ExtracurricularItem {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  memberCount: number;
}

const ExtracurricularsSection = () => {
  const [extracurriculars, setExtracurriculars] = useState<ExtracurricularItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await extracurricularService.getExtracurriculars();
        if (result.success && result.data) {
          const mapped = result.data.slice(0, 4).map((ext: any) => ({
            id: ext.id,
            name: ext.name,
            category: ext.category,
            description: ext.description?.substring(0, 50) + '...' || 'Ekstrakurikuler',
            image: ext.image_url || 'https://images.unsplash.com/photo-1712619223190-d1e1b12724e7',
            alt: ext.name,
            memberCount: ext.member_count || 0
          }));
          setExtracurriculars(mapped);
        }
      } catch (error) {
        console.error('Error loading extracurriculars:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();

    // Listener untuk localStorage changes (real-time sync)
    const handleStorageChange = () => {
      loadData();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <section className="mb-12">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-onBackground mb-2">
              Ekstrakurikuler
            </h2>
            <p className="text-onBackground/70">
              Kembangkan potensi dan bakat Anda melalui berbagai kegiatan ekstrakurikuler
            </p>
          </div>
          <Link
            href="/extracurricular-activities"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Lihat Semua
            <ChevronRightIcon width={20} height={20} />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {extracurriculars.map((activity) => (
          <div
            key={activity.id}
            className="group bg-surface rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200 border border-border/50"
          >
            <div className="relative h-40 overflow-hidden bg-surface">
              <AppImage
                src={activity.image}
                alt={activity.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="p-4">
              <div className="mb-3">
                <p className="text-xs font-semibold text-primary mb-1">
                  {activity.category}
                </p>
                <h3 className="text-lg font-bold text-onBackground">
                  {activity.name}
                </h3>
              </div>

              <p className="text-sm text-onBackground/70 mb-4">
                {activity.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xs text-onBackground/60">
                  {activity.memberCount} anggota
                </span>
                <Link
                  href="/extracurricular-activities"
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  <ChevronRightIcon width={16} height={16} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExtracurricularsSection;
