import Icon from '@/components/ui/AppIcon';

interface AccreditationBadge {
  id: number;
  name: string;
  icon: string;
}

interface SocialProofSectionProps {
  studentCount: number;
  alumniCount: number;
  accreditationBadges: AccreditationBadge[];
}

const SocialProofSection = ({
  studentCount,
  alumniCount,
  accreditationBadges,
}: SocialProofSectionProps) => {
  return (
    <div className="bg-gradient-to-r from-primary to-brand-forest text-white rounded-2xl p-8 lg:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {/* Student Count */}
        <div className="text-center lg:text-left">
          <div className="text-5xl lg:text-6xl font-bold mb-2">{studentCount.toLocaleString('id-ID')}</div>
          <div className="text-lg text-white/80">Siswa Aktif</div>
        </div>

        {/* Alumni Count */}
        <div className="text-center lg:text-left">
          <div className="text-5xl lg:text-6xl font-bold mb-2">{alumniCount.toLocaleString('id-ID')}+</div>
          <div className="text-lg text-white/80">Alumni Sukses</div>
        </div>

        {/* Accreditation */}
        <div className="text-center lg:text-right">
          <div className="text-lg font-semibold mb-4">Terakreditasi</div>
          <div className="flex items-center justify-center lg:justify-end space-x-4">
            {accreditationBadges.map((badge) => (
              <div
                key={badge.id}
                className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center"
                title={badge.name}
              >
                <Icon name={badge.icon as any} size={32} variant="outline" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialProofSection;