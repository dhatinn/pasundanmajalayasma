import { supabase } from './supabaseClient';

export interface News {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image_url: string;
  author_id: string;
  author_name: string;
  read_time: string;
  is_published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface NewsCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  created_at: string;
}

export const newsService = {
  // Get all published news
  async getPublishedNews(limit?: number) {
    try {
      let query = supabase
        .from('news')
        .select('*')
        .eq('is_published', true)
        .order('published_at', { ascending: false });

      if (limit) {
        query = query.limit(limit);
      }

      const { data, error } = await query;

      if (error) throw error;

      return data as News[];
    } catch (error) {
      console.error('Get published news error:', error);
      throw error;
    }
  },

  // Get news by ID
  async getNewsById(id: string) {
    try {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;

      return data as News;
    } catch (error) {
      console.error('Get news by ID error:', error);
      throw error;
    }
  },

  // Get news by category
  async getNewsByCategory(category: string, limit?: number) {
    try {
      let query = supabase
        .from('news')
        .select('*')
        .eq('category', category)
        .eq('is_published', true)
        .order('published_at', { ascending: false });

      if (limit) {
        query = query.limit(limit);
      }

      const { data, error } = await query;

      if (error) throw error;

      return data as News[];
    } catch (error) {
      console.error('Get news by category error:', error);
      throw error;
    }
  },

  // Get all news (untuk admin)
  async getAllNews(adminId?: string) {
    try {
      let query = supabase
        .from('news')
        .select('*')
        .order('created_at', { ascending: false });

      if (adminId) {
        query = query.eq('author_id', adminId);
      }

      const { data, error } = await query;

      if (error) throw error;

      return data as News[];
    } catch (error) {
      console.error('Get all news error:', error);
      throw error;
    }
  },

  // Create news
  async createNews(newsData: Partial<News>) {
    try {
      const { data, error } = await supabase
        .from('news')
        .insert([newsData])
        .select();

      if (error) throw error;

      return data?.[0] as News;
    } catch (error) {
      console.error('Create news error:', error);
      throw error;
    }
  },

  // Update news
  async updateNews(id: string, updates: Partial<News>) {
    try {
      const { data, error } = await supabase
        .from('news')
        .update(updates)
        .eq('id', id)
        .select();

      if (error) throw error;

      return data?.[0] as News;
    } catch (error) {
      console.error('Update news error:', error);
      throw error;
    }
  },

  // Publish news
  async publishNews(id: string) {
    try {
      const { data, error } = await supabase
        .from('news')
        .update({
          is_published: true,
          published_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select();

      if (error) throw error;

      return data?.[0] as News;
    } catch (error) {
      console.error('Publish news error:', error);
      throw error;
    }
  },

  // Unpublish news
  async unpublishNews(id: string) {
    try {
      const { data, error } = await supabase
        .from('news')
        .update({
          is_published: false,
          published_at: null,
        })
        .eq('id', id)
        .select();

      if (error) throw error;

      return data?.[0] as News;
    } catch (error) {
      console.error('Unpublish news error:', error);
      throw error;
    }
  },

  // Delete news
  async deleteNews(id: string) {
    try {
      const { error } = await supabase
        .from('news')
        .delete()
        .eq('id', id);

      if (error) throw error;

      return { success: true };
    } catch (error) {
      console.error('Delete news error:', error);
      throw error;
    }
  },

  // Get all categories
  async getCategories() {
    try {
      const { data, error } = await supabase
        .from('news_categories')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;

      return data as NewsCategory[];
    } catch (error) {
      console.error('Get categories error:', error);
      throw error;
    }
  },

  // Get category by slug
  async getCategoryBySlug(slug: string) {
    try {
      const { data, error } = await supabase
        .from('news_categories')
        .select('*')
        .eq('slug', slug)
        .single();

      if (error) throw error;

      return data as NewsCategory;
    } catch (error) {
      console.error('Get category by slug error:', error);
      throw error;
    }
  },

  // Search news
  async searchNews(query: string, limit = 10) {
    try {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .ilike('title', `%${query}%`)
        .eq('is_published', true)
        .order('published_at', { ascending: false })
        .limit(limit);

      if (error) throw error;

      return data as News[];
    } catch (error) {
      console.error('Search news error:', error);
      throw error;
    }
  },
};

// News Categories Constants - untuk dropdown di form
export const NEWS_CATEGORIES = [
  { id: '1', name: 'Berita Sekolah', slug: 'berita-sekolah', color: '#3B82F6' },
  { id: '2', name: 'Prestasi', slug: 'prestasi', color: '#F59E0B' },
  { id: '3', name: 'Pengumuman', slug: 'pengumuman', color: '#EF4444' },
  { id: '4', name: 'Kegiatan', slug: 'kegiatan', color: '#10B981' },
  { id: '5', name: 'Beasiswa', slug: 'beasiswa', color: '#8B5CF6' },
  { id: '6', name: 'Umum', slug: 'umum', color: '#6B7280' },
];
