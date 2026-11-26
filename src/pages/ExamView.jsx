import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useExam } from '../hooks/useExam';
import { useTranslation } from '../stores/useLanguageStore';
import ModuleExam from '../components/lesson/ModuleExam';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

class ExamViewBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 bg-white h-full flex flex-col items-center justify-center text-red-500">
          <h2 className="text-2xl font-bold mb-4">React Crash in ExamView!</h2>
          <pre className="bg-red-50 p-4 rounded text-xs overflow-auto max-w-full">{this.state.error?.toString()}</pre>
          <pre className="bg-red-50 p-4 rounded text-xs overflow-auto max-w-full mt-2">{this.state.error?.stack}</pre>
        </div>
      );
    }
    return <ExamViewContent />;
  }
}

export const ExamViewContent = () => {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const { currentExam, examLoading, examError, startExam, submitExam, exitExam } = useExam();

  // Load exam on mount
  React.useEffect(() => {
    if (moduleId) {
      startExam(moduleId);
    }
    return () => {
      exitExam();
    };
  }, [moduleId]);

  const handleExamComplete = async (score, approved) => {
    // Progress persistence is handled inside the useExam hook itself
  };

  const handleExit = () => {
    exitExam();
    navigate('/dashboard');
  };

  if (examLoading) {
    return (
      <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center font-sans selection:bg-[#0072CE]/30">
        <div className="relative flex justify-center items-center mb-6">
          <div className="w-12 h-12 rounded-full border-4 border-[#0072CE]/10 border-t-[#0072CE] animate-spin"></div>
          <div className="absolute w-6 h-6 bg-[#0072CE]/10 rounded-full animate-pulse"></div>
        </div>
        <h2 className="text-[#0072CE] font-extrabold text-2xl tracking-tight mb-2">KeeleLeek</h2>
        <span className="text-slate-500 text-sm font-medium uppercase tracking-widest">{t('examLoading')}</span>
      </div>
    );
  }

  if (examError || !currentExam) {
    return (
      <div className="p-6 rounded-2xl bg-red-50 border border-red-200 text-red-600 font-sans text-sm text-center space-y-4 shadow-sm">
        <p className="font-bold">Error: El examen del módulo '{moduleId}' no está disponible.</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="px-5 py-2.5 bg-red-100 hover:bg-red-200 border border-red-200 rounded-xl text-red-700 text-xs font-bold transition-colors"
        >
          {t('examReturnDashboard')}
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <button
          onClick={handleExit}
          className="font-sans font-bold text-xs text-[#0072CE] hover:text-[#005ba4] flex items-center gap-1.5 transition-colors bg-[#0072CE]/10 px-4 py-2 rounded-full border border-[#0072CE]/20 hover:bg-[#0072CE]/20"
        >
          <ArrowLeft size={14} /> {t('examReturnDashboard')}
        </button>
      </div>

      <ModuleExam
        exam={currentExam}
        onComplete={handleExamComplete}
        onExit={handleExit}
      />
    </motion.div>
  );
};

export const ExamView = () => <ExamViewBoundary />;
export default ExamView;
