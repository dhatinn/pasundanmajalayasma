/**
 * Test script untuk debug photo_url update
 * Run: node test-photo-update.js
 */

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://biumippqhqiyccvuxqyi.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpdW1pcHBxaHFpeWNjdnV4cXlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMzMTc4NjQsImV4cCI6MjA3ODg5Mzg2NH0.BExBjCg9RfoSA4Cu8yBgzX1ujS056vF66BUMPngx8Zs';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testPhotoUpdate() {
  console.log('Starting photo_url update test...\n');

  try {
    // 1. Get existing data
    console.log('1. Fetching existing data...');
    const { data: existingData, error: getError } = await supabase
      .from('school_leadership')
      .select('*')
      .single();

    if (getError) {
      console.error('Error fetching data:', getError);
      return;
    }

    console.log('Existing record ID:', existingData.id);
    console.log('Current principal photo_url:', existingData.principal?.photo_url);
    console.log('Current vice_principals[0] photo_url:', existingData.vice_principals?.[0]?.photo_url);

    // 2. Prepare update with new photo_url
    console.log('\n2. Preparing update...');
    const newPhotoUrl = 'https://example.com/new-photo-' + Date.now() + '.jpg';
    
    const updatePayload = {
      principal: {
        name: existingData.principal?.name || '',
        position: existingData.principal?.position || '',
        education: existingData.principal?.education || '',
        email: existingData.principal?.email || '',
        phone: existingData.principal?.phone || '',
        photo_url: newPhotoUrl,
      },
      vice_principals: existingData.vice_principals || [],
      updated_at: new Date().toISOString()
    };

    console.log('Update payload:', JSON.stringify(updatePayload, null, 2));

    // 3. Perform update
    console.log('\n3. Performing update...');
    const { data: updateData, error: updateError } = await supabase
      .from('school_leadership')
      .update(updatePayload)
      .eq('id', existingData.id)
      .select();

    if (updateError) {
      console.error('Update error:', updateError);
      return;
    }

    console.log('Update successful!');
    console.log('Updated data principal photo_url:', updateData?.[0]?.principal?.photo_url);

    // 4. Verify update by fetching again
    console.log('\n4. Verifying update...');
    const { data: verifyData, error: verifyError } = await supabase
      .from('school_leadership')
      .select('*')
      .eq('id', existingData.id)
      .single();

    if (verifyError) {
      console.error('Verify error:', verifyError);
      return;
    }

    console.log('Verified - principal photo_url:', verifyData.principal?.photo_url);
    console.log('\nTest completed successfully!');
    console.log('Photo URL was' + (verifyData.principal?.photo_url === newPhotoUrl ? ' ✓ UPDATED' : ' ✗ NOT UPDATED'));

  } catch (error) {
    console.error('Test error:', error);
  }
}

testPhotoUpdate();
