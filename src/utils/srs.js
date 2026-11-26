/**
 * Keeleleek - Motor SRS (Spaced Repetition System) basado en SuperMemo SM-2
 * 
 * Implementación canónica del algoritmo SM-2 optimizado para aprendizaje de vocabulario:
 * - quality: Calificación de 1 a 4:
 *    1 = "Otra vez" (Olvidada / Fallo total)
 *    2 = "Difícil" (Recordada con esfuerzo significativo)
 *    3 = "Bien" (Recordada con vacilación normal)
 *    4 = "Fácil" (Recordación perfecta e instantánea)
 * 
 * - easeFactor: Factor de facilidad (mínimo 1.3, valor inicial recomendado 2.5)
 * - interval: Días transcurridos hasta el próximo repaso
 * - repetitions: Número de repasos consecutivos exitosos
 */

export const SRS_CONFIG = {
  DEFAULT_EASE_FACTOR: 2.5,
  MIN_EASE_FACTOR: 1.3,
  MAX_EASE_FACTOR: 3.5,
  INITIAL_INTERVAL_DAYS: 1,
  SECOND_INTERVAL_DAYS: 6,
};

/**
 * Calcula los parámetros del próximo repaso según la calificación otorgada
 * 
 * @param {number} quality - Calificación del 1 al 4
 * @param {number} easeFactor - Factor de facilidad actual (default 2.5)
 * @param {number} interval - Intervalo actual en días (default 0)
 * @param {number} repetitions - Repeticiones consecutivas exitosas actuales (default 0)
 * @returns {object} { ease_factor, interval_dias, repeticiones, proximo_repaso, last_reviewed }
 */
export const calculateNextReview = (
  quality,
  easeFactor = SRS_CONFIG.DEFAULT_EASE_FACTOR,
  interval = 0,
  repetitions = 0
) => {
  const currentEase = typeof easeFactor === 'number' && !isNaN(easeFactor)
    ? Math.max(SRS_CONFIG.MIN_EASE_FACTOR, easeFactor)
    : SRS_CONFIG.DEFAULT_EASE_FACTOR;

  const currentInterval = typeof interval === 'number' && !isNaN(interval) ? interval : 0;
  const currentReps = typeof repetitions === 'number' && !isNaN(repetitions) ? repetitions : 0;

  // Mapeo canónico de calificaciones 1-4 a escala SuperMemo SM-2 (0-5)
  // 1: "Otra vez" (fallo absoluto) -> 0
  // 2: "Difícil" -> 3
  // 3: "Bien" -> 4
  // 4: "Fácil" -> 5
  const qMap = { 1: 0, 2: 3, 3: 4, 4: 5 };
  const q = qMap[quality] !== undefined ? qMap[quality] : 3;

  // Cálculo canónico del nuevo Factor de Facilidad (EF')
  const newEF = Math.max(
    SRS_CONFIG.MIN_EASE_FACTOR,
    Number((currentEase + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(2))
  );

  let newInterval = 1;
  let newRepetitions = 0;

  if (q < 3) {
    // Calificación de fallo (Otra vez): se reinician repeticiones y el intervalo vuelve a 1 día
    newRepetitions = 0;
    newInterval = 1;
  } else {
    // Calificación exitosa: se incrementan repeticiones y escala el intervalo
    newRepetitions = currentReps + 1;

    if (newRepetitions === 1) {
      newInterval = 1;
    } else if (newRepetitions === 2) {
      newInterval = 6;
    } else {
      newInterval = Math.round(currentInterval * newEF);
    }
  }

  const now = new Date();
  const nextDate = new Date(now.getTime() + newInterval * 24 * 60 * 60 * 1000);

  return {
    ease_factor: newEF,
    interval_dias: newInterval,
    repeticiones: newRepetitions,
    proximo_repaso: nextDate.toISOString(),
    last_reviewed: now.toISOString(),
  };
};

/**
 * Determina si una tarjeta está vencida para repaso hoy
 * @param {object} item - Palabra guardada con campo proximo_repaso
 * @returns {boolean}
 */
export const isDueForReview = (item) => {
  if (!item) return false;
  if (!item.proximo_repaso) return true; // Si nunca ha sido repasada, está lista
  const dueDate = new Date(item.proximo_repaso);
  return dueDate.getTime() <= Date.now();
};

