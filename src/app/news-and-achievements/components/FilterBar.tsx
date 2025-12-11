'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedYear: string;
  onYearChange: (year: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function FilterBar({
  activeTab,
  onTabChange,
  selectedCategory,
  onCategoryChange,
  selectedYear,
  onYearChange,
  searchQuery,
  onSearchChange
}: FilterBarProps) {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const tabs = [
    { id: 'all', label: 'Semua', icon: 'Squares2X2Icon' },
    { id: 'news', label: 'Berita', icon: 'NewspaperIcon' },
    { id: 'achievements', label: 'Prestasi', icon: 'TrophyIcon' }
  ];

  const categories = [
    'Semua Kategori',
    'Prestasi',
    'Kegiatan',
    'Pengumuman',
    'Akademik',
    'Budaya',
    'Olahraga',
    'Seni',
    'Sains'
  ];

  const years = ['Semua Tahun', '2025', '2024', '2023', '2022'];

  if (!isHydrated) {
    return (
      <div className="bg-white rounded-lg shadow-elevation-sm border border-border p-6 mb-8">
        <div className="h-10 bg-surface animate-pulse rounded-md" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-elevation-sm border border-border p-6 mb-8">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-smooth ${
              activeTab === tab.id
                ? 'bg-primary text-white shadow-elevation-sm'
                : 'bg-surface text-text-secondary hover:bg-muted'
            }`}
          >
            <Icon name={tab.icon as any} size={18} variant={activeTab === tab.id ? 'solid' : 'outline'} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="relative">
          <Icon
            name="MagnifyingGlassIcon"
            size={18}
            variant="outline"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
          />
          <input
            type="text"
            placeholder="Cari berita atau prestasi..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        {/* Category Filter */}
        <div className="relative">
          <Icon
            name="FunnelIcon"
            size={18}
            variant="outline"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none"
          />
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none bg-white"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Year Filter */}
        <div className="relative">
          <Icon
            name="CalendarIcon"
            size={18}
            variant="outline"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none"
          />
          <select
            value={selectedYear}
            onChange={(e) => onYearChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none bg-white"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}