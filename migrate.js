import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function migrate() {
  console.log('🚀 Iniciando migración masiva dinámica...');
  
  const leccionesDir = path.join(__dirname, 'src', 'content', 'lecciones');
  const files = fs.readdirSync(leccionesDir).filter(f => f.endsWith('.json'));
  
  const modulesMapDef = new Map();
  const lessonsData = [];
  
  for (const file of files) {
    const fileContent = fs.readFileSync(path.join(leccionesDir, file), 'utf-8');
    const lessonData = JSON.parse(fileContent);
    
    let parsedNivel = lessonData.nivel === 'INTRO' ? 'A1' : (lessonData.nivel || 'A1');
    if (!['A1','A2','B1','B2','C1','PROG'].includes(parsedNivel)) {
      parsedNivel = 'A1';
    }
    
    if (!modulesMapDef.has(lessonData.modulo)) {
      modulesMapDef.set(lessonData.modulo, parsedNivel);
    }
    lessonsData.push(lessonData);
  }
  
  const uniqueModules = Array.from(modulesMapDef.entries());
  console.log(`📦 Se encontraron ${uniqueModules.length} módulos únicos en los JSON.`);
  
  const moduleUuidMap = {}; 
  
  // 2. Crear los módulos en Supabase
  for (let i = 0; i < uniqueModules.length; i++) {
    const [modName, modNivel] = uniqueModules[i];
    
    // Buscar si ya existe para no duplicar
    const { data: existing } = await supabase
      .from('modulos')
      .select('id')
      .eq('nombre', modName)
      .maybeSingle();
      
    if (existing) {
      moduleUuidMap[modName] = existing.id;
    } else {
      const { data, error } = await supabase
        .from('modulos')
        .insert({
          nombre: modName,
          descripcion: 'Módulo autogenerado',
          nivel: modNivel, 
          orden: i + 1,
          activo: true
        })
        .select('id')
        .single();
        
      if (error) {
        console.error(`Error insertando módulo ${modName}:`, error.message);
      } else {
        moduleUuidMap[modName] = data.id;
      }
    }
  }
  
  // 3. Insertar Lecciones
  console.log(`📚 Insertando ${lessonsData.length} lecciones...`);
  let successCount = 0;
  
  for (let i = 0; i < lessonsData.length; i++) {
    const lessonData = lessonsData[i];
    const moduloUuid = moduleUuidMap[lessonData.modulo];
    
    if (!moduloUuid) continue;
    
    const contenidoJsonb = {
        tipo: "leccion_migrada",
        explicacion: lessonData.explicacion,
        vocabulario: lessonData.vocabulario,
        dialogos: lessonData.dialogos,
        ejercicios: lessonData.ejercicios,
        pronunciacion_especial: lessonData.pronunciacion_especial,
        referencias: lessonData.referencias
    };
    
    let parsedNivel = lessonData.nivel === 'INTRO' ? 'A1' : (lessonData.nivel || 'A1');
    if (!['A1','A2','B1','B2','C1','PROG'].includes(parsedNivel)) {
      parsedNivel = 'A1';
    }
    
    // Si la tabla no tiene constraint unique en subtitulo, intentaremos el insert normal primero.
    // Pero si queremos ser idempotentes, primero buscamos:
    const { data: existingLesson } = await supabase
        .from('lecciones')
        .select('id')
        .eq('subtitulo', lessonData.id_leccion) // Estamos usando subtitulo como ID original de json
        .maybeSingle();
        
    if (existingLesson) {
        // Update
        const { error: updErr } = await supabase
            .from('lecciones')
            .update({
                modulo_id: moduloUuid,
                titulo: lessonData.titulo,
                nivel_mcer: parsedNivel,
                contenido: contenidoJsonb,
                objetivos: lessonData.objetivos || []
            })
            .eq('id', existingLesson.id);
            
        if (updErr) console.error(`❌ Error actualizando ${lessonData.id_leccion}:`, updErr.message);
        else successCount++;
    } else {
        // Insert
        const { error: insErr } = await supabase
            .from('lecciones')
            .insert({
                modulo_id: moduloUuid,
                titulo: lessonData.titulo,
                subtitulo: lessonData.id_leccion,
                nivel_mcer: parsedNivel,
                duracion_min: 15,
                contenido: contenidoJsonb,
                orden: i + 1,
                publicada: true,
                objetivos: lessonData.objetivos || []
            });
            
        if (insErr) console.error(`❌ Error insertando ${lessonData.id_leccion}:`, insErr.message);
        else successCount++;
    }
    
    if (successCount > 0 && successCount % 20 === 0) {
      console.log(`✅ ${successCount}/${lessonsData.length} lecciones subidas...`);
    }
  }
  
  console.log(`\n🎉 ¡Migración completada! Se subieron exitosamente ${successCount} lecciones a Supabase.`);
}

migrate().catch(console.error);
