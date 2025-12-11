import Icon from '@/components/ui/AppIcon';

interface Requirement {
  title: string;
  items: string[];
  icon: string;
  color: string;
}

interface RequirementsSectionProps {
  className?: string;
}

export default function RequirementsSection({ className = '' }: RequirementsSectionProps) {
  const requirements: Requirement[] = [
    {
      title: 'Jalur Prestasi',
      icon: 'TrophyIcon',
      color: 'bg-brand-gold',
      items: [
        'Fotokopi ijazah SMP/MTs yang telah dilegalisir',
        'Fotokopi rapor semester 1-5 yang telah dilegalisir',
        'Sertifikat prestasi akademik/non-akademik tingkat kabupaten atau lebih tinggi',
        'Surat keterangan sehat dari dokter',
        'Pas foto berwarna ukuran 3x4 sebanyak 4 lembar',
        'Fotokopi Kartu Keluarga (KK)',
        'Fotokopi akta kelahiran'
      ]
    },
    {
      title: 'Jalur Zonasi',
      icon: 'MapPinIcon',
      color: 'bg-brand-blue',
      items: [
        'Fotokopi ijazah SMP/MTs yang telah dilegalisir',
        'Fotokopi rapor semester 1-5 yang telah dilegalisir',
        'Surat keterangan domisili dari RT/RW setempat',
        'Fotokopi Kartu Keluarga (KK) yang menunjukkan alamat dalam zona',
        'Surat keterangan sehat dari dokter',
        'Pas foto berwarna ukuran 3x4 sebanyak 4 lembar',
        'Fotokopi akta kelahiran'
      ]
    },
    {
      title: 'Jalur Afirmasi',
      icon: 'HeartIcon',
      color: 'bg-success',
      items: [
        'Fotokopi ijazah SMP/MTs yang telah dilegalisir',
        'Fotokopi rapor semester 1-5 yang telah dilegalisir',
        'Surat keterangan tidak mampu dari kelurahan/desa',
        'Fotokopi Kartu Indonesia Pintar (KIP) atau Kartu Keluarga Sejahtera (KKS)',
        'Surat keterangan sehat dari dokter',
        'Pas foto berwarna ukuran 3x4 sebanyak 4 lembar',
        'Fotokopi Kartu Keluarga (KK)',
        'Fotokopi akta kelahiran'
      ]
    }
  ];

  return (
    <section className={`py-16 lg:py-24 bg-background ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-headline font-bold text-text-primary mb-4">
              Persyaratan Pendaftaran
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Siapkan dokumen-dokumen berikut sesuai dengan jalur pendaftaran yang Anda pilih
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {requirements.map((req, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-elevation-md hover:shadow-elevation-lg transition-smooth overflow-hidden"
              >
                <div className={`${req.color} p-6 text-white`}>
                  <div className="flex items-center space-x-3 mb-2">
                    <Icon name={req.icon as any} size={28} variant="solid" />
                    <h3 className="text-xl font-semibold">{req.title}</h3>
                  </div>
                </div>
                
                <div className="p-6">
                  <ul className="space-y-3">
                    {req.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-3">
                        <Icon 
                          name="CheckCircleIcon" 
                          size={20} 
                          variant="solid" 
                          className="text-success flex-shrink-0 mt-0.5" 
                        />
                        <span className="text-sm text-text-secondary leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-xl p-6 shadow-elevation-sm border-l-4 border-warning">
            <div className="flex items-start space-x-4">
              <Icon name="ExclamationTriangleIcon" size={24} variant="solid" className="text-warning flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-text-primary mb-2">Catatan Penting</h4>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li>• Semua dokumen harus dalam kondisi baik dan dapat dibaca dengan jelas</li>
                  <li>• Legalisir dokumen dilakukan oleh kepala sekolah asal</li>
                  <li>• Dokumen yang tidak lengkap akan menyebabkan pendaftaran tidak dapat diproses</li>
                  <li>• Simpan salinan digital semua dokumen untuk keperluan pendaftaran online</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}