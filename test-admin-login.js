// Test script to verify admin login functionality
// Run with: node test-admin-login.js

const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://biumippqhqiyccvuxqyi.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSI' +
  'sInJlZiI6ImJpdW1pcHBxaHFpeWNjdnV4cXlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMzMTc4NjQsImV4cCI6MjA3ODg5Mzg' +
  'g2NH0.BExBjCg9RfoSA4Cu8yBgzX1ujS056vF66BUMPngx8Zs';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function testAdminLogin() {
  try {
    console.log('🧪 Testing admin login functionality...');
    console.log('');

    // Test credentials
    const testEmail = 'admin@pasundan.id';
    const testPassword = 'admin123';
    const expectedHash = btoa(testPassword);

    console.log('📧 Test Email:', testEmail);
    console.log('🔑 Test Password:', testPassword);
    console.log('🔒 Expected Hash:', expectedHash);
    console.log('');

    // Check if user exists in database
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('email', testEmail)
      .single();

    if (userError) {
      console.log('❌ Error fetching user:', userError.message);
      return;
    }

    if (!user) {
      console.log('❌ User not found in database');
      return;
    }

    console.log('✅ User found in database:');
    console.log('   - Email:', user.email);
    console.log('   - Password Hash:', user.password_hash);
    console.log('   - Role:', user.role);
    console.log('   - Active:', user.is_active);
    console.log('');

    // Verify password hash matches
    if (user.password_hash === expectedHash) {
      console.log('✅ Password hash matches! Login should work.');
      console.log('');
      console.log('🎉 SUCCESS: Admin login is ready!');
      console.log('📋 Login credentials:');
      console.log('   Email: admin@pasundan.id');
      console.log('   Password: admin123');
      console.log('');
      console.log('💡 You can now login at: http://localhost:4028/admin-login');
    } else {
      console.log('❌ Password hash does not match!');
      console.log('   Expected:', expectedHash);
      console.log('   Actual  :', user.password_hash);
      console.log('');
      console.log('🔧 Please update the password_hash in database to:', expectedHash);
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testAdminLogin();
