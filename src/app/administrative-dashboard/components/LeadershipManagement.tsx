'use client';

import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import { leadershipPhotosService, LeadershipMember } from '@/lib/schoolService';
import { supabase } from '@/lib/supabaseClient';
import { storageService } from '@/lib/storageService';

interface FormState {
  principal: LeadershipMember;
  vicePrincipals: LeadershipMember[];
}

const DEFAULT_FORM_STATE: FormState = {
  principal: {
    name: 'Yanyan Sofyan Fadilah, S.Ag.',
    position: 'Kepala Sekolah',
    education: 'Sarjana Agama (S.Ag.)',
    email: 'kepala.sekolah@smapasundan-majalaya.sch.id',
    photo_url: 'https://rugby.vlaanderen/wp-content/uploads/2018/03/Anonymous-Profile-pic.jpg'
  },
  vicePrincipals: [
    {
      name: 'Iwa Kurniawan, S.Pd.I., M.Pd.',
      position: 'Wakil Kepala Sekolah',
      bidang: 'Kurikulum',
      education: 'S.Pd.I. (Sarjana Pendidikan Islam)  dan M.Pd. (Magister Pendidikan)',
      email: 'wakil.kurikulum@smapasundan-majalaya.sch.id',
      photo_url: 'https://rugby.vlaanderen/wp-content/uploads/2018/03/Anonymous-Profile-pic.jpg'
    },
    {
      name: 'Dudu Abdulah, S.Pd.',
      position: 'Wakil Kepala Sekolah',
      bidang: 'Sarana Prasarana',
      education: 'S.Pd. (Sarjana Pendidikan)',
      email: 'wakil.sarana@smapasundan-majalaya.sch.id',
      photo_url: 'https://rugby.vlaanderen/wp-content/uploads/2018/03/Anonymous-Profile-pic.jpg'
    },
    {
      name: 'Syarif Hidayat, S.Pd., M.M.',
      position: 'Wakil Kepala Sekolah',
      bidang: 'Humas',
      education: 'S.Pd. (Sarjana Pendidikan) dan M.M. (Magister Manajemen)',
      email: 'wakil.humas@smapasundan-majalaya.sch.id',
      photo_url: 'https://rugby.vlaanderen/wp-content/uploads/2018/03/Anonymous-Profile-pic.jpg'
    },
    {
      name: 'Zulian Deris, S.Pd.',
      position: 'Wakil Kepala Sekolah',
      bidang: 'Kesiswaan',
      education: 'S.Pd. (Sarjana Pendidikan)',
      email: 'wakil.kesiswaan@smapasundan-majalaya.sch.id',
      photo_url: 'https://rugby.vlaanderen/wp-content/uploads/2018/03/Anonymous-Profile-pic.jpg'
    }
  ]
};

