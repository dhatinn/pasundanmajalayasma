import Icon from '@/components/ui/AppIcon';

interface QuickActionCardProps {
  title: string;
  description: string;
  icon: any;
  onClick: () => void;
  color: 'primary' | 'success' | 'warning' | 'accent';
}

const QuickActionCard = ({ title, description, icon, onClick, color }: QuickActionCardProps) => {
  const colorClasses = {
    primary: 'bg-primary hover:bg-primary/90',
    success: 'bg-success hover:bg-success/90',
    warning: 'bg-warning hover:bg-warning/90',
    accent: 'bg-accent hover:bg-accent/90',
  };

  return (
    <button
      onClick={onClick}
      className={`${colorClasses[color]} text-white rounded-lg p-6 shadow-elevation-sm hover:shadow-elevation-md transition-smooth text-left w-full group`}
    >
      <div className="flex items-start space-x-4">
        <div className="p-3 bg-white/20 rounded-lg group-hover:bg-white/30 transition-smooth">
          <Icon name={icon} size={24} variant="outline" className="text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-1">{title}</h3>
          <p className="text-sm opacity-90">{description}</p>
        </div>
        <Icon name="ChevronRightIcon" size={20} variant="outline" className="text-white/70 group-hover:text-white transition-smooth" />
      </div>
    </button>
  );
};

export default QuickActionCard;