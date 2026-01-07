const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://gxetscrplentoanazyho.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4ZXRzY3JwbGVudG9hbmF6eWhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1MDkzODgsImV4cCI6MjA4MzA4NTM4OH0.-aRfGYO8Ikb8aVmIiuTe_BrN2dRMU6ZOJhAHdTBD_0I';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkColumns() {
    const { data, error } = await supabase
        .from('problems')
        .select('*')
        .limit(1);

    if (error) {
        console.error('Error:', error);
        return;
    }

    if (data && data.length > 0) {
        console.log('Available columns:', Object.keys(data[0]));
    } else {
        console.log('No data found in problems table.');
    }
}

checkColumns();
