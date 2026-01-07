const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://gxetscrplentoanazyho.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4ZXRzY3JwbGVudG9hbmF6eWhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1MDkzODgsImV4cCI6MjA4MzA4NTM4OH0.-aRfGYO8Ikb8aVmIiuTe_BrN2dRMU6ZOJhAHdTBD_0I';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkData() {
    const { data, error } = await supabase
        .from('problems')
        .select('id, type, options')
        .limit(10);

    if (error) {
        console.error('Error:', error);
        return;
    }

    console.log('Fetched Data:');
    data.forEach(item => {
        console.log(`ID: ${item.id}`);
        console.log(`Type: ${item.type}`);
        console.log(`Options (${typeof item.options}):`, item.options);
        console.log('---');
    });
}

checkData();
