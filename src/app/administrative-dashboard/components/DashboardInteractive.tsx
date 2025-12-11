'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import QuickActionCard from './QuickActionCard';
import RecentActivityItem from './RecentActivityItem';
import ContentManagementTable from './ContentManagementTable';
import AnalyticsChart from './AnalyticsChart';
import UserRoleCard from './UserRoleCard';
import NewsManagementTable from './NewsManagement/NewsManagementTable';
import StatsManagement from './StatsManagement';
import VisionMissionManagement from './VisionMissionManagement';
import ContactManagement from './ContactManagement';
import AchievementsManagement from './AchievementsManagement';
import GalleryManagement from './GalleryManagement';
import FacilitiesManagement from './FacilitiesManagement';
import ExtracurricularsManagement from './ExtracurricularsManagement';
import AllDataSeedPage from './AllDataSeedPage';
import NewsManagementCRUD from './NewsManagementCRUD';
import StatsManagementCRUD from './StatsManagementCRUD';
import AchievementsManagementCRUD from './AchievementsManagementCRUD';
import GalleryManagementCRUD from './GalleryManagementCRUD';
import ExtracurricularsManagementCRUD from './ExtracurricularsManagementCRUD';
import FacilitiesManagementCRUD from './FacilitiesManagementCRUD';
import VisionMissionManagementCRUD from './VisionMissionManagementCRUD';
import ContactInfoManagementCRUD from './ContactInfoManagementCRUD';
import SchoolProfileManagement from './SchoolProfileManagement';
import SchoolStatisticsManagement from './SchoolStatisticsManagement';
import LeadershipManagement from './LeadershipManagement';

interface DashboardInteractiveProps {
  initialTab?: string;
  adminData?: any;
  onLogout?: () => void;
}

