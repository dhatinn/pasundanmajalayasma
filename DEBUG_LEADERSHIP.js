// Debug script untuk test leadershipService
// Jalankan ini di browser console saat di http://localhost:4028/administrative-dashboard

async function testLeadership() {
  console.log('Testing leadership service...');
  
  // Import service
  const { leadershipService } = await import('@/lib/schoolService');
  
  try {
    // Test 1: Get current data
    console.log('\n=== TEST 1: Get Current Data ===');
    const getResult = await leadershipService.getLeadership();
    console.log('Current data:', getResult);
    
    // Test 2: Try update
    console.log('\n=== TEST 2: Try Update ===');
    const updateResult = await leadershipService.updateLeadership(
      {
        principal: {
          name: 'TEST - Dr. Ahmad',
          position: 'Kepala Sekolah',
          education: 'Test Education',
          email: 'test@test.com'
        },
        vice_principals: [
          {
            name: 'TEST - Wakil 1',
            position: 'Wakil Kepala Sekolah',
            bidang: 'Kurikulum',
            education: 'Test',
            email: 'test1@test.com'
          }
        ]
      },
      'admin'
    );
    console.log('Update result:', updateResult);
    
    // Test 3: Get after update
    console.log('\n=== TEST 3: Get After Update ===');
    const getAfterResult = await leadershipService.getLeadership();
    console.log('Data after update:', getAfterResult);
    
  } catch (error) {
    console.error('Error:', error);
  }
}

// Run it
testLeadership();
