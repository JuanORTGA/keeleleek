import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: Faltan las variables de entorno VITE_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en el archivo .env');
  console.error('Nota: Para migrar datos que superan las políticas RLS, necesitas la llave SERVICE_ROLE.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const leccionesDir = path.join(process.cwd(), 'src', 'content', 'lecciones');

async function migrateLecciones() {
  try {
    console.log('Iniciando migración de lecciones a Supabase...');
    
    // 1. Obtener módulos existentes
    const { data: modulosExistentes, error: modulosError } = await supabase
      .from('modulos')
      .select('id, nombre');
      
    if (modulosError) throw modulosError;
    
    const modulosMap = new Map(modulosExistentes.map(m => [m.nombre, m.id]));
    
    // 2. Leer archivos JSON
    const files = fs.readdirSync(leccionesDir).filter(file => file.endsWith('.json'));
    console.log(`Encontrados ${files.length} archivos JSON para procesar.`);
    
    let creadas = 0;
    let actualizadas = 0;
    
    for (const file of files) {
      const filePath = path.join(leccionesDir, file);
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const leccionData = JSON.parse(fileContent);
      
      const { titulo, modulo: nombreModulo, nivel: nivel_mcer, subtitulo = '' } = leccionData;
      
      // 3. Resolver el ID del módulo
      let modulo_id = modulosMap.get(nombreModulo);
      
      if (!modulo_id) {
        // Crear módulo si no existe
        console.log(`Creando nuevo módulo: "${nombreModulo}"...`);
        let nivelModuloFinal = nivel_mcer || 'A1';
        if (nivelModuloFinal === 'B2-C1 (IT)') nivelModuloFinal = 'PROG';
        if (nivelModuloFinal === 'INTRO') nivelModuloFinal = 'A1';
        
        const { data: nuevoModulo, error: insertModuloError } = await supabase
          .from('modulos')
          .insert({
            nombre: nombreModulo,
            nivel: nivelModuloFinal,
            descripcion: `Módulo generado automáticamente: ${nombreModulo}`,
            activo: true
          })
          .select('id')
          .single();
          
        if (insertModuloError) {
          console.error(`Error creando módulo ${nombreModulo}:`, insertModuloError);
          continue;
        }
        
        modulo_id = nuevoModulo.id;
        modulosMap.set(nombreModulo, modulo_id);
      }
      
      // 4. Buscar si la lección ya existe por titulo y modulo_id
      const { data: leccionesExistentes, error: searchError } = await supabase
        .from('lecciones')
        .select('id')
        .eq('titulo', titulo)
        .eq('modulo_id', modulo_id)
        .limit(1);
        
      if (searchError) {
        console.error(`Error buscando lección ${titulo}:`, searchError);
        continue;
      }
      
      const leccionIdExistente = leccionesExistentes && leccionesExistentes.length > 0 ? leccionesExistentes[0].id : null;
      
      let nivelFinal = nivel_mcer || 'A1';
      if (nivelFinal === 'B2-C1 (IT)') {
        nivelFinal = 'PROG';
      }
      if (nivelFinal === 'INTRO') {
        nivelFinal = 'A1';
      }
      
      const payload = {
        modulo_id,
        titulo,
        subtitulo: subtitulo || leccionData.id_leccion, // usar el id_leccion como subtitulo temporal si no hay
        nivel_mcer: nivelFinal,
        contenido: leccionData,
        publicada: true
      };
      
      if (leccionIdExistente) {
        // Update
        const { error: updateError } = await supabase
          .from('lecciones')
          .update(payload)
          .eq('id', leccionIdExistente);
          
        if (updateError) {
          console.error(`Error actualizando lección ${titulo}:`, updateError);
        } else {
          actualizadas++;
          console.log(`[Actualizada] ${titulo}`);
        }
      } else {
        // Insert
        const { error: insertError } = await supabase
          .from('lecciones')
          .insert(payload);
          
        if (insertError) {
          console.error(`Error insertando lección ${titulo}:`, insertError);
        } else {
          creadas++;
          console.log(`[Creada] ${titulo}`);
        }
      }
    }
    
    console.log(`\nMigración finalizada con éxito.`);
    console.log(`Lecciones creadas: ${creadas}`);
    console.log(`Lecciones actualizadas: ${actualizadas}`);
    
  } catch (error) {
    console.error('Error general durante la migración:', error);
  }
}

migrateLecciones();
