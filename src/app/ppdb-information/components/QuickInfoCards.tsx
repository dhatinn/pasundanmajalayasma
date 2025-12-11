import Icon from '@/components/ui/AppIcon';

interface InfoCard {
  icon: string;
  title: string;
  description: string;
  color: string;
}

interface QuickInfoCardsProps {
  className?: string;
}

export default function QuickInfoCards({ className = '' }: QuickInfoCardsProps) {
  const infoCards: InfoCard[] = [
    {
      icon: 'CalendarDaysIcon',
      title: 'Periode Pendaftaran',
      description: '1 Januari - 31 Maret 2025',
      color: 'bg-brand-blue'
    },
    {
      icon: 'UserGroupIcon',
      title: 'Kuota Tersedia',
      description: '240 Siswa (6 Kelas)',
      color: 'bg-brand-red'
    },
    {
      icon: 'CurrencyDollarIcon',
      title: 'Biaya Pendaftaran',
      description: 'Rp 250.000',
      color: 'bg-brand-gold'
    },
    {
      icon: 'ClipboardDocumentCheckIcon',
      title: 'Jalur Pendaftaran',
      description: 'Prestasi, Zonasi, Afirmasi',
      color: 'bg-success'
    }
  ];

  return (
    <section className={`py-12 lg:py-16 bg-background ${className}`}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-elevation-md hover:shadow-elevation-lg transition-smooth animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <Icon name={card.icon as any} size={24} variant="outline" className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">{card.title}</h3>
              <p className="text-text-secondary text-sm">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}