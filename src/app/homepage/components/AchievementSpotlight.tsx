import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Achievement {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
  date: string;
  category: string;
}

interface AchievementSpotlightProps {
  achievements: Achievement[];
}

const AchievementSpotlight = ({ achievements }: AchievementSpotlightProps) => {
  return (
    <div className="bg-gradient-to-br from-secondary/10 to-heritage-gold/10 rounded-2xl p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl lg:text-3xl font-headline font-bold text-text-primary mb-2">
            Prestasi Membanggakan
          </h2>
          <p className="text-text-secondary">
            Pencapaian terbaru siswa-siswi SMA Pasundan Majalaya
          </p>
        </div>
        <div className="hidden lg:block">
          <Icon name="TrophyIcon" size={48} variant="solid" className="text-brand-gold" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className="bg-white rounded-lg overflow-hidden shadow-elevation-sm hover:shadow-elevation-md transition-smooth"
          >
            <div className="flex flex-col sm:flex-row">
              <div className="relative w-full sm:w-40 h-40 flex-shrink-0 overflow-hidden">
                <AppImage
                  src={achievement.image}
                  alt={achievement.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="px-2 py-1 bg-brand-gold/20 text-heritage-gold text-xs font-semibold rounded">
                    {achievement.category}
                  </span>
                  <span className="text-xs text-text-secondary">{achievement.date}</span>
                </div>
                <h3 className="text-base font-bold text-text-primary mb-2 line-clamp-2">
                  {achievement.title}
                </h3>
                <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementSpotlight;