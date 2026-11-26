import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { storageService } from '../services/storageService';
import { progressService } from '../services/progressService';

export const PROGRESS_QUERY_KEYS = {
  progress: (userId) => ['user-progress', userId],
  profile: (userId) => ['user-profile', userId],
};

/**
 * React Query hook para cargar perfil, lecciones completadas y progreso de módulos del usuario autenticado
 */
export const useProgressQuery = (userId) => {
  return useQuery({
    queryKey: PROGRESS_QUERY_KEYS.progress(userId),
    queryFn: async () => {
      if (!userId) return null;

      const [profile, lessonsProgress, modulesProgress] = await Promise.all([
        storageService.getProfile(userId),
        progressService.getUserProgress(userId),
        progressService.getModuleProgress(userId),
      ]);

      const completedLessons = (lessonsProgress || [])
        .filter((p) => p.completada)
        .map((p) => p.leccion_id);

      return {
        profile,
        completedLessons,
        completedModules: modulesProgress || [],
      };
    },
    enabled: Boolean(userId),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
};

/**
 * Mutación para marcar una lección como completada
 */
export const useCompleteLessonMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, lessonId, score = 10 }) => {
      if (!userId) throw new Error('Se requiere iniciar sesión para guardar el progreso.');
      return await progressService.completeLesson(userId, lessonId, score);
    },
    onSuccess: (_, variables) => {
      if (variables?.userId) {
        queryClient.invalidateQueries({
          queryKey: PROGRESS_QUERY_KEYS.progress(variables.userId),
        });
      }
    },
  });
};

/**
 * Mutación para registrar el examen de fin de módulo
 */
export const useCompleteModuleExamMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, moduleId, score, approved }) => {
      if (!userId) throw new Error('Se requiere iniciar sesión para registrar el examen.');
      return await progressService.completeModuleExam(userId, moduleId, score, approved);
    },
    onSuccess: (_, variables) => {
      if (variables?.userId) {
        queryClient.invalidateQueries({
          queryKey: PROGRESS_QUERY_KEYS.progress(variables.userId),
        });
      }
    },
  });
};
