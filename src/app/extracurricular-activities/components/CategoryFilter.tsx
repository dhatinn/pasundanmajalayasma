'use client';

import Icon from '@/components/ui/AppIcon';

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryFilter({ 
  categories, 
  activeCategory, 
  onCategoryChange 
}: CategoryFilterProps) {
  const categoryIcons: Record<string, string> = {
    'Semua': 'Squares2X2Icon',
    'Olahraga': 'TrophyIcon',
    'Seni & Budaya': 'MusicalNoteIcon',
    'Akademik': 'AcademicCapIcon',
    'Kepemimpinan': 'UserGroupIcon',
    'Teknologi': 'ComputerDesktopIcon',
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-sm p-4">
      <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center space-x-2">
        <Icon name="FunnelIcon" size={18} variant="outline" className="text-primary" />
        <span>Filter Kategori</span>
      </h3>
      
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
              activeCategory === category
                ? 'bg-primary text-primary-foreground shadow-elevation-sm'
                : 'bg-surface text-text-primary hover:bg-muted'
            }`}
          >
            <Icon 
              name={categoryIcons[category] as any || 'TagIcon'} 
              size={16} 
              variant={activeCategory === category ? 'solid' : 'outline'} 
            />
            <span>{category}</span>
          </button>
        ))}
      </div>
    </div>
  );
}