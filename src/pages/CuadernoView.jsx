import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { workbookService } from '../services/workbookService';
import { useAuth } from '../hooks/useAuth';
import { useTranslation } from '../stores/useLanguageStore';
import { LearningDeckCard } from '../components/ui/LearningCard';
import { 
  evaluateAnswer, 
  generateProgressiveHints 
} from '../utils/grammarEvaluator';
import { 
  PenTool, CheckCircle, XCircle, HelpCircle, 
  Printer, RotateCcw, Sparkles, BookOpen, Volume2,
  Trophy, ArrowRight, Check, Filter, Lightbulb, Key,
  Award, Eye, RefreshCw, ChevronRight, Hash, AlertTriangle, AlertCircle,
  Feather, BookMarked, Layers, Languages, Bookmark,
  Search, Highlighter, Type, Play, Square, FileText, CheckSquare,
  Headphones, Mic, Radio, VolumeX, MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Caracteres especiales del estonio para teclado rápido
const ESTONIAN_LETTERS = ['õ', 'ä', 'ö', 'ü', 'š', 'ž', 'Õ', 'Ä', 'Ö', 'Ü'];

// Mapper pedagógico de notas gramaticales hacia el caso canónico
const getCaseSlugFromNote = (caseText) => {
  if (!caseText) return null;
  const c = caseText.toLowerCase();
  if (c.includes('ines') || c.includes('sees')) return 'seesytlev';
  if (c.includes('elat') || c.includes('seest')) return 'seestytlev';
  if (c.includes('illat') || c.includes('sisse')) return 'sisseytlev';
  if (c.includes('ades') || c.includes('alalüt') || c.includes('alalut') || c.includes('posesión')) return 'alalytlev';
  if (c.includes('alat') || c.includes('alale')) return 'alaleutlev';
  if (c.includes('ablat') || c.includes('alalt')) return 'alaltutlev';
  if (c.includes('genit') || c.includes('omastav')) return 'omastav';
  if (c.includes('partit') || c.includes('osastav')) return 'osastav';
  if (c.includes('comit') || c.includes('kaasa')) return 'kaasaytlev';
  if (c.includes('transl') || c.includes('saav')) return 'saav';
  if (c.includes('term') || c.includes('rajav')) return 'rajav';
  if (c.includes('esiv') || c.includes('olev')) return 'olev';
  if (c.includes('abes') || c.includes('ilma')) return 'ilmaytlev';
  if (c.includes('nomin') || c.includes('nimetav')) return 'nimetav';
  return null;
};

export const CuadernoView = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { t, currentLang } = useTranslation();
  const [workbooks, setWorkbooks] = useState([]);
  const [selectedWb, setSelectedWb] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState('ALL');
  const [loading, setLoading] = useState(true);

  // Estados de ejercicios
  const [userAnswers, setUserAnswers] = useState({});
  const [feedback, setFeedback] = useState({});
  const [showHints, setShowHints] = useState({});
  const [showSolutions, setShowSolutions] = useState({});
  const [progressData, setProgressData] = useState({ answers: {}, completed: false, score: 0 });
  
  // Elemento enfocado actualmente para inserción de letras estonias
  const [activeInputId, setActiveInputId] = useState(null);

  // Estados del Cuaderno de Lectura y Gramática
  const [readingViewMode, setReadingViewMode] = useState('dual'); // 'dual' | 'estonian' | 'translation'
  const [selectedGrammarNote, setSelectedGrammarNote] = useState(null);
  const [isPlayingFullReading, setIsPlayingFullReading] = useState(false);
  
  // Nuevas herramientas de estudio del Cuaderno
  const [readingFontSize, setReadingFontSize] = useState('base'); // 'sm' | 'base' | 'lg' | 'xl'
  const [playbackSpeed, setPlaybackSpeed] = useState(0.9); // 0.75 | 0.9 | 1.0
  const [highlightCases, setHighlightCases] = useState(true);
  const [searchReadingTerm, setSearchReadingTerm] = useState('');
  const [activeParagraphAudio, setActiveParagraphAudio] = useState(null);

  // Estados de Escucha y Práctica Oral Interactiva
  const [recordingIndex, setRecordingIndex] = useState(null);
  const [oralResults, setOralResults] = useState({});
  const [activeSpeechScore, setActiveSpeechScore] = useState({});

  // Modal de Cuaderno Completado
  const [isCompletedModalOpen, setIsCompletedModalOpen] = useState(false);

  // Estados de Configuración de Impresión (Fase 16)
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [printWithAnswers, setPrintWithAnswers] = useState(true);
  const [printWithHints, setPrintWithHints] = useState(false);
  const [lineSpacing, setLineSpacing] = useState('standard'); // 'standard' | 'wide'

  // Cargar lista de cuadernos con soporte para deep-linking (?wb=, ?id=, ?caso=, ?slug=)
  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await workbookService.getWorkbooks();
      setWorkbooks(data || []);
      if (data && data.length > 0) {
        const targetParam = searchParams.get('wb') || searchParams.get('id') || searchParams.get('slug') || searchParams.get('caso');
        const nivelParam = searchParams.get('nivel');
        
        let targetWb = null;
        if (targetParam) {
          const lower = targetParam.toLowerCase();
          targetWb = data.find(wb => 
            wb.id === targetParam || 
            wb.slug === targetParam || 
            (wb.tags && wb.tags.some(t => t.toLowerCase() === lower)) ||
            wb.titulo.toLowerCase().includes(lower)
          );
        } else if (nivelParam) {
          targetWb = data.find(wb => wb.nivel?.toUpperCase() === nivelParam.toUpperCase());
        }

        const chosen = targetWb || data[0];
        const full = await workbookService.getWorkbookById(chosen.id);
        setSelectedWb(full);
      }
      setLoading(false);
    }
    load();

    window.addEventListener('storage', load);
    window.addEventListener('focus', load);
    return () => {
      window.removeEventListener('storage', load);
      window.removeEventListener('focus', load);
    };
  }, [searchParams]);

  // Cargar progreso del usuario cuando cambia de cuaderno
  useEffect(() => {
    if (selectedWb) {
      async function loadProgress() {
        const prog = await workbookService.getUserProgress(user?.id, selectedWb.id);
        setProgressData(prog);
        
        // Hidratar respuestas previas
        const prefilled = {};
        const preFeedback = {};
        if (prog.answers) {
          Object.keys(prog.answers).forEach(exId => {
            prefilled[exId] = prog.answers[exId].answer;
            preFeedback[exId] = {
              isCorrect: prog.answers[exId].isCorrect,
              message: prog.answers[exId].isCorrect 
                ? '¡Correcto! Väga tubli.' 
                : 'Respuesta guardada previamente.'
            };
          });
        }
        setUserAnswers(prefilled);
        setFeedback(preFeedback);
      }
      loadProgress();
    }
  }, [selectedWb, user?.id]);

  const handleSelectWorkbook = async (wb) => {
    setLoading(true);
    const full = await workbookService.getWorkbookById(wb.id);
    setSelectedWb(full);
    setUserAnswers({});
    setFeedback({});
    setShowHints({});
    setShowSolutions({});
    setIsCompletedModalOpen(false);
    setLoading(false);
  };

  const handleInputChange = (exerciseId, value) => {
    setUserAnswers(prev => ({ ...prev, [exerciseId]: value }));
  };

  // Pistas progresivas por ejercicio (0: cerrada, 1: nivel 1, 2: nivel 2, 3: nivel 3)
  const [hintLevels, setHintLevels] = useState({});

  const cycleHint = (exerciseId, hintsCount) => {
    setHintLevels(prev => {
      const current = prev[exerciseId] || 0;
      const next = current >= hintsCount ? 0 : current + 1;
      return { ...prev, [exerciseId]: next };
    });
  };

  // Insertar carácter estonio en el input activo
  const insertSpecialChar = (char) => {
    if (!activeInputId) return;
    const current = userAnswers[activeInputId] || '';
    handleInputChange(activeInputId, current + char);
  };

  // Comprobar respuesta con motor pedagógico inteligente
  const handleCheckAnswer = async (exercise) => {
    const rawVal = userAnswers[exercise.id] || '';
    const evalResult = evaluateAnswer(rawVal, exercise);

    setFeedback(prev => ({
      ...prev,
      [exercise.id]: evalResult
    }));

    const updatedProg = await workbookService.saveUserAnswer(
      user?.id, 
      selectedWb.id, 
      exercise.id, 
      rawVal, 
      evalResult.isCorrect, 
      Boolean(hintLevels[exercise.id] > 0)
    );
    setProgressData(updatedProg);

    // Reproducir audio si acertó
    if (evalResult.isCorrect) {
      playAudio(exercise.respuesta_correcta);
    }

    // Verificar si se completó el cuaderno
    const totalEx = selectedWb?.secciones?.reduce((acc, sec) => acc + (sec.ejercicios?.length || 0), 0) || 0;
    const correctAnswers = Object.keys(feedback).filter(k => feedback[k]?.isCorrect).length + (evalResult.isCorrect ? 1 : 0);
    if (totalEx > 0 && correctAnswers >= totalEx) {
      setIsCompletedModalOpen(true);
    }
  };

  // Síntesis de voz fonética nativa en estonio con control de velocidad
  const playAudio = (text, customRate = null, onEnd = null) => {
    if (!text || typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'et-EE';
    utterance.rate = customRate || playbackSpeed;
    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }
    window.speechSynthesis.speak(utterance);
  };

  const stopAudio = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlayingFullReading(false);
      setActiveParagraphAudio(null);
    }
  };

  // ── Práctica Oral con Reconocimiento de Voz en Estonio ──
  const handleStartSpeechTest = (index, targetText) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Tu navegador no soporta reconocimiento de voz. Te recomendamos usar Google Chrome o Edge.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'et-EE';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setRecordingIndex(index);
      };

      recognition.onend = () => {
        setRecordingIndex(null);
      };

      recognition.onerror = () => {
        setRecordingIndex(null);
        setOralResults(prev => ({
          ...prev,
          [index]: {
            success: false,
            transcript: '',
            message: 'No pudimos captar tu voz. Por favor intenta de nuevo.'
          }
        }));
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        const cleanTarget = targetText.toLowerCase().replace(/[^a-zõäöüšž0-9]/gi, '');
        const cleanSpoken = transcript.toLowerCase().replace(/[^a-zõäöüšž0-9]/gi, '');

        const isExact = cleanTarget === cleanSpoken;
        const isClose = cleanTarget.includes(cleanSpoken) || cleanSpoken.includes(cleanTarget);

        setOralResults(prev => ({
          ...prev,
          [index]: {
            success: isExact || isClose,
            transcript,
            message: isExact 
              ? '¡Excelente pronunciación! Suena natural y preciso.'
              : isClose
              ? '¡Muy bien! Se entendió la idea principal.'
              : `Has dicho: "${transcript}". Intenta de nuevo prestando atención al acento inicial.`
          }
        }));

        if (isExact || isClose) {
          playAudio('Väga hea!');
        }
      };

      recognition.start();
    } catch (err) {
      console.error('Error starting SpeechRecognition:', err);
      setRecordingIndex(null);
    }
  };

  const toggleHint = (exerciseId) => {
    setShowHints(prev => ({ ...prev, [exerciseId]: !prev[exerciseId] }));
  };

  const toggleSolution = (exerciseId) => {
    setShowSolutions(prev => ({ ...prev, [exerciseId]: !prev[exerciseId] }));
  };

  const handleResetProgress = async () => {
    if (window.confirm('¿Deseas reiniciar todas tus respuestas en este cuaderno?')) {
      await workbookService.resetWorkbookProgress(user?.id, selectedWb.id);
      setUserAnswers({});
      setFeedback({});
      setShowHints({});
      setShowSolutions({});
      setProgressData({ answers: {}, completed: false, score: 0 });
      setIsCompletedModalOpen(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const filteredWorkbooks = workbooks.filter(wb => 
    selectedLevel === 'ALL' || wb.nivel === selectedLevel
  );

  // Cálculos de métricas
  const totalExercises = selectedWb?.secciones?.reduce((acc, sec) => acc + (sec.ejercicios?.length || 0), 0) || 0;
  const answeredCount = Object.keys(userAnswers).filter(k => userAnswers[k]?.trim()).length;
  const correctCount = Object.keys(feedback).filter(k => feedback[k]?.isCorrect).length;
  const progressPct = totalExercises > 0 ? Math.round((correctCount / totalExercises) * 100) : 0;
  const earnedXp = correctCount * 10;

  return (
    <div className="w-full font-sans text-left py-4 space-y-6 print:p-0 print:max-w-full">
      {/* ── ENCABEZADO DE IMPRESIÓN (Visible solo al imprimir) ── */}
      <div className="hidden print:block border-b-2 border-black pb-4 mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="font-extrabold text-xl uppercase tracking-wider">KEELELEEK • TÖÖVIHIK</span>
          <span className="font-mono text-xs">{selectedWb?.nivel} • {selectedWb?.categoria || 'Grammatika'}</span>
        </div>
        <h1 className="text-2xl font-bold">{selectedWb?.titulo}</h1>
        <p className="text-xs text-gray-600 mt-1">{selectedWb?.descripcion}</p>
        <div className="grid grid-cols-3 gap-4 mt-4 pt-3 border-t border-gray-300 text-xs font-mono">
          <div><strong>Estudiante:</strong> _______________________</div>
          <div><strong>Fecha:</strong> _______________________</div>
          <div><strong>Puntuación:</strong> _____ / {totalExercises}</div>
        </div>
      </div>

      {/* ── HEADER PRINCIPAL DE PANTALLA ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-slate-200 pb-6 print:hidden">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E3F5F7] text-[#0072CE] border border-[#CCE7EB] text-xs font-mono font-bold uppercase tracking-wider mb-2">
            <PenTool size={13} />
            <span>{t('cuadernoTag') || 'TÖÖVIHIK • CUADERNO DIGITAL'}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#002244] tracking-tight">
            {t('cuadernoTitle') || 'Cuaderno de Práctica Gramatical'}
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            {t('cuadernoSubtitle') || 'Escribe, declina, corrige oraciones y traduce al estonio con feedback y audio fonético instantáneo.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {answeredCount > 0 && (
            <button
              onClick={handleResetProgress}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-all shadow-sm active:scale-95"
              title="Reiniciar respuestas"
            >
              <RotateCcw size={14} />
              <span>{t('cuadernoReset') || 'Reiniciar'}</span>
            </button>
          )}

          <button
            onClick={() => setIsPrintModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-sm active:scale-95"
            title="Configurar e imprimir hoja de trabajo o guardar como PDF"
          >
            <Printer size={15} />
            <span>{t('cuadernoPrint') || 'Imprimir / PDF'}</span>
          </button>
        </div>
      </div>

      {/* ── BARRA DE PROGRESO Y GAMIFICACIÓN ── */}
      {selectedWb && (
        <div className="mb-6 p-4 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 flex items-center justify-center rounded-2xl bg-[#0072CE] text-white font-extrabold font-mono text-sm border border-blue-400">
              {progressPct}%
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-bold text-slate-800">
                  {correctCount} de {totalExercises} {t('cuadernoCompleted') || 'correctos'}
                </p>
                <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-mono text-[10px] font-bold border border-amber-200 flex items-center gap-1">
                  <Sparkles size={11} />
                  +{earnedXp} XP
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {totalExercises - correctCount > 0 
                  ? (currentLang === 'en' ? `${totalExercises - correctCount} exercises left to master` : currentLang === 'et' ? `Veel ${totalExercises - correctCount} harjutust omandada` : `Faltan ${totalExercises - correctCount} ejercicios por dominar`) 
                  : (t('cuadernoAllDone') || '¡Has completado toda la hoja de trabajo!')}
              </p>
            </div>
          </div>

          <div className="w-full sm:w-64 space-y-1">
            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-[#0072CE] rounded-full"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      )}

      {/* ── TECLADO RÁPIDO DE CARACTERES ESTONIOS ── */}
      <div className="mb-6 p-3 rounded-2xl bg-slate-100/80 border border-slate-200/60 flex items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-2 text-[11px] font-bold text-slate-600">
          <span className="font-mono text-[#0072CE]">{t('cuadernoEstonianChars') || '🇪🇪 Caracteres estonios:'}</span>
          <span className="text-slate-400 text-[10px] hidden sm:inline">{t('cuadernoInsertHint') || '(haz clic para insertar en el campo)'}</span>
        </div>
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {ESTONIAN_LETTERS.map(char => (
            <button
              key={char}
              type="button"
              onClick={() => insertSpecialChar(char)}
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-white hover:bg-[#0072CE] hover:text-white border border-slate-200 text-xs font-bold font-mono transition-colors shadow-2xs active:scale-95"
            >
              {char}
            </button>
          ))}
        </div>
      </div>

      {/* ── ESTANTERÍA DE CUADERNOS DE ESTUDIO (TÖÖVIHIKUD) ── */}
      <div className="space-y-4 mb-8 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-100 text-amber-900">
              <BookOpen size={15} />
            </span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
              Elige tu Cuaderno de Estudio (Töövihik):
            </span>
          </div>

          {/* Filtro por nivel */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs font-mono">
            <span className="text-slate-400 text-[10px] uppercase font-bold px-2 flex items-center gap-1">
              <Filter size={11} /> Nivel:
            </span>
            {['ALL', 'A1', 'A2', 'B1'].map(lvl => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all ${
                  selectedLevel === lvl 
                    ? 'bg-white text-slate-900 shadow-sm font-black' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {lvl === 'ALL' ? 'Todos' : lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Galería de Cuadernos Curriculares */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">
          {filteredWorkbooks.map((wb, wbIdx) => {
            const isSelected = selectedWb?.id === wb.id;
            const totalEx = wb.secciones?.reduce((acc, s) => acc + (s.ejercicios?.length || 0), 0) || 0;

            return (
              <div
                key={wb.id || wbIdx}
                className={`rounded-[26px] p-1 transition-all ${
                  isSelected ? 'ring-2 ring-[#0072CE] bg-[#EBF3F9]/40' : ''
                }`}
              >
                <LearningDeckCard
                  title={wb.titulo.replace(/^Cuaderno:\s*/i, '')}
                  subtitle={wb.descripcion || wb.subtitulo || 'Ejercicios escritos y lectura guiada.'}
                  level={wb.nivel || 'A1'}
                  pinCount={totalEx}
                  progressPercent={isSelected ? 100 : 35}
                  previewItems={[
                    { title: wb.lectura_teorica?.titulo || 'Lectura Bilingüe' },
                    { title: `${totalEx} ejercicios escritos` }
                  ]}
                  primaryActionLabel={isSelected ? 'Cuaderno Abierto ✓' : 'Abrir Cuaderno'}
                  onPrimaryClick={() => handleSelectWorkbook(wb)}
                />
              </div>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="py-24 flex flex-col items-center justify-center text-slate-400 font-mono text-xs">
          <div className="w-8 h-8 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin mb-3"></div>
          <span>Cargando ejercicios interactivos del cuaderno...</span>
        </div>
      ) : selectedWb ? (
        <div className="space-y-8">
          {/* Tarjeta de Información Pedagógica */}
          <div className="p-6 lg:p-8 bg-[#F8FAFC] rounded-3xl border border-slate-200 shadow-2xs print:border-none print:p-0 print:bg-transparent">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 print:hidden">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0072CE] text-white font-mono text-xs font-bold uppercase">
                <BookOpen size={13} />
                {selectedWb.nivel} • {selectedWb.categoria || selectedWb.tema || 'Gramática'}
              </span>
              {selectedWb.tiempo_estimado && (
                <span className="text-xs font-mono text-slate-500">
                  ⏱️ {selectedWb.tiempo_estimado} min estimados
                </span>
              )}
            </div>
            <h2 className="text-2xl font-extrabold text-[#002244] tracking-tight">{selectedWb.titulo}</h2>
            {selectedWb.subtitulo && (
              <p className="text-sm text-[#0072CE] font-semibold mt-1">{selectedWb.subtitulo}</p>
            )}
            <p className="text-xs text-slate-600 mt-2 leading-relaxed max-w-3xl">{selectedWb.descripcion}</p>
          </div>

          {/* CUADERNO DE LECTURA Y GRAMÁTICA (TEORÍA Y COMPRENSIÓN) */}
          {selectedWb.lectura_teorica && selectedWb.lectura_teorica.texto_estonio && (
            <div className="bg-[#FAF8F5] rounded-3xl border-2 border-[#E7E2D8] shadow-md overflow-hidden relative print:border-none print:shadow-none print:bg-white">
              {/* Lomo estético de cuaderno de anillas / encuadernación */}
              <div className="h-2 bg-slate-300" />
              
              <div className="p-6 lg:p-8 space-y-6">
                {/* Cabecera del Cuaderno */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E2D8] pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-amber-100 text-amber-900">
                        <Feather size={16} />
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider font-bold text-amber-900">
                        Töövihik • Lugemine ja Grammatika
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-[#002848] text-[11px] font-bold font-mono">
                        {selectedWb.lectura_teorica.notas_gramaticales?.length || 0} notas de caso
                      </span>
                    </div>
                    <h3 className="text-xl lg:text-2xl font-black text-[#1F2937] tracking-tight font-serif">
                      {selectedWb.lectura_teorica.titulo || 'Lugemistekst (Texto de Lectura)'}
                    </h3>
                    {selectedWb.lectura_teorica.subtitulo && (
                      <p className="text-xs text-amber-900/80 font-medium">
                        {selectedWb.lectura_teorica.subtitulo}
                      </p>
                    )}
                  </div>

                  {/* Barra de herramientas de lectura (Audio y Modo de Vista) */}
                  <div className="flex flex-wrap items-center gap-2 print:hidden">
                    {/* Botón Escuchar / Pausar Texto Completo */}
                    {isPlayingFullReading ? (
                      <button
                        type="button"
                        onClick={stopAudio}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold font-mono shadow-sm transition-all"
                      >
                        <Square size={13} />
                        <span>Peata (Detener)</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setIsPlayingFullReading(true);
                          playAudio(selectedWb.lectura_teorica.texto_estonio, null, () => {
                            setIsPlayingFullReading(false);
                          });
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0072CE] hover:bg-[#005ba3] text-white text-xs font-bold font-mono shadow-sm transition-all"
                        title="Escuchar pronunciación completa en estonio nativo"
                      >
                        <Play size={13} />
                        <span>Kuula teksti (Escuchar)</span>
                      </button>
                    )}

                    {/* Selector de velocidad de audio */}
                    <div className="inline-flex items-center bg-[#EFECE6] p-0.5 rounded-xl text-[11px] font-mono">
                      {[0.75, 0.9, 1.0].map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setPlaybackSpeed(rate)}
                          className={`px-2 py-1 rounded-lg transition-all ${
                            playbackSpeed === rate
                              ? 'bg-white text-slate-900 font-bold shadow-sm'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>

                    {/* Selector de tamaño de letra */}
                    <div className="inline-flex items-center bg-[#EFECE6] p-0.5 rounded-xl text-[11px] font-mono">
                      {[
                        { key: 'sm', label: 'A-' },
                        { key: 'base', label: 'A' },
                        { key: 'lg', label: 'A+' },
                        { key: 'xl', label: 'A++' }
                      ].map((s) => (
                        <button
                          key={s.key}
                          type="button"
                          onClick={() => setReadingFontSize(s.key)}
                          className={`px-2 py-1 rounded-lg transition-all ${
                            readingFontSize === s.key
                              ? 'bg-white text-slate-900 font-bold shadow-sm'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>

                    {/* Selector de modo de lectura */}
                    <div className="inline-flex items-center bg-[#EFECE6] p-0.5 rounded-xl text-xs font-mono">
                      <button
                        type="button"
                        onClick={() => setReadingViewMode('dual')}
                        className={`px-2.5 py-1 rounded-lg transition-all ${
                          readingViewMode === 'dual'
                            ? 'bg-white text-slate-900 font-bold shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Bilingüe
                      </button>
                      <button
                        type="button"
                        onClick={() => setReadingViewMode('estonian')}
                        className={`px-2.5 py-1 rounded-lg transition-all ${
                          readingViewMode === 'estonian'
                            ? 'bg-white text-slate-900 font-bold shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Sólo Estonio
                      </button>
                      {selectedWb.lectura_teorica.traduccion_espanol && (
                        <button
                          type="button"
                          onClick={() => setReadingViewMode('translation')}
                          className={`px-2.5 py-1 rounded-lg transition-all ${
                            readingViewMode === 'translation'
                              ? 'bg-white text-slate-900 font-bold shadow-sm'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          Español
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Barra de utilidades del lector: Resaltado gramatical y Búsqueda contextual */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F4F1EA] p-3 rounded-2xl border border-[#E7E2D8] text-xs font-mono print:hidden">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setHighlightCases(!highlightCases)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all ${
                        highlightCases 
                          ? 'bg-amber-200/70 border-amber-300 text-amber-950 font-bold' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Highlighter size={13} />
                      <span>{highlightCases ? 'Resaltado de casos: ON' : 'Resaltar casos'}</span>
                    </button>
                    <span className="text-slate-500 text-[11px] hidden sm:inline flex items-center gap-1">
                      <Lightbulb size={12} className="text-amber-500 inline mr-1" strokeWidth={1.5} /> Pulsa sobre cualquier frase analizada para ver su explicación
                    </span>
                  </div>

                  <div className="relative">
                    <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchReadingTerm}
                      onChange={(e) => setSearchReadingTerm(e.target.value)}
                      placeholder="Buscar en el texto..."
                      className="pl-7 pr-3 py-1 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#0072CE] w-40 sm:w-48"
                    />
                  </div>
                </div>

                {/* Hoja de Cuaderno: Párrafos de lectura con estilo rayado */}
                <div className="relative bg-white rounded-2xl border border-[#E7E2D8] p-6 lg:p-8 shadow-sm">
                  {/* Línea roja lateral típica de cuaderno */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-rose-200/60 hidden sm:block" />

                  <div className="sm:pl-8 space-y-6">
                    {/* Renderizado de Párrafos */}
                    {selectedWb.lectura_teorica.texto_estonio.split('\n\n').filter(Boolean).map((parrafo, pIdx) => {
                      const parrafoEs = selectedWb.lectura_teorica.traduccion_espanol
                        ? selectedWb.lectura_teorica.traduccion_espanol.split('\n\n')[pIdx] || ''
                        : '';

                      const isAudioActive = activeParagraphAudio === pIdx;
                      const matchesSearch = searchReadingTerm.trim() && (
                        parrafo.toLowerCase().includes(searchReadingTerm.toLowerCase()) ||
                        parrafoEs.toLowerCase().includes(searchReadingTerm.toLowerCase())
                      );

                      const fontSizeClasses = {
                        sm: 'text-sm lg:text-base',
                        base: 'text-base lg:text-lg',
                        lg: 'text-lg lg:text-xl',
                        xl: 'text-xl lg:text-2xl'
                      }[readingFontSize] || 'text-base lg:text-lg';

                      return (
                        <div 
                          key={pIdx} 
                          className={`group p-4 rounded-xl transition-all border ${
                            isAudioActive
                              ? 'bg-blue-50/60 border-blue-200'
                              : matchesSearch
                              ? 'bg-amber-100/60 border-amber-300 ring-2 ring-amber-300'
                              : 'hover:bg-amber-50/40 border-transparent hover:border-amber-100'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] font-bold text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded">
                                Párrafo {pIdx + 1}
                              </span>
                              {matchesSearch && (
                                <span className="font-mono text-[10px] font-bold text-amber-700 bg-amber-200/80 px-1.5 py-0.5 rounded">
                                  Coincidencia
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 print:hidden">
                              <button
                                type="button"
                                onClick={() => {
                                  if (isAudioActive) {
                                    stopAudio();
                                  } else {
                                    setActiveParagraphAudio(pIdx);
                                    playAudio(parrafo, null, () => setActiveParagraphAudio(null));
                                  }
                                }}
                                className={`p-1.5 rounded-lg transition-all ${
                                  isAudioActive 
                                    ? 'bg-[#0072CE] text-white shadow-sm' 
                                    : 'text-slate-400 hover:text-[#0072CE] hover:bg-slate-100'
                                }`}
                                title={isAudioActive ? 'Pausar audio' : 'Escuchar párrafo'}
                              >
                                {isAudioActive ? <Square size={14} /> : <Volume2 size={15} />}
                              </button>
                            </div>
                          </div>

                          {/* Texto en Estonio con resaltado de términos analizados */}
                          {(readingViewMode === 'dual' || readingViewMode === 'estonian') && (
                            <p className={`${fontSizeClasses} font-serif text-[#1F2937] leading-relaxed tracking-wide select-text`}>
                              {highlightCases && selectedWb.lectura_teorica.notas_gramaticales?.length > 0 ? (
                                // Renderizado de texto con mención destacada de notas
                                parrafo.split(new RegExp(`(${selectedWb.lectura_teorica.notas_gramaticales.map(n => n.frase_estonia.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).filter(Boolean).join('|')})`, 'gi')).map((chunk, cIdx) => {
                                  const matchingNote = selectedWb.lectura_teorica.notas_gramaticales.find(
                                    n => n.frase_estonia.toLowerCase() === chunk.toLowerCase()
                                  );

                                  if (matchingNote) {
                                    const noteIdx = selectedWb.lectura_teorica.notas_gramaticales.indexOf(matchingNote);
                                    const isSelected = selectedGrammarNote === noteIdx;

                                    return (
                                      <button
                                        key={cIdx}
                                        type="button"
                                        onClick={() => setSelectedGrammarNote(isSelected ? null : noteIdx)}
                                        className={`inline-block font-bold rounded px-1 transition-all text-left ${
                                          isSelected 
                                            ? 'bg-[#0072CE] text-white shadow-sm ring-2 ring-blue-300' 
                                            : 'bg-amber-200/70 hover:bg-amber-300/80 text-amber-950 underline decoration-amber-400 decoration-2 underline-offset-2'
                                        }`}
                                        title={`Ver caso: ${matchingNote.caso}`}
                                      >
                                        {chunk}
                                      </button>
                                    );
                                  }
                                  return <span key={cIdx}>{chunk}</span>;
                                })
                              ) : (
                                parrafo
                              )}
                            </p>
                          )}

                          {/* Traducción al Español */}
                          {(readingViewMode === 'dual' || readingViewMode === 'translation') && parrafoEs && (
                            <p className={`text-sm text-slate-600 leading-relaxed font-sans italic ${
                              readingViewMode === 'dual' ? 'mt-2 pt-2 border-t border-slate-100 text-slate-500' : ''
                            }`}>
                              {parrafoEs}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Desglose Gramatical Interactivo (Cuaderno de Apuntes Gramaticales) */}
                {selectedWb.lectura_teorica.notas_gramaticales && selectedWb.lectura_teorica.notas_gramaticales.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-700">
                      <BookMarked size={14} className="text-[#0072CE]" />
                      <span>Glosario Gramatical y Análisis de Casos:</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedWb.lectura_teorica.notas_gramaticales.map((nota, nIdx) => {
                        const caseSlug = getCaseSlugFromNote(nota.caso);
                        return (
                          <div 
                            key={nIdx}
                            onClick={() => setSelectedGrammarNote(selectedGrammarNote === nIdx ? null : nIdx)}
                            className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                              selectedGrammarNote === nIdx
                                ? 'bg-blue-50/80 border-[#0072CE] shadow-sm'
                                : 'bg-white border-slate-200/90 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2 mb-1.5 flex-wrap">
                              <div className="flex items-center gap-2">
                                <span className="font-serif font-bold text-sm text-[#002244]">
                                  {nota.frase_estonia}
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    playAudio(nota.frase_estonia);
                                  }}
                                  className="text-slate-400 hover:text-[#0072CE] p-0.5 rounded transition-all print:hidden"
                                  title="Pronunciar término"
                                >
                                  <Volume2 size={13} />
                                </button>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="px-2 py-0.5 rounded-full bg-blue-100/80 text-[#0072CE] font-mono text-[10px] font-bold border border-blue-200/50 shrink-0">
                                  {nota.caso || 'Gramática'}
                                </span>
                                {caseSlug && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      navigate(`/gramatica/caso/${caseSlug}`);
                                    }}
                                    className="px-2 py-0.5 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white font-mono text-[9.5px] font-bold flex items-center gap-0.5 transition-all cursor-pointer shadow-2xs print:hidden active:scale-95"
                                    title={`Ir a la lección del caso ${nota.caso}`}
                                  >
                                    <span>Ver caso</span>
                                    <ChevronRight size={10} />
                                  </button>
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {nota.explicacion}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MÓDULO DE ESCUCHA Y HABLA ORAL INTERACTIVA (FONÉTICA Y PRONUNCIACIÓN) */}
          {selectedWb.modulo_oral_audio?.ejemplos?.length > 0 && (
            <div className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-200/90 shadow-sm space-y-6 print:hidden">
              {/* Encabezado limpio y sobrio */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#E3F5F7] text-[#0072CE] flex items-center justify-center">
                      <Headphones size={15} />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider font-bold text-slate-700">
                      Kuulamine ja Kõnelemine • Práctica Oral y Fonética
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#002244] tracking-tight">
                    {selectedWb.modulo_oral_audio.titulo || 'Escucha y Habla en Estonio'}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
                    {selectedWb.modulo_oral_audio.instrucciones || 
                      'Escucha la pronunciación nativa de cada ejemplo del tema y presiona el botón de micrófono para practicar tu entonación.'}
                  </p>
                </div>
              </div>

              {/* Grid de Frases de Práctica Oral */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedWb.modulo_oral_audio.ejemplos.map((ej, idx) => {
                  const isRecording = recordingIndex === idx;
                  const result = oralResults[idx];

                  return (
                    <div
                      key={idx}
                      className={`p-5 rounded-2xl border transition-all space-y-3.5 ${
                        isRecording 
                          ? 'bg-blue-50/60 border-[#0072CE] ring-2 ring-[#0072CE]/20' 
                          : result?.success
                          ? 'bg-emerald-50/40 border-emerald-300/80'
                          : 'bg-[#F8FAFC] border-slate-200/80 hover:border-slate-300'
                      }`}
                    >
                      {/* Cabecera de la Frase */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-md bg-white border border-slate-200 text-slate-600 font-mono text-[10px] font-bold flex items-center justify-center shadow-2xs">
                            {idx + 1}
                          </span>
                          {ej.caso_o_enfoque && (
                            <span className="px-2 py-0.5 rounded-md bg-[#E3F5F7] text-[#0072CE] font-mono text-[10px] font-bold border border-[#CCE7EB]">
                              {ej.caso_o_enfoque}
                            </span>
                          )}
                        </div>

                        {/* Botón Escuchar Frase Modelo */}
                        <button
                          type="button"
                          onClick={() => playAudio(ej.frase_estonio)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-[#0072CE] text-xs font-bold font-mono transition-all shadow-2xs"
                          title="Escuchar pronunciación nativa"
                        >
                          <Volume2 size={13} className="text-[#0072CE]" />
                          <span>Escuchar</span>
                        </button>
                      </div>

                      {/* Frase en Estonio y Traducción */}
                      <div className="space-y-0.5">
                        <p className="text-base lg:text-lg font-serif font-bold text-[#002244] tracking-tight">
                          {ej.frase_estonio}
                        </p>
                        <p className="text-xs text-slate-500 italic font-sans">
                          {ej.traduccion_espanol}
                        </p>
                      </div>

                      {/* Guía Fonética Sobria */}
                      {ej.fonetica_guia && (
                        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 text-[11px] text-slate-600 leading-relaxed font-sans flex items-start gap-2 shadow-2xs">
                          <Lightbulb size={13} className="text-[#0072CE] shrink-0 mt-0.5" strokeWidth={1.5} />
                          <span>{ej.fonetica_guia}</span>
                        </div>
                      )}

                      {/* Botón de Práctica de Habla con Micrófono */}
                      <div className="pt-2 border-t border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleStartSpeechTest(idx, ej.frase_estonio)}
                          className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all ${
                            isRecording
                              ? 'bg-rose-600 text-white shadow-sm ring-2 ring-rose-300'
                              : 'bg-slate-900 hover:bg-[#0072CE] text-white shadow-2xs active:scale-95'
                          }`}
                        >
                          <Mic size={14} className={isRecording ? 'animate-pulse' : ''} />
                          <span>{isRecording ? 'Escuchando tu voz...' : 'Presionar y Pronunciar'}</span>
                        </button>

                        {/* Estado del feedback de voz */}
                        {result && (
                          <div className={`text-[11px] font-mono font-bold flex items-center gap-1.5 ${
                            result.success ? 'text-emerald-700' : 'text-amber-800'
                          }`}>
                            {result.success ? <Check size={13} /> : <AlertCircle size={13} />}
                            <span className="line-clamp-1">{result.message}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Separador de Práctica */}
          <div className="flex items-center gap-3 pt-2">
            <div className="h-px bg-slate-200 flex-1" />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white font-mono text-xs font-bold uppercase tracking-wider">
              <PenTool size={12} />
              <span>Harjutused • Ejercicios Prácticos</span>
            </span>
            <div className="h-px bg-slate-200 flex-1" />
          </div>

          {/* Secciones y Ejercicios */}
          {selectedWb.secciones?.map((sec, secIdx) => (
            <div key={sec.id || secIdx} className="bg-white rounded-3xl border border-slate-200 p-6 lg:p-8 space-y-6 shadow-sm print:border-none print:p-0 print:shadow-none">
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="w-7 h-7 rounded-xl bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center">
                    {secIdx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-[#002244]">{sec.titulo}</h3>
                </div>
                <p className="text-xs text-slate-500 mt-1 pl-9">{sec.instrucciones}</p>
              </div>

              <div className="space-y-6">
                {sec.ejercicios?.map((ex, exIdx) => {
                  const currentFeedback = feedback[ex.id];
                  const isAnswered = Boolean(userAnswers[ex.id]);

                  return (
                    <div 
                      key={ex.id || exIdx} 
                      className={`p-5 rounded-2xl border transition-all ${
                        currentFeedback?.isCorrect 
                          ? 'bg-emerald-50/40 border-emerald-200/80' 
                          : currentFeedback 
                          ? 'bg-rose-50/30 border-rose-200/80' 
                          : 'bg-slate-50/70 border-slate-200/80 hover:border-slate-300'
                      }`}
                    >
                      {/* Cabecera del Ejercicio */}
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-slate-400 uppercase font-bold">
                              Ejercicio {secIdx + 1}.{exIdx + 1} • {ex.tipo}
                            </span>
                            {ex.palabra_base && (
                              <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#0072CE] font-mono text-[10px] font-bold border border-blue-100">
                                Base: {ex.palabra_base}
                              </span>
                            )}
                            {ex.puntos_xp && (
                              <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold font-mono">
                                +{ex.puntos_xp} XP
                              </span>
                            )}
                          </div>
                          
                          <p className="text-sm font-bold text-slate-800 pt-0.5">
                            {ex.instruccion}
                          </p>
                        </div>

                        {/* Botones de ayuda (Pistas Progresivas, Audio y Solución) */}
                        <div className="flex items-center gap-1.5 print:hidden">
                          {ex.respuesta_correcta && (
                            <button
                              onClick={() => playAudio(ex.respuesta_correcta)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-[#0072CE] hover:bg-blue-50 transition-colors"
                              title="Escuchar pronunciación estonia"
                            >
                              <Volume2 size={16} />
                            </button>
                          )}

                          {(() => {
                            const exHints = generateProgressiveHints(ex);
                            const currentHintLvl = hintLevels[ex.id] || 0;
                            return (
                              <button
                                onClick={() => cycleHint(ex.id, exHints.length)}
                                className={`px-2 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1 transition-colors ${
                                  currentHintLvl > 0
                                    ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                                    : 'text-slate-400 hover:text-amber-600 hover:bg-amber-50'
                                }`}
                                title="Pistas pedagógicas progresivas"
                              >
                                <HelpCircle size={15} />
                                <span>{currentHintLvl > 0 ? `Pista ${currentHintLvl}/${exHints.length}` : 'Pista'}</span>
                              </button>
                            );
                          })()}

                          <button
                            onClick={() => toggleSolution(ex.id)}
                            className={`p-1.5 rounded-lg transition-colors ${
                              showSolutions[ex.id]
                                ? 'bg-indigo-100 text-indigo-700'
                                : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
                            }`}
                            title="Revelar solución"
                          >
                            <Eye size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Pistas Progresivas Multinivel */}
                      {(() => {
                        const exHints = generateProgressiveHints(ex);
                        const currentHintLvl = hintLevels[ex.id] || 0;
                        if (currentHintLvl <= 0) return null;
                        const activeHint = exHints[currentHintLvl - 1];

                        return (
                          <motion.div 
                            initial={{ opacity: 0, y: -5 }} 
                            animate={{ opacity: 1, y: 0 }}
                            className="p-3.5 mb-3 rounded-2xl bg-amber-50/90 border border-amber-200/90 text-xs text-amber-950 space-y-1.5 shadow-2xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-amber-900 flex items-center gap-1.5">
                                <Lightbulb size={14} className="text-amber-600" />
                                <span>Nivel {activeHint.nivel}: {activeHint.titulo}</span>
                              </span>
                              <button
                                onClick={() => cycleHint(ex.id, exHints.length)}
                                className="text-[10px] font-bold text-amber-700 hover:underline uppercase"
                              >
                                {currentHintLvl < exHints.length ? 'Siguiente pista →' : 'Cerrar pista ✕'}
                              </button>
                            </div>
                            <p className="text-[11px] leading-relaxed text-amber-900">
                              {activeHint.texto}
                            </p>
                          </motion.div>
                        );
                      })()}

                      {/* Solución revelada */}
                      {showSolutions[ex.id] && (
                        <motion.div 
                          initial={{ opacity: 0, y: -5 }} 
                          animate={{ opacity: 1, y: 0 }}
                          className="p-3.5 mb-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-900 space-y-1"
                        >
                          <p className="flex items-center gap-1">
                            <Key size={13} className="inline text-indigo-600 shrink-0" strokeWidth={1.5} />
                            <strong>Solución oficial:</strong>{' '}
                            <span className="font-mono font-bold text-indigo-700">{ex.respuesta_correcta}</span>
                          </p>
                          {ex.respuestas_aceptables?.length > 1 && (
                            <p className="text-[11px] text-indigo-600">
                              Otras variantes aceptadas: {ex.respuestas_aceptables.join(', ')}
                            </p>
                          )}
                        </motion.div>
                      )}

                      {/* ── TIPO 1: RELLENAR ESPACIOS (In-line o Campo guiado) ── */}
                      {ex.tipo === 'completar' && (
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1 print:hidden">
                          <input
                            type="text"
                            placeholder="Escribe la forma declinada en estonio..."
                            value={userAnswers[ex.id] || ''}
                            onFocus={() => setActiveInputId(ex.id)}
                            onChange={(e) => handleInputChange(ex.id, e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleCheckAnswer(ex)}
                            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0072CE]/20 focus:border-[#0072CE]"
                          />
                          <button
                            onClick={() => handleCheckAnswer(ex)}
                            disabled={!isAnswered}
                            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                              isAnswered
                                ? 'bg-[#0072CE] hover:bg-[#005bb5] text-white shadow-sm active:scale-95'
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            Comprobar
                          </button>
                        </div>
                      )}

                      {/* ── TIPO 2: CORREGIR ORACIÓN ── */}
                      {ex.tipo === 'corregir' && (
                        <div className="space-y-2 pt-1 print:hidden">
                          {ex.contexto_oracion && (
                            <div className="p-2.5 rounded-xl bg-rose-50/60 border border-rose-100 text-xs text-rose-800 font-mono flex items-center gap-1.5">
                              <XCircle size={14} className="text-rose-600 shrink-0" strokeWidth={1.5} />
                              <span>Frase incorrecta: "{ex.contexto_oracion}"</span>
                            </div>
                          )}
                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            <input
                              type="text"
                              placeholder="Escribe la versión corregida en estonio..."
                              value={userAnswers[ex.id] || ''}
                              onFocus={() => setActiveInputId(ex.id)}
                              onChange={(e) => handleInputChange(ex.id, e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && handleCheckAnswer(ex)}
                              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0072CE]/20 focus:border-[#0072CE]"
                            />
                            <button
                              onClick={() => handleCheckAnswer(ex)}
                              disabled={!isAnswered}
                              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                                isAnswered
                                  ? 'bg-[#0072CE] hover:bg-[#005bb5] text-white shadow-sm active:scale-95'
                                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                              }`}
                            >
                              Comprobar
                            </button>
                          </div>
                        </div>
                      )}

                      {/* ── TIPO 3: TRADUCIR FRASE ── */}
                      {ex.tipo === 'traducir' && (
                        <div className="space-y-2 pt-1 print:hidden">
                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            <input
                              type="text"
                              placeholder="Escribe la traducción al estonio..."
                              value={userAnswers[ex.id] || ''}
                              onFocus={() => setActiveInputId(ex.id)}
                              onChange={(e) => handleInputChange(ex.id, e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && handleCheckAnswer(ex)}
                              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0072CE]/20 focus:border-[#0072CE]"
                            />
                            <button
                              onClick={() => handleCheckAnswer(ex)}
                              disabled={!isAnswered}
                              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                                isAnswered
                                  ? 'bg-[#0072CE] hover:bg-[#005bb5] text-white shadow-sm active:scale-95'
                                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                              }`}
                            >
                              Comprobar
                            </button>
                          </div>
                        </div>
                      )}

                      {/* ── TIPO 4: OPCIÓN MÚLTIPLE ── */}
                      {ex.tipo === 'opcion_multiple' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1 print:hidden">
                          {ex.opciones?.map((opc, opcIdx) => (
                            <button
                              key={opcIdx}
                              onClick={() => {
                                handleInputChange(ex.id, opc);
                                handleCheckAnswer({ ...ex, respuesta_correcta: ex.respuesta_correcta });
                              }}
                              className={`p-3.5 rounded-xl border text-xs font-bold text-left transition-all ${
                                userAnswers[ex.id] === opc
                                  ? 'bg-[#0072CE] text-white border-[#0072CE] shadow-sm'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              {opc}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Renglón para escritura manual en modo imprimible (Fase 16) */}
                      <div className={`hidden print:block ${lineSpacing === 'wide' ? 'handwriting-line-wide' : 'handwriting-line'}`} />
                      
                      {/* Pista impresa si fue activada */}
                      {printWithHints && ex.pista && (
                        <div className="hidden print:block text-[9pt] italic text-gray-600 mt-1.5">
                          <em>Pista pedagógica: {ex.pista}</em>
                        </div>
                      )}

                      {/* ── FEEDBACK PEDAGÓGICO INTELIGENTE (FASE 15) ── */}
                      {currentFeedback && (
                        <motion.div 
                          initial={{ opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-4 rounded-2xl text-xs flex items-start gap-3 print:hidden ${
                            currentFeedback.status === 'correct'
                              ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' 
                              : currentFeedback.status === 'char_warning'
                              ? 'bg-amber-50 text-amber-950 border border-amber-300'
                              : currentFeedback.status === 'case_error'
                              ? 'bg-indigo-50 text-indigo-950 border border-indigo-200'
                              : currentFeedback.status === 'typo'
                              ? 'bg-orange-50 text-orange-950 border border-orange-200'
                              : 'bg-rose-50 text-rose-900 border border-rose-200'
                          }`}
                        >
                          {currentFeedback.status === 'correct' ? (
                            <CheckCircle size={18} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                          ) : currentFeedback.status === 'char_warning' ? (
                            <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                          ) : currentFeedback.status === 'case_error' ? (
                            <Lightbulb size={18} className="text-indigo-600 flex-shrink-0 mt-0.5" />
                          ) : currentFeedback.status === 'typo' ? (
                            <AlertCircle size={18} className="text-orange-600 flex-shrink-0 mt-0.5" />
                          ) : (
                            <XCircle size={18} className="text-rose-600 flex-shrink-0 mt-0.5" />
                          )}

                          <div className="space-y-1">
                            <p className="font-bold text-xs">{currentFeedback.message}</p>
                            {currentFeedback.pedagogicalTip && (
                              <p className="text-slate-600 text-[11px] leading-relaxed pt-0.5 flex items-start gap-1">
                                <Lightbulb size={13} className="text-amber-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                                <span><strong>Orientación:</strong> {currentFeedback.pedagogicalTip}</span>
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* ── CLAVE DE RESPUESTAS AL FINAL DE LA IMPRESIÓN (DESPRENDIBLE) ── */}
          {printWithAnswers && (
            <div className="hidden print:block print-page-break mt-12 pt-8 border-t-2 border-black text-xs font-sans">
              <div className="flex justify-between items-center border-b border-black pb-2 mb-4">
                <h3 className="font-bold text-sm uppercase tracking-wider">VASTUSED • CLAVE DE RESPUESTAS OFICIALES</h3>
                <span className="font-mono text-[10px]">Página de corrección desprendible</span>
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                {selectedWb.secciones?.flatMap((sec, sIdx) => 
                  sec.ejercicios?.map((ex, eIdx) => (
                    <div key={ex.id} className="border-b border-gray-200 py-1.5 space-y-0.5">
                      <div className="flex items-center justify-between">
                        <strong>#{sIdx + 1}.{eIdx + 1}:</strong>
                        <span className="font-mono font-bold text-black">{ex.respuesta_correcta}</span>
                      </div>
                      {ex.explicacion && (
                        <p className="text-[9pt] text-gray-600 italic leading-snug">
                          {ex.explicacion}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="py-24 text-center text-slate-400 text-xs">
          No hay cuadernos disponibles para el filtro actual.
        </div>
      )}

      {/* ECOSISTEMA INTERCONECTADO DE PRÁCTICA (TODO CONECTADO) */}
      <div className="bg-[#FAF8F5] rounded-[28px] border border-[#E8E2D7] p-6 sm:p-7 space-y-4 text-left print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8E2D7] pb-3">
          <div>
            <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
              Ecosistema Keeleleek • Cuaderno Interconectado
            </span>
            <h4 className="text-base font-black text-[#111111]">
              Continúa practicando los conceptos de este cuaderno en los demás módulos
            </h4>
          </div>
          <span className="text-xs text-slate-500 font-medium">Navegación nativa integrada</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => navigate('/gramatica')}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Layers size={16} />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">14 Casos Gramaticales</span>
              <span className="text-[10.5px] text-slate-500">Tablas y teoría completa</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/ruta')}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white flex items-center justify-center transition-colors">
              <BookOpen size={16} />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Hoja de Ruta Oficial</span>
              <span className="text-[10.5px] text-slate-500">Temas y certificación MCER</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/practica')}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Sparkles size={16} />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Juegos Drops</span>
              <span className="text-[10.5px] text-slate-500">Desafíos rápidos de tiempo</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/situaciones')}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition-colors">
              <MessageCircle size={16} />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Diálogos en Tallin</span>
              <span className="text-[10.5px] text-slate-500">Roleplay de la vida diaria</span>
            </div>
          </button>
        </div>
      </div>

      {/* ── MODAL: CONFIGURACIÓN DE IMPRESIÓN / PDF (FASE 16) ── */}
      <AnimatePresence>
        {isPrintModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-xs border border-slate-200/80 border border-slate-100 text-left"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-blue-50 text-[#0072CE]">
                    <Printer size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#002244]">Configurar Hoja Imprimible</h3>
                    <p className="text-[11px] text-slate-500 font-mono">Töövihik PDF • A4 / Letter</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsPrintModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 text-xs">
                {/* Cuaderno a imprimir */}
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <span className="font-mono text-[10px] text-[#0072CE] font-bold uppercase block mb-0.5">
                    {selectedWb?.nivel} • {selectedWb?.categoria || 'Gramática'}
                  </span>
                  <p className="font-bold text-slate-800 text-xs">{selectedWb?.titulo}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{totalExercises} ejercicios prácticos</p>
                </div>

                {/* Opción 1: Clave de soluciones desprendible */}
                <label className="flex items-start gap-3 p-3 rounded-2xl border border-slate-200 hover:border-slate-300 cursor-pointer transition-all">
                  <input
                    type="checkbox"
                    checked={printWithAnswers}
                    onChange={(e) => setPrintWithAnswers(e.target.checked)}
                    className="mt-0.5 rounded text-[#0072CE] focus:ring-[#0072CE]"
                  />
                  <div>
                    <p className="font-bold text-slate-800">Incluir Clave de Respuestas (Vastused)</p>
                    <p className="text-[11px] text-slate-500">
                      Se imprime en una hoja independiente al final del documento con las explicaciones morfológicas.
                    </p>
                  </div>
                </label>

                {/* Opción 2: Pistas pedagógicas */}
                <label className="flex items-start gap-3 p-3 rounded-2xl border border-slate-200 hover:border-slate-300 cursor-pointer transition-all">
                  <input
                    type="checkbox"
                    checked={printWithHints}
                    onChange={(e) => setPrintWithHints(e.target.checked)}
                    className="mt-0.5 rounded text-[#0072CE] focus:ring-[#0072CE]"
                  />
                  <div>
                    <p className="font-bold text-slate-800">Incluir Pistas en cada ejercicio</p>
                    <p className="text-[11px] text-slate-500">
                      Imprime una breve pista de ayuda tipográfica en letra cursiva debajo de la oración.
                    </p>
                  </div>
                </label>

                {/* Opción 3: Espaciado de renglón */}
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 block text-[11px]">Espacio para escribir a mano:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setLineSpacing('standard')}
                      className={`p-2.5 rounded-xl border text-center font-bold text-xs transition-all ${
                        lineSpacing === 'standard'
                          ? 'bg-[#0072CE] text-white border-[#0072CE]'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      Estándar (18pt)
                    </button>
                    <button
                      type="button"
                      onClick={() => setLineSpacing('wide')}
                      className={`p-2.5 rounded-xl border text-center font-bold text-xs transition-all ${
                        lineSpacing === 'wide'
                          ? 'bg-[#0072CE] text-white border-[#0072CE]'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      Amplio (26pt)
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsPrintModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 text-xs"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPrintModalOpen(false);
                    setTimeout(() => window.print(), 250);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#005bb5] text-white font-bold text-xs shadow-md transition-all active:scale-95 flex items-center justify-center gap-1.5"
                >
                  <Printer size={14} />
                  <span>Imprimir / PDF</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── MODAL: CUADERNO COMPLETADO (GAMIFICACIÓN) ── */}
      <AnimatePresence>
        {isCompletedModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl max-w-md w-full p-8 text-center space-y-6 shadow-xs border border-slate-200/80 border border-slate-100"
            >
              <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200 text-amber-600 mx-auto flex items-center justify-center shadow-xs">
                <Trophy size={32} />
              </div>

              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-[#0072CE] uppercase tracking-wider">
                  ¡Palju õnne! • ¡Enhorabuena!
                </span>
                <h3 className="text-2xl font-extrabold text-[#002244]">
                  ¡Cuaderno Completado!
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Has respondido todos los ejercicios prácticos de <strong>{selectedWb?.titulo}</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-around font-mono text-xs">
                <div>
                  <p className="text-slate-500 text-[10px]">Aciertos</p>
                  <p className="text-base font-extrabold text-slate-800">{correctCount} / {totalExercises}</p>
                </div>
                <div className="w-px h-8 bg-amber-200" />
                <div>
                  <p className="text-slate-500 text-[10px]">Puntos XP</p>
                  <p className="text-base font-extrabold text-amber-700">+{earnedXp} XP</p>
                </div>
                <div className="w-px h-8 bg-amber-200" />
                <div>
                  <p className="text-slate-500 text-[10px]">Precisión</p>
                  <p className="text-base font-extrabold text-emerald-700">{progressPct}%</p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setIsCompletedModalOpen(false)}
                  className="w-full py-3 rounded-2xl bg-[#0072CE] hover:bg-[#005bb5] text-white font-bold text-xs shadow-md transition-all active:scale-95"
                >
                  Continuar repasando
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CuadernoView;
