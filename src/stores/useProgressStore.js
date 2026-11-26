import { create } from 'zustand';

/**
 * Zustand Store para estado exclusivo de sesión/UI del usuario.
 * El fetching y caché de datos de Supabase se maneja mediante React Query.
 */
export const useProgressStore = create((set) => ({
  user: null,

  setUser: (user) => set({ user }),

  // Helpers de compatibilidad retroactiva sin llamadas a red
  profile: null,
  completedLessons: [],
  completedModules: [],
  isLoading: false,
  error: null,
  fetchProgress: async () => {},
  completeLesson: async () => {},
  completeModuleExam: async () => {},
}));

export default useProgressStore;
