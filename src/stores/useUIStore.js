import { create } from 'zustand';
import { dictionary } from '../data/dictionary';
import { morphology } from '../data/morphology';
import { useLessonStore } from './useLessonStore';

// Retrieve initial speech rate from LocalStorage or default to 1.0
const getInitialSpeechRate = () => {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      const saved = localStorage.getItem('keeleleek_speech_rate');
      if (saved) {
        const parsed = parseFloat(saved);
        if (!isNaN(parsed) && parsed >= 0.5 && parsed <= 2.0) {
          return parsed;
        }
      }
    } catch (e) { }
  }
  return 1.0;
};

export const useUIStore = create((set, get) => ({
  sidebarOpen: true,
  inspectorOpen: false,
  inspectedWord: null,
  speechRate: getInitialSpeechRate(),
  toastMessage: null,

  showToast: (msg) => {
    set({ toastMessage: msg });
    setTimeout(() => {
      set((state) => (state.toastMessage === msg ? { toastMessage: null } : state));
    }, 2600);
  },

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (isOpen) => set({ sidebarOpen: isOpen }),

  setSpeechRate: (rate) => {
    const cleanRate = Math.min(Math.max(rate, 0.5), 2.0);
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('keeleleek_speech_rate', cleanRate.toString());
      } catch (e) { }
    }
    set({ speechRate: cleanRate });
  },

  inspectWord: (word) => {
    if (!word) return;
    const cleanWord = word.trim().replace(/[.,/#!$%^&*;:{}=\-_`~()?¿¡]/g, "").toLowerCase();

    // Level 1: Check compiled morphology database
    let details = morphology[cleanWord];

    // Level 2: Check current active lesson vocabulary
    if (!details) {
      const currentLesson = useLessonStore.getState().currentLesson;
      if (currentLesson && currentLesson.vocabulario) {
        const lessonVocabItem = currentLesson.vocabulario.find(
          v => v.palabra.toLowerCase() === cleanWord ||
            (v.casos_relevantes && Object.values(v.casos_relevantes).some(c => c.toLowerCase() === cleanWord))
        );
        if (lessonVocabItem) {
          let casesDesc = '';
          if (lessonVocabItem.casos_relevantes) {
            casesDesc = Object.entries(lessonVocabItem.casos_relevantes)
              .map(([k, v]) => `* **${k}**: ${v}`)
              .join('\n');
          }
          details = {
            palabra: lessonVocabItem.palabra,
            traduccion: lessonVocabItem.traduccion,
            caso: lessonVocabItem.tipo || 'Glosario de Lección',
            raiz: lessonVocabItem.casos_relevantes?.nominativo || lessonVocabItem.palabra,
            explicacion: `Palabra del glosario de la lección activa ("${currentLesson.titulo}").\n\n**Casos relevantes:**\n${casesDesc || 'Sin declinaciones complejas.'}\n\n**Ejemplo:**\n"${lessonVocabItem.frase_ejemplo || ''}" (${lessonVocabItem.traduccion_ejemplo || ''})`
          };
        }
      }
    }

    // Level 3: Check global dictionary
    if (!details) {
      const dictItem = dictionary[cleanWord];
      if (dictItem) {
        details = {
          palabra: dictItem.word,
          traduccion: dictItem.translation,
          caso: dictItem.type || 'Diccionario General',
          raiz: dictItem.word,
          explicacion: dictItem.example
            ? `Encontrado en el diccionario general de Keeleleek.\n\n**Ejemplo:**\n"${dictItem.example}" (${dictItem.exampleTranslation})`
            : 'Encontrado en el diccionario general de Keeleleek.'
        };
      }
    }

    // Fallback: Word not registered
    if (!details) {
      details = {
        palabra: word,
        traduccion: 'Significado no registrado',
        caso: 'Morfología indeterminada',
        raiz: cleanWord,
        explicacion: 'Este término no está registrado en el glosario de la lección ni en el diccionario. Puedes usar la síntesis de voz abajo para oír cómo se pronuncia.'
      };
    }

    set({
      inspectedWord: details,
      inspectorOpen: true
    });
  },

  closeInspector: () => {
    // Cancel any active speech when closing panel
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    set({ inspectorOpen: false, inspectedWord: null });
  }
}));
