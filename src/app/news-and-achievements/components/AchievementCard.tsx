'use client';

import { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Achievement {
  id: number;
  studentName: string;
  achievement: string;
  competition: string;
  level: string;
  date: string;
  image: string;
  alt: string;
  category: string;
  medal: string;
}

interface AchievementCardProps {
  achievement: Achievement;
  onImageClick: (achievement: Achievement) => void;
}

export default function AchievementCard({ achievement, onImageClick }: AchievementCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getMedalIcon = (medal: string) => {
    const medals: { [key: string]: { icon: string; color: string } } = {
      'Emas': { icon: '🥇', color: 'text-yellow-500' },
      'Perak': { icon: '🥈', color: 'text-gray-400' },
      'Perunggu': { icon: '🥉', color: 'text-orange-600' },
      'Juara 1': { icon: '🏆', color: 'text-brand-gold' },
      'Juara 2': { icon: '🏆', color: 'text-gray-400' },
      'Juara 3': { icon: '🏆', color: 'text-orange-600' }
    };
    return medals[medal] || { icon: '🎖️', color: 'text-primary' };
  };

  const getLevelBadge = (level: string) => {
    const badges: { [key: string]: string } = {
      'Internasional': 'bg-brand-red text-white',
      'Nasional': 'bg-brand-blue text-white',
      'Provinsi': 'bg-brand-gold text-gray-800',
      'Kabupaten': 'bg-primary text-white'
    };
    return badges[level] || 'bg-muted text-text-primary';
  };

  const medalInfo = getMedalIcon(achievement.medal);

  return (
    <div
      className="bg-card rounded-lg overflow-hidden shadow-elevation-sm hover:shadow-elevation-lg transition-smooth border border-border"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => onImageClick(achievement)}>
        <AppImage
          src={achievement.image}
          alt={achievement.alt}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getLevelBadge(achievement.level)}`}>
            {achievement.level}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className={`text-3xl ${medalInfo.color}`}>{medalInfo.icon}</span>
            <span className="text-white font-bold text-lg">{achievement.medal}</span>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="UserIcon" size={16} variant="outline" className="text-primary" />
          <h3 className="font-bold text-text-primary">{achievement.studentName}</h3>
        </div>

        <p className="text-sm font-semibold text-text-primary mb-2 line-clamp-2">
          {achievement.achievement}
        </p>

        <p className="text-xs text-text-secondary mb-3 line-clamp-2">
          {achievement.competition}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center space-x-1">
            <Icon name="CalendarIcon" size={14} variant="outline" className="text-text-secondary" />
            <span className="text-xs text-text-secondary">{achievement.date}</span>
          </div>
          <span className="text-xs px-2 py-1 bg-surface rounded-full text-text-secondary">
            {achievement.category}
          </span>
        </div>
      </div>
    </div>
  );
}