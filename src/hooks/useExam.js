import { useExamStore } from '../stores/useExamStore';
import { useAuthContext } from '../context/AuthContext';
import { useProgress } from './useProgress';

export const useExam = () => {
  const { user } = useAuthContext();
  const { completeModuleExam } = useProgress();
  const {
    currentExam,
    activeQuestions,
    answers,
    isExamMode,
    isSubmitted,
    score,
    isLoading,
    error,
    startExam,
    selectAnswer,
    submitExam,
    exitExam
  } = useExamStore();

  const handleStartExam = async (moduleId) => {
    await startExam(moduleId);
  };

  const handleSubmitExam = async () => {
    submitExam();
    
    // Once submitted, check if it's approved and save progress
    const latestState = useExamStore.getState();
    if (latestState.currentExam && user?.id) {
      const isApproved = latestState.score >= latestState.currentExam.puntuacion_minima_aprobar;
      
      // Save progress directly to Supabase via progress hook mutation
      await completeModuleExam(latestState.currentExam.id_examen.replace('EXAM_', ''), latestState.score, isApproved);
    }
  };

  return {
    currentExam,
    activeQuestions,
    answers,
    isExamMode,
    isSubmitted,
    score,
    examLoading: isLoading,
    examError: error,
    startExam: handleStartExam,
    selectAnswer,
    submitExam: handleSubmitExam,
    exitExam
  };
};
