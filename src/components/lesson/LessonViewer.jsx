import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import GrammarTable from './GrammarTable';
import PedagogicalDiagram from './PedagogicalDiagram';
import VocabularyList from './VocabularyList';
import DialogueBubble from './DialogueBubble';
import ExerciseZone from './ExerciseZone';
import {
  BookOpen,
  PenTool,
  CheckCircle2,
  Volume2,
  Layers,
  Lightbulb,
  ArrowRight,
  ArrowLeft,
  Check,
  Clock,
  Target,
  FileText,
  Printer,
  ChevronRight,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../../stores/useLanguageStore';

// Reproductor de pronunciación nativa estonia con síntesis de voz estándar del navegador
const speakEstonian = (text) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'et-EE';
    utterance.rate = 0.85; // Velocidad óptima para estudiantes de idiomas
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn('SpeechSynthesis error:', e);
  }
};

export const LessonViewer = ({ lesson, isCompleted, onComplete }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('explanation'); // 'explanation' | 'workbook' | 'exercises'
  const [exerciseFinished, setExerciseFinished] = useState(false);
  const [scoreEarned, setScoreEarned] = useState(0);

  // Estado local para registrar si el estudiante ya realizó la tarea a mano en su cuaderno
  const lessonKey = `keeleleek_workbook_done_${lesson?.id || lesson?.id_leccion || 'default'}`;
  const [workbookDone, setWorkbookDone] = useState(() => {
    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        return localStorage.getItem(lessonKey) === 'true';
      }
    } catch {
      return false;
    }
    return false;
  });

  const toggleWorkbookDone = () => {
    const newState = !workbookDone;
    setWorkbookDone(newState);
    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem(lessonKey, String(newState));
      }
    } catch { }
  };

  if (!lesson) return null;

  const handleExercisesComplete = (score) => {
    setScoreEarned(score);
    setExerciseFinished(true);
    if (onComplete) onComplete(score);
  };

  const handleRestartExercises = () => {
    setExerciseFinished(false);
    setScoreEarned(0);
    setActiveTab('exercises');
  };

  const getLessonBgImage = (lessonObj) => {
    if (lessonObj.imagen_portada) return lessonObj.imagen_portada;
    const title = (lessonObj.titulo || '').toLowerCase();
    if (title.includes('alfabeto')) {
      return 'https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=1200&auto=format&fit=crop';
    }
    const nivel = (lessonObj.nivel || 'A1').toUpperCase();
    const mapping = {
      'INTRO': 'https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=1200&auto=format&fit=crop',
      'A1': 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop',
      'A2': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
      'B1': 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200&auto=format&fit=crop',
      'B2': 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=1200&auto=format&fit=crop',
      'C1': 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop',
      'PROG': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop'
    };
    return mapping[nivel] || mapping['A1'];
  };

  const lessonBg = getLessonBgImage(lesson);
  const secciones = Array.isArray(lesson.secciones) ? lesson.secciones : [];
  const explicacion = lesson.explicacion || {};
  const explicacionTablas = Array.isArray(explicacion.tablas) ? explicacion.tablas : [];
  const explicacionTexto = explicacion.texto || '';
  const vocabulario = Array.isArray(lesson.vocabulario) ? lesson.vocabulario : [];
  const dialogos = Array.isArray(lesson.dialogos) ? lesson.dialogos : [];
  const objetivos = Array.isArray(lesson.objetivos) ? lesson.objetivos : [];
  const ejemplos = Array.isArray(explicacion.ejemplos) ? explicacion.ejemplos : [];
  const ingredienteAnterior = lesson.ingrediente_anterior;
  const siguienteIngrediente = lesson.siguiente_ingrediente;
  const tareaCuaderno = lesson.tarea_cuaderno;

  const markdownComponents = {
    pre: ({ children }) => <>{children}</>,
    code: ({ node, inline, className, children, ...props }) => {
      const content = String(children || '').replace(/\n$/, '');
      const isDiagram = !inline && (
        content.includes('┌') ||
        content.includes('│') ||
        content.includes('├') ||
        content.includes('┼') ||
        content.includes('SEMÁFORO') ||
        content.includes('SEMAFORO')
      );
      if (isDiagram) {
        return <PedagogicalDiagram raw={content} />;
      }
      if (inline) {
        return (
          <code className="bg-sky-50 text-[#0072CE] border border-sky-100 px-1.5 py-0.5 rounded text-xs font-mono font-bold" {...props}>
            {children}
          </code>
        );
      }
      return (
        <pre className="bg-slate-50 border border-slate-200 p-4 rounded-2xl overflow-x-auto text-xs font-mono text-slate-800 my-4">
          <code {...props}>{children}</code>
        </pre>
      );
    }
  };

  return (
    <div className="space-y-6 font-sans text-slate-800 bg-white">
      {/* ─────────────────────────────────────────────────────────────
          1. CABECERA DE LA FICHA DE CLASE (BANNER EDITORIAL NÓRDICO)
          ───────────────────────────────────────────────────────────── */}
      <div className="relative w-full h-64 md:h-[300px] rounded-[32px] overflow-hidden shadow-2xs mb-6 flex flex-col justify-end p-6 md:p-8 group select-none">
        <img
          src={lessonBg}
          alt={lesson.titulo}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/30 pointer-events-none" />

        <div className="relative z-10 flex flex-col gap-3 text-left w-full">
          <div className="flex items-center gap-2 flex-wrap text-xs text-white/90">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/20 font-bold text-white text-[11px]">
              {lesson.nivel || 'A1'}
            </span>
            <span className="text-white/60">·</span>
            <span className="font-semibold text-slate-200">
              {lesson.modulo || 'Fundamentos Esenciales'}
            </span>
            <span className="text-white/60">·</span>
            <span className="font-mono text-sky-300 font-bold">
              {lesson.id_leccion || lesson.id}
            </span>
            <span className="text-white/60">·</span>
            <span className="inline-flex items-center gap-1 text-slate-300 text-[11px]">
              <Clock size={12} />
              <span>~20 min</span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight drop-shadow-sm max-w-2xl">
              {lesson.titulo}
            </h1>

            <div className="flex items-center gap-2 flex-wrap">
              {workbookDone && (
                <span className="px-3 py-1 rounded-full bg-blue-500/30 backdrop-blur-md border border-blue-400/40 text-sky-200 text-xs font-bold flex items-center gap-1.5 shadow-xs">
                  <PenTool size={12} />
                  <span>{t('lessonWorkbookDoneBadge')}</span>
                </span>
              )}
              {isCompleted && (
                <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/90 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-xs">
                  <Check size={13} strokeWidth={3} />
                  <span>{t('lessonCompletedBadge')}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. BARRA DE NAVEGACIÓN PEDAGÓGICA (PESTAÑAS LIMPIAS)
          ───────────────────────────────────────────────────────────── */}
      <div className="bg-slate-50 p-1.5 rounded-2xl border border-slate-200 flex flex-wrap items-center gap-1.5 text-xs font-bold select-none">
        {/* Pestaña 1: Clase y Teoría */}
        <button
          type="button"
          onClick={() => setActiveTab('explanation')}
          className={`py-2.5 px-4 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'explanation'
              ? 'bg-[#0072CE] text-white shadow-xs font-black'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white'
          }`}
        >
          <BookOpen size={16} />
          <span>{t('lessonTabTheory')}</span>
        </button>

        {/* Pestaña 2: Tarea para el Cuaderno (Töövihik) */}
        <button
          type="button"
          onClick={() => setActiveTab('workbook')}
          className={`py-2.5 px-4 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'workbook'
              ? 'bg-[#0072CE] text-white shadow-xs font-black'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white'
          }`}
        >
          <PenTool size={16} />
          <span>{t('lessonTabWorkbook')}</span>
          <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold ${
            activeTab === 'workbook' ? 'bg-white/20 text-white' : 'bg-sky-50 text-[#0072CE] border border-sky-100'
          }`}>
            {t('lessonTabWorkbookBadge')}
          </span>
        </button>

        {/* Pestaña 3: Práctica Interactiva In-App */}
        <button
          type="button"
          onClick={() => setActiveTab('exercises')}
          className={`py-2.5 px-4 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'exercises'
              ? 'bg-[#0072CE] text-white shadow-xs font-black'
              : 'text-slate-600 hover:text-slate-900 hover:bg-white'
          }`}
        >
          <CheckCircle2 size={16} />
          <span>{t('lessonTabExercises')}</span>
          <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold ${
            activeTab === 'exercises' ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800'
          }`}>
            +XP
          </span>
        </button>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. PANELES DE CONTENIDO
          ───────────────────────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {/* ═══════════════════════════════════════════════════════════
            PESTAÑA 1: CLASE & TEORÍA (ESTRUCTURA DE HOJA PEDAGÓGICA)
            ═══════════════════════════════════════════════════════════ */}
        {activeTab === 'explanation' && (
          <motion.div
            key="tab-explanation"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6 text-left"
          >
            {/* 🍲 Bloque 1: El Ingrediente Anterior (Repaso Conector de la Sopa) */}
            {ingredienteAnterior && (
              <div className="bg-[#F0F7FF] rounded-3xl border border-[#D0E2FF] p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0072CE] uppercase tracking-wider">
                  <Layers size={16} />
                  <span>{t('lessonPrevIngredientTitle')}</span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-slate-900">
                  {ingredienteAnterior.titulo}
                </h4>
                {ingredienteAnterior.resumen && (
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {ingredienteAnterior.resumen}
                  </p>
                )}
                {ingredienteAnterior.conexion && (
                  <div className="pt-2 border-t border-[#D0E2FF] flex items-start gap-2 text-xs text-slate-800 font-semibold">
                    <span className="text-[#0072CE] font-bold">↳ Cómo se conecta hoy:</span>
                    <span>{ingredienteAnterior.conexion}</span>
                  </div>
                )}
              </div>
            )}

            {/* 🎯 Bloque 2: Objetivos de la Sesión */}
            {objetivos.length > 0 && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider">
                  <Target size={16} className="text-[#0072CE]" />
                  <span>{t('lessonObjectives')}</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-medium text-slate-800">
                  {objetivos.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200/60">
                      <Check size={15} className="text-[#0072CE] mt-0.5 shrink-0" strokeWidth={2.5} />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 📖 Bloque 3: Núcleo Teórico (Explicación Resumida y Reglas de Oro) */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0072CE] border border-blue-100 flex items-center justify-center font-bold">
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      Núcleo Teórico: Reglas Claras y Resumen
                    </h3>
                    <p className="text-xs text-slate-500">
                      Conceptos directos sin relleno para asimilar de inmediato
                    </p>
                  </div>
                </div>
              </div>

              {/* Renderizado de Secciones si existen */}
              {secciones.length > 0 && (
                <div className="space-y-5">
                  {secciones.map((sec, sIdx) => {
                    if (sec.tipo === 'introduccion' || sec.tipo === 'texto') {
                      return (
                        <div key={sIdx} className="space-y-2">
                          {sec.titulo && (
                            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                              <span className="w-1 h-4 bg-[#0072CE] rounded-xs inline-block" />
                              {sec.titulo}
                            </h4>
                          )}
                          <p className="text-slate-800 text-sm leading-relaxed font-normal">
                            {sec.texto}
                          </p>
                        </div>
                      );
                    }

                    if (sec.tipo === 'tabla') {
                      return (
                        <div key={sIdx} className="overflow-hidden rounded-2xl border border-slate-200">
                          <GrammarTable table={sec} />
                        </div>
                      );
                    }

                    if (sec.tipo === 'nota') {
                      return (
                        <div key={sIdx} className="p-4 rounded-2xl bg-amber-50 border border-amber-200/90 flex gap-3 items-start">
                          <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                            <Lightbulb size={16} />
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider block">
                              Regla de Oro
                            </span>
                            <p className="text-xs sm:text-sm text-amber-950 leading-relaxed font-medium">
                              {sec.texto}
                            </p>
                          </div>
                        </div>
                      );
                    }

                    return null;
                  })}
                </div>
              )}

              {/* Tablas adicionales si provienen de explicacion.tablas */}
              {secciones.length === 0 && explicacionTablas.length > 0 && (
                <div className="space-y-4">
                  {explicacionTablas.map((tbl, i) => (
                    <div key={i} className="overflow-hidden rounded-2xl border border-slate-200">
                      <GrammarTable table={tbl} />
                    </div>
                  ))}
                </div>
              )}

              {/* Markdown directo si la lección no usa array de secciones */}
              {secciones.length === 0 && explicacionTexto && (
                <div className="prose max-w-none text-slate-800 text-sm leading-relaxed prose-headings:text-slate-900 prose-headings:font-bold prose-strong:text-slate-900 prose-li:text-slate-800 prose-a:text-[#0072CE]">
                  <ReactMarkdown components={markdownComponents}>{explicacionTexto}</ReactMarkdown>
                </div>
              )}
            </div>

            {/* 💡 Bloque 4: Laboratorio de Ejemplos en Contexto Real */}
            {ejemplos.length > 0 && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="space-y-0.5">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Volume2 size={18} className="text-[#0072CE]" />
                      <span>{t('lessonExamplesTitle')}</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {t('lessonExamplesDesc')}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {ejemplos.map((ex, idx) => {
                    const estonioText = ex.estonio || ex.est || '';
                    const traduccionText = ex.traduccion || ex.esp || '';
                    const foneticaText = ex.nota_fonetica || ex.ipa || '';
                    const porQue = ex.porque_cambia || ex.nota || '';

                    return (
                      <div
                        key={idx}
                        className="bg-slate-50 hover:bg-[#F8FBFE] border border-slate-200/80 hover:border-[#0072CE]/60 rounded-2xl p-4 transition-all flex flex-col justify-between space-y-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm sm:text-base font-extrabold text-slate-900 tracking-wide">
                              {estonioText}
                            </span>
                            <button
                              type="button"
                              onClick={() => speakEstonian(estonioText)}
                              className="w-8 h-8 rounded-full bg-white hover:bg-[#0072CE] text-[#0072CE] hover:text-white border border-slate-200 flex items-center justify-center transition-all cursor-pointer shadow-2xs shrink-0 active:scale-95"
                              title={t('lessonListenAudio')}
                            >
                              <Volume2 size={14} />
                            </button>
                          </div>

                          {foneticaText && (
                            <span className="font-mono text-[11px] text-[#0072CE] font-bold block">
                              {foneticaText}
                            </span>
                          )}

                          <p className="text-xs sm:text-sm text-slate-700 font-medium">
                            {traduccionText}
                          </p>
                        </div>

                        {porQue && (
                          <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-500 flex items-start gap-1.5">
                            <span className="font-bold text-slate-700 shrink-0">{t('lessonWhyChanges')}</span>
                            <span>{porQue}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 📚 Bloque 5: Vocabulario Clave */}
            {vocabulario.length > 0 && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-3">
                <div className="space-y-0.5">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-1 h-4 bg-[#0072CE] rounded-xs inline-block" />
                    <span>{t('lessonVocabTitle')}</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    {t('lessonVocabDesc')}
                  </p>
                </div>
                <VocabularyList vocabulary={vocabulario} />
              </div>
            )}

            {/* 💬 Bloque 6: Diálogos en Contexto */}
            {dialogos.length > 0 && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-4">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                  <MessageSquare size={18} className="text-[#0072CE]" />
                  <span>{t('lessonConvExamples')}</span>
                </h3>

                <div className="space-y-4">
                  {dialogos.map((diag, index) => (
                    <div key={index} className="space-y-2.5">
                      {diag.contexto && (
                        <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block font-bold">
                          Contexto: {diag.contexto}
                        </span>
                      )}
                      <div className="space-y-2 pl-3 border-l-2 border-slate-200">
                        {(diag.lineas || []).map((line, lIdx) => (
                          <DialogueBubble key={lIdx} line={line} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ⏭️ Bloque 7: El Próximo Ingrediente (Gancho Pedagógico) */}
            {siguienteIngrediente && (
              <div className="bg-slate-50 rounded-3xl border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <ArrowRight size={14} className="text-[#0072CE]" />
                    <span>{t('lessonNextIngredientTitle')}</span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900">
                    {siguienteIngrediente.titulo}
                  </h4>
                  {siguienteIngrediente.descripcion && (
                    <p className="text-xs text-slate-600 leading-relaxed font-medium max-w-xl">
                      {siguienteIngrediente.descripcion}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('workbook')}
                  className="px-4 py-2.5 rounded-full bg-[#0072CE] hover:bg-[#005A9C] text-white text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer shadow-xs active:scale-95"
                >
                  <PenTool size={14} />
                  <span>Ir a Tarea del Cuaderno</span>
                </button>
              </div>
            )}

            {/* Botonera de Transición de Pie de Clase */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveTab('workbook')}
                className="w-full sm:w-auto py-3 px-6 rounded-full border border-[#0072CE]/30 bg-[#F0F7FF] hover:bg-[#D0E2FF]/50 text-[#0072CE] text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs active:scale-98"
              >
                <PenTool size={14} />
                <span>Abrir Tarea del Cuaderno (Töövihik)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('exercises')}
                className="w-full sm:w-auto py-3 px-7 rounded-full bg-[#0072CE] hover:bg-[#005A9C] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#0072CE]/20 active:scale-98"
              >
                <span>{t('lessonStartExercises')}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        )}

        {/* ═══════════════════════════════════════════════════════════
            PESTAÑA 2: TAREA PARA EL CUADERNO (TÖÖVIHIK WORKSHEET)
            ═══════════════════════════════════════════════════════════ */}
        {activeTab === 'workbook' && (
          <motion.div
            key="tab-workbook"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6 text-left"
          >
            {/* Cabecera Editorial Töövihik */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0072CE] uppercase tracking-wider">
                    <PenTool size={16} />
                    <span>Töövihik · Práctica Escrita</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                    {tareaCuaderno?.titulo || t('lessonWorkbookTitle')}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                    {t('lessonWorkbookDesc')}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-4 py-2 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs active:scale-95"
                    title={t('lessonPrintWorksheet')}
                  >
                    <Printer size={14} />
                    <span>Imprimir</span>
                  </button>
                </div>
              </div>

              {/* Guía de Apoyo y Salvavidas */}
              <div className="bg-[#F0F7FF] border border-[#D0E2FF] rounded-2xl p-4 sm:p-5 flex gap-3.5 items-start">
                <div className="w-8 h-8 rounded-xl bg-[#0072CE]/10 text-[#0072CE] flex items-center justify-center shrink-0 mt-0.5">
                  <Lightbulb size={16} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-[#0072CE] uppercase tracking-wider">
                    {t('lessonSupportGuide')}
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {tareaCuaderno?.guia_apoyo?.resumen_rapido ||
                      'Ten tu lápiz o bolígrafo a mano. Escribe cada palabra pronunciando en voz alta mientras la trazas.'}
                  </p>
                  {tareaCuaderno?.guia_apoyo?.consejo_estudio && (
                    <p className="text-[11px] text-[#0072CE] font-semibold pt-1">
                      💡 Consejo: {tareaCuaderno.guia_apoyo.consejo_estudio}
                    </p>
                  )}
                </div>
              </div>

              {/* Contenido de la Tarea del Cuaderno */}
              {tareaCuaderno ? (
                <div className="space-y-6 pt-2">
                  {tareaCuaderno.instrucciones && (
                    <p className="text-xs sm:text-sm text-slate-700 font-semibold bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
                      📝 {tareaCuaderno.instrucciones}
                    </p>
                  )}

                  {/* Si tiene secciones estructuradas */}
                  {Array.isArray(tareaCuaderno.secciones) && tareaCuaderno.secciones.length > 0 ? (
                    <div className="space-y-5">
                      {tareaCuaderno.secciones.map((sec, sIdx) => (
                        <div key={sIdx} className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-5 space-y-3">
                          <h5 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                            <span className="w-6 h-6 rounded-lg bg-[#0072CE] text-white font-mono text-xs flex items-center justify-center font-bold">
                              {sIdx + 1}
                            </span>
                            <span>{sec.titulo || sec.seccion}</span>
                          </h5>
                          {(sec.descripcion || sec.instruccion) && (
                            <p className="text-xs text-slate-600 font-medium">
                              {sec.descripcion || sec.instruccion}
                            </p>
                          )}
                          {Array.isArray(sec.items || sec.ejercicios) && (
                            <ul className="space-y-2 text-xs sm:text-sm text-slate-800 font-medium">
                              {(sec.items || sec.ejercicios).map((ej, eIdx) => (
                                <li key={eIdx} className="bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-2xs flex items-start gap-2.5">
                                  <span className="w-5 h-5 rounded-md bg-[#0072CE]/10 text-[#0072CE] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                                    {eIdx + 1}
                                  </span>
                                  <span className="leading-relaxed">{ej}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : tareaCuaderno.contenido_md ? (
                    <div className="prose max-w-none text-slate-800 text-sm leading-relaxed prose-headings:text-slate-900 prose-headings:font-bold prose-strong:text-slate-900 prose-li:text-slate-800 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                      <ReactMarkdown components={markdownComponents}>{tareaCuaderno.contenido_md}</ReactMarkdown>
                    </div>
                  ) : null}
                </div>
              ) : (
                /* Fallback pedagógico si la lección no tiene tareaCuaderno específica */
                <div className="space-y-4 pt-2">
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                    <h5 className="text-sm font-bold text-slate-900">
                      Ejercicios Prácticos para tu Cuaderno
                    </h5>
                    <ol className="list-decimal list-inside space-y-2.5 text-xs sm:text-sm text-slate-800 font-medium">
                      <li className="bg-white p-3 rounded-xl border border-slate-200/70">
                        Copia las palabras del vocabulario de esta lección con su traducción y marca la primera sílaba con acento tónico.
                      </li>
                      <li className="bg-white p-3 rounded-xl border border-slate-200/70">
                        Escribe 3 oraciones originales utilizando los ejemplos vistos hoy y sustituyendo por palabras que ya conoces.
                      </li>
                      <li className="bg-white p-3 rounded-xl border border-slate-200/70">
                        Escribe a mano la regla clave de hoy con tus propias palabras como si se la estuvieras explicando a un compañero.
                      </li>
                    </ol>
                  </div>
                </div>
              )}

              {/* Botón de confirmación de tarea realizada en libreta */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={toggleWorkbookDone}
                  className={`py-3 px-6 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95 ${
                    workbookDone
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-[#0072CE] hover:bg-[#005A9C] text-white shadow-md shadow-[#0072CE]/20'
                  }`}
                >
                  <Check size={14} strokeWidth={2.5} />
                  <span>
                    {workbookDone ? '✓ Tarea registrada como completada en tu libreta' : t('lessonWorkbookDoneBtn')}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('exercises')}
                  className="py-3 px-6 rounded-full bg-[#0072CE] hover:bg-[#005A9C] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#0072CE]/20 active:scale-95"
                >
                  <span>{t('lessonStartExercises')}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ═══════════════════════════════════════════════════════════
            PESTAÑA 3: PRÁCTICA INTERACTIVA IN-APP (EXERCISE ZONE)
            ═══════════════════════════════════════════════════════════ */}
        {activeTab === 'exercises' && (
          <motion.div
            key="tab-exercises"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {!exerciseFinished ? (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs">
                <ExerciseZone
                  lesson={lesson}
                  onComplete={handleExercisesComplete}
                />
              </div>
            ) : (
              <div className="text-center py-12 space-y-6 bg-slate-50 border border-slate-200/80 rounded-[32px] p-8 max-w-xl mx-auto shadow-2xs">
                <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-2xs">
                  <Check size={32} strokeWidth={3} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-slate-900">{t('lessonCompletedSuccess')}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-sans max-w-sm mx-auto leading-relaxed">
                    {t('lessonCompletedScoreText').replace('{score}', scoreEarned)}
                  </p>
                </div>
                <div className="flex gap-3 justify-center pt-2">
                  <button
                    type="button"
                    onClick={handleRestartExercises}
                    className="px-5 py-2.5 border border-slate-300 hover:bg-slate-100 rounded-full text-xs font-mono text-slate-700 font-bold transition-all cursor-pointer"
                  >
                    {t('lessonRetry')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('explanation')}
                    className="px-5 py-2.5 bg-[#0072CE] hover:bg-[#005A9C] rounded-full text-xs font-mono text-white font-bold transition-all cursor-pointer shadow-xs"
                  >
                    {t('lessonBackToReading')}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LessonViewer;
