import { supabase } from './supabaseClient';

const LOCAL_PREFIX = 'keeleleek_';

const isValidUUID = (str) => {
  return typeof str === 'string' && /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(str);
};

const getLocal = (key, fallback) => {
  try {
    const data = localStorage.getItem(LOCAL_PREFIX + key);
    if (!data || data === 'undefined') return fallback;
    return JSON.parse(data);
  } catch (e) {
    console.warn(`Error parsing localStorage key "${LOCAL_PREFIX + key}", falling back:`, e);
    return fallback;
  }
};

const setLocal = (key, val) => {
  localStorage.setItem(LOCAL_PREFIX + key, JSON.stringify(val));
};

export const storageService = {
  get isDemoMode() {
    return false;
  },

  // --- USER PROFILE ---
  async getProfile(userId) {
    if (this.isDemoMode || !userId || !isValidUUID(userId)) {
      return getLocal('profile', {
        id: userId || 'demo-user-123',
        email: 'demo@keeleleek.ee',
        nombre_usuario: 'Desarrollador',
        nivel_actual: 'A1',
        racha_dias: 3,
        puntos_totales: 150
      });
    }

    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.warn('Error fetching from Supabase, falling back to LocalStorage:', err.message);
      return getLocal('profile', { id: userId, nivel_actual: 'A1', racha_dias: 0, puntos_totales: 0 });
    }
  },

  async updateProfile(userId, profileUpdates) {
    if (this.isDemoMode || !userId || !isValidUUID(userId)) {
      const current = await this.getProfile(userId);
      const updated = { ...current, ...profileUpdates };
      setLocal('profile', updated);
      return updated;
    }

    try {
      const { data, error } = await supabase
        .from('users')
        .update(profileUpdates)
        .eq('id', userId)
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.error('Error updating profile in Supabase:', err.message);
      const current = getLocal('profile', {});
      const updated = { ...current, ...profileUpdates };
      setLocal('profile', updated);
      return updated;
    }
  },

  // --- LESSON PROGRESS ---
  async getLessonProgress(userId) {
    if (this.isDemoMode || !userId || !isValidUUID(userId)) {
      return getLocal('lesson_progress', []);
    }

    try {
      const { data, error } = await supabase
        .from('progreso_usuario')
        .select('*')
        .eq('user_id', userId);
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.warn('Error reading Supabase progress, fallback to local:', err.message);
      return getLocal('lesson_progress', []);
    }
  },

  async saveLessonProgress(userId, progressData) {
    if (this.isDemoMode || !userId || !isValidUUID(userId)) {
      const progress = getLocal('lesson_progress', []);
      const index = progress.findIndex(p => p.leccion_id === progressData.leccion_id);
      const entry = {
        ...progressData,
        user_id: userId || 'demo-user-123',
        ultimo_acceso: new Date().toISOString()
      };
      if (index > -1) {
        progress[index] = { ...progress[index], ...entry };
      } else {
        progress.push(entry);
      }
      setLocal('lesson_progress', progress);
      
      if (progressData.completada) {
        const prof = await this.getProfile(userId);
        const xpGained = progressData.puntuacion || 10;
        await this.updateProfile(userId, {
          puntos_totales: (prof.puntos_totales || 0) + xpGained
        });
      }
      return entry;
    }

    try {
      const { data, error } = await supabase
        .from('progreso_usuario')
        .upsert({
          user_id: userId,
          leccion_id: progressData.leccion_id,
          completada: progressData.completada,
          puntuacion: progressData.puntuacion,
          intentos: progressData.intentos,
          ultimo_acceso: new Date().toISOString()
        }, { onConflict: 'user_id,leccion_id' })
        .select()
        .single();
      if (error) throw error;

      if (progressData.completada) {
        const prof = await this.getProfile(userId);
        const xpGained = progressData.puntuacion || 10;
        await this.updateProfile(userId, {
          puntos_totales: (prof.puntos_totales || 0) + xpGained
        });
      }
      return data;
    } catch (err) {
      console.error('Error saving lesson progress in Supabase:', err.message);
      return this.saveLessonProgress(null, progressData);
    }
  },

  // --- MODULE PROGRESS (EXAMS) ---
  async getModuleProgress(userId) {
    if (this.isDemoMode || !userId || !isValidUUID(userId)) {
      return getLocal('module_progress', []);
    }

    try {
      const { data, error } = await supabase
        .from('progreso_modulo')
        .select('*')
        .eq('user_id', userId);
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.warn('Fallback to local module progress:', err.message);
      return getLocal('module_progress', []);
    }
  },

  async saveModuleProgress(userId, moduleData) {
    if (this.isDemoMode || !userId || !isValidUUID(userId)) {
      const progress = getLocal('module_progress', []);
      const index = progress.findIndex(p => p.modulo_id === moduleData.modulo_id);
      const entry = {
        ...moduleData,
        user_id: userId || 'demo-user-123',
        fecha_intento: new Date().toISOString()
      };
      if (index > -1) {
        progress[index] = { ...progress[index], ...entry };
      } else {
        progress.push(entry);
      }
      setLocal('module_progress', progress);
      return entry;
    }

    try {
      const { data, error } = await supabase
        .from('progreso_modulo')
        .upsert({
          user_id: userId,
          modulo_id: moduleData.modulo_id,
          aprobado: moduleData.aprobado,
          puntuacion_examen: moduleData.puntuacion_examen,
          fecha_intento: new Date().toISOString()
        }, { onConflict: 'user_id,modulo_id' })
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.error('Error saving module progress in Supabase:', err.message);
      return this.saveModuleProgress(null, moduleData);
    }
  },

  // --- SAVED VOCABULARY ---
  async getSavedVocabulary(userId) {
    if (this.isDemoMode || !userId || !isValidUUID(userId)) {
      return getLocal('saved_vocabulary', []);
    }

    try {
      const { data, error } = await supabase
        .from('vocabulario_guardado')
        .select('*')
        .eq('user_id', userId);
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.warn('Fallback to local vocabulary:', err.message);
      return getLocal('saved_vocabulary', []);
    }
  },

  async saveVocabulary(userId, vocabData) {
    if (this.isDemoMode || !userId || !isValidUUID(userId)) {
      const vocab = getLocal('saved_vocabulary', []);
      if (!vocab.some(v => v.palabra === vocabData.palabra)) {
        vocab.push({
          id: Math.random().toString(),
          user_id: userId || 'demo-user-123',
          palabra: vocabData.palabra,
          leccion_id: vocabData.leccion_id,
          fecha_guardado: new Date().toISOString()
        });
        setLocal('saved_vocabulary', vocab);
      }
      return vocab;
    }

    try {
      const { data, error } = await supabase
        .from('vocabulario_guardado')
        .insert({
          user_id: userId,
          palabra: vocabData.palabra,
          leccion_id: vocabData.leccion_id
        })
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.error('Error saving vocabulary in Supabase:', err.message);
      return this.saveVocabulary(null, vocabData);
    }
  },

  async removeVocabulary(userId, palabra) {
    if (this.isDemoMode || !userId || !isValidUUID(userId)) {
      const vocab = getLocal('saved_vocabulary', []);
      const filtered = vocab.filter(v => v.palabra !== palabra);
      setLocal('saved_vocabulary', filtered);
      return filtered;
    }

    try {
      const { error } = await supabase
        .from('vocabulario_guardado')
        .delete()
        .eq('user_id', userId)
        .eq('palabra', palabra);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Error deleting vocabulary from Supabase:', err.message);
      return this.removeVocabulary(null, palabra);
    }
  },

  // --- USER SETTINGS ---
  async getSettings(userId) {
    if (this.isDemoMode || !userId || !isValidUUID(userId)) {
      return getLocal('settings', {
        tema: 'dark',
        idioma_blog: 'es',
        notificaciones: true
      });
    }

    try {
      const { data, error } = await supabase
        .from('configuracion_usuario')
        .select('*')
        .eq('user_id', userId)
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.warn('Fallback to local settings:', err.message);
      return getLocal('settings', { tema: 'dark', idioma_blog: 'es' });
    }
  },

  async saveSettings(userId, settingsUpdates) {
    if (this.isDemoMode || !userId || !isValidUUID(userId)) {
      const current = await this.getSettings();
      const updated = { ...current, ...settingsUpdates };
      setLocal('settings', updated);
      return updated;
    }

    try {
      const { data, error } = await supabase
        .from('configuracion_usuario')
        .upsert({
          user_id: userId,
          ...settingsUpdates,
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id' })
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      console.error('Error saving settings in Supabase:', err.message);
      return this.saveSettings(null, settingsUpdates);
    }
  }
};

export default storageService;
