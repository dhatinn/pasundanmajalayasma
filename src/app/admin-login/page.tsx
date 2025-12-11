import type { Metadata } from 'next';
import AdminLoginPage from './components/AdminLoginPage';

export const metadata: Metadata = {
  title: 'Admin Login - SMA Pasundan Majalaya',
  description: 'Halaman login untuk admin SMA Pasundan Majalaya',
};

export default function LoginPage() {
  return <AdminLoginPage />;
}
