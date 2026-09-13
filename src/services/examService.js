import { supabase } from '../lib/supabase';

const examModules = import.meta.glob('/src/content/examenes/*.json');

export const examService = {
  async getExamByModuleId(moduleId) {
    if (!moduleId) {
      throw new Error('Se requiere un ID de módulo válido.');
    }

    // 1. Intentar cargar desde Supabase usando el modulo_id real
    try {
      const { data: exam, error } = await supabase
        .from('examenes')
        .select(`
          id,
          modulo_id,
          titulo,
          descripcion,
          nivel_mcer,
          duracion_min,
          nota_minima,
          intentos_max,
          contenido,
          examenes_pool (
            id,
            pregunta,
            tipo_pregunta,
            opciones,
            respuesta_correcta,
            explicacion,
            puntos
          )
        `)
        .eq('modulo_id', moduleId)
        .eq('activo', true)
        .maybeSingle();

      if (!error && exam) {
        // Mapear preguntas del pool o del contenido JSONB
        let preguntas = [];
        if (Array.isArray(exam.examenes_pool) && exam.examenes_pool.length > 0) {
          preguntas = exam.examenes_pool.map(p => {
            let tipo = 'opcion_multiple';
            if (p.tipo_pregunta === 'verdadero_falso') tipo = 'verdadero_falso';
            else if (p.tipo_pregunta === 'completar') tipo = 'rellenar_hueco';

            return {
              id: p.id,
              tipo,
              instruccion: p.pregunta,
              pregunta: p.pregunta,
              opciones: Array.isArray(p.opciones) ? p.opciones : [],
              respuesta_correcta: p.respuesta_correcta,
              feedback: p.explicacion
            };
          });
        } else if (Array.isArray(exam.contenido?.preguntas)) {
          preguntas = exam.contenido.preguntas;
        }

        return {
          id_examen: exam.id,
          titulo: exam.titulo,
          descripcion: exam.descripcion,
          nivel: exam.nivel_mcer,
          duracion_min: exam.duracion_min || 15,
          puntuacion_minima_aprobar: exam.nota_minima || 70,
          preguntas
        };
      }
    } catch (err) {
      console.warn(`[examService] Error consultando Supabase para modulo ${moduleId}, usando fallback local:`, err.message);
    }

    // 2. Fallback de contingencia a JSON local si falla la red o Supabase
    try {
      const files = Object.keys(examModules);
      if (files.length > 0) {
        let sum = 0;
        for (let i = 0; i < moduleId.length; i++) {
          sum += moduleId.charCodeAt(i);
        }
        const idx = sum % files.length;
        const importer = examModules[files[idx]];
        if (importer) {
          const mod = await importer();
          return mod.default || mod;
        }
      }
    } catch (fallbackErr) {
      console.error('[examService] Error en fallback de examen:', fallbackErr);
    }

    throw new Error(`Examen no disponible para el módulo ${moduleId}`);
  }
};

export default examService;
