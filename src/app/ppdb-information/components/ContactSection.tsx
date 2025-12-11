'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { contactInfoService } from '@/lib/profileService';

interface ContactSectionProps {
  className?: string;
}

interface ContactData {
  phone_main?: string;
  email_main?: string;
  address?: string;
  office_hours?: string;
  latitude?: number;
  longitude?: number;
}

export default function ContactSection({ className = '' }: ContactSectionProps) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [contactData, setContactData] = useState<ContactData | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      loadContactInfo();
    }
  }, [isHydrated]);

  const loadContactInfo = async () => {
    try {
      setLoading(true);
      const result = await contactInfoService.getContactInfo();
      if (result.success && result.data) {
        setContactData(result.data);
      }
    } catch (error) {
      console.error('Error loading contact info:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: 'PhoneIcon',
      title: 'Telepon',
      value: contactData?.phone_main || '(022) 5950-1234',
      color: 'bg-brand-blue'
    },
    {
      icon: 'EnvelopeIcon',
      title: 'Email',
      value: contactData?.email_main || 'sma_pasma@yahoo.com',
      color: 'bg-brand-red'
    },
    {
      icon: 'MapPinIcon',
      title: 'Alamat',
      value: contactData?.address || 'Jl. Raya Majalaya – Cipaku No. 316, Kecamatan Majalaya, Kabupaten Bandung',
      color: 'bg-brand-gold'
    },
    {
      icon: 'ClockIcon',
      title: 'Jam Layanan',
      value: contactData?.office_hours || 'Senin - Jumat: 08.00 - 16.00 WIB',
      color: 'bg-success'
    }
  ];

  const subjects = [
    'Informasi Umum PPDB',
    'Persyaratan Pendaftaran',
    'Biaya Pendidikan',
    'Jalur Pendaftaran',
    'Fasilitas Sekolah',
    'Lainnya'
  ];

  if (!isHydrated) {
    return (
      <section className={`py-16 lg:py-24 bg-background ${className}`}>
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-headline font-bold text-text-primary mb-4">
                Hubungi Kami
              </h2>
              <p className="text-lg text-text-secondary">
                Loading...
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-16 lg:py-24 bg-background ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-headline font-bold text-text-primary mb-4">
              Hubungi Kami
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Butuh bantuan atau informasi lebih lanjut? Tim kami siap membantu Anda
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Contact Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-elevation-sm hover:shadow-elevation-md transition-smooth"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`${info.color} w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon name={info.icon as any} size={24} variant="outline" className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-text-secondary mb-1">
                        {info.title}
                      </h3>
                      <p className="text-base font-medium text-text-primary">
                        {info.value}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Map */}
              <div className="bg-white rounded-xl overflow-hidden shadow-elevation-sm h-64">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="SMA 1 Pasundan Majalaya Location"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${contactData?.latitude || -7.0456},${contactData?.longitude || 107.7539}&z=15&output=embed`}
                  className="border-0"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-xl p-8 shadow-elevation-md">
              <h3 className="text-2xl font-semibold text-text-primary mb-6">
                Kirim Pesan
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                    placeholder="Masukkan nama lengkap Anda"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                      placeholder="email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-text-primary mb-2">
                      No. Telepon *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                      placeholder="08xx-xxxx-xxxx"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-text-primary mb-2">
                    Subjek *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                  >
                    <option value="">Pilih subjek pertanyaan</option>
                    {subjects.map((subject, index) => (
                      <option key={index} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-2">
                    Pesan *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth resize-none"
                    placeholder="Tulis pesan atau pertanyaan Anda di sini..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-smooth shadow-elevation-sm hover:shadow-elevation-md"
                >
                  <Icon name="PaperAirplaneIcon" size={20} variant="outline" />
                  <span>Kirim Pesan</span>
                </button>
              </form>
            </div>
          </div>

          {/* Virtual Assistant CTA */}
          <div className="bg-gradient-to-r from-brand-blue to-primary rounded-xl p-8 text-white text-center shadow-elevation-lg">
            <div className="max-w-3xl mx-auto">
              <Icon name="ChatBubbleBottomCenterTextIcon" size={56} variant="outline" className="mx-auto mb-4" />
              <h3 className="text-2xl lg:text-3xl font-semibold mb-3">
                Butuh Bantuan Segera?
              </h3>
              <p className="text-white/90 mb-6 text-lg">
                Konselor virtual kami siap membantu menjawab pertanyaan Anda secara real-time
              </p>
              <button className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-smooth shadow-elevation-md">
                <Icon name="ChatBubbleLeftEllipsisIcon" size={20} variant="solid" />
                <span>Mulai Chat dengan Konselor</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}