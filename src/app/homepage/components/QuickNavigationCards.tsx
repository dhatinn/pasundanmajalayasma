import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface NavigationCard {
  id: number;
  title: string;
  description: string;
  icon: string;
  link: string;
  color: string;
}

interface QuickNavigationCardsProps {
  cards: NavigationCard[];
}

const QuickNavigationCards = ({ cards }: QuickNavigationCardsProps) => {
  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string; hover: string; icon: string }> = {
      blue: { bg: 'bg-primary', hover: 'hover:bg-primary/90', icon: 'text-white' },
      red: { bg: 'bg-brand-red', hover: 'hover:bg-brand-red/90', icon: 'text-white' },
      green: { bg: 'bg-brand-forest', hover: 'hover:bg-brand-forest/90', icon: 'text-white' },
      gold: { bg: 'bg-secondary', hover: 'hover:bg-secondary/90', icon: 'text-text-primary' },
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => {
        const colors = getColorClasses(card.color);
        return (
          <Link
            key={card.id}
            href={card.link}
            className={`${colors.bg} ${colors.hover} rounded-lg p-6 text-white transition-smooth shadow-elevation-md hover:shadow-elevation-lg group`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center ${colors.icon}`}>
                <Icon name={card.icon as any} size={24} variant="outline" />
              </div>
              <Icon
                name="ArrowRightIcon"
                size={20}
                variant="outline"
                className="opacity-0 group-hover:opacity-100 transition-smooth"
              />
            </div>
            <h3 className="text-xl font-bold mb-2">{card.title}</h3>
            <p className="text-sm text-white/80 leading-relaxed">{card.description}</p>
          </Link>
        );
      })}
    </div>
  );
};

export default QuickNavigationCards;