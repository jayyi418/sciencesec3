const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://gxetscrplentoanazyho.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4ZXRzY3JwbGVudG9hbmF6eWhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1MDkzODgsImV4cCI6MjA4MzA4NTM4OH0.-aRfGYO8Ikb8aVmIiuTe_BrN2dRMU6ZOJhAHdTBD_0I';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSpecificKey() {
    const { data, error } = await supabase
        .from('problems')
        .select('*')
        .limit(1);

    if (error) {
        console.error('Error:', error);
        return;
    }

    if (data && data.length > 0) {
        const row = data[0];
        console.log('Keys:', Object.keys(row));
        console.log("Value of 'options':", row['options']);
        console.log("Value of 'options (JSON)':", row['options (JSON)']);
    }
}

checkSpecificKey();
