'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface ActivityCardProps {
  activity: {
    id: number;
    name: string;
    category: string;
    description: string;
    schedule: string;
    location: string;
    sponsor: string;
    sponsorContact: string;
    image: string;
    alt: string;
    achievements: string[];
    requirements: string[];
    memberCount: number;
  };
  onRegisterInterest: (activityId: number) => void;
}

export default function ActivityCard({ activity, onRegisterInterest }: ActivityCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const categoryColors: Record<string, string> = {
    'Olahraga': 'bg-brand-blue text-white',
    'Seni & Budaya': 'bg-heritage-gold text-heritage-gold-foreground',
    'Akademik': 'bg-primary text-primary-foreground',
    'Kepemimpinan': 'bg-brand-red text-white',
    'Teknologi': 'bg-brand-forest text-white',
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-md hover:shadow-elevation-lg transition-smooth overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <AppImage
          src={activity.image}
          alt={activity.alt}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[activity.category] || 'bg-muted text-muted-foreground'}`}>
            {activity.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-headline font-bold text-foreground mb-2">
          {activity.name}
        </h3>
        
        <p className="text-sm text-text-secondary mb-4 line-clamp-2">
          {activity.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-start space-x-2">
            <Icon name="ClockIcon" size={18} variant="outline" className="text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm text-text-primary">{activity.schedule}</span>
          </div>
          
          <div className="flex items-start space-x-2">
            <Icon name="MapPinIcon" size={18} variant="outline" className="text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm text-text-primary">{activity.location}</span>
          </div>
          
          <div className="flex items-start space-x-2">
            <Icon name="UserGroupIcon" size={18} variant="outline" className="text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm text-text-primary">{activity.memberCount} Anggota Aktif</span>
          </div>
        </div>

        {isExpanded && (
          <div className="space-y-4 mb-4 animate-fade-in">
            {activity.achievements.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center space-x-2">
                  <Icon name="TrophyIcon" size={16} variant="solid" className="text-accent" />
                  <span>Prestasi Terkini</span>
                </h4>
                <ul className="space-y-1">
                  {activity.achievements.map((achievement, index) => (
                    <li key={index} className="text-sm text-text-secondary flex items-start space-x-2">
                      <span className="text-accent mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activity.requirements.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center space-x-2">
                  <Icon name="ClipboardDocumentCheckIcon" size={16} variant="outline" className="text-primary" />
                  <span>Persyaratan</span>
                </h4>
                <ul className="space-y-1">
                  {activity.requirements.map((requirement, index) => (
                    <li key={index} className="text-sm text-text-secondary flex items-start space-x-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-3 border-t border-border">
              <h4 className="text-sm font-semibold text-foreground mb-1">Pembina</h4>
              <p className="text-sm text-text-primary">{activity.sponsor}</p>
              <p className="text-xs text-text-secondary mt-1">{activity.sponsorContact}</p>
            </div>
          </div>
        )}

        <div className="flex items-center space-x-3 pt-4 border-t border-border">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center space-x-2 text-sm font-medium text-primary hover:text-primary/80 transition-smooth"
          >
            <span>{isExpanded ? 'Sembunyikan Detail' : 'Lihat Detail'}</span>
            <Icon 
              name={isExpanded ? 'ChevronUpIcon' : 'ChevronDownIcon'} 
              size={16} 
              variant="outline" 
            />
          </button>
          
          <button
            onClick={() => onRegisterInterest(activity.id)}
            className="ml-auto flex items-center space-x-2 px-4 py-2 bg-brand-red text-white rounded-md text-sm font-semibold hover:bg-brand-red/90 transition-smooth"
          >
            <Icon name="HandRaisedIcon" size={16} variant="outline" />
            <span>Daftar Minat</span>
          </button>
        </div>
      </div>
    </div>
  );
}