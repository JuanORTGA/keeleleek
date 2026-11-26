import { supabase } from '../lib/supabase.js';

// Dynamic lazy import map of local JSON lessons (cargadas bajo demanda, no empaquetadas en el bundle inicial)
const lessonModules = import.meta.glob('../content/lecciones/*.json');

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const KEY_LABELS = {
  letra: 'Letra',
  ipa: 'Pronunciación (IPA)',
  ejemplo: 'Ejemplo',
  estonio: 'Estonio',
  espanol: 'Español',
  nota: 'Nota',
  caso: 'Caso',
  singular: 'Singular',
  plural: 'Plural'
};

// Normalizes any lesson data from Supabase or local JSON into a robust, standard format
export function normalizeLesson(leccion) {
  if (!leccion) return null;

  const contenido = typeof leccion.contenido === 'object' && leccion.contenido !== null
    ? leccion.contenido
    : {};

  const secciones = Array.isArray(contenido.secciones)
    ? contenido.secciones
    : (Array.isArray(leccion.secciones) ? leccion.secciones : []);

  // 1. Synthesize or normalize explicacion (supports both secciones and AdminLessonEditor contenido.teoria)
  let explicacion = contenido.explicacion || leccion.explicacion || null;
  if (!explicacion) {
    const textParts = [];
    const tablas = [];

    if (contenido.teoria) {
      if (contenido.teoria.introduccion) textParts.push(`### Introducción\n\n${contenido.teoria.introduccion}`);
      if (contenido.teoria.reglas) textParts.push(`### Reglas Gramaticales\n\n${contenido.teoria.reglas}`);
      if (contenido.teoria.cultura) textParts.push(`> **Cultura Estonia:** ${contenido.teoria.cultura}`);
    }

    secciones.forEach(sec => {
      if (sec.tipo === 'introduccion' || sec.tipo === 'texto') {
        if (sec.titulo) textParts.push(`### ${sec.titulo}\n\n`);
        if (sec.texto) textParts.push(sec.texto);
      } else if (sec.tipo === 'nota') {
        if (sec.texto) textParts.push(`> **Nota:** ${sec.texto}`);
      } else if (sec.tipo === 'tabla') {
        tablas.push(sec);
      }
    });

    explicacion = {
      texto: textParts.join('\n\n') || leccion.descripcion || '',
      tablas
    };
  } else if (contenido.teoria && (contenido.teoria.introduccion || contenido.teoria.reglas || contenido.teoria.cultura)) {
    const adminTextParts = [];
    if (contenido.teoria.introduccion) adminTextParts.push(`### Introducción\n\n${contenido.teoria.introduccion}`);
    if (contenido.teoria.reglas) adminTextParts.push(`### Reglas Gramaticales\n\n${contenido.teoria.reglas}`);
    if (contenido.teoria.cultura) adminTextParts.push(`> **Cultura Estonia:** ${contenido.teoria.cultura}`);
    explicacion = {
      ...explicacion,
      texto: adminTextParts.join('\n\n') || explicacion.texto || ''
    };
  }

  // Ensure tablas is an array and each table has normalized encabezados & filas
  const rawTablas = Array.isArray(explicacion.tablas) ? explicacion.tablas : [];
  const normalizedTablas = rawTablas.map(tbl => {
    if (tbl.encabezados && Array.isArray(tbl.filas) && (tbl.filas.length === 0 || Array.isArray(tbl.filas[0]))) {
      return tbl;
    }
    if (Array.isArray(tbl.filas) && tbl.filas.length > 0 && typeof tbl.filas[0] === 'object' && !Array.isArray(tbl.filas[0])) {
      const rawKeys = Object.keys(tbl.filas[0]);
      const preferredOrder = ['letra', 'ipa', 'estonio', 'espanol', 'ejemplo', 'nota'];
      const keys = [
        ...preferredOrder.filter(k => rawKeys.includes(k)),
        ...rawKeys.filter(k => !preferredOrder.includes(k))
      ];

      const encabezados = keys.map(k => KEY_LABELS[k] || (k.charAt(0).toUpperCase() + k.slice(1)));
      const filas = tbl.filas.map(row => keys.map(k => row[k] ?? ''));
      return {
        titulo: tbl.titulo || 'Tabla',
        encabezados,
        filas
      };
    }
    return {
      titulo: tbl.titulo || 'Tabla',
      encabezados: tbl.encabezados || [],
      filas: tbl.filas || []
    };
  });
  explicacion.tablas = normalizedTablas;

  // 2. Vocabulary (supports contenido.vocabulario, secciones, and AdminLessonEditor contenido.ejemplos)
  let vocabulario = contenido.vocabulario || leccion.vocabulario || [];
  if ((!vocabulario || vocabulario.length === 0) && Array.isArray(contenido.ejemplos) && contenido.ejemplos.length > 0) {
    vocabulario = contenido.ejemplos;
  }
  if ((!vocabulario || vocabulario.length === 0) && secciones.length > 0) {
    const vocabSec = secciones.find(s => s.tipo === 'vocabulario');
    if (vocabSec && Array.isArray(vocabSec.palabras)) {
      vocabulario = vocabSec.palabras;
    }
  }

  const normalizedVocab = (vocabulario || []).map(v => ({
    palabra: v.palabra || v.estonio || '',
    traduccion: v.traduccion || v.espanol || '',
    pronunciacion_ipa: v.pronunciacion_ipa || v.ipa || '',
    tipo: v.tipo || v.categoria || 'palabra',
    casos_relevantes: v.casos_relevantes || {},
    frase_ejemplo: v.frase_ejemplo || v.ejemplo || '',
    traduccion_ejemplo: v.traduccion_ejemplo || v.ejemplo_espanol || ''
  }));

  // 3. Dialogues (supports both nested { lineas } and flat AdminLessonEditor contenido.dialogo array)
  let dialogos = contenido.dialogos || leccion.dialogos || [];
  if ((!dialogos || dialogos.length === 0) && Array.isArray(contenido.dialogo) && contenido.dialogo.length > 0) {
    dialogos = [{
      contexto: 'Diálogo de la Lección',
      lineas: contenido.dialogo.map(d => ({
        hablante: d.personaje || d.hablante || 'Hablante',
        texto_et: d.estonio || d.texto_et || '',
        texto_es: d.espanol || d.texto_es || '',
        nota: d.nota || ''
      }))
    }];
  }
  if ((!dialogos || dialogos.length === 0) && secciones.length > 0) {
    const diagSec = secciones.find(s => s.tipo === 'dialogo' || s.tipo === 'dialogos');
    if (diagSec && Array.isArray(diagSec.dialogos || diagSec.conversacion)) {
      dialogos = diagSec.dialogos || diagSec.conversacion;
    }
  }

  // 4. Exercises
  let ejercicios = contenido.ejercicios || leccion.ejercicios || [];
  if ((!ejercicios || ejercicios.length === 0) && secciones.length > 0) {
    const ejSec = secciones.find(s => s.tipo === 'ejercicios');
    if (ejSec && Array.isArray(ejSec.ejercicios || ejSec.preguntas)) {
      ejercicios = ejSec.ejercicios || ejSec.preguntas;
    }
  }

  // 5. Cadena Pedagógica Acumulativa (Ingredientes Anteriores y Próximo Ingrediente)
  const ingrediente_anterior = leccion.ingrediente_anterior || contenido.ingrediente_anterior || null;
  const siguiente_ingrediente = leccion.siguiente_ingrediente || contenido.siguiente_ingrediente || null;

  // 6. Tarea Estructurada para el Cuaderno (Töövihik / Hoja de Trabajo)
  let tarea_cuaderno = leccion.tarea_cuaderno || contenido.tarea_cuaderno || null;
  if (!tarea_cuaderno && explicacion?.texto && explicacion.texto.includes('### Ejercicios para el Cuaderno')) {
    const parts = explicacion.texto.split('### Ejercicios para el Cuaderno');
    if (parts[1]) {
      tarea_cuaderno = {
        titulo: 'Tarea Práctica para tu Cuaderno',
        instrucciones: 'Escribe estos ejercicios a mano en tu cuaderno o libreta para afianzar la memoria ortográfica y muscular.',
        contenido_md: parts[1].trim()
      };
    }
  }

  return {
    id: leccion.id,
    id_leccion: leccion.subtitulo || leccion.id,
    titulo: leccion.titulo || 'Lección',
    subtitulo: leccion.subtitulo || '',
    descripcion: leccion.descripcion || '',
    modulo: leccion.modulos?.nombre || leccion.modulo || 'General',
    nivel: leccion.nivel_mcer || leccion.modulos?.nivel || leccion.nivel || 'A1',
    imagen_portada: leccion.imagen_portada || (Array.isArray(contenido.imagenes) && contenido.imagenes[0]?.url) || null,
    imagenes: Array.isArray(contenido.imagenes) ? contenido.imagenes : [],
    secciones,
    explicacion,
    vocabulario: normalizedVocab,
    dialogos,
    ejercicios,
    pronunciacion_especial: contenido.pronunciacion_especial || leccion.pronunciacion_especial || null,
    referencias: contenido.referencias || leccion.referencias || null,
    objetivos: leccion.objetivos || contenido.objetivos || [],
    ingrediente_anterior,
    siguiente_ingrediente,
    tarea_cuaderno
  };
}