export default function LeadershipManagement() {
  const [formState, setFormState] = useState<FormState>(DEFAULT_FORM_STATE);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [uploadingPrincipal, setUploadingPrincipal] = useState(false);
  const [uploadingVP, setUploadingVP] = useState<number | null>(null);
  const [principalPreview, setPrincipalPreview] = useState('');
  const [vpPreviews, setVpPreviews] = useState<{ [key: number]: string }>({});
  const [principalFileSelected, setPrincipalFileSelected] = useState(false);
  const [vpFileSelected, setVpFileSelected] = useState<{ [key: number]: boolean }>({});

  // Load existing data
  useEffect(() => {
    loadLeadershipData();
  }, []);

  const loadLeadershipData = async () => {
    try {
      const result = await leadershipPhotosService.getPhotos();
      if (result.success && result.data && result.data.length > 0) {
        // Separate principal from vice principals
        const principalData = result.data.find(p => p.member_position === 'Kepala Sekolah');
        const vicePrincipalsData = result.data.filter(p => p.member_position !== 'Kepala Sekolah');
        
        const principal: LeadershipMember = principalData ? {
          name: principalData.member_name,
          position: principalData.member_position,
          education: principalData.education || '',
          email: principalData.email || '',
          phone: principalData.phone || '',
          photo_url: principalData.photo_url_primary || DEFAULT_FORM_STATE.principal.photo_url
        } : DEFAULT_FORM_STATE.principal;
        
        const vicePrincipals: LeadershipMember[] = vicePrincipalsData.length > 0 
          ? vicePrincipalsData.map(vp => ({
              name: vp.member_name,
              position: vp.member_position,
              bidang: vp.member_bidang,
              education: vp.education || '',
              email: vp.email || '',
              phone: vp.phone || '',
              photo_url: vp.photo_url_primary || DEFAULT_FORM_STATE.vicePrincipals[0].photo_url
            }))
          : DEFAULT_FORM_STATE.vicePrincipals;
        
        setFormState({
          principal,
          vicePrincipals
        });
      }
    } catch (error) {
      console.error('Error loading leadership data:', error);
    }
  };

  const handleInputChange = (
    section: 'principal' | 'vicePrincipals',
    field: keyof LeadershipMember,
    value: string,
    index?: number
  ) => {
    setFormState(prev => {
      if (section === 'principal') {
        return {
          ...prev,
          principal: {
            ...prev.principal,
            [field]: value
          }
        };
      } else if (section === 'vicePrincipals' && index !== undefined) {
        return {
          ...prev,
          vicePrincipals: prev.vicePrincipals.map((v, i) =>
            i === index ? { ...v, [field]: value } : v
          )
        };
      }
      return prev;
    });
  };

  const handleSave = async () => {
    try {
      setIsLoading(true);
      setSuccessMessage('');
      setErrorMessage('');

      console.log('💾 Saving principal data:', {
        name: formState.principal.name,
        position: formState.principal.position,
        education: formState.principal.education,
        email: formState.principal.email,
        phone: formState.principal.phone
      });

      // Save principal data if name/position changed
      if (formState.principal.name) {
        const result = await leadershipPhotosService.updateMemberData(
          formState.principal.name,
          formState.principal.position,
          {
            memberName: formState.principal.name,
            memberPosition: formState.principal.position,
            memberBidang: formState.principal.bidang,
            education: formState.principal.education,
            email: formState.principal.email,
            phone: formState.principal.phone
            // DO NOT include photo_url here - let upload handler save it
          },
          'admin'
        );
        if (!result.success) throw new Error(result.error);
        console.log('✅ Principal data saved successfully');
      }

      // Save vice principals data
      for (let i = 0; i < formState.vicePrincipals.length; i++) {
        const vp = formState.vicePrincipals[i];
        console.log(`💾 Saving VP ${i}:`, {
          name: vp.name,
          position: vp.position,
          education: vp.education,
          email: vp.email,
          phone: vp.phone
        });

        if (vp.name) {
          const result = await leadershipPhotosService.updateMemberData(
            vp.name,
            vp.position,
            {
              memberName: vp.name,
              memberPosition: vp.position,
              memberBidang: vp.bidang,
              education: vp.education,
              email: vp.email,
              phone: vp.phone
              // DO NOT include photo_url here - let upload handler save it
            },
            'admin'
          );
          if (!result.success) throw new Error(result.error);
          console.log(`✅ VP ${i} data saved successfully`);
        }
      }

      setSuccessMessage('✅ Data berhasil disimpan!');
      
      // Reload data dari database untuk memastikan data tetap tersimpan
      await loadLeadershipData();
      
      // Signal ke website components untuk update SETELAH data berhasil di-reload
      localStorage.setItem('leadership_updated', new Date().getTime().toString());
      
      console.log('📡 Leadership update signal sent to other tabs');
    } catch (error: any) {
      console.error('Save error:', error);
      setErrorMessage(error.message || 'Gagal menyimpan data');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle file selection dan preview
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, section: 'principal' | 'vicePrincipals', index?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show preview
    const reader = new FileReader();
    reader.onloadend = () => {
      const preview = reader.result as string;
      if (section === 'principal') {
        setPrincipalPreview(preview);
        setPrincipalFileSelected(true);
      } else {
        setVpPreviews(prev => ({ ...prev, [index || 0]: preview }));
        setVpFileSelected(prev => ({ ...prev, [index || 0]: true }));
      }
    };
    reader.readAsDataURL(file);

    // Auto-upload file
    handlePhotoUploadNew(file, section, index);
  };

  // Upload foto ke Supabase Storage (menggunakan storageService)
  const handlePhotoUploadNew = async (file: File, section: 'principal' | 'vicePrincipals', index?: number) => {
    try {
      console.log('🚀 handlePhotoUploadNew called with section:', section, 'index:', index);
      
      if (section === 'principal') {
        setUploadingPrincipal(true);
      } else {
        setUploadingVP(index || 0);
      }
      setErrorMessage('');

      console.log('📤 Starting photo upload for:', file.name);

      // Validate file
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        throw new Error('Format file harus JPG, PNG, atau GIF');
      }

      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        throw new Error('File terlalu besar (max 5MB)');
      }

      // Upload menggunakan storageService
      const result = await storageService.uploadPhoto(
        file,
        'school-photos',
        'leadership'
      );

      if (!result.success) {
        throw new Error(result.error || 'Upload gagal');
      }

      const photoUrl = result.publicUrl;
      console.log('✅ Upload successful:', photoUrl);

      // Update form state
      if (section === 'principal') {
        console.log('📝 Updating principal form state with photoUrl:', photoUrl);
        
        const memberName = formState.principal.name;
        const memberPosition = formState.principal.position;
        
        console.log('🔍 Attempting to update principal photo with:', {
          memberName,
          memberPosition,
          photoUrl
        });
        
        // Save to database FIRST before updating form state
        const result2 = await leadershipPhotosService.updatePhotoUrl(
          memberName,
          memberPosition,
          photoUrl,
          file.size,
          file.type,
          'admin'
        );
        
        console.log('📸 Update photo response:', result2);
        
        if (!result2.success) {
          throw new Error(result2.error || 'Gagal save ke database');
        }
        
        // ONLY update form state AFTER database save is successful
        setFormState(prev => ({
          ...prev,
          principal: { ...prev.principal, photo_url: photoUrl }
        }));
        // Update preview dengan URL Supabase
        setPrincipalPreview(photoUrl);
        
        // Trigger localStorage update untuk real-time sync
        window.localStorage.setItem('leadership_updated', new Date().getTime().toString());
        setSuccessMessage('✅ Foto berhasil diunggah dan disimpan');
      } else {
        const memberName = formState.vicePrincipals[index || 0].name;
        const memberPosition = formState.vicePrincipals[index || 0].position;

        console.log('🔍 Attempting to update VP photo with:', {
          memberName,
          memberPosition,
          photoUrl,
          index
        });

        // Save to database FIRST before updating form state
        const result2 = await leadershipPhotosService.updatePhotoUrl(
          memberName,
          memberPosition,
          photoUrl,
          file.size,
          file.type,
          'admin'
        );
        
        console.log('📸 Update photo response:', result2);
        
        if (!result2.success) {
          throw new Error(result2.error || 'Gagal save ke database');
        }
        
        // ONLY update form state AFTER database save is successful
        setFormState(prev => ({
          ...prev,
          vicePrincipals: prev.vicePrincipals.map((v, i) =>
            i === (index || 0) ? { ...v, photo_url: photoUrl } : v
          )
        }));
        // Update preview dengan URL Supabase
        setVpPreviews(prev => ({ ...prev, [index || 0]: photoUrl }));
        
        // Trigger localStorage update untuk real-time sync
        window.localStorage.setItem('leadership_updated', new Date().getTime().toString());
        setSuccessMessage('✅ Foto berhasil diunggah dan disimpan');
      }

      setSuccessMessage('✅ Foto berhasil diupload dan disimpan!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error: any) {
      console.error('❌ Upload error:', error);
      setErrorMessage(error.message || 'Gagal upload foto');
    } finally {
      if (section === 'principal') {
        setUploadingPrincipal(false);
      } else {
        setUploadingVP(null);
      }
    }
  };

  // Upload foto ke Supabase Storage (old handler - keep for backward compatibility)
  const handlePhotoUpload = async (file: File, section: 'principal' | 'vicePrincipals', index?: number) => {
    try {
      setIsLoading(true);
      setErrorMessage('');

      console.log('📤 Starting photo upload for:', file.name);

      // Validate file
      if (!file) {
        throw new Error('No file selected');
      }

      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        throw new Error('File terlalu besar (max 5MB)');
      }

      if (!file.type.startsWith('image/')) {
        throw new Error('File harus berupa gambar (JPG, PNG, GIF)');
      }

      const fileExt = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const allowedExts = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
      if (!allowedExts.includes(fileExt)) {
        throw new Error(`Format tidak didukung. Gunakan: ${allowedExts.join(', ')}`);
      }

      const fileName = `${section}_${index ?? 'principal'}_${Date.now()}.${fileExt}`;
      const filePath = `leadership/${fileName}`;

      console.log('📁 Uploading to path:', filePath);

      // Upload to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('public')
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        console.error('❌ Storage upload error:', uploadError);
        throw new Error(`Upload failed: ${uploadError.message}`);
      }

      console.log('✅ File uploaded successfully:', uploadData);

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('public')
        .getPublicUrl(filePath);

      const photoUrl = urlData.publicUrl;
      console.log('🔗 Public URL:', photoUrl);

      // Update form state dan database
      if (section === 'principal') {
        const memberName = formState.principal.name;
        const memberPosition = formState.principal.position;
        
        setFormState(prev => ({
          ...prev,
          principal: {
            ...prev.principal,
            photo_url: photoUrl
          }
        }));
        
        // Save to database immediately with correct data
        console.log('💾 Saving to database for:', memberName);
        const result = await leadershipPhotosService.updatePhotoUrl(
          memberName,
          memberPosition,
          photoUrl,
          file.size,
          file.type,
          'admin'
        );
        if (!result.success) {
          console.error('❌ Database save failed:', result.error);
          throw new Error(result.error || 'Gagal save ke database');
        }
        console.log('✅ Saved to database for:', memberName);
      } else if (section === 'vicePrincipals' && index !== undefined) {
        const memberName = formState.vicePrincipals[index].name;
        const memberPosition = formState.vicePrincipals[index].position;
        
        setFormState(prev => ({
          ...prev,
          vicePrincipals: prev.vicePrincipals.map((v, i) =>
            i === index ? { ...v, photo_url: photoUrl } : v
          )
        }));
        
        // Save to database immediately with correct data
        console.log('💾 Saving to database for:', memberName);
        const result = await leadershipPhotosService.updatePhotoUrl(
          memberName,
          memberPosition,
          photoUrl,
          file.size,
          file.type,
          'admin'
        );
        if (!result.success) {
          console.error('❌ Database save failed:', result.error);
          throw new Error(result.error || 'Gagal save ke database');
        }
        console.log('✅ Saved to database for:', memberName);
      }

      setSuccessMessage('✅ Foto berhasil diupload dan disimpan ke database!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error: any) {
      console.error('❌ Upload handler error:', error);
      setErrorMessage(error.message || 'Gagal upload foto. Periksa console untuk detail.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-primary mb-6">Tim Kepemimpinan</h2>

        {successMessage && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded text-green-700">
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded text-red-700">
            {errorMessage}
          </div>
        )}

        <div className="space-y-8">
          {/* Kepala Sekolah */}
          <div className="border border-primary/20 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-primary mb-4">Kepala Sekolah</h3>
            
            {/* Photo Preview */}
            {formState.principal.photo_url && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-700 mb-3">Preview Foto:</p>
                <div className="max-w-xs">
                  <AppImage
                    src={formState.principal.photo_url}
                    alt={formState.principal.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              </div>
            )}
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  value={formState.principal.name}
                  onChange={(e) => handleInputChange('principal', 'name', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-lg focus:outline-none focus:border-primary"
                  placeholder="Nama lengkap kepala sekolah"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Pendidikan
                </label>
                <input
                  type="text"
                  value={formState.principal.education}
                  onChange={(e) => handleInputChange('principal', 'education', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-lg focus:outline-none focus:border-primary"
                  placeholder="Contoh: S3 Manajemen Pendidikan - Universitas Pendidikan Indonesia"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formState.principal.email}
                  onChange={(e) => handleInputChange('principal', 'email', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-lg focus:outline-none focus:border-primary"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Foto Kepala Sekolah
                </label>
                
                {/* File Upload */}
                <div className="mb-3">
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Pilih Foto
                  </label>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif"
                    onChange={(e) => handleFileSelect(e, 'principal')}
                    disabled={uploadingPrincipal}
                    className="w-full px-3 py-2 border border-primary/20 rounded-lg focus:outline-none focus:border-primary disabled:opacity-50"
                  />
                  <p className="text-xs text-text-secondary mt-1">Format: JPG, PNG, GIF | Maks: 5MB</p>
                  {uploadingPrincipal && <p className="text-xs text-blue-600 mt-2">🔄 Mengunggah...</p>}
                </div>

                {/* Photo Preview - Only if file selected */}
                {principalPreview && (
                  <div className="mb-3">
                    <p className="text-sm font-medium text-gray-600 mb-2">Pratinjau:</p>
                    <div className="w-full max-w-md">
                      <img
                        src={principalPreview}
                        alt="Preview"
                        className="w-full h-auto rounded-lg border border-gray-300"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Wakil Kepala Sekolah */}
          <div>
            <h3 className="text-xl font-semibold text-secondary mb-4">Wakil Kepala Sekolah (4 Bidang)</h3>
            <div className="space-y-6">
              {formState.vicePrincipals.map((vicePrincipal, index) => (
                <div key={index} className="border border-secondary/20 rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="inline-block w-8 h-8 bg-secondary text-white rounded-full flex items-center justify-center text-sm font-semibold">
                      {index + 1}
                    </span>
                    <h4 className="text-lg font-semibold text-text-primary">
                      {vicePrincipal.bidang || `Wakil ${index + 1}`}
                    </h4>
                  </div>

                  {/* Photo Preview */}
                  {vicePrincipal.photo_url && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs font-medium text-gray-700 mb-2">Preview Foto:</p>
                      <div className="max-w-xs">
                        <AppImage
                          src={vicePrincipal.photo_url}
                          alt={vicePrincipal.name}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        value={vicePrincipal.name}
                        onChange={(e) => handleInputChange('vicePrincipals', 'name', e.target.value, index)}
                        className="w-full px-3 py-2 border border-primary/20 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="Nama lengkap"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Bidang
                      </label>
                      <input
                        type="text"
                        value={vicePrincipal.bidang || ''}
                        onChange={(e) => handleInputChange('vicePrincipals', 'bidang', e.target.value, index)}
                        className="w-full px-3 py-2 border border-primary/20 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="Contoh: Kurikulum, Sarana Prasarana, Humas, Kesiswaan"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Pendidikan
                      </label>
                      <input
                        type="text"
                        value={vicePrincipal.education}
                        onChange={(e) => handleInputChange('vicePrincipals', 'education', e.target.value, index)}
                        className="w-full px-3 py-2 border border-primary/20 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="Contoh: S2 Teknologi Pendidikan - Universitas Negeri Jakarta"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={vicePrincipal.email}
                        onChange={(e) => handleInputChange('vicePrincipals', 'email', e.target.value, index)}
                        className="w-full px-3 py-2 border border-primary/20 rounded-lg focus:outline-none focus:border-primary"
                        placeholder="email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Foto {vicePrincipal.bidang}
                      </label>

                      {/* File Upload */}
                      <div className="mb-3">
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Pilih Foto
                        </label>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/gif"
                          onChange={(e) => handleFileSelect(e, 'vicePrincipals', index)}
                          disabled={uploadingVP === index}
                          className="w-full px-3 py-2 border border-primary/20 rounded-lg focus:outline-none focus:border-primary disabled:opacity-50"
                        />
                        <p className="text-xs text-text-secondary mt-1">Format: JPG, PNG, GIF | Maks: 5MB</p>
                        {uploadingVP === index && <p className="text-xs text-blue-600 mt-2">🔄 Mengunggah...</p>}
                      </div>

                      {/* Photo Preview - Only if file selected */}
                      {vpPreviews[index] && (
                        <div className="mb-3">
                          <p className="text-sm font-medium text-gray-600 mb-2">Pratinjau:</p>
                          <div className="w-full max-w-md">
                            <img
                              src={vpPreviews[index]}
                              alt="Preview"
                              className="w-full h-auto rounded-lg border border-gray-300"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={handleSave}
            disabled={isLoading}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            {isLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
          <button
            onClick={loadLeadershipData}
            disabled={isLoading}
            className="px-6 py-2 bg-secondary/10 text-secondary rounded-lg hover:bg-secondary/20 transition-colors"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}
