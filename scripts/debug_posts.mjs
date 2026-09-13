import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function debug() {
  const { data, error } = await supabase.from('blog_posts').select('*');
  if (error) {
    console.error('Error:', error);
    return;
  }
  console.log('Total posts in database:', data.length);
  data.forEach((p, i) => {
    console.log(`\n=== [${i}] ID: ${p.id} | SLUG: ${p.slug} | PUBLICADO: ${p.publicado} ===`);
    console.log('TITULO ES:', p.titulo_es);
    console.log('TITULO EN:', p.titulo_en);
    console.log('TITULO ET:', p.titulo_et);
    console.log('CONTENIDO ES (length: ' + (p.contenido_es || '').length + ')');
    console.log('CONTENIDO EN (length: ' + (p.contenido_en || '').length + ')');
    console.log('CONTENIDO ET (length: ' + (p.contenido_et || '').length + ')');
  });
}

debug();
