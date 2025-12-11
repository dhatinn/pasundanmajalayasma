const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Load .env file
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const lines = envContent.split('\n');
  lines.forEach(line => {
    const [key, ...valueParts] = line.split('=');
    if (key && valueParts.length > 0) {
      process.env[key.trim()] = valueParts.join('=').trim();
    }
  });
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Error: NEXT_PUBLIC_SUPABASE_URL atau NEXT_PUBLIC_SUPABASE_ANON_KEY tidak ditemukan');
  console.error('   URL:', supabaseUrl);
  console.error('   Key:', supabaseKey ? 'Found' : 'Not found');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function createAdminUser() {
  try {
    console.log('🔄 Membuat admin user...');

    // Check if admin user already exists
    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('*')
      .eq('email', 'admin@pasundan.id')
      .single();

    if (existingUser && !checkError) {
      console.log('✅ Admin user sudah ada di database');
      console.log('   Email: admin@pasundan.id');
      console.log('   Password: admin123');
      return;
    }

    // Create password hash (base64 for demo - use bcrypt in production)
    const passwordHash = Buffer.from('admin123').toString('base64');

    // Insert admin user
    const { data: newUser, error: insertError } = await supabase
      .from('users')
      .insert([
        {
          email: 'admin@pasundan.id',
          full_name: 'Admin Pasundan',
          password_hash: passwordHash,
          role: 'admin',
          is_active: true,
        }
      ])
      .select();

    if (insertError) {
      console.error('❌ Error membuat admin user:', insertError);
      process.exit(1);
    }

    if (newUser && newUser[0]) {
      console.log('✅ Admin user berhasil dibuat!');
      console.log('   ID: ' + newUser[0].id);
      console.log('   Email: admin@pasundan.id');
      console.log('   Password: admin123');
      console.log('\n📝 Gunakan credentials ini untuk login di admin dashboard');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

createAdminUser();