const DashboardInteractive = ({ initialTab = 'leadership', adminData, onLogout }: DashboardInteractiveProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState(initialTab);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'content' | 'user' | 'event' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'news' | 'achievement' | 'event'>('all');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Mock Data
  const recentActivities = [
  {
    user: {
      name: 'Drs. Ahmad Hidayat',
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_196cc122e-1763293462933.png",
      alt: 'Professional headshot of middle-aged Indonesian man with glasses in formal batik shirt',
      role: 'Administrator'
    },
    action: 'mempublikasikan',
    target: 'Pengumuman PPDB 2025',
    timestamp: '5 menit yang lalu',
    type: 'publish' as const
  },
  {
    user: {
      name: 'Siti Nurhaliza, S.Pd',
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_168393ae5-1763296084612.png",
      alt: 'Professional photo of young Indonesian woman teacher in hijab and formal attire',
      role: 'Guru'
    },
    action: 'menambahkan',
    target: 'Prestasi Olimpiade Matematika',
    timestamp: '1 jam yang lalu',
    type: 'create' as const
  },
  {
    user: {
      name: 'Budi Santoso, M.Pd',
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_18396e713-1763298660813.png",
      alt: 'Headshot of Indonesian male teacher in formal shirt smiling at camera',
      role: 'Guru'
    },
    action: 'memperbarui',
    target: 'Jadwal Ekstrakurikuler',
    timestamp: '3 jam yang lalu',
    type: 'update' as const
  },
  {
    user: {
      name: 'Rina Wijaya',
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_1df41456f-1763295742119.png",
      alt: 'Professional portrait of Indonesian woman staff member in business casual attire',
      role: 'Staff'
    },
    action: 'menghapus',
    target: 'Berita Lama 2023',
    timestamp: '5 jam yang lalu',
    type: 'delete' as const
  }];


  const contentItems = [
  {
    id: 1,
    title: 'Pengumuman Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2025/2026',
    type: 'news' as const,
    status: 'published' as const,
    author: 'Drs. Ahmad Hidayat',
    date: '02/12/2024'
  },
  {
    id: 2,
    title: 'Siswa SMA Pasundan Raih Juara 1 Olimpiade Matematika Tingkat Kabupaten',
    type: 'achievement' as const,
    status: 'published' as const,
    author: 'Siti Nurhaliza, S.Pd',
    date: '01/12/2024'
  },
  {
    id: 3,
    title: 'Peringatan Hari Pahlawan 10 November 2024',
    type: 'event' as const,
    status: 'published' as const,
    author: 'Budi Santoso, M.Pd',
    date: '10/11/2024'
  },
  {
    id: 4,
    title: 'Libur Semester Ganjil Tahun Ajaran 2024/2025',
    type: 'news' as const,
    status: 'pending' as const,
    author: 'Rina Wijaya',
    date: '28/11/2024'
  },
  {
    id: 5,
    title: 'Tim Basket Putri Juara 2 Kompetisi Antar Sekolah Se-Jawa Barat',
    type: 'achievement' as const,
    status: 'draft' as const,
    author: 'Drs. Ahmad Hidayat',
    date: '25/11/2024'
  }];


  const analyticsData = [
  { name: 'Sen', visitors: 420, pageViews: 1240 },
  { name: 'Sel', visitors: 380, pageViews: 1180 },
  { name: 'Rab', visitors: 510, pageViews: 1520 },
  { name: 'Kam', visitors: 470, pageViews: 1390 },
  { name: 'Jum', visitors: 590, pageViews: 1750 },
  { name: 'Sab', visitors: 320, pageViews: 980 },
  { name: 'Min', visitors: 280, pageViews: 850 }];


  const userRoles = [
  {
    id: 1,
    name: 'Drs. Ahmad Hidayat',
    email: 'ahmad.hidayat@smapasundan.sch.id',
    role: 'admin' as const,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_196cc122e-1763293462933.png",
    alt: 'Professional headshot of middle-aged Indonesian man with glasses in formal batik shirt',
    lastActive: '5 menit yang lalu'
  },
  {
    id: 2,
    name: 'Siti Nurhaliza, S.Pd',
    email: 'siti.nurhaliza@smapasundan.sch.id',
    role: 'teacher' as const,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_168393ae5-1763296084612.png",
    alt: 'Professional photo of young Indonesian woman teacher in hijab and formal attire',
    lastActive: '1 jam yang lalu'
  },
  {
    id: 3,
    name: 'Budi Santoso, M.Pd',
    email: 'budi.santoso@smapasundan.sch.id',
    role: 'teacher' as const,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18396e713-1763298660813.png",
    alt: 'Headshot of Indonesian male teacher in formal shirt smiling at camera',
    lastActive: '3 jam yang lalu'
  },
  {
    id: 4,
    name: 'Rina Wijaya',
    email: 'rina.wijaya@smapasundan.sch.id',
    role: 'staff' as const,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1df41456f-1763295742119.png",
    alt: 'Professional portrait of Indonesian woman staff member in business casual attire',
    lastActive: '5 jam yang lalu'
  }];


  const tabs = [
  { id: 'leadership', label: 'Tim Kepemimpinan', icon: 'UserGroupIcon' },
  { id: 'news', label: 'Berita', icon: 'NewspaperIcon' },
  { id: 'achievements', label: 'Prestasi', icon: 'TrophyIcon' },
  { id: 'stats', label: 'Statistik Sekolah', icon: 'ChartBarIcon' },
  { id: 'school-profile', label: 'Profil Sekolah', icon: 'BuildingLibraryIcon' },
  { id: 'facilities', label: 'Sarana', icon: 'BuildingLibraryIcon' },
  { id: 'extracurriculars', label: 'Ekstrakurikuler', icon: 'SparklesIcon' },
  { id: 'gallery', label: 'Galeri', icon: 'PhotoIcon' },
  { id: 'vision', label: 'Visi & Misi', icon: 'LightBulbIcon' },
  { id: 'contact', label: 'Kontak', icon: 'EnvelopeIcon' }];


  const handleQuickAction = (action: string) => {
    setModalType(action as any);
    setShowModal(true);
  };

  const handleEditContent = (id: number) => {
    alert(`Edit konten dengan ID: ${id}`);
  };

  const handleDeleteContent = (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus konten ini?')) {
      alert(`Konten dengan ID ${id} telah dihapus`);
    }
  };

  const handlePublishContent = (id: number) => {
    alert(`Konten dengan ID ${id} telah dipublikasikan`);
  };

  const handleEditRole = (id: number) => {
    alert(`Edit role pengguna dengan ID: ${id}`);
  };

  const handleRemoveUser = (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus pengguna ini?')) {
      alert(`Pengguna dengan ID ${id} telah dihapus`);
    }
  };

  const filteredContent = contentItems.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || item.type === filterType;
    return matchesSearch && matchesFilter;
  });

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) =>
              <div key={i} className="h-32 bg-muted rounded-lg"></div>
              )}
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">Dashboard Administratif</h1>
              <p className="text-text-secondary">Kelola konten, pengguna, dan pantau aktivitas website sekolah</p>
            </div>
            <div className="flex items-center space-x-4">
              {adminData && (
                <div className="text-right">
                  <p className="text-sm font-medium text-text-primary">{adminData.full_name}</p>
                  <p className="text-xs text-text-secondary capitalize">{adminData.role}</p>
                </div>
              )}
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-md text-sm font-semibold hover:bg-destructive/90 transition-smooth"
              >
                <Icon name="ArrowRightOnRectangleIcon" size={18} variant="outline" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>



        {/* Tabs Navigation */}
        <div className="mb-6">
          <div className="border-b border-border">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs.map((tab) =>
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-smooth ${
                activeTab === tab.id ?
                'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary hover:border-border'}`
                }>

                  <Icon name={tab.icon as any} size={18} variant="outline" />
                  <span>{tab.label}</span>
                </button>
              )}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'leadership' &&
        <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
          <LeadershipManagement />
        </div>
        }

        {activeTab === 'news' &&
        <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
          <NewsManagementCRUD />
        </div>
        }

        {activeTab === 'achievements' &&
        <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
          <AchievementsManagementCRUD />
        </div>
        }

        {activeTab === 'stats' &&
        <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
          <SchoolStatisticsManagement />
        </div>
        }

        {activeTab === 'school-profile' &&
        <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
          <SchoolProfileManagement />
        </div>
        }

        {activeTab === 'facilities' &&
        <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
          <FacilitiesManagementCRUD />
        </div>
        }

        {activeTab === 'extracurriculars' &&
        <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
          <ExtracurricularsManagementCRUD />
        </div>
        }

        {activeTab === 'gallery' &&
        <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
          <GalleryManagementCRUD />
        </div>
        }

        {activeTab === 'vision' &&
        <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
          <VisionMissionManagementCRUD />
        </div>
        }

        {activeTab === 'contact' &&
        <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
          <ContactInfoManagementCRUD />
        </div>
        }

        {activeTab === 'seed' &&
        <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
          <AllDataSeedPage />
        </div>
        }

        {activeTab === 'analytics' &&
        <div className="space-y-6">
            <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-6">Tren Pengunjung Mingguan</h3>
              <AnalyticsChart data={analyticsData} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Sumber Traffic</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-text-primary">Direct</span>
                      <span className="text-sm font-semibold text-text-primary">45.2%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '45.2%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-text-primary">Google Search</span>
                      <span className="text-sm font-semibold text-text-primary">32.8%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-success h-2 rounded-full" style={{ width: '32.8%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-text-primary">Social Media</span>
                      <span className="text-sm font-semibold text-text-primary">15.4%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-warning h-2 rounded-full" style={{ width: '15.4%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-text-primary">Referral</span>
                      <span className="text-sm font-semibold text-text-primary">6.6%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{ width: '6.6%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Perangkat Pengguna</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-text-primary">Mobile</span>
                      <span className="text-sm font-semibold text-text-primary">58.3%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '58.3%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-text-primary">Desktop</span>
                      <span className="text-sm font-semibold text-text-primary">35.7%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-success h-2 rounded-full" style={{ width: '35.7%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-text-primary">Tablet</span>
                      <span className="text-sm font-semibold text-text-primary">6.0%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-warning h-2 rounded-full" style={{ width: '6.0%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }

        {activeTab === 'users' &&
        <div className="space-y-6">
            <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-text-primary">Manajemen Pengguna</h3>
                <button
                onClick={() => handleQuickAction('user')}
                className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md text-sm font-semibold hover:bg-primary/90 transition-smooth">

                  <Icon name="UserPlusIcon" size={18} variant="outline" />
                  <span>Tambah Pengguna</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userRoles.map((user) =>
              <UserRoleCard
                key={user.id}
                user={user}
                onEditRole={handleEditRole}
                onRemove={handleRemoveUser} />

              )}
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-elevation-sm border border-border p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Distribusi Role</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <div className="text-3xl font-bold text-accent mb-1">1</div>
                  <div className="text-sm text-text-secondary">Administrator</div>
                </div>
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-1">18</div>
                  <div className="text-sm text-text-secondary">Guru</div>
                </div>
                <div className="text-center p-4 bg-success/10 rounded-lg">
                  <div className="text-3xl font-bold text-success mb-1">5</div>
                  <div className="text-sm text-text-secondary">Staff</div>
                </div>
              </div>
            </div>
          </div>
        }
      </div>

      {/* Modal */}
      {showModal &&
      <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div
            className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
            onClick={() => setShowModal(false)}>
          </div>

            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-primary">
                    {modalType === 'content' && 'Tambah Konten Baru'}
                    {modalType === 'user' && 'Tambah Pengguna Baru'}
                    {modalType === 'event' && 'Jadwalkan Acara Baru'}
                  </h3>
                  <button
                  onClick={() => setShowModal(false)}
                  className="text-text-secondary hover:text-text-primary transition-smooth">

                    <Icon name="XMarkIcon" size={24} variant="outline" />
                  </button>
                </div>
                <p className="text-sm text-text-secondary mb-4">
                  Fitur ini akan segera tersedia. Silakan hubungi administrator untuk bantuan lebih lanjut.
                </p>
              </div>
              <div className="bg-surface px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                onClick={() => setShowModal(false)}
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-primary text-base font-medium text-white hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary sm:ml-3 sm:w-auto sm:text-sm transition-smooth">

                  Mengerti
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>);

};

export default DashboardInteractive;