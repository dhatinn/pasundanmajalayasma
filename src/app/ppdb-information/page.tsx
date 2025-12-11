import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HeroSection from './components/HeroSection';
import QuickInfoCards from './components/QuickInfoCards';
import AdmissionTimeline from './components/AdmissionTimeline';
import RequirementsSection from './components/RequirementsSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import TrustBadges from './components/TrustBadges';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Informasi PPDB - SMA Pasundan Majalaya',
  description: 'Informasi lengkap Penerimaan Peserta Didik Baru (PPDB) SMA 1 Pasundan Majalaya tahun ajaran 2025/2026. Panduan pendaftaran, persyaratan, jalur seleksi, dan FAQ untuk calon siswa baru.',
};

export default function PPDBInformationPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <HeroSection />
        <QuickInfoCards />
        <AdmissionTimeline />
        <RequirementsSection />
        <FAQSection />
        <ContactSection />
        <TrustBadges />
      </main>
      
      <Footer />
    </div>
  );
}