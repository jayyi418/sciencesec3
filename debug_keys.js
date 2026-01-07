const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://gxetscrplentoanazyho.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4ZXRzY3JwbGVudG9hbmF6eWhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1MDkzODgsImV4cCI6MjA4MzA4NTM4OH0.-aRfGYO8Ikb8aVmIiuTe_BrN2dRMU6ZOJhAHdTBD_0I';

const supabase = createClient(supabaseUrl, supabaseKey);

async function debugKeys() {
    const { data, error } = await supabase
        .from('problems')
        .select('*')
        .limit(1);

    if (error) {
        console.error('Error:', error);
        return;
    }

    if (data && data.length > 0) {
        const keys = Object.keys(data[0]);
        console.log('Keys found:', JSON.stringify(keys));
        console.log('First row options value:', JSON.stringify(data[0].options));
        console.log('First row "options" value (bracket notation):', JSON.stringify(data[0]['options']));
    } else {
        console.log('No data found');
    }
}

debugKeys();
