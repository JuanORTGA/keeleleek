import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { storageService } from './storageService';

const checkSupabase = () => {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase no está configurado. Revisa tus variables VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en .env');
  }
};

/**
 * Servicio de autenticación 100% Supabase Auth.
 * Cero bypass local, cero modo demo.
 */
export const authService = {
  async getCurrentUser() {
    checkSupabase();
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) throw error;
      return user;
    } catch (err) {
      return null;
    }
  },

  async login(email, password) {
    checkSupabase();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw error;

    let profile = null;
    if (data.user?.id) {
      profile = await storageService.getProfile(data.user.id);
    }
    return { user: data.user, profile };
  },

  async register(email, password, nombreUsuario) {
    checkSupabase();
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          nombre_usuario: nombreUsuario?.trim() || email.split('@')[0],
        },
      },
    });
    if (error) throw error;

    let profile = null;
    if (data.user?.id) {
      profile = await storageService.getProfile(data.user.id);
    }
    return { user: data.user, profile };
  },

  async logout() {
    if (!supabase) return true;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return true;
  },
};

export default authService;
