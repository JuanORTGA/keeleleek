import React, { useEffect, useMemo, Component } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLesson } from '../hooks/useLesson';
import { useProgress } from '../hooks/useProgress';
import { useTranslation } from '../stores/useLanguageStore';
import { courseModules } from '../data/modulesData';
import LessonViewer from '../components/lesson/LessonViewer';
import { ArrowLeft, ArrowRight, AlertCircle, RefreshCw } from 'lucide-react';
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
  const { t } = useTranslation();

  const { currentLesson, lessonLoading, lessonError } = useLesson(lessonId);
  const { isLessonCompleted, completeLesson } = useProgress();

  // Lista plana de lecciones del catálogo curricular para navegación consecutiva (siempre al inicio para cumplir las Reglas de Hooks)
  const allCatalogLessons = useMemo(() => {
    return (courseModules || []).flatMap((m) =>
      (m.lessons || []).map((l) => ({
        id: l.id || l.id_leccion,
        title: l.title || l.titulo || 'Lección',
        modulo: m.nombre,
        nivel: m.nivel
      }))
    );
  }, []);

  const currentIndex = allCatalogLessons.findIndex(
    (l) => String(l.id).toLowerCase() === String(lessonId).toLowerCase()
  );

  const prevLesson = currentIndex > 0 ? allCatalogLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex >= 0 && currentIndex < allCatalogLessons.length - 1 ? allCatalogLessons[currentIndex + 1] : null;

  const handleLessonComplete = async (score) => {
    if (lessonId) {
      await completeLesson(lessonId, score);
    }
  };

  if (lessonLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <div className="w-8 h-8 rounded-full border-2 border-t-[#0072CE] border-slate-200 animate-spin"></div>
        <span className="font-mono text-xs text-slate-500">{t('lessonLoading')}</span>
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
          <h3 className="text-lg font-bold text-slate-900">{t('lessonUnavailable')}</h3>
          <p className="text-xs text-slate-600 font-medium">
            {t('lessonNotFoundDesc')}
          </p>
        </div>
        <div className="pt-2">
          <button
            onClick={() => navigate('/dashboard')}
            className="px-5 py-2.5 bg-[#0072CE] hover:bg-[#005A9C] text-white rounded-full text-xs font-bold font-mono transition-colors shadow-sm"
          >
            {t('lessonReturnExplorer')}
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
          onClick={() => {
            if (window.history.length > 1) {
              navigate(-1);
            } else {
              navigate('/ruta');
            }
          }}
          className="font-sans font-bold text-xs text-slate-500 hover:text-black flex items-center gap-2 transition-all px-1 py-1 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-slate-200 shadow-2xs hover:bg-slate-50 transition-all">
            <ArrowLeft size={14} className="text-slate-700" />
          </div>
          <span className="uppercase tracking-widest text-[10px] font-mono font-bold">Volver a la Hoja de Ruta</span>
        </button>
      </div>

      <LessonErrorBoundary onNavigateDashboard={() => navigate('/dashboard')}>
        <LessonViewer
          lesson={currentLesson}
          isCompleted={isCompleted}
          onComplete={handleLessonComplete}
        />
      </LessonErrorBoundary>

      {/* Navegación consecutiva entre lecciones (Cadena de Aprendizaje en Espiral) */}
      <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 select-none">
        {prevLesson ? (
          <button
            type="button"
            onClick={() => {
              navigate(`/leccion/${prevLesson.id}`);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-3 cursor-pointer shadow-2xs hover:border-[#0072CE] group"
          >
            <ArrowLeft size={16} className="text-slate-400 group-hover:text-[#0072CE] transition-colors shrink-0" />
            <div className="text-left">
              <span className="text-[10px] uppercase font-mono text-slate-400 block font-bold">Ingrediente anterior</span>
              <span className="font-bold text-slate-800 line-clamp-1">{prevLesson.id} · {prevLesson.title}</span>
            </div>
          </button>
        ) : <div />}

        {nextLesson ? (
          <button
            type="button"
            onClick={() => {
              navigate(`/leccion/${nextLesson.id}`);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#0072CE] hover:bg-[#005A9C] text-white text-xs font-bold transition-all flex items-center justify-between sm:justify-end gap-3 cursor-pointer shadow-md shadow-[#0072CE]/20 active:scale-98 group"
          >
            <div className="text-right">
              <span className="text-[10px] uppercase font-mono text-white/80 block font-bold">Siguiente ingrediente</span>
              <span className="font-bold text-white line-clamp-1">{nextLesson.id} · {nextLesson.title}</span>
            </div>
            <ArrowRight size={16} className="text-white group-hover:translate-x-1 transition-transform shrink-0" />
          </button>
        ) : <div />}
      </div>
    </motion.div>
  );
};

export default LessonView;
