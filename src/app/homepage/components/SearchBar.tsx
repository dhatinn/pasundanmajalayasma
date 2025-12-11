'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface SearchBarProps {
  onSearch: (query: string, category: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('semua');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, category);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-elevation-md p-4">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Icon
            name="MagnifyingGlassIcon"
            size={20}
            variant="outline"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari berita, prestasi, atau informasi..."
            className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary bg-white"
        >
          <option value="semua">Semua Kategori</option>
          <option value="berita">Berita</option>
          <option value="prestasi">Prestasi</option>
          <option value="pengumuman">Pengumuman</option>
          <option value="kegiatan">Kegiatan</option>
        </select>

        <button
          type="submit"
          className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-smooth flex items-center justify-center space-x-2"
        >
          <span>Cari</span>
          <Icon name="MagnifyingGlassIcon" size={18} variant="outline" />
        </button>
      </div>
    </form>
  );
};

export default SearchBar;