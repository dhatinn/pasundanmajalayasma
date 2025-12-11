/**
 * Debug script untuk test leadership data persistence
 * Jalankan dengan: node test-leadership-debug.js
 */

const fetch = require('node-fetch');

const API_URL = 'http://localhost:4028/api';
const TEST_DATA = {
  principal: {
    name: 'TEST - Debug Update',
    position: 'Kepala Sekolah',
    education: 'S3 Manajemen Pendidikan - Universitas Pendidikan Indonesia',
    email: 'kepala.sekolah@smapasundan-majalaya.sch.id',
    photo_url: 'https://img.rocket.new/generatedImages/rocket_gen_img_15c31de92-1763296077723.png'
  },
  vice_principals: [
    {
      name: 'TEST - Wakil 1',
      position: 'Wakil Kepala Sekolah',
      bidang: 'Kurikulum',
      education: 'S2 Teknologi Pendidikan',
      email: 'wakil.kurikulum@smapasundan-majalaya.sch.id',
      photo_url: 'https://img.rocket.new/generatedImages/rocket_gen_img_1171fa023-1763301094108.png'
    },
    {
      name: 'Ir. Bambang Sutrisno, M.T.',
      position: 'Wakil Kepala Sekolah',
      bidang: 'Sarana Prasarana',
      education: 'S2 Teknik Sipil - Institut Teknologi Bandung',
      email: 'wakil.sarana@smapasundan-majalaya.sch.id',
      photo_url: 'https://img.rocket.new/generatedImages/rocket_gen_img_default1.png'
    },
    {
      name: 'Drs. Hendra Wirayuda, M.Kom.',
      position: 'Wakil Kepala Sekolah',
      bidang: 'Humas',
      education: 'S2 Teknologi Informasi - Universitas Negeri Bandung',
      email: 'wakil.humas@smapasundan-majalaya.sch.id',
      photo_url: 'https://img.rocket.new/generatedImages/rocket_gen_img_default2.png'
    },
    {
      name: 'Dra. Linda Setiawati, S.Psi.',
      position: 'Wakil Kepala Sekolah',
      bidang: 'Kesiswaan',
      education: 'S2 Psikologi Pendidikan - Universitas Indonesia',
      email: 'wakil.kesiswaan@smapasundan-majalaya.sch.id',
      photo_url: 'https://img.rocket.new/generatedImages/rocket_gen_img_default3.png'
    }
  ]
};

async function test() {
  console.log('\n=== Leadership Debug Test ===\n');
  
  try {
    console.log('1️⃣  Testing update (simulating admin form save)...');
    console.log('   Sending:', JSON.stringify(TEST_DATA, null, 2));
    
    // Note: This would need actual API endpoint
    console.log('\n2️⃣  Check server console for detailed logs:');
    console.log('   - leadershipService.updateLeadership called with');
    console.log('   - Existing record ID');
    console.log('   - Update response data');
    console.log('   - Returning updated data / Fetched data after update');
    
    console.log('\n3️⃣  Then test in browser console at http://localhost:4028/school-profile:');
    console.log('   - Open DevTools (F12)');
    console.log('   - Watch for emojis: 🔄 📊 ✅ 📋 👨‍💼 👥');
    console.log('   - Should see "TEST - Debug Update" name appear');
    
    console.log('\n4️⃣  If not updating, issue is likely:');
    console.log('   - RLS policy blocking SELECT after UPDATE (need SQL fix)');
    console.log('   - Auto-refresh not working (check useAutoRefresh hook)');
    console.log('   - Data not actually saved to DB (check Supabase)');
    
  } catch (error) {
    console.error('Test error:', error);
  }
}

test();
