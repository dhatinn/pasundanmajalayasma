import Icon from '@/components/ui/AppIcon';

interface QuickStat {
  id: number;
  label: string;
  value: string;
  icon: string;
  color: string;
}

interface QuickStatsCardProps {
  stats: QuickStat[];
}

const QuickStatsCard = ({ stats }: QuickStatsCardProps) => {
  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string; text: string; icon: string }> = {
      blue: { bg: 'bg-blue-50', text: 'text-primary', icon: 'text-primary' },
      green: { bg: 'bg-green-50', text: 'text-success', icon: 'text-success' },
      gold: { bg: 'bg-amber-50', text: 'text-brand-gold', icon: 'text-brand-gold' },
      red: { bg: 'bg-red-50', text: 'text-brand-red', icon: 'text-brand-red' },
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {stats.map((stat) => {
        const colors = getColorClasses(stat.color);
        return (
          <div
            key={stat.id}
            className="bg-white rounded-lg p-6 shadow-elevation-sm hover:shadow-elevation-md transition-smooth"
          >
            <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center mb-4`}>
              <Icon name={stat.icon as any} size={24} variant="outline" className={colors.icon} />
            </div>
            <div className={`text-3xl lg:text-4xl font-bold ${colors.text} mb-1`}>
              {stat.value}
            </div>
            <div className="text-sm text-text-secondary font-medium">
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default QuickStatsCard;