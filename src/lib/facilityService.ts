import { supabase } from './supabaseClient';

export interface Gallery {
  id?: string;
  title: string;
  description?: string;
  image_url: string;
  category: string;
  uploaded_by?: string;
  is_published: boolean;
  created_at?: string;
}

export interface Extracurricular {
  id?: string;
  name: string;
  category: string;
  description: string;
  schedule: string;
  location: string;
  sponsor_name?: string;
  sponsor_contact?: string;
  image_url?: string;
  member_count: number;
  is_published: boolean;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Facility {
  id?: string;
  name: string;
  description: string;
  type: string;
  condition: string;
  image_url?: string;
  location: string;
  is_published: boolean;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
}

// Gallery Service
export const galleryService = {
  async getGallery(includeUnpublished = false) {
    try {
      let query = supabase
        .from('gallery')
        .select('*')
        .order('created_at', { ascending: false });

      if (!includeUnpublished) {
        query = query.eq('is_published', true);
      }

      const { data, error } = await query;

      if (error) throw error;
      return { success: true, data };
    } catch (error: any) {
      console.error('Get gallery error:', error);
      return { success: false, error: error.message };
    }
  },

  async createGallery(item: Gallery, adminId: string) {
    try {
      const { data, error } = await supabase
        .from('gallery')
        .insert([{ ...item, uploaded_by: adminId }])
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Create gallery error:', error);
      return { success: false, error: error.message };
    }
  },

  async updateGallery(id: string, updates: Partial<Gallery>) {
    try {
      const { data, error } = await supabase
        .from('gallery')
        .update(updates)
        .eq('id', id)
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Update gallery error:', error);
      return { success: false, error: error.message };
    }
  },

  async deleteGallery(id: string) {
    try {
      const { error } = await supabase
        .from('gallery')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Delete gallery error:', error);
      return { success: false, error: error.message };
    }
  }
};

// Extracurricular Service
export const extracurricularService = {
  async getExtracurriculars(includeUnpublished = false) {
    try {
      let query = supabase
        .from('extracurriculars')
        .select('*')
        .order('name');

      if (!includeUnpublished) {
        query = query.eq('is_published', true);
      }

      const { data, error } = await query;

      if (error) throw error;
      return { success: true, data };
    } catch (error: any) {
      console.error('Get extracurriculars error:', error);
      return { success: false, error: error.message };
    }
  },

  async createExtracurricular(item: Extracurricular, adminId: string) {
    try {
      const { data, error } = await supabase
        .from('extracurriculars')
        .insert([{ ...item, created_by: adminId }])
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Create extracurricular error:', error);
      return { success: false, error: error.message };
    }
  },

  async updateExtracurricular(id: string, updates: Partial<Extracurricular>) {
    try {
      const { data, error } = await supabase
        .from('extracurriculars')
        .update(updates)
        .eq('id', id)
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Update extracurricular error:', error);
      return { success: false, error: error.message };
    }
  },

  async deleteExtracurricular(id: string) {
    try {
      const { error } = await supabase
        .from('extracurriculars')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Delete extracurricular error:', error);
      return { success: false, error: error.message };
    }
  }
};

// Facility Service
export const facilityService = {
  async getFacilities(includeUnpublished = false) {
    try {
      let query = supabase
        .from('facilities')
        .select('*')
        .order('name');

      if (!includeUnpublished) {
        query = query.eq('is_published', true);
      }

      const { data, error } = await query;

      if (error) throw error;
      return { success: true, data };
    } catch (error: any) {
      console.error('Get facilities error:', error);
      return { success: false, error: error.message };
    }
  },

  async createFacility(item: Facility, adminId: string) {
    try {
      const { data, error } = await supabase
        .from('facilities')
        .insert([{ ...item, created_by: adminId }])
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Create facility error:', error);
      return { success: false, error: error.message };
    }
  },

  async updateFacility(id: string, updates: Partial<Facility>) {
    try {
      const { data, error } = await supabase
        .from('facilities')
        .update(updates)
        .eq('id', id)
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Update facility error:', error);
      return { success: false, error: error.message };
    }
  },

  async deleteFacility(id: string) {
    try {
      const { error } = await supabase
        .from('facilities')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Delete facility error:', error);
      return { success: false, error: error.message };
    }
  }
};
