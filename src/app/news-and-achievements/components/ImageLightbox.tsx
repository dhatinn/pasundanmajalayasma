'use client';

import { useEffect } from 'react';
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

interface ImageLightboxProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export default function ImageLightbox({ achievement, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (achievement) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [achievement]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (achievement) {
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [achievement, onClose]);

  if (!achievement) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 animate-fade-in">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-smooth"
        aria-label="Close lightbox"
      >
        <Icon name="XMarkIcon" size={24} variant="outline" />
      </button>

      <div className="max-w-4xl w-full bg-white rounded-lg overflow-hidden shadow-elevation-lg animate-scale-in">
        <div className="relative h-96">
          <AppImage
            src={achievement.image}
            alt={achievement.alt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold text-text-primary">{achievement.studentName}</h3>
            <span className="text-3xl">{achievement.medal === 'Emas' ? '🥇' : achievement.medal === 'Perak' ? '🥈' : '🥉'}</span>
          </div>

          <p className="text-lg font-semibold text-text-primary mb-2">{achievement.achievement}</p>
          <p className="text-sm text-text-secondary mb-4">{achievement.competition}</p>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-primary text-white rounded-full text-xs font-semibold">
              {achievement.level}
            </span>
            <span className="px-3 py-1 bg-surface text-text-secondary rounded-full text-xs font-semibold">
              {achievement.category}
            </span>
            <span className="px-3 py-1 bg-muted text-text-secondary rounded-full text-xs font-semibold">
              {achievement.date}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}