export const lessonService = {
  // Lists all modules structure from Supabase
  async getModulesStructure() {
    try {
      // !inner aplica un INNER JOIN estricto en PostgREST: solo devuelve módulos que contienen
      // al menos una lección con publicada = true, impidiendo módulos vacíos en la vista del estudiante.
      const { data: modulos, error: modError } = await supabase
        .from('modulos')
        .select(`
          *,
          lecciones!inner (
            id,
            titulo,
            subtitulo,
            nivel_mcer,
            orden,
            publicada
          )
        `)
        .eq('activo', true)
        .eq('lecciones.publicada', true)
        .order('orden', { ascending: true })
        .order('orden', { referencedTable: 'lecciones', ascending: true });

      if (!modError && modulos && modulos.length > 0) {
        return modulos.map(mod => ({
          id: mod.id,
          nivel: mod.nivel,
          nombre: mod.nombre,
          descripcion: mod.descripcion || '',
          imagen_url: mod.imagen_url || mod.bgImage || '',
          bgImage: mod.imagen_url || mod.bgImage || '',
          color: mod.color || '',
          orden: mod.orden,
          activo: mod.activo !== false,
          lessons: (mod.lecciones || []).map(l => ({
            id: l.id,
            subtitulo: l.subtitulo,
            title: l.titulo
          }))
        }));
      }
      return [];
    } catch (err) {
      console.error('Error al consultar módulos desde Supabase:', err.message);
      throw err;
    }
  },

  // Fetches a single lesson by its UUID or subtitulo (e.g. 'A1_01', 'L001', 'PROG_01')
  async getLessonById(id) {
    if (!id) throw new Error('Se requiere un identificador de lección válido.');

    // 1. Consulta a Supabase
    try {
      let query = supabase
        .from('lecciones')
        .select('*, modulos(nombre, nivel)');

      if (UUID_REGEX.test(id)) {
        query = query.eq('id', id);
      } else {
        query = query.eq('subtitulo', id);
      }

      const { data: leccion, error } = await query.maybeSingle();

      if (!error && leccion) {
        try {
          const { data: ejExtra } = await supabase
            .from('ejercicios_cuaderno')
            .select('*')
            .eq('leccion_id', leccion.id)
            .order('created_at', { ascending: true });
          if (ejExtra && ejExtra.length > 0) {
            leccion.ejercicios = [
              ...(Array.isArray(leccion.ejercicios) ? leccion.ejercicios : []),
              ...ejExtra
            ];
          }
        } catch { }
        return normalizeLesson(leccion);
      }
    } catch (err) {
      console.warn(`Supabase lesson fetch for ${id}, trying local JSON:`, err.message);
    }

    // 2. Fallback a JSON local para soporte offline
    const matchingKey = Object.keys(lessonModules).find(key => {
      const filename = key.split('/').pop().replace('.json', '');
      return filename.toLowerCase() === String(id).toLowerCase();
    });

    if (matchingKey) {
      const raw = await lessonModules[matchingKey]();
      const leccionData = raw.default || raw;
      return normalizeLesson({
        id,
        id_leccion: leccionData.id_leccion || id,
        ...leccionData
      });
    }

    throw new Error(`No se encontró la lección ${id}`);
  }
};

export default lessonService;
