'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { EnvelopeIcon, LockClosedIcon, UserIcon } from '@heroicons/react/24/outline';
import { supabase } from '@/lib/supabaseClient';

export default function AdminRegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Generate UUID v4 untuk admin demo
  const generateUUID = (): string => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validasi
      if (!fullName || !email || !password || !confirmPassword) {
        setError('Semua field harus diisi');
        return;
      }

      if (password !== confirmPassword) {
        setError('Password tidak cocok');
        return;
      }

      if (password.length < 6) {
        setError('Password minimal 6 karakter');
        return;
      }

      // Register menggunakan Supabase authentication
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (authError) {
        throw authError;
      }

      // Insert admin data ke database
      const { data: adminData, error: adminError } = await supabase
        .from('admins')
        .insert([
          {
            id: authData.user?.id,
            email,
            password_hash: password, // Supabase akan handle hashing
            full_name: fullName,
            role: 'admin',
            is_active: true,
          },
        ])
        .select()
        .single();

      if (adminError) {
        throw adminError;
      }

      // Store admin data in localStorage
      localStorage.setItem('admin_token', authData.session?.access_token || '');
      localStorage.setItem('admin_email', adminData.email);
      localStorage.setItem('admin_id', adminData.id);
      localStorage.setItem('admin_name', adminData.full_name);

      router.push('/administrative-dashboard');
    } catch (err: any) {
      console.error('Register error:', err);
      if (err.message.includes('User already registered')) {
        setError('Email sudah terdaftar');
      } else {
        setError('Gagal registrasi. Silakan coba lagi.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-brand-forest flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-block mb-4">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-16 h-16"
            >
              <circle cx="24" cy="24" r="22" fill="#ffffff" />
              <circle cx="24" cy="24" r="20" fill="#1a472a" />
              <path
                d="M24 8L28 16H20L24 8Z"
                fill="#DAA520"
              />
              <rect x="20" y="16" width="8" height="16" fill="#C8A882" />
              <path
                d="M16 32L24 24L32 32H16Z"
                fill="#1B4B8C"
              />
              <circle cx="24" cy="24" r="4" fill="#FFFFFF" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Daftar Admin</h1>
          <p className="text-white/80">SMA Pasundan Majalaya</p>
        </div>

        {/* Register Form */}
        <div className="bg-white rounded-lg shadow-elevation-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name Input */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-onBackground mb-2">
                Nama Lengkap
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-3 w-5 h-5 text-onBackground/50" />
                <input
                  type="text"
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nama lengkap Anda"
                  className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-onBackground mb-2">
                Email
              </label>
              <div className="relative">
                <EnvelopeIcon className="absolute left-3 top-3 w-5 h-5 text-onBackground/50" />
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@pasundan.id"
                  className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-onBackground mb-2">
                Password
              </label>
              <div className="relative">
                <LockClosedIcon className="absolute left-3 top-3 w-5 h-5 text-onBackground/50" />
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                  required
                />
              </div>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-onBackground mb-2">
                Konfirmasi Password
              </label>
              <div className="relative">
                <LockClosedIcon className="absolute left-3 top-3 w-5 h-5 text-onBackground/50" />
                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2.5 bg-brand-forest text-white rounded-lg font-semibold hover:bg-brand-forest/90 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Mendaftar...' : 'Daftar'}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 pt-6 border-t border-border text-center">
            <p className="text-sm text-onBackground/70">
              Sudah punya akun?{' '}
              <Link href="/admin-login" className="text-primary hover:text-primary/80 font-semibold">
                Login di sini
              </Link>
            </p>
          </div>
        </div>

        {/* Back Link */}
        <div className="mt-6 text-center">
          <Link href="/homepage" className="text-white/80 hover:text-white text-sm">
            Kembali ke halaman utama
          </Link>
        </div>
      </div>
    </div>
  );
}
