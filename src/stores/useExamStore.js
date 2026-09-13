import { create } from 'zustand';
import { examService } from '../services/examService';

export const useExamStore = create((set) => ({
  currentExam: null,
  activeQuestions: [],
  answers: {}, // map of { questionIndex: answer }
  isExamMode: false,
  isSubmitted: false,
  score: 0,
  isLoading: false,
  error: null,

  startExam: async (moduleId) => {
    set({ isLoading: true, error: null, answers: {}, isSubmitted: false, score: 0 });
    try {
      const exam = await examService.getExamByModuleId(moduleId);
      set({
        currentExam: exam,
        activeQuestions: exam.preguntas,
        isExamMode: true,
        isLoading: false
      });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  selectAnswer: (qIndex, answer) => {
    set((state) => ({
      answers: { ...state.answers, [qIndex]: answer }
    }));
  },

  submitExam: () => {
    set((state) => {
      if (!state.currentExam) return state;
      
      let correctCount = 0;
      state.activeQuestions.forEach((q, idx) => {
        const userAns = state.answers[idx];
        if (q.tipo === 'opcion_multiple' || q.tipo === 'verdadero_falso') {
          if (userAns === q.respuesta_correcta) correctCount++;
        } else if (q.tipo === 'rellenar_hueco' || q.tipo === 'transformacion') {
          if (userAns && userAns.trim().toLowerCase() === q.respuesta_correcta.toLowerCase()) {
            correctCount++;
          }
        }
      });

      const calculatedScore = Math.round((correctCount / state.activeQuestions.length) * 100);

      return {
        isSubmitted: true,
        score: calculatedScore
      };
    });
  },

  exitExam: () => {
    set({ currentExam: null, activeQuestions: [], answers: {}, isExamMode: false, isSubmitted: false, score: 0 });
  }
}));
