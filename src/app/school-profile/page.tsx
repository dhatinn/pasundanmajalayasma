import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TimelineSection from './components/TimelineSection';
import VisionMissionSection from './components/VisionMissionSection';
import LeadershipSection from './components/LeadershipSection';
import FacilitiesSection from './components/FacilitiesSection';
import AccreditationSection from './components/AccreditationSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Profil Sekolah - SMA 1 Pasundan Majalaya',
  description: 'Pelajari tentang SMA 1 Pasundan Majalaya - institusi pendidikan terkemuka yang menggabungkan tradisi dengan inovasi. Temukan visi, misi, sejarah, kepemimpinan, dan fasilitas modern kami yang mendukung keunggulan pendidikan.',
};

export default function SchoolProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <HeroSection />
        <AboutSection />
        <TimelineSection />
        <VisionMissionSection />
        <LeadershipSection />
        <FacilitiesSection />
        <AccreditationSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
