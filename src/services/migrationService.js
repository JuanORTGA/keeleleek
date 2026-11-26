import { storageService } from './storageService';

const PINS_STORAGE_KEY = 'keeleleek_pinterest_saved_pins';
const MIGRATION_DONE_KEY = 'keeleleek_pins_migrated';

/**
 * Migra los términos que el usuario haya guardado en el antiguo store local de pines
 * hacia la tabla oficial de Supabase `vocabulario_guardado` con proximo_repaso = NOW().
 * 
 * IDEMPOTENCIA:
 * 1. Comprueba la bandera local `keeleleek_pins_migrated` para no repetirse.
 * 2. `storageService.saveVocabulary` ejecuta `ON CONFLICT (user_id, palabra) DO NOTHING`,
 *    evitando cualquier duplicidad a nivel de base de datos.
 */
export const migrateLocalPinsToSRS = async (userId) => {
  if (!userId) return { skipped: true, reason: 'no-user' };

  if (localStorage.getItem(MIGRATION_DONE_KEY) === 'true') {
    return { skipped: true, reason: 'already-migrated' };
  }

  try {
    const raw = localStorage.getItem(PINS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(MIGRATION_DONE_KEY, 'true');
      return { migrated: 0 };
    }

    let parsed = [];
    try {
      parsed = JSON.parse(raw);
    } catch {
      localStorage.setItem(MIGRATION_DONE_KEY, 'true');
      localStorage.removeItem(PINS_STORAGE_KEY);
      return { migrated: 0 };
    }

    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(MIGRATION_DONE_KEY, 'true');
      localStorage.removeItem(PINS_STORAGE_KEY);
      return { migrated: 0 };
    }

    // Filtrar los 3 pines mock por defecto que sembraba useSavedPinsStore
    const userPins = parsed.filter(
      (pin) => pin && pin.id && !String(pin.id).startsWith('default-pin-')
    );

    let count = 0;
    for (const pin of userPins) {
      const term = pin.title || pin.estonianAudio || pin.palabra;
      if (term && typeof term === 'string') {
        try {
          await storageService.saveVocabulary(userId, {
            palabra: term.trim(),
            leccion_id: null,
          });
          count++;
        } catch (err) {
          console.warn(`[Migration] Error migrando término "${term}":`, err.message);
        }
      }
    }

    localStorage.setItem(MIGRATION_DONE_KEY, 'true');
    localStorage.removeItem(PINS_STORAGE_KEY);

    if (count > 0) {
      console.info(`[Keeleleek Migration] Se migraron exitosamente ${count} palabras de localStorage al SRS.`);
    }

    return { migrated: count };
  } catch (error) {
    console.error('[Keeleleek Migration] Error en proceso de migración:', error);
    return { error: error.message };
  }
};

