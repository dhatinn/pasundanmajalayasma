import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface UserRoleCardProps {
  user: {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'teacher' | 'staff';
    image: string;
    alt: string;
    lastActive: string;
  };
  onEditRole: (id: number) => void;
  onRemove: (id: number) => void;
}

const UserRoleCard = ({ user, onEditRole, onRemove }: UserRoleCardProps) => {
  const roleConfig = {
    admin: { label: 'Administrator', color: 'bg-accent/10 text-accent', icon: 'ShieldCheckIcon' },
    teacher: { label: 'Guru', color: 'bg-primary/10 text-primary', icon: 'AcademicCapIcon' },
    staff: { label: 'Staff', color: 'bg-success/10 text-success', icon: 'UserIcon' },
  };

  const config = roleConfig[user.role];

  return (
    <div className="bg-card rounded-lg p-4 shadow-elevation-sm hover:shadow-elevation-md transition-smooth border border-border">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
          <AppImage
            src={user.image}
            alt={user.alt}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-text-primary mb-1">{user.name}</h4>
          <p className="text-xs text-text-secondary mb-2">{user.email}</p>
          <div className="flex items-center space-x-2">
            <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-medium ${config.color}`}>
              <Icon name={config.icon as any} size={12} variant="solid" />
              <span>{config.label}</span>
            </span>
            <span className="text-xs text-text-secondary">• {user.lastActive}</span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <button
            onClick={() => onEditRole(user.id)}
            className="p-2 text-primary hover:bg-primary/10 rounded-md transition-smooth"
            title="Edit Role"
          >
            <Icon name="PencilSquareIcon" size={16} variant="outline" />
          </button>
          <button
            onClick={() => onRemove(user.id)}
            className="p-2 text-error hover:bg-error/10 rounded-md transition-smooth"
            title="Hapus"
          >
            <Icon name="TrashIcon" size={16} variant="outline" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserRoleCard;