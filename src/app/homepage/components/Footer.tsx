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

const Footer = () => {
  const [currentYear, setCurrentYear] = useState(2025);
  const [isHydrated, setIsHydrated] = useState(false);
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
    { label: 'Informasi PPDB', href: '/ppdb-information' },
  ];

  const resources = [
    { label: 'Ekstrakurikuler', href: '/extracurricular-activities' },
    { label: 'Dashboard Admin', href: '/administrative-dashboard' },
  ];

  const contactInfo = [
    { icon: 'MapPinIcon', text: contactData?.address || 'Jl. Raya Majalaya – Cipaku No. 316, Kecamatan Majalaya, Kabupaten Bandung' },
    { icon: 'PhoneIcon', text: contactData?.phone_main || '(022) 5951234' },
    { icon: 'EnvelopeIcon', text: contactData?.email_main || 'sma_pasma@yahoo.com' },
  ];

  const socialMedia = [
    { icon: 'GlobeAltIcon', href: '#', label: 'Website' },
    { icon: 'DevicePhoneMobileIcon', href: '#', label: 'Instagram' },
    { icon: 'ChatBubbleLeftRightIcon', href: '#', label: 'Facebook' },
    { icon: 'VideoCameraIcon', href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gradient-to-br from-primary to-brand-forest text-white">
      <div className="w-full px-4 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* School Info */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12">
                  <img 
                    src="/assets/images/logo.png" 
                    alt="SMA Pasundan Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold">SMA Pasundan</h3>
                  <p className="text-sm text-white/80">Majalaya</p>
                </div>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                Membangun generasi unggul dengan pendidikan berkualitas yang berakar pada nilai-nilai budaya Sunda.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-4">Tautan Cepat</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/80 hover:text-white transition-smooth flex items-center space-x-2"
                    >
                      <Icon name="ChevronRightIcon" size={14} variant="outline" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-lg font-bold mb-4">Sumber Daya</h4>
              <ul className="space-y-2">
                {resources.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/80 hover:text-white transition-smooth flex items-center space-x-2"
                    >
                      <Icon name="ChevronRightIcon" size={14} variant="outline" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-bold mb-4">Hubungi Kami</h4>
              <ul className="space-y-3">
                {contactInfo.map((info, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Icon name={info.icon as any} size={18} variant="outline" className="flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white/80 leading-relaxed">{info.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Media & Copyright */}
          <div className="pt-8 border-t border-white/20">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                {socialMedia.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-smooth"
                    aria-label={social.label}
                  >
                    <Icon name={social.icon as any} size={20} variant="outline" />
                  </a>
                ))}
              </div>
              <p className="text-sm text-white/80">
                &copy; {currentYear} SMA Pasundan Majalaya. Hak Cipta Dilindungi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;