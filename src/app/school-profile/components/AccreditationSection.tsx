import Icon from '@/components/ui/AppIcon';

interface AccreditationSectionProps {
  className?: string;
}

export default function AccreditationSection({ className = '' }: AccreditationSectionProps) {
  const accreditations = [
    {
      icon: 'ShieldCheckIcon',
      title: 'Akreditasi A',
      issuer: 'BAN-S/M',
      year: '2023',
      description: 'Pengakuan resmi dari BAN-PDM atas mutu pendidikan, manajemen sekolah, dan kualitas layanan pembelajaran SMA Pasundan Majalaya dengan kategori A (Unggul).',
    },
    {
      icon: 'AcademicCapIcon',
      title: 'Sertifikat Sekolah Berbasis Budaya Sunda',
      issuer: 'Yayasan Pendidikan Dasar & Menengah Pasundan',
      year: '2022',
      description: '"Penghargaan internal YPDM atas konsistensi sekolah dalam menerapkan nilai budaya Sunda dalam pembelajaran dan kegiatan sekolah."',
    },
    {
      icon: 'TrophyIcon',
      title: 'Sekolah Berprestasi',
      issuer: 'Kecamatan Majalaya / Kabupaten Bandung',
      year: '2021–2024',
      description: 'Apresiasi atas berbagai capaian prestasi siswa dalam bidang akademik, olahraga, seni, kepramukaan, serta kompetisi tingkat kecamatan, kabupaten, hingga provinsi.',
    },
    {
      icon: 'StarIcon',
      title: 'Komitmen Mutu Pendidikan',
      issuer: 'Komite Mutu SMA Pasundan Majalaya / YPDM',
      year: '2023',
      description: 'Penghargaan internal atas dedikasi sekolah dalam meningkatkan kualitas pembelajaran, supervisi guru, budaya literasi, dan standar layanan pendidikan yang lebih baik',
    },
  ];

  return (
    <section className={`py-16 lg:py-24 bg-surface ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold text-primary mb-4">
            Akreditasi & Sertifikasi
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Pengakuan resmi atas komitmen kami terhadap standar pendidikan berkualitas
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {accreditations.map((accreditation, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-elevation-md p-6 text-center hover:shadow-elevation-lg transition-smooth"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-success/10 rounded-full mb-4">
                <Icon name={accreditation.icon as any} size={32} variant="solid" className="text-success" />
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2">{accreditation.title}</h3>
              <div className="inline-block px-3 py-1 bg-secondary/10 rounded-full mb-3">
                <span className="text-xs font-medium text-secondary">{accreditation.year}</span>
              </div>
              <p className="text-sm text-text-secondary mb-2">{accreditation.issuer}</p>
              <p className="text-xs text-text-secondary leading-relaxed">{accreditation.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}