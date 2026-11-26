import { useMemo, useCallback } from 'react';
import { useAuthContext } from '../context/AuthContext';
import {
  useProgressQuery,
  useCompleteLessonMutation,
  useCompleteModuleExamMutation,
} from '../queries/useProgressQueries';

export const useProgress = () => {
  const { user, profile: authProfile } = useAuthContext();
  const userId = user?.id || null;

  const { data, isLoading, error, refetch } = useProgressQuery(userId);
  const completeLessonMutation = useCompleteLessonMutation();
  const completeModuleExamMutation = useCompleteModuleExamMutation();

  const profile = useMemo(() => data?.profile || authProfile || null, [data?.profile, authProfile]);
  const completedLessons = useMemo(() => data?.completedLessons || [], [data?.completedLessons]);
  const completedModules = useMemo(() => data?.completedModules || [], [data?.completedModules]);

  const isLessonCompleted = useCallback(
    (lessonId) => {
      return Array.isArray(completedLessons) && completedLessons.includes(lessonId);
    },
    [completedLessons]
  );

  const isModuleApproved = useCallback(
    (moduleId) => {
      if (!Array.isArray(completedModules)) return false;
      const record = completedModules.find((m) => m.modulo_id === moduleId);
      return record ? Boolean(record.aprobado) : false;
    },
    [completedModules]
  );

  const getModuleExamScore = useCallback(
    (moduleId) => {
      if (!Array.isArray(completedModules)) return 0;
      const record = completedModules.find((m) => m.modulo_id === moduleId);
      return record ? record.puntuacion_examen || 0 : 0;
    },
    [completedModules]
  );

  const isModuleUnlocked = useCallback(
    (moduleIndex, modulesList) => {
      if (!moduleIndex || moduleIndex <= 0) return true;
      if (!modulesList || !Array.isArray(modulesList) || !modulesList[moduleIndex - 1]) return true;
      const previousModule = modulesList[moduleIndex - 1];
      return previousModule && previousModule.id ? isModuleApproved(previousModule.id) : true;
    },
    [isModuleApproved]
  );

  const completeLesson = async (lessonId, score) => {
    if (!userId) throw new Error('Debes iniciar sesión para guardar tu progreso.');
    return await completeLessonMutation.mutateAsync({ userId, lessonId, score });
  };

  const completeModuleExam = async (moduleId, score, approved) => {
    if (!userId) throw new Error('Debes iniciar sesión para registrar tu examen.');
    return await completeModuleExamMutation.mutateAsync({ userId, moduleId, score, approved });
  };

  return {
    profile,
    completedLessons,
    completedModules,
    progressLoading: isLoading,
    progressError: error,
    refetchProgress: refetch,
    isLessonCompleted,
    isModuleApproved,
    getModuleExamScore,
    isModuleUnlocked,
    completeLesson,
    completeModuleExam,
  };
};

export default useProgress;
