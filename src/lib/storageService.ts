import { supabase } from './supabaseClient';

/**
 * Storage Service untuk mengelola upload foto ke Supabase Storage
 * Mendukung: Leadership, News, Achievements, Gallery, Facilities
 */

interface UploadResult {
  success: boolean;
  publicUrl?: string;
  path?: string;
  error?: string;
}

interface MultiUploadResult {
  success: boolean;
  urls?: string[];
  paths?: string[];
  error?: string;
}

export const storageService = {
  /**
   * Upload single photo ke Supabase Storage
   * @param file - File object dari input
   * @param bucket - Bucket name (default: 'school-photos')
   * @param folderPath - Folder path di bucket (leadership, news, etc)
   * @returns Promise dengan public URL
   */
  async uploadPhoto(
    file: File,
    bucket: string = 'school-photos',
    folderPath: string = 'general'
  ): Promise<UploadResult> {
    try {
      // Validasi file
      if (!file) {
        return { success: false, error: 'File tidak ditemukan' };
      }

      // Validasi tipe file
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        return { success: false, error: 'Format file harus JPG, PNG, atau GIF' };
      }

      // Validasi ukuran file (5MB max)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        return { success: false, error: 'Ukuran file maksimal 5MB' };
      }

      // Generate unique filename dengan timestamp
      const timestamp = Date.now();
      const fileExt = file.name.split('.').pop();
      const fileName = `${folderPath}-${timestamp}.${fileExt}`;
      const filePath = `${folderPath}/${fileName}`;

      console.log(`📤 Uploading photo: ${filePath}`);

      // Upload ke Supabase Storage
      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) {
        console.error('Upload error:', error);
        return { success: false, error: error.message };
      }

      // Get public URL
      const { data: publicData } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath);

      const publicUrl = publicData.publicUrl;
      console.log(`✅ Upload successful: ${publicUrl}`);

      return {
        success: true,
        publicUrl,
        path: filePath,
      };
    } catch (error: any) {
      console.error('Upload exception:', error);
      return {
        success: false,
        error: error.message || 'Upload gagal',
      };
    }
  },

  /**
   * Upload multiple photos sekaligus
   * @param files - Array of File objects
   * @param bucket - Bucket name
   * @param folderPath - Folder path
   * @returns Promise dengan array public URLs
   */
  async uploadMultiple(
    files: File[],
    bucket: string = 'school-photos',
    folderPath: string = 'general'
  ): Promise<MultiUploadResult> {
    try {
      if (!files || files.length === 0) {
        return { success: false, error: 'Tidak ada file yang dipilih' };
      }

      console.log(`📤 Uploading ${files.length} photos...`);

      const urls: string[] = [];
      const paths: string[] = [];

      for (const file of files) {
        const result = await this.uploadPhoto(file, bucket, folderPath);
        if (result.success && result.publicUrl) {
          urls.push(result.publicUrl);
          paths.push(result.path || '');
        }
      }

      if (urls.length === 0) {
        return { success: false, error: 'Semua upload gagal' };
      }

      console.log(`✅ Uploaded ${urls.length} photos successfully`);

      return {
        success: true,
        urls,
        paths,
      };
    } catch (error: any) {
      console.error('Batch upload exception:', error);
      return {
        success: false,
        error: error.message || 'Batch upload gagal',
      };
    }
  },

  /**
   * Delete photo dari storage
   * @param publicUrl - Public URL of photo to delete
   * @param bucket - Bucket name
   * @returns Promise
   */
  async deletePhoto(
    publicUrl: string,
    bucket: string = 'school-photos'
  ): Promise<UploadResult> {
    try {
      if (!publicUrl) {
        return { success: false, error: 'URL tidak ditemukan' };
      }

      // Extract file path dari public URL
      // Format: https://xxx.supabase.co/storage/v1/object/public/bucket/path
      const urlParts = publicUrl.split(`${bucket}/`);
      if (urlParts.length !== 2) {
        return { success: false, error: 'Format URL tidak valid' };
      }

      const filePath = urlParts[1];
      console.log(`🗑️ Deleting photo: ${filePath}`);

      const { error } = await supabase.storage
        .from(bucket)
        .remove([filePath]);

      if (error) {
        console.error('Delete error:', error);
        return { success: false, error: error.message };
      }

      console.log(`✅ Photo deleted successfully`);
      return { success: true };
    } catch (error: any) {
      console.error('Delete exception:', error);
      return {
        success: false,
        error: error.message || 'Delete gagal',
      };
    }
  },

  /**
   * Get public URL untuk file path
   * @param filePath - Path ke file di bucket
   * @param bucket - Bucket name
   * @returns Public URL
   */
  getPublicUrl(
    filePath: string,
    bucket: string = 'school-photos'
  ): string {
    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
    return data.publicUrl;
  },

  /**
   * Replace photo (delete old, upload new)
   * @param oldPublicUrl - URL of old photo to delete
   * @param newFile - New file to upload
   * @param bucket - Bucket name
   * @param folderPath - Folder path
   * @returns Promise dengan URL foto baru
   */
  async replacePhoto(
    oldPublicUrl: string | null,
    newFile: File,
    bucket: string = 'school-photos',
    folderPath: string = 'general'
  ): Promise<UploadResult> {
    try {
      // Delete old photo jika ada
      if (oldPublicUrl) {
        await this.deletePhoto(oldPublicUrl, bucket);
      }

      // Upload new photo
      return await this.uploadPhoto(newFile, bucket, folderPath);
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Replace photo gagal',
      };
    }
  },

  /**
   * Check if URL adalah from Supabase storage
   * @param url - URL to check
   * @returns Boolean
   */
  isSupabaseUrl(url: string | undefined): boolean {
    if (!url) return false;
    return url.includes('supabase.co') && url.includes('/storage/');
  },
};
