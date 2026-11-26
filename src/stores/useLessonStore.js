import { create } from 'zustand';

/**
 * Zustand Store exclusivo para estado local de UI en lecciones.
 * El fetching y caché de datos de Supabase se maneja mediante React Query (useLessonQueries).
 */
export const useLessonStore = create((set) => ({
  activeTab: 'theory', // 'theory' | 'vocab' | 'exercises'
  activeAudioPlaying: null,
  isRecording: false,

  setActiveTab: (tab) => set({ activeTab: tab }),
  setActiveAudioPlaying: (audio) => set({ activeAudioPlaying: audio }),
  setIsRecording: (recording) => set({ isRecording: recording }),

  // Helpers de compatibilidad retroactiva sin llamadas a red
  modules: [],
  currentLesson: null,
  savedVocabulary: [],
  isLoading: false,
  error: null,
  fetchModules: async () => {},
  setCurrentLesson: async () => {},
  fetchSavedVocabulary: async () => {},
  saveWord: async () => {},
  removeWord: async () => {},
}));

export default useLessonStore;
