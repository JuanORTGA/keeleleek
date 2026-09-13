import { useProgressStore } from '../stores/useProgressStore';

export const useProgress = () => {
  const {
    profile,
    completedLessons = [],
    completedModules = [],
    isLoading,
    error,
    completeLesson,
    completeModuleExam
  } = useProgressStore();

  const isLessonCompleted = (lessonId) => {
    return Array.isArray(completedLessons) && completedLessons.includes(lessonId);
  };

  const isModuleApproved = (moduleId) => {
    if (!Array.isArray(completedModules)) return false;
    const record = completedModules.find(m => m.modulo_id === moduleId);
    return record ? Boolean(record.aprobado) : false;
  };

  const getModuleExamScore = (moduleId) => {
    if (!Array.isArray(completedModules)) return 0;
    const record = completedModules.find(m => m.modulo_id === moduleId);
    return record ? record.puntuacion_examen || 0 : 0;
  };

  // Determine if a module is unlocked safely:
  const isModuleUnlocked = (moduleIndex, modulesList) => {
    if (!moduleIndex || moduleIndex <= 0) return true;
    if (!modulesList || !Array.isArray(modulesList) || !modulesList[moduleIndex - 1]) return true;
    const previousModule = modulesList[moduleIndex - 1];
    return previousModule && previousModule.id ? isModuleApproved(previousModule.id) : true;
  };

  return {
    profile,
    completedLessons: Array.isArray(completedLessons) ? completedLessons : [],
    completedModules: Array.isArray(completedModules) ? completedModules : [],
    progressLoading: isLoading,
    progressError: error,
    isLessonCompleted,
    isModuleApproved,
    getModuleExamScore,
    isModuleUnlocked,
    completeLesson,
    completeModuleExam
  };
};

export default useProgress;
