import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface RecentActivityItemProps {
  user: {
    name: string;
    image: string;
    alt: string;
    role: string;
  };
  action: string;
  target: string;
  timestamp: string;
  type: 'create' | 'update' | 'delete' | 'publish';
}

const RecentActivityItem = ({ user, action, target, timestamp, type }: RecentActivityItemProps) => {
  const typeConfig = {
    create: { icon: 'PlusCircleIcon', color: 'text-success' },
    update: { icon: 'PencilSquareIcon', color: 'text-warning' },
    delete: { icon: 'TrashIcon', color: 'text-error' },
    publish: { icon: 'CheckCircleIcon', color: 'text-primary' },
  };

  const config = typeConfig[type];

  return (
    <div className="flex items-start space-x-4 p-4 hover:bg-surface rounded-lg transition-smooth">
      <div className="relative flex-shrink-0">
        <div className="w-10 h-10 rounded-full overflow-hidden">
          <AppImage
            src={user.image}
            alt={user.alt}
            className="w-full h-full object-cover"
          />
        </div>
        <div className={`absolute -bottom-1 -right-1 p-1 bg-white rounded-full ${config.color}`}>
          <Icon name={config.icon as any} size={12} variant="solid" />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-primary">
          <span className="font-semibold">{user.name}</span>
          <span className="text-text-secondary"> {action} </span>
          <span className="font-medium">{target}</span>
        </p>
        <p className="text-xs text-text-secondary mt-1">{timestamp}</p>
      </div>
    </div>
  );
};

export default RecentActivityItem;