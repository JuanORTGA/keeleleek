import { supabase } from './supabaseClient';
import { storageService } from './storageService';

export const authService = {
  get isDemoMode() {
    return storageService.isDemoMode;
  },

  async getCurrentUser() {
    if (this.isDemoMode) {
      const isLoggedIn = localStorage.getItem('keeleleek_logged_in') === 'true';
      if (!isLoggedIn) return null;
      
      const profile = await storageService.getProfile('demo-user-123');
      return {
        id: 'demo-user-123',
        email: profile?.email || 'demo@keeleleek.ee',
        nombre_usuario: profile?.nombre_usuario || 'Desarrollador Demo',
        isDemo: true
      };
    }
    
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) throw error;
      return user;
    } catch (err) {
      return null;
    }
  },

  async login(email, password) {
    if (this.isDemoMode) {
      localStorage.setItem('keeleleek_logged_in', 'true');
      const profile = await storageService.getProfile('demo-user-123');
      return { user: { id: 'demo-user-123', email }, profile };
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    
    const profile = await storageService.getProfile(data.user.id);
    return { user: data.user, profile };
  },

  async register(email, password, nombre_usuario) {
    if (this.isDemoMode) {
      localStorage.setItem('keeleleek_logged_in', 'true');
      const profile = {
        id: 'demo-user-123',
        email,
        nombre_usuario,
        nivel_actual: 'A1',
        racha_dias: 1,
        puntos_totales: 0
      };
      localStorage.setItem('keeleleek_profile', JSON.stringify(profile));
      return { user: { id: 'demo-user-123', email }, profile };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nombre_usuario
        }
      }
    });
    if (error) throw error;
    
    // Auth trigger handle_new_user executes database creation of profile
    const profile = await storageService.getProfile(data.user.id);
    return { user: data.user, profile };
  },

  async logout() {
    localStorage.removeItem('keeleleek_logged_in');
    localStorage.removeItem('keeleleek_force_demo');
    if (this.isDemoMode) {
      return true;
    }
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return true;
  }
};
