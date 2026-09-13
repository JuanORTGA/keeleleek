import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function printPost() {
  const { data } = await supabase.from('blog_posts').select('*').eq('slug', 'tehnoloogia-eestis').single();
  if (data) {
    console.log('=== FULL CONTENIDO ES ===');
    console.log(data.contenido_es);
  }
}

printPost();
