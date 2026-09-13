import { useExamStore } from '../stores/useExamStore';
import { useProgressStore } from '../stores/useProgressStore';

export const useExam = () => {
  const { user } = useProgressStore();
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

  const { completeModuleExam } = useProgressStore();

  const handleStartExam = async (moduleId) => {
    await startExam(moduleId);
  };

  const handleSubmitExam = async () => {
    submitExam();
    
    // Once submitted, check if it's approved and save progress
    const latestState = useExamStore.getState();
    if (latestState.currentExam) {
      const isApproved = latestState.score >= latestState.currentExam.puntuacion_minima_aprobar;
      const userId = user ? user.id : 'demo-user-123';
      
      // Save progress to database / localstorage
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
