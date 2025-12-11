'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import { contactInfoService } from '@/lib/profileService';

interface ContactData {
  address?: string;
  phone_main?: string;
  email_main?: string;
}

interface FooterProps {
  className?: string;
}

export default function Footer({ className = '' }: FooterProps) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentYear, setCurrentYear] = useState(2025);
  const [contactData, setContactData] = useState<ContactData | null>(null);

  useEffect(() => {
    setIsHydrated(true);
    setCurrentYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    if (isHydrated) {
      loadContactInfo();
    }
  }, [isHydrated]);

  const loadContactInfo = async () => {
    try {
      const result = await contactInfoService.getContactInfo();
      if (result.success && result.data) {
        setContactData(result.data);
      }
    } catch (error) {
      console.error('Error loading contact info:', error);
    }
  };

  const quickLinks = [
    { label: 'Beranda', href: '/homepage' },
    { label: 'Profil Sekolah', href: '/school-profile' },
    { label: 'Berita & Prestasi', href: '/news-and-achievements' },
    { label: 'Ekstrakurikuler', href: '/extracurricular-activities' }
  ];

  const ppdbLinks = [
    { label: 'Jalur Pendaftaran', href: '/ppdb-information' },
    { label: 'Persyaratan', href: '/ppdb-information' },
    { label: 'Biaya Pendidikan', href: '/ppdb-information' },
    { label: 'FAQ', href: '/ppdb-information' }
  ];

  const socialMedia = [
    { name: 'Facebook', icon: 'ShareIcon', href: '#' },
    { name: 'Instagram', icon: 'CameraIcon', href: '#' },
    { name: 'Twitter', icon: 'ChatBubbleLeftIcon', href: '#' },
    { name: 'YouTube', icon: 'VideoCameraIcon', href: '#' }
  ];

  if (!isHydrated) {
    return (
      <footer className={`bg-primary text-white ${className}`}>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-white/80">
            Loading...
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className={`bg-primary text-white ${className}`}>
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* School Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative w-12 h-12">
                <img 
                  src="/assets/images/logo.png" 
                  alt="SMA Pasundan Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-headline font-bold">SMA Pasundan</h3>
                <p className="text-sm text-white/80">Majalaya</p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed mb-4">
              Lembaga pendidikan menengah atas yang berkomitmen menghasilkan generasi unggul dengan karakter kuat dan wawasan global.
            </p>
            <div className="flex space-x-3">
              {socialMedia.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-smooth"
                  aria-label={social.name}
                >
                  <Icon name={social.icon as any} size={20} variant="outline" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Tautan Cepat</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 hover:text-white transition-smooth inline-flex items-center space-x-2"
                  >
                    <Icon name="ChevronRightIcon" size={16} variant="outline" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* PPDB Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Informasi PPDB</h4>
            <ul className="space-y-2">
              {ppdbLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 hover:text-white transition-smooth inline-flex items-center space-x-2"
                  >
                    <Icon name="ChevronRightIcon" size={16} variant="outline" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Hubungi Kami</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Icon name="MapPinIcon" size={20} variant="outline" className="flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/80">
                  {contactData?.address || 'Jl. Raya Majalaya – Cipaku No. 316, Kecamatan Majalaya, Kabupaten Bandung'}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Icon name="PhoneIcon" size={20} variant="outline" className="flex-shrink-0" />
                <span className="text-sm text-white/80">{contactData?.phone_main || '(022) 5950-1234'}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Icon name="EnvelopeIcon" size={20} variant="outline" className="flex-shrink-0" />
                <span className="text-sm text-white/80">{contactData?.email_main || 'sma_pasma@yahoo.com'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-white/80 text-center md:text-left">
              &copy; {currentYear} SMA 1 Pasundan Majalaya. Hak Cipta Dilindungi.
            </p>
            <div className="flex items-center space-x-6">
              <Link href="#" className="text-sm text-white/80 hover:text-white transition-smooth">
                Kebijakan Privasi
              </Link>
              <Link href="#" className="text-sm text-white/80 hover:text-white transition-smooth">
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}