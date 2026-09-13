import React, { useEffect, Component } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLesson } from '../hooks/useLesson';
import { useProgress } from '../hooks/useProgress';
import LessonViewer from '../components/lesson/LessonViewer';
import { ArrowLeft, AlertCircle, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

// Robust React Error Boundary to prevent any blank white screen
class LessonErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error rendering LessonViewer:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 rounded-3xl bg-red-50/90 border border-red-200 text-slate-800 font-sans text-center max-w-xl mx-auto my-12 space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-red-100 border border-red-200 text-red-600 flex items-center justify-center mx-auto">
            <AlertCircle size={22} />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900">Ocurrió un problema al mostrar la lección</h3>
            <p className="text-xs text-slate-600 font-medium">
              No te preocupes, tus datos están seguros. Puedes intentar recargar el visor o volver al explorador.
            </p>
          </div>
          {this.state.error?.message && (
            <p className="font-mono text-[10px] text-red-600 bg-white/70 p-2.5 rounded-xl border border-red-100 max-w-md mx-auto truncate">
              Detalle: {this.state.error.message}
            </p>
          )}
          <div className="flex gap-3 justify-center pt-2">
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-full text-xs font-bold font-mono text-slate-700 flex items-center gap-1.5 transition-all shadow-sm"
            >
              <RefreshCw size={13} />
              Reintentar
            </button>
            <button
              onClick={this.props.onNavigateDashboard}
              className="px-4 py-2 bg-[#0072CE] hover:bg-[#005A9C] rounded-full text-xs font-bold font-mono text-white transition-all shadow-sm"
            >
              Volver al panel
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export const LessonView = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  
  const { currentLesson, lessonLoading, lessonError } = useLesson(lessonId);
  const { isLessonCompleted, completeLesson } = useProgress();

  const handleLessonComplete = async (score) => {
    if (lessonId) {
      await completeLesson(lessonId, score);
    }
  };

  if (lessonLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <div className="w-8 h-8 rounded-full border-2 border-t-[#0072CE] border-slate-200 animate-spin"></div>
        <span className="font-mono text-xs text-slate-500">Cargando lección...</span>
      </div>
    );
  }

  if (lessonError || !currentLesson) {
    return (
      <div className="p-8 rounded-3xl bg-amber-50/80 border border-amber-200 text-slate-800 font-sans text-center max-w-xl mx-auto my-12 space-y-4 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-amber-100 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
          <AlertCircle size={22} />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-900">Lección no disponible</h3>
          <p className="text-xs text-slate-600 font-medium">
            La lección '{lessonId}' no se encontró en Supabase ni en el catálogo local.
          </p>
        </div>
        <div className="pt-2">
          <button
            onClick={() => navigate('/dashboard')}
            className="px-5 py-2.5 bg-[#0072CE] hover:bg-[#005A9C] text-white rounded-full text-xs font-bold font-mono transition-colors shadow-sm"
          >
            Volver al Explorador
          </button>
        </div>
      </div>
    );
  }

  const isCompleted = isLessonCompleted(lessonId);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Return link */}
      <div className="mb-2 text-left">
        <button
          onClick={() => navigate('/dashboard')}
          className="font-sans font-bold text-xs text-slate-500 hover:text-black flex items-center gap-2 transition-all px-1 py-1"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-slate-200 shadow-sm hover:shadow hover:bg-slate-50 transition-all">
             <ArrowLeft size={14} className="text-slate-700" /> 
          </div>
          <span className="uppercase tracking-widest text-[9px] font-mono">Volver al Explorador</span>
        </button>
      </div>

      <LessonErrorBoundary onNavigateDashboard={() => navigate('/dashboard')}>
        <LessonViewer
          lesson={currentLesson}
          isCompleted={isCompleted}
          onComplete={handleLessonComplete}
        />
      </LessonErrorBoundary>
    </motion.div>
  );
};

export default LessonView;
