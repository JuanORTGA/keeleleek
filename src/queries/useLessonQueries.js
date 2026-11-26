import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { lessonService } from '../services/lessonService';
import { storageService } from '../services/storageService';
import { useAuthContext } from '../context/AuthContext';

export const LESSON_QUERY_KEYS = {
  modules: ['modules'],
  lesson: (id) => ['lesson', id],
  savedVocabulary: (userId) => ['saved-vocabulary', userId],
  dueVocabulary: (userId) => ['due-vocabulary', userId],
};

/**
 * React Query hook para obtener la estructura curricular completa de módulos y lecciones
 */
export const useModulesQuery = () => {
  return useQuery({
    queryKey: LESSON_QUERY_KEYS.modules,
    queryFn: async () => {
      return await lessonService.getModulesStructure();
    },
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
};

/**
 * React Query hook para obtener una lección específica por su ID
 */
export const useLessonQuery = (lessonId) => {
  return useQuery({
    queryKey: LESSON_QUERY_KEYS.lesson(lessonId),
    queryFn: async () => {
      if (!lessonId) return null;
      return await lessonService.getLessonById(lessonId);
    },
    enabled: Boolean(lessonId),
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * React Query hook para obtener el vocabulario guardado por el usuario autenticado
 */
export const useSavedVocabularyQuery = (userId) => {
  return useQuery({
    queryKey: LESSON_QUERY_KEYS.savedVocabulary(userId),
    queryFn: async () => {
      if (!userId) return [];
      return await storageService.getSavedVocabulary(userId);
    },
    enabled: Boolean(userId),
    staleTime: 3 * 60 * 1000,
  });
};

/**
 * React Query hook para obtener las palabras vencidas para repaso SRS (proximo_repaso <= NOW)
 */
export const useDueVocabularyQuery = (userId) => {
  return useQuery({
    queryKey: LESSON_QUERY_KEYS.dueVocabulary(userId),
    queryFn: async () => {
      if (!userId) return [];
      return await storageService.getDueVocabulary(userId);
    },
    enabled: Boolean(userId),
    staleTime: 60 * 1000,
  });
};

/**
 * Mutación para guardar una palabra en el glosario personal del usuario
 */
export const useSaveWordMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, word, lessonId }) => {
      if (!userId) throw new Error('Se requiere iniciar sesión para guardar vocabulario.');
      return await storageService.saveVocabulary(userId, {
        palabra: word,
        leccion_id: lessonId,
      });
    },
    onSuccess: (_, variables) => {
      if (variables?.userId) {
        queryClient.invalidateQueries({
          queryKey: LESSON_QUERY_KEYS.savedVocabulary(variables.userId),
        });
        queryClient.invalidateQueries({
          queryKey: LESSON_QUERY_KEYS.dueVocabulary(variables.userId),
        });
      }
    },
  });
};

/**
 * Mutación para eliminar una palabra del glosario personal
 */
export const useRemoveWordMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, word }) => {
      if (!userId) throw new Error('Se requiere iniciar sesión para modificar el vocabulario.');
      return await storageService.removeVocabulary(userId, word);
    },
    onSuccess: (_, variables) => {
      if (variables?.userId) {
        queryClient.invalidateQueries({
          queryKey: LESSON_QUERY_KEYS.savedVocabulary(variables.userId),
        });
        queryClient.invalidateQueries({
          queryKey: LESSON_QUERY_KEYS.dueVocabulary(variables.userId),
        });
      }
    },
  });
};

export const useSaveVocabularyMutation = useSaveWordMutation;
export const useRemoveVocabularyMutation = useRemoveWordMutation;

/**
 * Mutación para registrar el repaso SRS de una palabra (SuperMemo SM-2)
 * Obtiene el userId del AuthContext si no es provisto explícitamente.
 */
export const useReviewWordSRSMutation = () => {
  const queryClient = useQueryClient();
  const { user } = useAuthContext();

  return useMutation({
    mutationFn: async ({ userId, palabra, srsData }) => {
      const activeUserId = userId || user?.id;
      if (!activeUserId) throw new Error('Se requiere iniciar sesión para registrar repasos SRS.');
      return await storageService.updateVocabularySRS(activeUserId, palabra, srsData);
    },
    onSuccess: (_, variables) => {
      const activeUserId = variables?.userId || user?.id;
      if (activeUserId) {
        queryClient.invalidateQueries({
          queryKey: LESSON_QUERY_KEYS.savedVocabulary(activeUserId),
        });
        queryClient.invalidateQueries({
          queryKey: LESSON_QUERY_KEYS.dueVocabulary(activeUserId),
        });
      }
    },
  });
};
