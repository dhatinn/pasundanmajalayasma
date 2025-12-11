import Icon from '@/components/ui/AppIcon';

interface DownloadItem {
  title: string;
  description: string;
  fileSize: string;
  icon: string;
  color: string;
}

interface DownloadSectionProps {
  className?: string;
}

export default function DownloadSection({ className = '' }: DownloadSectionProps) {
  const downloadItems: DownloadItem[] = [
    {
      title: 'Brosur PPDB 2025',
      description: 'Informasi lengkap tentang program pendidikan dan fasilitas sekolah',
      fileSize: '2.4 MB',
      icon: 'DocumentTextIcon',
      color: 'bg-brand-blue'
    },
    {
      title: 'Formulir Pendaftaran',
      description: 'Formulir pendaftaran yang dapat diisi secara manual',
      fileSize: '856 KB',
      icon: 'ClipboardDocumentListIcon',
      color: 'bg-brand-red'
    },
    {
      title: 'Panduan Pendaftaran',
      description: 'Panduan lengkap proses pendaftaran online step-by-step',
      fileSize: '1.8 MB',
      icon: 'BookOpenIcon',
      color: 'bg-brand-gold'
    },
    {
      title: 'Daftar Persyaratan',
      description: 'Checklist dokumen yang harus disiapkan untuk pendaftaran',
      fileSize: '524 KB',
      icon: 'ClipboardDocumentCheckIcon',
      color: 'bg-success'
    }
  ];

  return (
    <section className={`py-16 lg:py-24 bg-surface ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-headline font-bold text-text-primary mb-4">
              Unduh Dokumen PPDB
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Download berbagai dokumen penting untuk membantu proses pendaftaran Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {downloadItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-elevation-md hover:shadow-elevation-lg transition-smooth group"
              >
                <div className="flex items-start space-x-4">
                  <div className={`${item.color} w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon name={item.icon as any} size={28} variant="outline" className="text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-text-primary mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-secondary mb-3 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-text-secondary font-medium">
                        PDF • {item.fileSize}
                      </span>
                      <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary/90 transition-smooth">
                        <Icon name="ArrowDownTrayIcon" size={16} variant="outline" />
                        <span>Unduh</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 bg-white rounded-xl p-6 shadow-elevation-sm border-l-4 border-primary">
            <div className="flex items-start space-x-4">
              <Icon name="InformationCircleIcon" size={24} variant="solid" className="text-primary flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-text-primary mb-2">Informasi Dokumen</h4>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li>• Semua dokumen tersedia dalam format PDF dan dapat dibuka dengan Adobe Reader atau browser modern</li>
                  <li>• Pastikan Anda memiliki koneksi internet yang stabil untuk mengunduh dokumen</li>
                  <li>• Dokumen yang diunduh dapat dicetak untuk keperluan pendaftaran offline</li>
                  <li>• Jika mengalami kesulitan mengunduh, silakan hubungi tim support kami</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}