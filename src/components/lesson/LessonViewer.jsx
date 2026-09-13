import {
  BalticStudyPlan,
  BalticFolkWriting,
  BalticDictionary,
  BalticChatBubbles,
  BalticGrammarCode
} from '../ui/BalticIcons';
import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import GrammarTable from './GrammarTable';
import VocabularyList from './VocabularyList';
import DialogueBubble from './DialogueBubble';
import ExerciseZone from './ExerciseZone';
import { BookOpen, HelpCircle, ArrowRight, MessageSquare, ChevronRight, Check, AlertCircle, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Component for rendering images with fallback placeholders
const ImagePlaceholder = ({ src, alt, className, fallbackText, pathInfo }) => {
  const [hasError, setHasError] = useState(!src);
  return (
    <div className={`relative overflow-hidden bg-slate-50 border border-slate-200/60 flex items-center justify-center ${className}`}>
      {!hasError ? (
        <img 
          src={src} 
          alt={alt} 
          onError={() => setHasError(true)} 
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0072CE]/10 to-teal-500/5 flex flex-col items-center justify-center p-6 text-center select-none">
          <span className="text-2xl mb-1">📖</span>
          <span className="font-mono text-[9px] text-[#0072CE] font-bold uppercase tracking-wider block">Falta Imagen Ilustrativa</span>
          <span className="text-[11px] text-slate-500 mt-1 font-sans font-medium">{fallbackText}</span>
          <span className="text-[9px] text-slate-400 mt-2 font-mono italic">Ruta: {pathInfo}</span>
        </div>
      )}
    </div>
  );
};

