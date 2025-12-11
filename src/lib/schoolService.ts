import { supabase } from './supabaseClient';

export interface SchoolStats {
  id?: string;
  active_teachers: number;
  active_students: number;
  total_alumni: number;
  updated_by?: string;
  updated_at?: string;
}

export interface SchoolStatistics {
  id?: string;
  active_students: number;
  active_teachers: number;
  total_achievements: number;
  academic_achievements: number;
  non_academic_achievements: number;
  international_achievements: number;
  years_established: number;
  updated_by?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Achievement {
  id?: string;
  student_name: string;
  achievement_title: string;
  competition_name: string;
  level: string;
  achievement_date: string;
  description: string;
  image_url?: string;
  category: string;
  medal: string;
  is_published: boolean;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
}

export interface VisionMission {
  id?: string;
  vision: string;
  mission: string;
  goals: string;
  about_text?: string;
  updated_by?: string;
  updated_at?: string;
}

export interface LeadershipMember {
  id?: string;
  name: string;
  position: string; // e.g., "Kepala Sekolah", "Wakil Kepala Sekolah - Kurikulum"
  bidang?: string; // e.g., "Kurikulum", "Sarana Prasarana", "Humas", "Kesiswaan"
  education: string;
  email: string;
  phone?: string;
  photo_url?: string;
  updated_at?: string;
}

export interface Leadership {
  id?: string;
  principal: LeadershipMember | null;
  vice_principals: LeadershipMember[]; // Array of 4 vice principals
  updated_at?: string;
}

// School Stats Service
export const schoolStatsService = {
  async getStats() {
    try {
      const { data, error } = await supabase
        .from('school_statistics')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return { success: true, data };
    } catch (error: any) {
      console.error('Get stats error:', error);
      return { success: false, error: error.message };
    }
  },

  async updateStats(id: string, updates: Partial<SchoolStats>, adminId: string) {
    try {
      const { data, error } = await supabase
        .from('school_stats')
        .update({
          ...updates,
          updated_by: adminId
        })
        .eq('id', id)
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Update stats error:', error);
      return { success: false, error: error.message };
    }
  },

  async createStats(stats: SchoolStats, adminId: string) {
    try {
      const { data, error } = await supabase
        .from('school_stats')
        .insert([{ ...stats, updated_by: adminId }])
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Create stats error:', error);
      return { success: false, error: error.message };
    }
  }
};

// Achievements Service
export const achievementsService = {
  async getAchievements(includeUnpublished = false) {
    try {
      let query = supabase
        .from('achievements')
        .select('*')
        .order('achievement_date', { ascending: false });

      if (!includeUnpublished) {
        query = query.eq('is_published', true);
      }

      const { data, error } = await query;

      if (error) throw error;
      return { success: true, data };
    } catch (error: any) {
      console.error('Get achievements error:', error);
      return { success: false, error: error.message };
    }
  },

  async getPublishedAchievements() {
    try {
      // Add cache buster to force fresh data
      const { data, error } = await supabase
        .from('achievements')
        .select('*')
        .eq('is_published', true)
        .order('achievement_date', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error: any) {
      console.error('Get published achievements error:', error);
      return { success: false, error: error.message };
    }
  },

  async createAchievement(achievement: Achievement, adminId: string) {
    try {
      const { data, error } = await supabase
        .from('achievements')
        .insert([{ ...achievement, created_by: adminId }])
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Create achievement error:', error);
      return { success: false, error: error.message };
    }
  },

  async updateAchievement(id: string, updates: Partial<Achievement>) {
    try {
      const { data, error } = await supabase
        .from('achievements')
        .update(updates)
        .eq('id', id)
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Update achievement error:', error);
      return { success: false, error: error.message };
    }
  },

  async deleteAchievement(id: string) {
    try {
      const { error } = await supabase
        .from('achievements')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Delete achievement error:', error);
      return { success: false, error: error.message };
    }
  }
};

// Vision Mission Service
export const visionMissionService = {
  async getVisionMission() {
    try {
      const { data, error } = await supabase
        .from('vision_mission')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return { success: true, data };
    } catch (error: any) {
      console.error('Get vision mission error:', error);
      return { success: false, error: error.message };
    }
  },

  async updateVisionMission(id: string, updates: Partial<VisionMission>, adminId: string) {
    try {
      const { data, error } = await supabase
        .from('vision_mission')
        .update({
          vision: updates.vision,
          mission: updates.mission,
          goals: updates.goals,
          about_text: updates.about_text,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select();

      if (error) throw error;
      return { success: true, data: data[0] };
    } catch (error: any) {
      console.error('Update vision mission error:', error);
      return { success: false, error: error.message };
    }
  },

  async createVisionMission(data: VisionMission, adminId: string) {
    try {
      const { data: result, error } = await supabase
        .from('vision_mission')
        .insert([{
          vision: data.vision,
          mission: data.mission,
          goals: data.goals,
          about_text: data.about_text,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select();

      if (error) throw error;
      return { success: true, data: result[0] };
    } catch (error: any) {
      console.error('Create vision mission error:', error);
      return { success: false, error: error.message };
    }
  }
};

// Achievement Categories Constants - untuk dropdown di form
export const ACHIEVEMENT_CATEGORIES = [
  { id: '1', name: 'Akademik', slug: 'akademik', color: '#3B82F6' },
  { id: '2', name: 'Non-Akademik', slug: 'non-akademik', color: '#EF4444' },
  { id: '3', name: 'Olahraga', slug: 'olahraga', color: '#F59E0B' },
  { id: '4', name: 'Seni & Budaya', slug: 'seni-budaya', color: '#F97316' },
  { id: '5', name: 'Kepemimpinan', slug: 'kepemimpinan', color: '#06B6D4' },
  { id: '6', name: 'Layanan Masyarakat', slug: 'layanan-masyarakat', color: '#10B981' },
  { id: '7', name: 'Umum', slug: 'umum', color: '#6B7280' },
];

// Achievement Levels Constants
export const ACHIEVEMENT_LEVELS = [
  { id: '1', name: 'Kabupaten', slug: 'kabupaten' },
  { id: '2', name: 'Provinsi', slug: 'provinsi' },
  { id: '3', name: 'Nasional', slug: 'nasional' },
  { id: '4', name: 'Internasional', slug: 'internasional' },
];

// Achievement Medals Constants
export const ACHIEVEMENT_MEDALS = [
  { id: '1', name: 'Emas', slug: 'emas', color: '#FBBF24' },
  { id: '2', name: 'Perak', slug: 'perak', color: '#D1D5DB' },
  { id: '3', name: 'Perunggu', slug: 'perunggu', color: '#D97706' },
  { id: '4', name: 'Peserta', slug: 'peserta', color: '#6B7280' },
];

// Extracurricular Categories Constants
export const EXTRACURRICULAR_CATEGORIES = [
  'Olahraga',
  'Seni & Budaya',
  'Akademik',
  'Kepemimpinan',
  'Teknologi'
];

// School Statistics Service
export const schoolStatisticsService = {
  async getStatistics() {
    try {
      const { data, error } = await supabase
        .from('school_statistics')
        .select('*')
        .order('updated_at', { ascending: false })
        .limit(1);

      if (error) {
        console.error('Get statistics error:', error);
        return null;
      }
      
      // Return first record if exists, otherwise null
      return (data && data.length > 0) ? data[0] : null;
    } catch (error: any) {
      console.error('Get school statistics error:', error);
      return null;
    }
  },

  async updateStatistics(updates: Partial<SchoolStatistics>, adminId: string) {
    try {
      // Get the existing record first
      const existing = await this.getStatistics();
      
      if (!existing) {
        // If no record exists, create one
        const { data, error } = await supabase
          .from('school_statistics')
          .insert([{ 
            active_students: updates.active_students,
            active_teachers: updates.active_teachers,
            years_established: updates.years_established,
            updated_by: null,
            updated_at: new Date().toISOString()
          }])
          .select();

        if (error) {
          console.error('Insert error:', error);
          throw new Error(`Gagal menyimpan data: ${error.message}`);
        }
        return data && data[0] ? data[0] : updates;
      } else {
        // Update existing record - MOST IMPORTANT
        console.log('📊 Updating statistics with id:', existing.id);
        console.log('📝 Update payload:', updates);
        
        const updateData: any = {};
        
        // Only add fields that exist in database
        if (updates.active_students !== undefined) updateData.active_students = updates.active_students;
        if (updates.active_teachers !== undefined) updateData.active_teachers = updates.active_teachers;
        if (updates.years_established !== undefined) updateData.years_established = updates.years_established;
        
        updateData.updated_at = new Date().toISOString();
        
        const { data, error } = await supabase
          .from('school_statistics')
          .update(updateData)
          .eq('id', existing.id)
          .select();

        if (error) {
          console.error('❌ Update error:', error);
          throw new Error(`Gagal mengupdate data: ${error.message}`);
        }
        
        console.log('✅ Update result:', data);
        return data && data[0] ? data[0] : updates;
      }
    } catch (error: any) {
      console.error('❌ Update school statistics error:', error);
      throw error;
    }
  }
};

// Leadership Service
export const leadershipService = {
  async getLeadership() {
    try {
      const { data, error } = await supabase
        .from('school_leadership')
        .select('*')
        .order('updated_at', { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      
      console.log('leadershipService.getLeadership() result:', { data, error });
      return { success: true, data };
    } catch (error: any) {
      console.error('Get leadership error:', error);
      return { success: false, error: error.message };
    }
  },

  async updateLeadership(updates: Partial<Leadership>, adminId: string) {
    try {
      console.log('leadershipService.updateLeadership called with:', updates);
      
      // Get existing record first
      const getResult = await this.getLeadership();
      const existingId = getResult.data?.id;
      
      console.log('Existing record ID:', existingId);

      if (existingId) {
        // Update existing record
        console.log('Updating existing record with ID:', existingId);
        
        // Build complete update payload with all fields
        const updatePayload: any = {
          updated_at: new Date().toISOString()
        };
        
        // If principal is provided, replace entire principal object
        if (updates.principal) {
          updatePayload.principal = {
            name: updates.principal.name || '',
            position: updates.principal.position || '',
            education: updates.principal.education || '',
            email: updates.principal.email || '',
            phone: updates.principal.phone || '',
            photo_url: updates.principal.photo_url || null,
          };
        }
        
        // If vice_principals is provided, replace entire array
        if (updates.vice_principals) {
          updatePayload.vice_principals = updates.vice_principals.map(v => ({
            name: v.name || '',
            position: v.position || '',
            bidang: v.bidang || '',
            education: v.education || '',
            email: v.email || '',
            phone: v.phone || '',
            photo_url: v.photo_url || null,
          }));
        }
        
        console.log('Update payload:', JSON.stringify(updatePayload, null, 2));
        
        const { data: updateData, error: updateError } = await supabase
          .from('school_leadership')
          .update(updatePayload)
          .eq('id', existingId)
          .select();

        if (updateError) {
          console.error('Update error:', updateError);
          throw updateError;
        }
        
        console.log('Update response data:', updateData);

        // If select() from update didn't return data, fetch explicitly
        if (!updateData || updateData.length === 0) {
          console.log('Update returned empty, fetching data explicitly...');
          const { data: fetchData, error: fetchError } = await supabase
            .from('school_leadership')
            .select('*')
            .eq('id', existingId)
            .single();

          if (fetchError) {
            console.error('Fetch after update error:', fetchError);
            throw fetchError;
          }

          console.log('Fetched data after update:', fetchData);
          return { success: true, data: fetchData };
        }

        const resultData = updateData && updateData.length > 0 ? updateData[0] : null;
        console.log('Returning updated data:', resultData);
        return { success: true, data: resultData };
      } else {
        // Create new record if doesn't exist
        console.log('Creating new record...');
        
        const insertPayload = {
          principal: updates.principal ? {
            name: updates.principal.name || '',
            position: updates.principal.position || '',
            education: updates.principal.education || '',
            email: updates.principal.email || '',
            phone: updates.principal.phone || '',
            photo_url: updates.principal.photo_url || null,
          } : null,
          vice_principals: updates.vice_principals ? updates.vice_principals.map(v => ({
            name: v.name || '',
            position: v.position || '',
            bidang: v.bidang || '',
            education: v.education || '',
            email: v.email || '',
            phone: v.phone || '',
            photo_url: v.photo_url || null,
          })) : [],
          created_at: new Date().toISOString()
        };
        
        console.log('Insert payload:', JSON.stringify(insertPayload, null, 2));
        
        const { data: insertData, error: insertError } = await supabase
          .from('school_leadership')
          .insert([insertPayload])
          .select();

        if (insertError) {
          console.error('Insert error:', insertError);
          throw insertError;
        }
        
        console.log('Insert response data:', insertData);
        const resultData = insertData && insertData.length > 0 ? insertData[0] : null;
        console.log('Returning created data:', resultData);
        
        return { success: true, data: resultData };
      }
    } catch (error: any) {
      console.error('Update leadership error:', error);
      return { success: false, error: error.message };
    }
  }
};

// Leadership Photos Service (New Table-based approach)
export const leadershipPhotosService = {
  async getPhotos() {
    try {
      const { data, error } = await supabase
        .from('leadership_photos_final')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) throw error;
      console.log('📸 leadershipPhotosService.getPhotos() fetched:', data?.length, 'records');
      return { success: true, data };
    } catch (error: any) {
      console.error('❌ Get photos error:', error);
      return { success: false, error: error.message };
    }
  },

  async getPhotoByName(memberName: string, memberPosition: string) {
    try {
      const { data, error } = await supabase
        .from('leadership_photos_final')
        .select('*')
        .eq('member_name', memberName)
        .eq('member_position', memberPosition)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      console.log(`📸 Got photo for ${memberName}:`, data);
      return { success: true, data };
    } catch (error: any) {
      console.error('❌ Get photo error:', error);
      return { success: false, error: error.message };
    }
  },

  async updatePhotoUrl(memberName: string, memberPosition: string, photoUrl: string, fileSize?: number, mimeType?: string, adminId?: string) {
    try {
      console.log(`🔍 updatePhotoUrl: Looking for member: "${memberName}" with position: "${memberPosition}"`);
      
      // Query from leadership_photos_final table
      const { data: checkData, error: checkError } = await supabase
        .from('leadership_photos_final')
        .select('*')
        .eq('member_name', memberName)
        .eq('member_position', memberPosition)
        .single();
      
      if (checkError && checkError.code !== 'PGRST116') {
        throw checkError;
      }
      
      if (!checkData) {
        console.log(`❌ No record found for ${memberName}`);
        return { success: false, error: `Tidak ada data untuk ${memberName}` };
      }
      
      console.log('📋 Found photo record:', checkData.id);
      
      // Update the photo_url_primary in the leadership_photos_final table
      const updatePayload = {
        photo_url_primary: photoUrl,
        file_size: fileSize,
        mime_type: mimeType,
        updated_at: new Date().toISOString(),
        updated_by: adminId || 'system'
      };
      
      const { data, error } = await supabase
        .from('leadership_photos_final')
        .update(updatePayload)
        .eq('id', checkData.id)
        .select();
      
      if (error) throw error;
      
      console.log(`✅ Photo updated for ${memberName}`);
      return { success: true, data };
    } catch (error: any) {
      console.error('❌ Update photo error:', error);
      return { success: false, error: error.message };
    }
  },

  async updateMultiplePhotos(updates: Array<{ memberName: string; memberPosition: string; photoUrl: string; adminId?: string }>) {
    try {
      const results = [];
      for (const update of updates) {
        const result = await this.updatePhotoUrl(
          update.memberName,
          update.memberPosition,
          update.photoUrl,
          undefined,
          undefined,
          update.adminId
        );
        results.push(result);
      }
      return { success: true, data: results };
    } catch (error: any) {
      console.error('❌ Batch update error:', error);
      return { success: false, error: error.message };
    }
  },

  async updateMemberData(
    oldMemberName: string,
    oldMemberPosition: string,
    newData: { 
      memberName?: string; 
      memberPosition?: string; 
      memberBidang?: string;
      education?: string;
      email?: string;
      phone?: string;
      photo_url?: string;
    },
    adminId?: string
  ) {
    try {
      const updatePayload: any = {
        updated_at: new Date().toISOString(),
        updated_by: adminId || 'system'
      };

      if (newData.memberName) updatePayload.member_name = newData.memberName;
      if (newData.memberPosition) updatePayload.member_position = newData.memberPosition;
      if (newData.memberBidang !== undefined) updatePayload.member_bidang = newData.memberBidang;
      if (newData.education !== undefined) updatePayload.education = newData.education;
      if (newData.email !== undefined) updatePayload.email = newData.email;
      if (newData.phone !== undefined) updatePayload.phone = newData.phone;
      if (newData.photo_url !== undefined) updatePayload.photo_url_primary = newData.photo_url;

      const { data, error } = await supabase
        .from('leadership_photos_final')
        .update(updatePayload)
        .eq('member_name', oldMemberName)
        .eq('member_position', oldMemberPosition)
        .select();

      if (error) throw error;
      console.log(`✅ Member data updated for ${oldMemberName}`);
      return { success: true, data };
    } catch (error: any) {
      console.error('❌ Update member data error:', error);
      return { success: false, error: error.message };
    }
  }
};
