import Icon from '@/components/ui/AppIcon';

interface TimelineStep {
  phase: string;
  title: string;
  date: string;
  description: string;
  icon: string;
  status: 'completed' | 'active' | 'upcoming';
}

interface AdmissionTimelineProps {
  className?: string;
}

export default function AdmissionTimeline({ className = '' }: AdmissionTimelineProps) {
  const timelineSteps: TimelineStep[] = [
    {
      phase: 'Fase 1',
      title: 'Pendaftaran Online',
      date: '1 Januari - 31 Maret 2025',
      description: 'Calon siswa melakukan pendaftaran online melalui portal PPDB dengan melengkapi data diri dan mengunggah dokumen persyaratan.',
      icon: 'DocumentTextIcon',
      status: 'active'
    },
    {
      phase: 'Fase 2',
      title: 'Verifikasi Berkas',
      date: '1 - 15 April 2025',
      description: 'Tim panitia melakukan verifikasi kelengkapan dan keabsahan dokumen yang telah diunggah oleh calon siswa.',
      icon: 'ClipboardDocumentCheckIcon',
      status: 'upcoming'
    },
    {
      phase: 'Fase 3',
      title: 'Tes Seleksi',
      date: '20 - 25 April 2025',
      description: 'Pelaksanaan tes akademik dan wawancara untuk jalur prestasi. Tes dilakukan secara offline di lokasi sekolah.',
      icon: 'PencilSquareIcon',
      status: 'upcoming'
    },
    {
      phase: 'Fase 4',
      title: 'Pengumuman Hasil',
      date: '5 Mei 2025',
      description: 'Pengumuman hasil seleksi dipublikasikan melalui website resmi dan dapat diakses menggunakan nomor pendaftaran.',
      icon: 'MegaphoneIcon',
      status: 'upcoming'
    },
    {
      phase: 'Fase 5',
      title: 'Daftar Ulang',
      date: '10 - 20 Mei 2025',
      description: 'Calon siswa yang diterima melakukan daftar ulang dengan membawa dokumen asli dan melunasi biaya administrasi.',
      icon: 'CheckBadgeIcon',
      status: 'upcoming'
    }
  ];

  return (
    <section className={`py-16 lg:py-24 bg-white ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-headline font-bold text-text-primary mb-4">
              Alur Pendaftaran PPDB
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Ikuti tahapan pendaftaran berikut untuk menjadi bagian dari keluarga besar SMA 1 Pasundan Majalaya
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-border"></div>

            <div className="space-y-12">
              {timelineSteps.map((step, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col lg:flex-row items-start lg:items-center gap-6 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content Card */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right lg:pr-8' : 'lg:text-left lg:pl-8'}`}>
                    <div className="bg-surface rounded-xl p-6 shadow-elevation-sm hover:shadow-elevation-md transition-smooth">
                      <div className="flex items-center gap-3 mb-3">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          step.status === 'active' ? 'bg-brand-red text-white' :
                          step.status === 'completed'? 'bg-success text-white' : 'bg-muted text-text-secondary'
                        }`}>
                          {step.phase}
                        </span>
                        <span className="text-sm text-text-secondary font-medium">{step.date}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-text-primary mb-2">{step.title}</h3>
                      <p className="text-text-secondary text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>

                  {/* Timeline Icon */}
                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full bg-white border-4 border-primary shadow-elevation-md items-center justify-center z-10">
                    <Icon name={step.icon as any} size={28} variant="solid" className="text-primary" />
                  </div>

                  {/* Mobile Icon */}
                  <div className="lg:hidden flex w-12 h-12 rounded-full bg-primary items-center justify-center">
                    <Icon name={step.icon as any} size={24} variant="solid" className="text-white" />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden lg:block flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}