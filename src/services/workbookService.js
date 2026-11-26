import { supabase } from '../lib/supabase';
import { WORKBOOKS_CATALOG } from '../data/workbookData';

const WORKBOOK_PROGRESS_KEY = 'keeleleek_workbook_progress_';
const WORKBOOKS_STORAGE_KEY = 'keeleleek_custom_workbooks_v1';

export const workbookService = {
  // Obtiene catálogo local hidratado con almacenamiento local
  getLocalCatalog() {
    try {
      const saved = localStorage.getItem(WORKBOOKS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Error leyendo workbooks de localStorage:', e);
    }
    return WORKBOOKS_CATALOG;
  },

  saveLocalCatalog(catalog) {
    try {
      localStorage.setItem(WORKBOOKS_STORAGE_KEY, JSON.stringify(catalog));
      window.dispatchEvent(new Event('storage'));
    } catch (e) {
      console.warn('Error guardando workbooks en localStorage:', e);
    }
  },

  // Lista todos los cuadernos disponibles (con filtro opcional de nivel o categoría)
  async getWorkbooks(level = null, category = null) {
    try {
      let query = supabase
        .from('cuadernos_gramatica')
        .select('*')
        .order('orden', { ascending: true });

      if (level) {
        query = query.eq('nivel', level);
      }
      if (category) {
        query = query.eq('categoria', category);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (err) {
      console.warn('Supabase getWorkbooks fallback:', err.message);
    }

    // Fallback a catálogo canónico local con persistencia
    let filtered = [...this.getLocalCatalog()];
    if (level) {
      filtered = filtered.filter(wb => wb.nivel === level);
    }
    if (category) {
      filtered = filtered.filter(wb => wb.categoria === category);
    }
    return filtered;
  },

  // Obtiene un cuaderno completo con sus secciones y ejercicios
  async getWorkbookById(workbookId) {
    if (!workbookId) return null;

    try {
      // 1. Intentar cargar el cuaderno desde Supabase
      const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(workbookId);
      let query = supabase.from('cuadernos_gramatica').select('*');
      if (isUUID) {
        query = query.or(`id.eq.${workbookId},slug.eq.${workbookId}`);
      } else {
        query = query.eq('slug', workbookId);
      }

      const { data: wbData, error: wbError } = await query.maybeSingle();

      if (!wbError && wbData) {
        // Cargar secciones
        const { data: secData } = await supabase
          .from('secciones_cuaderno')
          .select('*')
          .eq('cuaderno_id', wbData.id)
          .order('orden', { ascending: true });

        // Cargar ejercicios
        const { data: exData } = await supabase
          .from('items_ejercicios_cuaderno')
          .select('*')
          .eq('cuaderno_id', wbData.id)
          .order('orden', { ascending: true });

        // Anidar ejercicios dentro de cada sección
        const secciones = (secData || []).map(sec => ({
          ...sec,
          ejercicios: (exData || []).filter(ex => ex.seccion_id === sec.id)
        }));

        return {
          ...wbData,
          secciones: secciones.length > 0 ? secciones : [
            {
              id: 'sec-default',
              titulo: 'Ejercicios',
              instrucciones: 'Completa los siguientes ejercicios.',
              ejercicios: exData || []
            }
          ]
        };
      }
    } catch (err) {
      console.warn(`Supabase getWorkbookById(${workbookId}) fallback:`, err.message);
    }

    // Fallback local por id o por slug usando el catálogo persistente
    const catalog = this.getLocalCatalog();
    return (
      catalog.find(wb => wb.id === workbookId || wb.slug === workbookId) ||
      catalog[0] ||
      null
    );
  },

  // Obtiene el progreso guardado de un usuario en un cuaderno (en Supabase y fallback localStorage)
  async getUserProgress(userId, workbookId) {
    if (!workbookId) return { answers: {}, completed: false, score: 0 };

    // 1. Intentar cargar desde Supabase si hay usuario autenticado
    if (userId) {
      try {
        const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(workbookId);
        let resolvedWbId = workbookId;
        if (!isUUID) {
          const matched = WORKBOOKS_CATALOG.find(w => w.slug === workbookId);
          if (matched) resolvedWbId = matched.id;
        }

        const isUserUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId);
        const isFinalWbUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(resolvedWbId);

        if (isUserUUID && isFinalWbUUID) {
          const { data, error } = await supabase
            .from('progreso_cuaderno_usuario')
            .select('*')
            .eq('user_id', userId)
            .eq('cuaderno_id', resolvedWbId);

          if (!error && data && data.length > 0) {
            const answers = {};
            let correctCount = 0;
            data.forEach(item => {
              answers[item.ejercicio_id] = {
                answer: item.respuesta_usuario,
                isCorrect: item.es_correcto,
                hintsUsed: item.pistas_vistas,
                attempts: item.intentos,
                updatedAt: item.completado_at
              };
              if (item.es_correcto) correctCount++;
            });

            return {
              answers,
              completed: correctCount > 0 && correctCount === data.length,
              score: correctCount * 10
            };
          }
        }
      } catch (err) {
        console.warn('Supabase getUserProgress fallback:', err.message);
      }
    }

    return { answers: {}, completed: false, score: 0 };
  },

  // Guarda la respuesta del alumno a un ejercicio del cuaderno exclusivamente en Supabase
  async saveUserAnswer(userId, workbookId, exerciseId, answer, isCorrect, hintsUsed = false) {
    if (!userId || userId === 'demo-user-123') {
      throw new Error('Debes estar autenticado para guardar progreso.');
    }

    let resolvedWbId = workbookId;
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(workbookId);
    if (!isUUID) {
      const matched = WORKBOOKS_CATALOG.find(w => w.slug === workbookId);
      if (matched) resolvedWbId = matched.id;
    }

    const { data, error } = await supabase
      .from('progreso_cuaderno_usuario')
      .upsert(
        {
          user_id: userId,
          cuaderno_id: resolvedWbId,
          ejercicio_id: exerciseId,
          respuesta_usuario: answer,
          es_correcto: isCorrect,
          pistas_vistas: hintsUsed,
          intentos: 1,
          completado_at: new Date().toISOString()
        },
        { onConflict: 'user_id,ejercicio_id' }
      )
      .select();

    if (error) {
      console.error('Error guardando progreso de cuaderno en Supabase:', error.message);
      throw error;
    }

    return {
      exerciseId,
      answer,
      isCorrect,
      hintsUsed,
      updatedAt: new Date().toISOString()
    };
  },

  // Reiniciar progreso de un cuaderno
  async resetWorkbookProgress(userId, workbookId) {
    if (!userId) return { answers: {}, completed: false, score: 0 };

    if (isSupabaseConfigured && supabase && workbookId) {
      try {
        await supabase
          .from('progreso_cuaderno_usuario')
          .delete()
          .eq('user_id', userId)
          .eq('cuaderno_id', workbookId);
      } catch (err) {
        console.warn('Supabase resetWorkbookProgress error:', err.message);
      }
    }

    return { answers: {}, completed: false, score: 0 };
  },

  // ══════════════════════════════════════════════════════
  // MÉTODOS DE ADMINISTRACIÓN (CRUD PARA EL CONTENT STUDIO)
  // ══════════════════════════════════════════════════════

  // Crear Cuaderno
  async createWorkbook(data) {
    try {
      const { data: created, error } = await supabase
        .from('cuadernos_gramatica')
        .insert([{
          slug: data.slug || `cuaderno-${Date.now()}`,
          titulo: data.titulo,
          subtitulo: data.subtitulo || null,
          nivel: data.nivel || 'A1',
          categoria: data.categoria || 'casos',
          tiempo_estimado_min: parseInt(data.tiempo_estimado_min, 10) || 25,
          descripcion: data.descripcion || '',
          icono: data.icono || 'BookOpen',
          color: data.color || '#0072CE',
          orden: parseInt(data.orden, 10) || 0,
          publicado: data.publicado !== false,
          tags: data.tags || []
        }])
        .select()
        .single();

      if (!error && created) {
        return { success: true, data: created };
      }
      throw error || new Error('No se pudo crear en Supabase');
    } catch (err) {
      console.warn('createWorkbook fallback offline:', err.message);
      const catalog = this.getLocalCatalog();
      const newWb = {
        id: `local-wb-${Date.now()}`,
        slug: data.slug || `cuaderno-${Date.now()}`,
        titulo: data.titulo,
        subtitulo: data.subtitulo || '',
        nivel: data.nivel || 'A1',
        categoria: data.categoria || 'casos',
        tiempo_estimado: parseInt(data.tiempo_estimado_min, 10) || 25,
        descripcion: data.descripcion || '',
        icono: data.icono || 'BookOpen',
        color: data.color || '#0072CE',
        tags: data.tags || [],
        lectura_teorica: data.lectura_teorica || {
          titulo_lectura: '',
          texto_estonio: '',
          traduccion_espanol: '',
          notas_gramaticales: []
        },
        secciones: []
      };
      catalog.push(newWb);
      this.saveLocalCatalog(catalog);
      return { success: true, data: newWb, isOffline: true };
    }
  },

  // Actualizar Cuaderno
  async updateWorkbook(id, updates) {
    try {
      const payload = { ...updates, updated_at: new Date().toISOString() };
      delete payload.secciones; // No actualizar relación anidada directamente

      const { data, error } = await supabase
        .from('cuadernos_gramatica')
        .update(payload)
        .eq('id', id)
        .select()
        .single();

      if (!error && data) {
        return { success: true, data };
      }
      throw error || new Error('Error al actualizar en Supabase');
    } catch (err) {
      console.warn('updateWorkbook fallback offline:', err.message);
      const catalog = this.getLocalCatalog();
      const idx = catalog.findIndex(w => w.id === id || w.slug === id);
      if (idx !== -1) {
        catalog[idx] = { 
          ...catalog[idx], 
          ...updates,
          lectura_teorica: updates.lectura_teorica || catalog[idx].lectura_teorica
        };
        this.saveLocalCatalog(catalog);
        return { success: true, data: catalog[idx], isOffline: true };
      }
      return { success: false, error: err.message };
    }
  },

  // Eliminar Cuaderno
  async deleteWorkbook(id) {
    try {
      const { error } = await supabase
        .from('cuadernos_gramatica')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true };
    } catch (err) {
      console.warn('deleteWorkbook fallback offline:', err.message);
      const catalog = this.getLocalCatalog().filter(w => w.id !== id && w.slug !== id);
      this.saveLocalCatalog(catalog);
      return { success: true, isOffline: true };
    }
  },

  // Crear Sección
  async createSection(data) {
    try {
      const { data: created, error } = await supabase
        .from('secciones_cuaderno')
        .insert([{
          cuaderno_id: data.cuaderno_id,
          slug: data.slug || `sec-${Date.now()}`,
          titulo: data.titulo,
          instrucciones: data.instrucciones || '',
          orden: parseInt(data.orden, 10) || 0
        }])
        .select()
        .single();

      if (!error && created) {
        return { success: true, data: created };
      }
      throw error;
    } catch (err) {
      console.warn('createSection fallback offline:', err.message);
      const newSec = {
        id: `local-sec-${Date.now()}`,
        slug: data.slug || `sec-${Date.now()}`,
        titulo: data.titulo,
        instrucciones: data.instrucciones,
        orden: parseInt(data.orden, 10) || 0,
        ejercicios: []
      };
      const wb = WORKBOOKS_CATALOG.find(w => w.id === data.cuaderno_id);
      if (wb) {
        wb.secciones = wb.secciones || [];
        wb.secciones.push(newSec);
      }
      return { success: true, data: newSec, isOffline: true };
    }
  },

  // Actualizar Sección
  async updateSection(id, updates) {
    try {
      const { data, error } = await supabase
        .from('secciones_cuaderno')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (!error && data) return { success: true, data };
      throw error;
    } catch (err) {
      console.warn('updateSection fallback offline:', err.message);
      for (const wb of WORKBOOKS_CATALOG) {
        const sec = (wb.secciones || []).find(s => s.id === id);
        if (sec) {
          Object.assign(sec, updates);
          return { success: true, data: sec, isOffline: true };
        }
      }
      return { success: false, error: err.message };
    }
  },

  // Eliminar Sección
  async deleteSection(id) {
    try {
      const { error } = await supabase
        .from('secciones_cuaderno')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true };
    } catch (err) {
      console.warn('deleteSection fallback offline:', err.message);
      for (const wb of WORKBOOKS_CATALOG) {
        if (wb.secciones) {
          const idx = wb.secciones.findIndex(s => s.id === id);
          if (idx !== -1) {
            wb.secciones.splice(idx, 1);
            return { success: true, isOffline: true };
          }
        }
      }
      return { success: false, error: err.message };
    }
  },

  // Crear Ejercicio
  async createExercise(data) {
    try {
      const { data: created, error } = await supabase
        .from('items_ejercicios_cuaderno')
        .insert([{
          cuaderno_id: data.cuaderno_id,
          seccion_id: data.seccion_id || null,
          tipo: data.tipo || 'completar',
          instruccion: data.instruccion,
          palabra_base: data.palabra_base || null,
          contexto_oracion: data.contexto_oracion || null,
          respuesta_correcta: data.respuesta_correcta,
          respuestas_aceptables: Array.isArray(data.respuestas_aceptables) 
            ? data.respuestas_aceptables 
            : (data.respuestas_aceptables || '').split(',').map(s => s.trim()).filter(Boolean),
          pista: data.pista || null,
          explicacion: data.explicacion || null,
          opciones: data.opciones || [],
          orden: parseInt(data.orden, 10) || 0,
          puntos_xp: parseInt(data.puntos_xp, 10) || 10
        }])
        .select()
        .single();

      if (!error && created) return { success: true, data: created };
      throw error;
    } catch (err) {
      console.warn('createExercise fallback offline:', err.message);
      const newEx = {
        id: `local-ex-${Date.now()}`,
        tipo: data.tipo || 'completar',
        instruccion: data.instruccion,
        palabra_base: data.palabra_base,
        contexto_oracion: data.contexto_oracion,
        respuesta_correcta: data.respuesta_correcta,
        respuestas_aceptables: Array.isArray(data.respuestas_aceptables)
          ? data.respuestas_aceptables
          : (data.respuestas_aceptables || '').split(',').map(s => s.trim()).filter(Boolean),
        pista: data.pista,
        explicacion: data.explicacion,
        opciones: data.opciones || [],
        puntos_xp: parseInt(data.puntos_xp, 10) || 10
      };

      const wb = WORKBOOKS_CATALOG.find(w => w.id === data.cuaderno_id);
      if (wb && wb.secciones) {
        const sec = wb.secciones.find(s => s.id === data.seccion_id) || wb.secciones[0];
        if (sec) {
          sec.ejercicios = sec.ejercicios || [];
          sec.ejercicios.push(newEx);
        }
      }
      return { success: true, data: newEx, isOffline: true };
    }
  },

  // Actualizar Ejercicio
  async updateExercise(id, updates) {
    try {
      const payload = { ...updates, updated_at: new Date().toISOString() };
      if (typeof payload.respuestas_aceptables === 'string') {
        payload.respuestas_aceptables = payload.respuestas_aceptables
          .split(',')
          .map(s => s.trim())
          .filter(Boolean);
      }

      const { data, error } = await supabase
        .from('items_ejercicios_cuaderno')
        .update(payload)
        .eq('id', id)
        .select()
        .single();

      if (!error && data) return { success: true, data };
      throw error;
    } catch (err) {
      console.warn('updateExercise fallback offline:', err.message);
      for (const wb of WORKBOOKS_CATALOG) {
        for (const sec of (wb.secciones || [])) {
          const ex = (sec.ejercicios || []).find(e => e.id === id);
          if (ex) {
            Object.assign(ex, updates);
            return { success: true, data: ex, isOffline: true };
          }
        }
      }
      return { success: false, error: err.message };
    }
  },

  // Eliminar Ejercicio
  async deleteExercise(id) {
    try {
      const { error } = await supabase
        .from('items_ejercicios_cuaderno')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true };
    } catch (err) {
      console.warn('deleteExercise fallback offline:', err.message);
      for (const wb of WORKBOOKS_CATALOG) {
        for (const sec of (wb.secciones || [])) {
          if (sec.ejercicios) {
            const idx = sec.ejercicios.findIndex(e => e.id === id);
            if (idx !== -1) {
              sec.ejercicios.splice(idx, 1);
              return { success: true, isOffline: true };
            }
          }
        }
      }
      return { success: false, error: err.message };
    }
  }
};

export default workbookService;

