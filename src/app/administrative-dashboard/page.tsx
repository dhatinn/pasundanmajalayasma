'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import DashboardInteractive from './components/DashboardInteractive';

export default function AdministrativeDashboardPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [adminData, setAdminData] = useState<any>(null);

  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        // Check if user is logged in via localStorage
        const userId = localStorage.getItem('user_id');
        const userEmail = localStorage.getItem('user_email');
        const userName = localStorage.getItem('user_name');

        if (!userId || !userEmail || !userName) {
          router.push('/admin-login');
          return;
        }

        // Verify admin exists in database
        const { adminAuthService } = await import('../../lib/supabaseClient');
        const admin = await adminAuthService.getAdminById(userId);

        if (admin) {
          setAdminData(admin);
          setIsAuthenticated(true);
        } else {
          // Clear invalid session data
          localStorage.removeItem('user_id');
          localStorage.removeItem('user_email');
          localStorage.removeItem('user_name');
          localStorage.removeItem('user_role');
          router.push('/admin-login');
        }
      } catch (error) {
        console.error('Authentication check failed:', error);
        router.push('/admin-login');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthentication();
  }, [router]);

  const handleLogout = async () => {
    try {
      const userId = localStorage.getItem('user_id');
      if (userId) {
        const { adminAuthService } = await import('../../lib/supabaseClient');
        await adminAuthService.logout(userId);
      }

      // Clear localStorage
      localStorage.removeItem('user_id');
      localStorage.removeItem('user_email');
      localStorage.removeItem('user_name');
      localStorage.removeItem('user_role');

      router.push('/admin-login');
    } catch (error) {
      console.error('Logout error:', error);
      // Force logout even if API call fails
      localStorage.clear();
      router.push('/admin-login');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-text-secondary">Memverifikasi akses admin...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect in useEffect
  }

  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen bg-background">
        <DashboardInteractive adminData={adminData} onLogout={handleLogout} />
      </main>
    </>
  );
}
