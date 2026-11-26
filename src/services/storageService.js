import { supabase, isSupabaseConfigured } from '../lib/supabase';

const checkSupabase = () => {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase no está configurado. Revisa tus variables VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en .env');
  }
};

const checkUserId = (userId) => {
  if (!userId || typeof userId !== 'string' || userId.trim() === '' || userId === 'demo-user-123') {
    throw new Error('Se requiere un usuario autenticado para realizar esta operación en Supabase.');
  }
};

/**
 * Servicio de almacenamiento 100% Supabase-First.
 * Toda la persistencia de datos de negocio (perfil, progreso, SRS, vocabulario) vive en PostgreSQL.
 */
export const storageService = {
  // --- USER PROFILE ---
  async getProfile(userId) {
    checkSupabase();
    checkUserId(userId);

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async updateProfile(userId, profileUpdates) {
    checkSupabase();
    checkUserId(userId);

    const { data, error } = await supabase
      .from('users')
      .update(profileUpdates)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // --- LESSON PROGRESS ---
  async getLessonProgress(userId) {
    checkSupabase();
    checkUserId(userId);

    const { data, error } = await supabase
      .from('progreso_usuario')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;
    return data || [];
  },

  async saveLessonProgress(userId, progressData) {
    checkSupabase();
    checkUserId(userId);

    const { data, error } = await supabase
      .from('progreso_usuario')
      .upsert(
        {
          user_id: userId,
          leccion_id: progressData.leccion_id,
          completada: progressData.completada,
          puntuacion: progressData.puntuacion,
          intentos: progressData.intentos,
          ultimo_acceso: new Date().toISOString(),
        },
        { onConflict: 'user_id,leccion_id' }
      )
      .select()
      .single();

    if (error) throw error;

    // Actualizar puntos de XP en el perfil
    if (progressData.completada) {
      const prof = await this.getProfile(userId);
      const xpGained = progressData.puntuacion || 10;
      await this.updateProfile(userId, {
        puntos_totales: (prof?.puntos_totales || 0) + xpGained,
      });
    }

    return data;
  },

  // --- MODULE PROGRESS (EXAMS) ---
  async getModuleProgress(userId) {
    checkSupabase();
    checkUserId(userId);

    const { data, error } = await supabase
      .from('progreso_modulo')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;
    return data || [];
  },

  async saveModuleProgress(userId, moduleData) {
    checkSupabase();
    checkUserId(userId);

    const { data, error } = await supabase
      .from('progreso_modulo')
      .upsert(
        {
          user_id: userId,
          modulo_id: moduleData.modulo_id,
          aprobado: moduleData.aprobado,
          puntuacion_examen: moduleData.puntuacion_examen,
          fecha_intento: new Date().toISOString(),
        },
        { onConflict: 'user_id,modulo_id' }
      )
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // --- SAVED VOCABULARY & SRS ---
  async getSavedVocabulary(userId) {
    checkSupabase();
    checkUserId(userId);

    const { data, error } = await supabase
      .from('vocabulario_guardado')
      .select('*')
      .eq('user_id', userId)
      .order('fecha_guardado', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getDueVocabulary(userId) {
    checkSupabase();
    checkUserId(userId);

    const nowIso = new Date().toISOString();
    const { data, error } = await supabase
      .from('vocabulario_guardado')
      .select('*')
      .eq('user_id', userId)
      .lte('proximo_repaso', nowIso)
      .order('proximo_repaso', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async saveVocabulary(userId, vocabData) {
    checkSupabase();
    checkUserId(userId);

    const { data, error } = await supabase
      .from('vocabulario_guardado')
      .upsert(
        {
          user_id: userId,
          palabra: vocabData.palabra,
          leccion_id: vocabData.leccion_id || null,
          ease_factor: 2.50,
          interval_dias: 0,
          repeticiones: 0,
          proximo_repaso: new Date().toISOString(),
        },
        { onConflict: 'user_id,palabra' }
      )
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateVocabularySRS(userId, palabra, srsData) {
    checkSupabase();
    checkUserId(userId);

    const { data, error } = await supabase
      .from('vocabulario_guardado')
      .update({
        ease_factor: srsData.ease_factor,
        interval_dias: srsData.interval_dias,
        repeticiones: srsData.repeticiones,
        proximo_repaso: srsData.proximo_repaso,
      })
      .eq('user_id', userId)
      .eq('palabra', palabra)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async removeVocabulary(userId, palabra) {
    checkSupabase();
    checkUserId(userId);

    const { error } = await supabase
      .from('vocabulario_guardado')
      .delete()
      .eq('user_id', userId)
      .eq('palabra', palabra);

    if (error) throw error;
    return true;
  },

  // --- USER SETTINGS ---
  async getSettings(userId) {
    checkSupabase();
    checkUserId(userId);

    const { data, error } = await supabase
      .from('configuracion_usuario')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) throw error;
    return data || { tema: 'light', idioma_blog: 'es', notificaciones: true };
  },

  async saveSettings(userId, settingsUpdates) {
    checkSupabase();
    checkUserId(userId);

    const { data, error } = await supabase
      .from('configuracion_usuario')
      .upsert(
        {
          user_id: userId,
          ...settingsUpdates,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      )
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

export default storageService;
