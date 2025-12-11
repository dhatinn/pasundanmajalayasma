import { supabase } from './supabaseClient';

export interface ContactInfo {
  id?: string;
  address?: string;
  phone_main?: string;
  phone_alternative?: string;
  email_main?: string;
  email_alternative?: string;
  website?: string;
  whatsapp?: string;
  latitude?: number;
  longitude?: number;
  office_hours?: string;
  updated_by?: string;
  updated_at?: string;
}

// Contact Info Service
export const contactInfoService = {
  async getContactInfo() {
    try {
      const { data, error } = await supabase
        .from('contact_info')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return { success: true, data };
    } catch (error: any) {
      console.error('Get contact info error:', error);
      return { success: false, error: error.message };
    }
  },

  async updateContactInfo(id: string, updates: Partial<ContactInfo>, adminId: string) {
    try {
      const { data, error } = await supabase
        .from('contact_info')
        .update({
          ...updates,
          updated_by: adminId
        })
        .eq('id', id)
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Update contact info error:', error);
      return { success: false, error: error.message };
    }
  },

  async createContactInfo(data: ContactInfo, adminId: string) {
    try {
      const { data: result, error } = await supabase
        .from('contact_info')
        .insert([{ ...data, updated_by: adminId }])
        .select();

      if (error) throw error;
      return { success: true, data: result[0] };
    } catch (error: any) {
      console.error('Create contact info error:', error);
      return { success: false, error: error.message };
    }
  }
};
