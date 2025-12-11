/**
 * Test: Check current leadership data in database
 * Run: node check-leadership.js
 */

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://biumippqhqiyccvuxqyi.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpdW1pcHBxaHFpeWNjdnV4cXlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMzMTc4NjQsImV4cCI6MjA3ODg5Mzg2NH0.BExBjCg9RfoSA4Cu8yBgzX1ujS056vF66BUMPngx8Zs';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkLeadership() {
  console.log('🔍 Checking current leadership data in database...\n');

  try {
    const { data, error } = await supabase
      .from('school_leadership')
      .select('*')
      .single();

    if (error) {
      console.error('❌ Error:', error);
      return;
    }

    console.log('✅ Current Data in Database:\n');
    console.log('Principal:');
    console.log(JSON.stringify(data.principal, null, 2));
    console.log('\nVice Principals:');
    console.log(JSON.stringify(data.vice_principals, null, 2));
    
    console.log('\n📸 Principal Photo URL:', data.principal?.photo_url);
    console.log('✏️ Last Updated:', data.updated_at);

  } catch (error) {
    console.error('❌ Unexpected error:', error);
  }
}

checkLeadership();