export const LessonViewer = ({ lesson, isCompleted, onComplete }) => {
  const [activeTab, setActiveTab] = useState('explanation'); // 'explanation', 'exercises'
  const [exerciseFinished, setExerciseFinished] = useState(false);
  const [scoreEarned, setScoreEarned] = useState(0);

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
      return '/src/assets/images/alfabeto-estonio.jpg';
    }

    const nivel = (lessonObj.nivel || 'A1').toUpperCase();
    const mapping = {
      'INTRO': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
      'A1': '/src/assets/images/lesson-a1-bg.jpeg',
      'A2': '/src/assets/images/lesson-a2-bg.jpeg',
      'B1': '/src/assets/images/lesson-b1-bg.jpeg',
      'B2': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
      'C1': 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80',
      'PROG': '/src/assets/images/lesson-it-bg.jpeg'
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

  return (
    <div className="space-y-6 font-sans text-slate-800 bg-white">
      
      {/* Modern Hero Banner */}
      <div className="relative w-full h-64 md:h-[340px] rounded-[32px] md:rounded-[40px] overflow-hidden shadow-sm mb-8 flex flex-col justify-end p-6 md:p-10 group">
        <img 
          src={lessonBg} 
          alt={lesson.titulo}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col gap-4 text-left w-full">
          <div className="flex items-center gap-2 text-[10px] text-blue-100 font-mono tracking-wider">
            <span className="px-2.5 py-1 rounded bg-white/10 backdrop-blur-md border border-white/20 uppercase font-bold text-white shadow-sm">
              {lesson.nivel || 'A1'}
            </span>
            <ChevronRight size={12} className="opacity-50" />
            <span className="uppercase text-slate-300 drop-shadow-sm font-semibold">
              {(lesson.modulo || 'General').toLowerCase()}
            </span>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight drop-shadow-md lowercase max-w-2xl">
              {(lesson.titulo || '').toLowerCase()}
            </h1>
            {isCompleted && (
              <div className="flex-shrink-0 sm:mb-2">
                <span className="flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 text-emerald-300 text-[10px] font-mono font-bold tracking-wider uppercase shadow-sm">
                  <Check size={14} strokeWidth={3} /> completada
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs (Work in Estonia style) */}
      <div className="flex gap-2 font-sans text-xs font-bold uppercase tracking-wider mb-6">
        <button
          onClick={() => setActiveTab('explanation')}
          className={`py-2.5 px-5 rounded-full transition-all flex items-center gap-2 ${
            activeTab === 'explanation'
              ? 'bg-[#0072CE] text-white shadow-md'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800'
          }`}
        >
          <BalticStudyPlan size={18} /> Teoría
        </button>
        
        <button
          onClick={() => setActiveTab('exercises')}
          className={`py-2.5 px-5 rounded-full transition-all flex items-center gap-2 ${
            activeTab === 'exercises'
              ? 'bg-[#0072CE] text-white shadow-md'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800'
          }`}
        >
          <BalticFolkWriting size={18} /> Ejercicios
        </button>
      </div>

      {/* Tab Panels */}
      <div className="py-2">
        <AnimatePresence mode="wait">
          {activeTab === 'explanation' ? (
            <motion.div
              key="tab-explanation"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Objectives (Fondo menta suave, bordes redondeados premium) */}
              {objetivos.length > 0 && (
                <div className="p-6 rounded-[28px] bg-[#E3F5F7]/80 border border-teal-150/40 text-left">
                  <h4 className="font-sans text-[10px] uppercase tracking-widest text-[#0072CE] mb-3.5 font-bold">
                    Objetivos de la Lección
                  </h4>
                  <ul className="space-y-2 text-slate-800 text-xs md:text-sm font-medium">
                    {objetivos.map((obj, i) => (
                      <li key={i} className="flex gap-2 items-start">
                        <Check size={15} className="text-[#0072CE] mt-0.5 flex-shrink-0" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Render Structured Sections if present (Seed Supabase format) */}
              {secciones.length > 0 && (
                <div className="space-y-6">
                  {secciones.map((sec, sIdx) => {
                    if (sec.tipo === 'introduccion' || sec.tipo === 'texto') {
                      return (
                        <div key={sIdx} className="bg-white p-6 md:p-8 rounded-[28px] border border-slate-200 shadow-sm text-left">
                          {sec.titulo && (
                            <h3 className="text-xl md:text-2xl font-extrabold text-black mb-4 tracking-tight flex items-center gap-3 lowercase">
                              <span className="w-2 h-5 bg-[#0072CE] rounded-full inline-block"></span>
                              {sec.titulo.toLowerCase()}
                            </h3>
                          )}
                          <p className="text-slate-800 text-sm md:text-base leading-relaxed font-sans font-medium">
                            {sec.texto}
                          </p>
                        </div>
                      );
                    }

                    if (sec.tipo === 'tabla') {
                      return (
                        <div key={sIdx}>
                          <GrammarTable table={sec} />
                        </div>
                      );
                    }

                    if (sec.tipo === 'nota') {
                      return (
                        <div key={sIdx} className="p-6 rounded-[28px] bg-amber-50/70 border border-amber-200/80 text-left flex gap-4 items-start shadow-sm">
                          <div className="w-9 h-9 rounded-2xl bg-amber-100 border border-amber-200 text-amber-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Lightbulb size={18} />
                          </div>
                          <div>
                            <span className="font-sans text-[10px] uppercase tracking-wider text-amber-800 font-bold block mb-1">
                              Nota Especial
                            </span>
                            <p className="text-amber-950 text-xs sm:text-sm font-sans leading-relaxed font-medium">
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

              {/* Grammar Tables (if from explicacion.tablas and not already in secciones) */}
              {secciones.length === 0 && explicacionTablas.length > 0 && explicacionTablas.map((table, i) => (
                <div key={i} className="overflow-hidden rounded-[28px] border border-slate-200">
                  <GrammarTable table={table} />
                </div>
              ))}

              {/* Vocabulary */}
              {vocabulario.length > 0 && (
                <div className="border-t border-slate-150 pt-6 text-left">
                  <h3 className="text-xl font-bold text-black flex items-center gap-2 mb-2 lowercase">
                    <span className="w-1.5 h-4 bg-[#0072CE] rounded-full"></span>
                    Vocabulario de la Lección
                  </h3>
                  <p className="text-slate-500 text-xs font-sans mb-4">
                    Haz clic en cualquier término resaltado para inspeccionar su estructura y pronunciación en la terminal.
                  </p>
                  <VocabularyList vocabulary={vocabulario} />
                </div>
              )}

              {/* Dialogues */}
              {dialogos.length > 0 && (
                <div className="border-t border-slate-150 pt-6 text-left">
                  <h3 className="text-xl font-bold text-black flex items-center gap-2 mb-2 lowercase">
                    <MessageSquare size={18} className="text-[#0072CE]" />
                    ejemplos de conversación
                  </h3>
                  
                  <div className="space-y-6 my-4">
                    {dialogos.map((diag, index) => (
                      <div key={index} className="space-y-3">
                        {diag.contexto && (
                          <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest block font-bold">
                            context: {diag.contexto.toLowerCase()}
                          </span>
                        )}
                        
                        <div className="space-y-2 pl-4 border-l-2 border-slate-200">
                          {(diag.lineas || []).map((line, lIdx) => (
                            <DialogueBubble key={lIdx} line={line} />
                          ))}
                        </div>
                        
                        {diag.notes_gramaticales && (
                          <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs text-slate-500 mt-2 font-sans italic">
                            💡 {diag.notes_gramaticales}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Pronunciation Rules */}
              {lesson.pronunciacion_especial && (
                <div className="p-6 rounded-[28px] bg-[#E3F5F7]/80 border border-teal-150/40 text-left">
                  <h4 className="font-sans text-[10px] uppercase tracking-widest text-[#0072CE] mb-2.5 font-bold">
                    Reglas de Pronunciación
                  </h4>
                  {lesson.pronunciacion_especial.reglas && (
                    <p className="text-slate-700 text-xs sm:text-sm font-sans leading-relaxed mb-3">
                      {lesson.pronunciacion_especial.reglas}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {((lesson.pronunciacion_especial.ejemplos_audio || lesson.pronunciacion_especial.examples_audio) || []).map((ex, i) => (
                      <span key={i} className="font-mono text-[9px] px-2.5 py-0.5 rounded-lg bg-white text-[#0072CE] border border-blue-100/60 shadow-sm">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Markdown Content (Work in Estonia style) - Only if not already rendered via secciones */}
              {secciones.length === 0 && explicacionTexto && (
                <div className="prose max-w-none text-slate-900 dark:text-slate-900 prose-headings:text-black prose-p:text-slate-900 prose-strong:text-black prose-li:text-slate-900 prose-a:text-[#0072CE] text-sm leading-relaxed font-sans text-left bg-white p-8 rounded-[28px] border border-slate-200 shadow-sm mt-8">
                  <h3 className="text-2xl font-extrabold text-black mb-6 tracking-tight flex items-center gap-3 lowercase">
                    <span className="w-2 h-6 bg-[#0072CE] rounded-full inline-block"></span>
                    desarrollo de la lección
                  </h3>
                  <ReactMarkdown>{explicacionTexto}</ReactMarkdown>
                </div>
              )}

              {/* References footer */}
              {lesson.referencias && (
                <div className="border-t border-slate-100 pt-4 text-center">
                  <span className="font-mono text-[8px] text-slate-400 block uppercase font-bold tracking-wider">
                    Referencias: {lesson.referencias}
                  </span>
                </div>
              )}

              {/* Navigation trigger button to Exercises */}
              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setActiveTab('exercises')}
                  className="py-3 px-6 bg-[#0072CE] hover:bg-[#005A9C] text-white text-xs font-bold font-mono tracking-wider rounded-full shadow-sm flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>INICIAR EJERCICIOS</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tab-exercises"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {!exerciseFinished ? (
                <ExerciseZone
                  lesson={lesson}
                  onComplete={handleExercisesComplete}
                />
              ) : (
                // Exercises summary / final screen (Clean light style)
                <div className="text-center py-12 space-y-6 bg-slate-50 border border-slate-200/80 rounded-[32px] p-8 max-w-xl mx-auto shadow-sm">
                  <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold animate-bounce shadow-inner">
                    ✓
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-black lowercase">lección completada con éxito</h3>
                    <p className="text-slate-500 text-xs sm:text-sm font-sans max-w-sm mx-auto leading-relaxed">
                      Has completado todos los ejercicios prácticos. Obtuviste una calificación de **{scoreEarned}%** y ganaste **{scoreEarned || 10} XP**.
                    </p>
                  </div>
                  <div className="flex gap-4 justify-center pt-2">
                    <button
                      onClick={handleRestartExercises}
                      className="px-5 py-2 border border-slate-300 hover:bg-slate-100 rounded-full text-xs font-mono text-slate-700 font-bold transition-all"
                    >
                      Reintentar
                    </button>
                    <button
                      onClick={() => setActiveTab('explanation')}
                      className="px-5 py-2 bg-[#0072CE] hover:bg-[#005A9C] rounded-full text-xs font-mono text-white font-bold transition-all"
                    >
                      Volver a la Lectura
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LessonViewer;
