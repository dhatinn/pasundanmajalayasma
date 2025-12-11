'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { achievementsService } from '@/lib/schoolService';
import { useAutoRefresh } from '@/lib/hooks/useAutoRefresh';

interface Stat {
  icon: string;
  value: string;
  label: string;
  color: string;
}

export default function StatsSection() {
  const [stats, setStats] = useState<Stat[]>([
    {
      icon: 'TrophyIcon',
      value: '...',
      label: 'Total Prestasi 2024',
      color: 'text-brand-gold'
    },
    {
      icon: 'AcademicCapIcon',
      value: '...',
      label: 'Prestasi Akademik',
      color: 'text-primary'
    },
    {
      icon: 'UserGroupIcon',
      value: '...',
      label: 'Prestasi Non-Akademik',
      color: 'text-brand-blue'
    }
  ]);

  const loadStats = async () => {
    try {
      const result = await achievementsService.getAchievements(true);
      if (result.success && result.data) {
        const achievements = result.data;
        
        // Hitung total
        const total = achievements.length;
        
        // Hitung berdasarkan field 'level' atau 'category'
        const academic = achievements.filter(a => 
          (a.level && (a.level.toLowerCase().includes('akademik') || a.level === 'Akademik')) ||
          (a.category && (a.category.toLowerCase().includes('akademik') || a.category === 'Akademik'))
        ).length;
        
        const nonAcademic = achievements.filter(a => 
          (a.level && a.level.toLowerCase().includes('non')) ||
          (a.category && (a.category.toLowerCase().includes('non') || a.category === 'Non-Akademik'))
        ).length;

        setStats([
          {
            icon: 'TrophyIcon',
            value: total.toString(),
            label: 'Total Prestasi 2024',
            color: 'text-brand-gold'
          },
          {
            icon: 'AcademicCapIcon',
            value: academic.toString(),
            label: 'Prestasi Akademik',
            color: 'text-primary'
          },
          {
            icon: 'UserGroupIcon',
            value: nonAcademic.toString(),
            label: 'Prestasi Non-Akademik',
            color: 'text-brand-blue'
          }
        ]);
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  // Initial load
  useEffect(() => {
    loadStats();
  }, []);

  // Auto-refresh data setiap 5 detik
  useAutoRefresh(loadStats, 5000);

  return (
    <div className="flex justify-center mb-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-elevation-sm border border-border p-6 hover:shadow-elevation-md transition-smooth"
          >
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-lg bg-surface ${stat.color}`}>
              <Icon name={stat.icon as any} size={24} variant="solid" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              <p className="text-sm text-text-secondary">{stat.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
}