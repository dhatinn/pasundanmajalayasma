'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';


interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { label: 'Beranda', href: '/homepage', icon: 'HomeIcon' },
    { label: 'Profil Sekolah', href: '/school-profile', icon: 'AcademicCapIcon' },
    { label: 'Berita & Prestasi', href: '/news-and-achievements', icon: 'NewspaperIcon' },
    { label: 'Ekstrakurikuler', href: '/extracurricular-activities', icon: 'UserGroupIcon' },
    { label: 'Informasi PPDB', href: '/ppdb-information', icon: 'ClipboardDocumentListIcon' },
  ];

  const moreMenuItems = [
    // Admin dashboard hidden from public navigation
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-elevation-md' : 'bg-white/95 backdrop-blur-sm'
      } ${className}`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 lg:px-8">
          {/* Logo Section */}
          <Link href="/homepage" className="flex items-center space-x-3 flex-shrink-0">
            <div className="relative w-10 h-10 lg:w-12 lg:h-12">
              <img
                src="/assets/images/logo.png"
                alt="SMA Pasundan Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg lg:text-xl font-headline font-bold text-primary leading-tight">
                SMA Pasundan
              </h1>
              <p className="text-xs text-text-secondary leading-tight">Majalaya</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium text-text-primary hover:bg-surface hover:text-primary transition-smooth"
              >
                <Icon name={item.icon as any} size={18} variant="outline" />
                <span>{item.label}</span>
              </Link>
            ))}


          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="/admin-login"
              className="flex items-center space-x-2 px-6 py-2.5 bg-brand-forest text-white rounded-md text-sm font-semibold hover:bg-brand-forest/90 transition-smooth shadow-elevation-sm hover:shadow-elevation-md"
            >
              <span>Login</span>
              <Icon name="ArrowRightIcon" size={16} variant="outline" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-text-primary hover:bg-surface transition-smooth"
            aria-label="Toggle menu"
          >
            <Icon
              name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'}
              size={24}
              variant="outline"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-white z-40 overflow-y-auto animate-fade-in">
          <nav className="px-4 py-6 space-y-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="flex items-center space-x-3 px-4 py-3 rounded-md text-base font-medium text-text-primary hover:bg-surface hover:text-primary transition-smooth"
              >
                <Icon name={item.icon as any} size={20} variant="outline" />
                <span>{item.label}</span>
              </Link>
            ))}



            <div className="pt-6">
              <Link
                href="/admin-login"
                onClick={closeMobileMenu}
                className="flex items-center justify-center space-x-2 w-full px-6 py-3 bg-brand-forest text-white rounded-md text-base font-semibold hover:bg-brand-forest/90 transition-smooth shadow-elevation-sm"
              >
                <span>Login</span>
                <Icon name="ArrowRightIcon" size={18} variant="outline" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;