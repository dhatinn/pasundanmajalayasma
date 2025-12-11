import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Achievement {
  id: number;
  title: string;
  activity: string;
  date: string;
  level: string;
  description: string;
  image: string;
  alt: string;
}

interface AchievementHighlightProps {
  achievements: Achievement[];
}

export default function AchievementHighlight({ achievements }: AchievementHighlightProps) {
  const levelColors: Record<string, string> = {
    'Internasional': 'bg-heritage-gold text-heritage-gold-foreground',
    'Nasional': 'bg-brand-red text-white',
    'Provinsi': 'bg-brand-blue text-white',
    'Kabupaten': 'bg-primary text-primary-foreground',
  };

  return (
    <div className="space-y-4">
      {achievements.map((achievement) => (
        <div
          key={achievement.id}
          className="bg-card rounded-lg shadow-elevation-sm hover:shadow-elevation-md transition-smooth overflow-hidden"
        >
          <div className="flex flex-col md:flex-row">
            <div className="relative w-full md:w-48 h-48 md:h-auto flex-shrink-0 overflow-hidden">
              <AppImage
                src={achievement.image}
                alt={achievement.alt}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${levelColors[achievement.level] || 'bg-muted text-muted-foreground'}`}>
                      {achievement.level}
                    </span>
                    <span className="text-xs text-text-secondary">{achievement.date}</span>
                  </div>
                  <h3 className="text-lg font-headline font-bold text-foreground mb-1">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-primary font-medium">{achievement.activity}</p>
                </div>
                <Icon name="TrophyIcon" size={24} variant="solid" className="text-accent flex-shrink-0 ml-4" />
              </div>
              
              <p className="text-sm text-text-secondary leading-relaxed">
                {achievement.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}