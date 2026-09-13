import { storageService } from './storageService';

export const progressService = {
  async getUserProgress(userId) {
    return storageService.getLessonProgress(userId);
  },

  async getModuleProgress(userId) {
    return storageService.getModuleProgress(userId);
  },

  async completeLesson(userId, leccionId, score) {
    const currentProgress = await storageService.getLessonProgress(userId);
    const existing = currentProgress.find(p => p.leccion_id === leccionId);
    
    const attempts = existing ? (existing.intentos || 0) + 1 : 1;
    const highestScore = Math.max(existing ? (existing.puntuacion || 0) : 0, score);

    return storageService.saveLessonProgress(userId, {
      leccion_id: leccionId,
      completada: true,
      puntuacion: highestScore,
      intentos: attempts
    });
  },

  async completeModuleExam(userId, moduloId, score, approved) {
    return storageService.saveModuleProgress(userId, {
      modulo_id: moduloId,
      aprobado: approved,
      puntuacion_examen: score
    });
  }
};
