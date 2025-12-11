import Icon from '@/components/ui/AppIcon';


interface Badge {
  title: string;
  description: string;
  icon: string;
}

interface TrustBadgesProps {
  className?: string;
}

export default function TrustBadges({ className = '' }: TrustBadgesProps) {
  const badges: Badge[] = [
    {
      icon: 'ShieldCheckIcon',
      title: 'Akreditasi A',
      description: 'Terakreditasi A oleh BAN-S/M'
    },
    {
      icon: 'AcademicCapIcon',
      title: 'Kurikulum Nasional',
      description: 'Mengikuti Kurikulum Merdeka'
    },
    {
      icon: 'BuildingLibraryIcon',
      title: 'Terdaftar Kemendikbud',
      description: 'NPSN: 20256636'
    },
    {
      icon: 'StarIcon',
      title: 'Sekolah Berbasis Budaya Sunda',
      description: 'Penghargaan internal YPDN'
    }
  ];

  return (
    <section className={`py-12 bg-white border-t border-border ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {badges.map((badge, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-4 rounded-lg hover:bg-surface transition-smooth"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                  <Icon name={badge.icon as any} size={32} variant="solid" className="text-primary" />
                </div>
                <h4 className="font-semibold text-text-primary mb-1 text-sm lg:text-base">
                  {badge.title}
                </h4>
                <p className="text-xs lg:text-sm text-text-secondary">
                  {badge.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}