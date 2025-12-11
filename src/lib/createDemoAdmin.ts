// This file is deprecated - using users table from Supabase instead of local demo admins
// All authentication now uses the 'users' table with 'password_hash' column

export const createDemoAdmin = async () => {
  console.log('⚠️  Demo admin creation is disabled. Using users from Supabase database.');
  return { success: false, message: 'Demo admin creation disabled - use Supabase users table' };
};

// Function to get existing user (updated to use users table)
export const getExistingUser = async () => {
  try {
    const { supabase } = await import('./supabaseClient');
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, full_name')
      .limit(1)
      .single();

    if (error || !user) {
      return null;
    }

    return user;
  } catch (error) {
    console.error('Error getting existing user:', error);
    return null;
  }
};
