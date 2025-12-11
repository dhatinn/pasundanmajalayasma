import { supabase } from './supabaseClient';

// ===== SCHOOL STATS =====
export const schoolStatsService = {
  async getStats() {
    const { data, error } = await supabase.from('school_stats').select('*').single();
    if (error) throw error;
    return data;
  },

  async updateStats(stats: any) {
    const { data, error } = await supabase
      .from('school_stats')
      .update({ ...stats, updated_at: new Date().toISOString() })
      .eq('id', stats.id)
      .select();
    if (error) throw error;
    return data?.[0];
  },
};

// ===== ACHIEVEMENTS =====
export const achievementsService = {
  async getPublished() {
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .eq('is_published', true)
      .order('achievement_date', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getAll() {
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async create(achievement: any) {
    const { data, error } = await supabase
      .from('achievements')
      .insert([achievement])
      .select();
    if (error) throw error;
    return data?.[0];
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('achievements')
      .update(updates)
      .eq('id', id)
      .select();
    if (error) throw error;
    return data?.[0];
  },

  async delete(id: string) {
    const { error } = await supabase.from('achievements').delete().eq('id', id);
    if (error) throw error;
    return { success: true };
  },

  async publish(id: string) {
    return this.update(id, { is_published: true });
  },

  async unpublish(id: string) {
    return this.update(id, { is_published: false });
  },
};

// ===== GALLERY =====
export const galleryService = {
  async getPublished() {
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getAll() {
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async create(gallery: any) {
    const { data, error } = await supabase
      .from('gallery')
      .insert([gallery])
      .select();
    if (error) throw error;
    return data?.[0];
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('gallery')
      .update(updates)
      .eq('id', id)
      .select();
    if (error) throw error;
    return data?.[0];
  },

  async delete(id: string) {
    const { error } = await supabase.from('gallery').delete().eq('id', id);
    if (error) throw error;
    return { success: true };
  },
};

// ===== EXTRACURRICULARS =====
export const extracurricularsService = {
  async getPublished() {
    const { data, error } = await supabase
      .from('extracurriculars')
      .select('*')
      .eq('is_published', true)
      .order('name', { ascending: true });
    if (error) throw error;
    return data;
  },

  async getAll() {
    const { data, error } = await supabase
      .from('extracurriculars')
      .select('*')
      .order('name', { ascending: true });
    if (error) throw error;
    return data;
  },

  async create(extracurricular: any) {
    const { data, error } = await supabase
      .from('extracurriculars')
      .insert([extracurricular])
      .select();
    if (error) throw error;
    return data?.[0];
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('extracurriculars')
      .update(updates)
      .eq('id', id)
      .select();
    if (error) throw error;
    return data?.[0];
  },

  async delete(id: string) {
    const { error } = await supabase.from('extracurriculars').delete().eq('id', id);
    if (error) throw error;
    return { success: true };
  },
};

// ===== FACILITIES =====
export const facilitiesService = {
  async getPublished() {
    const { data, error } = await supabase
      .from('facilities')
      .select('*')
      .eq('is_published', true)
      .order('name', { ascending: true });
    if (error) throw error;
    return data;
  },

  async getAll() {
    const { data, error } = await supabase
      .from('facilities')
      .select('*')
      .order('name', { ascending: true });
    if (error) throw error;
    return data;
  },

  async create(facility: any) {
    const { data, error } = await supabase
      .from('facilities')
      .insert([facility])
      .select();
    if (error) throw error;
    return data?.[0];
  },

  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('facilities')
      .update(updates)
      .eq('id', id)
      .select();
    if (error) throw error;
    return data?.[0];
  },

  async delete(id: string) {
    const { error } = await supabase.from('facilities').delete().eq('id', id);
    if (error) throw error;
    return { success: true };
  },
};

// ===== VISION & MISSION =====
export const visionMissionService = {
  async get() {
    const { data, error } = await supabase
      .from('vision_mission')
      .select('*')
      .single();
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async update(updates: any) {
    const existing = await this.get();
    
    if (!existing) {
      const { data, error } = await supabase
        .from('vision_mission')
        .insert([updates])
        .select();
      if (error) throw error;
      return data?.[0];
    }

    const { data, error } = await supabase
      .from('vision_mission')
      .update(updates)
      .eq('id', existing.id)
      .select();
    if (error) throw error;
    return data?.[0];
  },
};

// ===== CONTACT INFO =====
export const contactInfoService = {
  async get() {
    const { data, error } = await supabase
      .from('contact_info')
      .select('*')
      .single();
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async update(updates: any) {
    const existing = await this.get();
    
    if (!existing) {
      const { data, error } = await supabase
        .from('contact_info')
        .insert([updates])
        .select();
      if (error) throw error;
      return data?.[0];
    }

    const { data, error } = await supabase
      .from('contact_info')
      .update(updates)
      .eq('id', existing.id)
      .select();
    if (error) throw error;
    return data?.[0];
  },
};
