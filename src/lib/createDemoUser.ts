import { supabase, userAuthService } from './supabaseClient';

export interface DemoUser {
  id: string;
  email: string;
  full_name: string;
  role: string;
  is_active: boolean;
  created_at: string;
}

export const createDemoUser = async (): Promise<{ success: boolean; user: DemoUser; message: string }> => {
  try {
    console.log('🔄 Membuat user demo...');

    // Check if demo user already exists
    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('*')
      .eq('email', 'admin@pasundan.id')
      .single();

    if (existingUser && !checkError) {
      console.log('✅ User demo sudah ada:', existingUser.email);
      return {
        success: true,
        user: existingUser,
        message: 'User demo sudah ada'
      };
    }

    // Create demo user
    const result = await userAuthService.register(
      'admin@pasundan.id',
      'admin123', // Default password
      'Admin Pasundan'
    );

    if (!result.success) {
      throw new Error('Gagal membuat user demo');
    }

    // Update role to super_admin
    const { error: updateError } = await supabase
      .from('users')
      .update({ role: 'super_admin' })
      .eq('id', result.data[0].id);

    if (updateError) {
      console.error('Error updating role:', updateError);
    }

    const demoUser = result.data[0];
    console.log('✅ User demo berhasil dibuat:', demoUser.email);

    return {
      success: true,
      user: demoUser,
      message: 'User demo berhasil dibuat dengan email: admin@pasundan.id dan password: admin123'
    };

  } catch (error) {
    console.error('❌ Error creating demo user:', error);
    return {
      success: false,
      user: {} as DemoUser,
      message: `Gagal membuat user demo: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
};
