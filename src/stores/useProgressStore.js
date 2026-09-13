import { create } from 'zustand';
import { storageService } from '../services/storageService';
import { progressService } from '../services/progressService';

export const useProgressStore = create((set, get) => ({
  user: null,
  profile: null,
  completedLessons: [], // list of lesson_id strings
  completedModules: [], // list of module progress entries
  isLoading: false,
  error: null,

  fetchProgress: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const profile = await storageService.getProfile(userId);
      const lessonsProgress = await progressService.getUserProgress(userId);
      const modulesProgress = await progressService.getModuleProgress(userId);

      const completed = lessonsProgress.filter(p => p.completada).map(p => p.leccion_id);

      set({
        profile,
        completedLessons: completed,
        completedModules: modulesProgress,
        isLoading: false
      });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  setUser: (user) => {
    set({ user });
    if (user) {
      get().fetchProgress(user.id);
    } else {
      set({ profile: null, completedLessons: [], completedModules: [] });
    }
  },

  completeLesson: async (lessonId, score) => {
    const { user, completedLessons, profile } = get();
    const userId = user ? user.id : 'demo-user-123';
    
    try {
      await progressService.completeLesson(userId, lessonId, score);
      
      // Update local state without full refetch for micro-performance
      const updatedLessons = completedLessons.includes(lessonId)
        ? completedLessons
        : [...completedLessons, lessonId];
      
      const xpGained = score || 10;
      const updatedProfile = profile ? {
        ...profile,
        puntos_totales: (profile.puntos_totales || 0) + xpGained
      } : null;

      set({
        completedLessons: updatedLessons,
        profile: updatedProfile
      });
    } catch (err) {
      set({ error: err.message });
    }
  },

  completeModuleExam: async (moduleId, score, approved) => {
    const { user, completedModules } = get();
    const userId = user ? user.id : 'demo-user-123';

    try {
      const entry = await progressService.completeModuleExam(userId, moduleId, score, approved);
      
      const updatedModules = [...completedModules];
      const idx = updatedModules.findIndex(m => m.modulo_id === moduleId);
      if (idx > -1) {
        updatedModules[idx] = entry;
      } else {
        updatedModules.push(entry);
      }

      set({ completedModules: updatedModules });
    } catch (err) {
      set({ error: err.message });
    }
  }
}));
