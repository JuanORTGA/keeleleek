import { create } from 'zustand';
import { lessonService } from '../services/lessonService';
import { storageService } from '../services/storageService';

export const useLessonStore = create((set, get) => ({
  modules: [],
  currentLesson: null,
  savedVocabulary: [],
  isLoading: false,
  error: null,

  fetchModules: async () => {
    set({ isLoading: true, error: null });
    try {
      const structure = await lessonService.getModulesStructure();
      set({ modules: structure, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  setCurrentLesson: async (lessonId) => {
    set({ isLoading: true, error: null });
    try {
      const lesson = await lessonService.getLessonById(lessonId);
      set({ currentLesson: lesson, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchSavedVocabulary: async (userId) => {
    const uid = userId || 'demo-user-123';
    try {
      const vocab = await storageService.getSavedVocabulary(uid);
      set({ savedVocabulary: vocab });
    } catch (err) {
      console.error(err);
    }
  },

  saveWord: async (userId, word, lessonId) => {
    const uid = userId || 'demo-user-123';
    try {
      await storageService.saveVocabulary(uid, { palabra: word, leccion_id: lessonId });
      await get().fetchSavedVocabulary(uid);
    } catch (err) {
      console.error(err);
    }
  },

  removeWord: async (userId, word) => {
    const uid = userId || 'demo-user-123';
    try {
      await storageService.removeVocabulary(uid, word);
      await get().fetchSavedVocabulary(uid);
    } catch (err) {
      console.error(err);
    }
  }
}));
