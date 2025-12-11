// Simple script to fix admin password in Supabase
// Run with: node fix-admin-password.js

const { createClient } = require('@supabase/supabase-js');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

async function fixAdminPassword() {
  try {
    console.log('🔄 Memperbaiki password admin...');
    console.log('');

    // Get Supabase credentials
    const supabaseUrl = await askQuestion('https://biumippqhqiyccvuxqyi.supabase.co ');
    const supabaseKey = await askQuestion('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpdW1pcHBxaHFpeWNjdnV4cXlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMzMTc4NjQsImV4cCI6MjA3ODg5Mzg2NH0.BExBjCg9RfoSA4Cu8yBgzX1ujS056vF66BUMPngx8Zs ');

    if (!supabaseUrl || !supabaseKey) {
      console.log('❌ URL dan Key Supabase diperlukan!');
      rl.close();
      return;
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Hash password 'admin123' menggunakan btoa
    const password = 'admin123';
    const passwordHash = btoa(password);

    console.log('');
    console.log('📝 Password:', password);
    console.log('🔒 Hash:', passwordHash);
    console.log('');

    // Cek apakah user admin sudah ada
    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('*')
      .eq('email', 'admin@pasundan.id')
      .single();

    if (checkError && checkError.code !== 'PGRST116') {
      console.log('⚠️ Error checking existing user:', checkError.message);
    }

    if (existingUser) {
      console.log('✅ User admin ditemukan, memperbarui password...');

      // Update password hash
      const { error: updateError } = await supabase
        .from('users')
        .update({
          password_hash: passwordHash,
          role: 'super_admin',
          is_active: true
        })
        .eq('email', 'admin@pasundan.id');

      if (updateError) {
        console.log('❌ Error updating password:', updateError.message);
        rl.close();
        return;
      }

      console.log('✅ Password admin berhasil diperbarui!');
    } else {
      console.log('📝 User admin tidak ditemukan, membuat user baru...');

      // Insert new admin user
      const { error: insertError } = await supabase
        .from('users')
        .insert([
          {
            email: 'admin@pasundan.id',
            password_hash: passwordHash,
            full_name: 'Admin Pasundan',
            role: 'super_admin',
            is_active: true,
          },
        ]);

      if (insertError) {
        console.log('❌ Error creating user:', insertError.message);
        rl.close();
        return;
      }

      console.log('✅ User admin berhasil dibuat!');
    }

    // Verifikasi data
    const { data: verifyUser, error: verifyError } = await supabase
      .from('users')
      .select('email, password_hash, role, is_active')
      .eq('email', 'admin@pasundan.id')
      .single();

    if (verifyError) {
      console.log('❌ Error verifying user:', verifyError.message);
      rl.close();
      return;
    }

    console.log('');
    console.log('🔍 Verifikasi data admin:');
    console.log('- Email:', verifyUser.email);
    console.log('- Password Hash:', verifyUser.password_hash);
    console.log('- Role:', verifyUser.role);
    console.log('- Active:', verifyUser.is_active);

    console.log('');
    console.log('🎉 Password admin berhasil diperbaiki!');
    console.log('📋 Credentials untuk login:');
    console.log('   Email: admin@pasundan.id');
    console.log('   Password: admin123');

    rl.close();

  } catch (error) {
    console.error('❌ Error:', error.message);
    rl.close();
  }
}

// Jalankan fungsi
fixAdminPassword();
