import Icon from '@/components/ui/AppIcon';

interface SidebarInfoProps {
  activeTeachers: number;
  recentAchievements: string[];
  upcomingEvents: Array<{ id: number; title: string; date: string }>;
  emergencyContacts: Array<{ id: number; label: string; number: string }>;
}

const SidebarInfo = ({
  activeTeachers,
  recentAchievements,
  upcomingEvents,
  emergencyContacts,
}: SidebarInfoProps) => {
  return (
    <div className="space-y-6">
      {/* Active Teachers */}
      <div className="bg-white rounded-lg p-6 shadow-elevation-sm">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="UserGroupIcon" size={20} variant="outline" className="text-primary" />
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">{activeTeachers}</div>
            <div className="text-xs text-text-secondary">Tenaga Pengajar Aktif</div>
          </div>
        </div>
      </div>

      {/* Recent Achievements */}
      <div className="bg-white rounded-lg p-6 shadow-elevation-sm">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="TrophyIcon" size={20} variant="solid" className="text-brand-gold" />
          <h3 className="font-bold text-text-primary">Prestasi Terkini</h3>
        </div>
        <ul className="space-y-2">
          {recentAchievements.map((achievement, index) => (
            <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
              <Icon name="CheckCircleIcon" size={16} variant="solid" className="text-success mt-0.5 flex-shrink-0" />
              <span className="leading-relaxed">{achievement}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-lg p-6 shadow-elevation-sm">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="CalendarDaysIcon" size={20} variant="outline" className="text-primary" />
          <h3 className="font-bold text-text-primary">Agenda Mendatang</h3>
        </div>
        <div className="space-y-3">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="pb-3 border-b border-border last:border-0 last:pb-0">
              <div className="text-sm font-semibold text-text-primary mb-1">{event.title}</div>
              <div className="text-xs text-text-secondary">{event.date}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="bg-brand-red/5 rounded-lg p-6 border border-brand-red/20">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="PhoneIcon" size={20} variant="outline" className="text-brand-red" />
          <h3 className="font-bold text-text-primary">Kontak Darurat</h3>
        </div>
        <div className="space-y-2">
          {emergencyContacts.map((contact) => (
            <div key={contact.id} className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">{contact.label}</span>
              <span className="font-semibold text-text-primary">{contact.number}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SidebarInfo;