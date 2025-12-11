import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Service untuk user authentication (menggunakan tabel users)
export const userAuthService = {
  // Register user baru
  async register(email: string, password: string, fullName: string) {
    try {
      // Hash password (gunakan library bcrypt di production)
      const passwordHash = btoa(password); // Simple encoding untuk demo, use bcrypt di production

      const { data, error } = await supabase
        .from('users')
        .insert([
          {
            email,
            password_hash: passwordHash,
            full_name: fullName,
            role: 'user',
            is_active: true,
          },
        ])
        .select();

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  },

  // Login user
  async login(email: string, password: string) {
    try {
      const passwordHash = btoa(password); // Simple encoding untuk demo

      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .eq('password_hash', passwordHash)
        .eq('is_active', true)
        .single();

      if (error || !data) {
        throw new Error('Email atau password salah');
      }

      // Update last_login
      await supabase
        .from('users')
        .update({ last_login: new Date().toISOString() })
        .eq('id', data.id);

      // Log activity
      await supabase.from('admin_activity_logs').insert([
        {
          admin_id: data.id,
          action: 'LOGIN',
          description: 'User berhasil login',
          ip_address: '0.0.0.0', // Get from request headers di production
        },
      ]);

      return { success: true, data };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Get user by ID
  async getUserById(id: string) {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, email, full_name, role, is_active, created_at')
        .eq('id', id)
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Get user error:', error);
      throw error;
    }
  },

  // Get all users (untuk admin only)
  async getAllUsers() {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, email, full_name, role, is_active, created_at, last_login')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Get all users error:', error);
      throw error;
    }
  },

  // Update user profile
  async updateUser(id: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', id)
        .select();

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error('Update user error:', error);
      throw error;
    }
  },

  // Logout (log activity)
  async logout(userId: string) {
    try {
      await supabase.from('admin_activity_logs').insert([
        {
          admin_id: userId,
          action: 'LOGOUT',
          description: 'User berhasil logout',
        },
      ]);

      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  },
};

// Service untuk admin authentication (legacy, menggunakan tabel admins)
export const adminAuthService = {
  // Register admin baru
  async register(email: string, password: string, fullName: string) {
    try {
      // Hash password (gunakan library bcrypt di production)
      const passwordHash = btoa(password); // Simple encoding untuk demo, use bcrypt di production

      const { data, error } = await supabase
        .from('admins')
        .insert([
          {
            email,
            password_hash: passwordHash,
            full_name: fullName,
            role: 'admin',
            is_active: true,
          },
        ])
        .select();

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  },

  // Login admin
  async login(email: string, password: string) {
    try {
      const passwordHash = btoa(password); // Simple encoding untuk demo

      const { data, error } = await supabase
        .from('admins')
        .select('*')
        .eq('email', email)
        .eq('password_hash', passwordHash)
        .eq('is_active', true)
        .single();

      if (error || !data) {
        throw new Error('Email atau password salah');
      }

      // Update last_login
      await supabase
        .from('admins')
        .update({ last_login: new Date().toISOString() })
        .eq('id', data.id);

      // Log activity
      await supabase.from('admin_activity_logs').insert([
        {
          admin_id: data.id,
          action: 'LOGIN',
          description: 'Admin berhasil login',
          ip_address: '0.0.0.0', // Get from request headers di production
        },
      ]);

      return { success: true, data };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Get admin by ID
  async getAdminById(id: string) {
    try {
      const { data, error } = await supabase
        .from('admins')
        .select('id, email, full_name, role, is_active, created_at')
        .eq('id', id)
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Get admin error:', error);
      throw error;
    }
  },

  // Get all admins (untuk super_admin only)
  async getAllAdmins() {
    try {
      const { data, error } = await supabase
        .from('admins')
        .select('id, email, full_name, role, is_active, created_at, last_login')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Get all admins error:', error);
      throw error;
    }
  },

  // Update admin profile
  async updateAdmin(id: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('admins')
        .update(updates)
        .eq('id', id)
        .select();

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error('Update admin error:', error);
      throw error;
    }
  },

  // Logout (log activity)
  async logout(adminId: string) {
    try {
      await supabase.from('admin_activity_logs').insert([
        {
          admin_id: adminId,
          action: 'LOGOUT',
          description: 'Admin berhasil logout',
        },
      ]);

      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  },
};
