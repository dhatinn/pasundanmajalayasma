'use client';

import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import { useState, useEffect } from 'react';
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
  const [contactData, setContactData] = useState<ContactData | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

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
    { label: 'Berita & Prestasi', href: '/news-and-achievements' },
    { label: 'Informasi PPDB', href: '/ppdb-information' },
    { label: 'Ekstrakurikuler', href: '/extracurricular-activities' },
  ];

  const contactInfo = [
    { icon: 'MapPinIcon', text: contactData?.address || 'Jl. Raya Majalaya – Cipaku No. 316, Kecamatan Majalaya, Kabupaten Bandung' },
    { icon: 'PhoneIcon', text: contactData?.phone_main || '(022) 5950-1234' },
    { icon: 'EnvelopeIcon', text: contactData?.email_main || 'sma_pasma@yahoo.com' },
  ];

  const socialMedia = [
    { icon: 'GlobeAltIcon', label: 'Website', href: '#' },
    { icon: 'DevicePhoneMobileIcon', label: 'Instagram', href: '#' },
    { icon: 'ChatBubbleLeftRightIcon', label: 'Facebook', href: '#' },
  ];

  return (
    <footer className={`bg-primary text-white ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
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
            <p className="text-sm text-white/80 leading-relaxed">
              Keunggulan dalam Pendidikan, Berakar pada Nilai-Nilai
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Tautan Cepat</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 hover:text-white transition-smooth flex items-center space-x-2"
                  >
                    <Icon name="ChevronRightIcon" size={16} variant="outline" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak Kami</h4>
            <ul className="space-y-3">
              {contactInfo.map((info, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Icon name={info.icon as any} size={18} variant="outline" className="flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white/80">{info.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Media Sosial</h4>
            <div className="flex space-x-3">
              {socialMedia.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-smooth"
                  aria-label={social.label}
                >
                  <Icon name={social.icon as any} size={20} variant="outline" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-sm text-white/80">
            &copy; {new Date().getFullYear()} SMA 1 Pasundan Majalaya. Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}