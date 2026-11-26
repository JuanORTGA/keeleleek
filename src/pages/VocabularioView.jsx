import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { vocabularyService } from '../services/vocabularyService';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useLesson } from '../hooks/useLesson';
import { useTranslation } from '../stores/useLanguageStore';
import { calculateNextReview, isDueForReview } from '../utils/srs';
import { LearningCard, LearningDeckCard } from '../components/ui/LearningCard';
import {
  Volume2, Play, Square, Search, Bookmark,
  BookmarkCheck, Sparkles, Filter, ChevronRight,
  Eye, EyeOff, LayoutGrid, List, Sparkle, Layers,
  Table, ChevronDown, Check, Info, X, ArrowLeft, ArrowRight,
  BookOpen, Compass, Award, ArrowUpRight, CheckCircle2, RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Definición canónica de los 14 casos para declinación y ejemplos
const ESTONIAN_14_CASES = [
  { num: 1, est: 'Nimetav', esp: 'Nominativo', preg: 'Kes? Mis?', suf: '—', suf_pl: '-d', uso: 'Sujeto / ¿Quién? ¿Qué?' },
  { num: 2, est: 'Omastav', esp: 'Genitivo', preg: 'Kelle? Mille?', suf: '(vocal)', suf_pl: '-de/-te', uso: 'Posesión ("de...") y base' },
  { num: 3, est: 'Osastav', esp: 'Partitivo', preg: 'Keda? Mida?', suf: '-t / -d', suf_pl: '-sid/-eid', uso: 'Objeto parcial / cantidad' },
  { num: 4, est: 'Sisseütlev', esp: 'Illativo', preg: 'Kuhu?', suf: '-sse', suf_pl: '-tesse', uso: 'Hacia dentro' },
  { num: 5, est: 'Seesütlev', esp: 'Inesivo', preg: 'Kus?', suf: '-s', suf_pl: '-tes', uso: 'Dentro de' },
  { num: 6, est: 'Seestütlev', esp: 'Elativo', preg: 'Kust?', suf: '-st', suf_pl: '-test', uso: 'Desde dentro / de' },
  { num: 7, est: 'Alaleütlev', esp: 'Alativo', preg: 'Kuhu? Kellele?', suf: '-le', suf_pl: '-tele', uso: 'Hacia superficie / a alguien' },
  { num: 8, est: 'Alalütlev', esp: 'Adesivo', preg: 'Kus? Kellel?', suf: '-l', suf_pl: '-tel', uso: 'Sobre / Posesión (Mul on)' },
  { num: 9, est: 'Alaltütlev', esp: 'Ablativo', preg: 'Kust? Kellelt?', suf: '-lt', suf_pl: '-telt', uso: 'Desde la superficie / de alguien' },
  { num: 10, est: 'Saav', esp: 'Translativo', preg: 'Kelleks?', suf: '-ks', suf_pl: '-teks', uso: 'Transformarse en / para' },
  { num: 11, est: 'Rajav', esp: 'Terminativo', preg: 'Kuni?', suf: '-ni', suf_pl: '-teni', uso: 'Hasta' },
  { num: 12, est: 'Olev', esp: 'Esivo', preg: 'Kena?', suf: '-na', suf_pl: '-tena', uso: 'En calidad de / como' },
  { num: 13, est: 'Ilmaütlev', esp: 'Abesivo', preg: 'Ilma milleta?', suf: '-ta', suf_pl: '-teta', uso: 'Sin' },
  { num: 14, est: 'Kaasaütlev', esp: 'Comitativo', preg: 'Kellega?', suf: '-ga', suf_pl: '-tega', uso: 'Con / en compañía de' }
];

const getSlugFromCaseNum = (num) => {
  const map = {
    1: 'nimetav',
    2: 'omastav',
    3: 'osastav',
    4: 'sisseytlev',
    5: 'seesytlev',
    6: 'seestytlev',
    7: 'alaleutlev',
    8: 'alalytlev',
    9: 'alaltutlev',
    10: 'saav',
    11: 'rajav',
    12: 'olev',
    13: 'ilmaytlev',
    14: 'kaasaytlev'
  };
  return map[num] || 'nimetav';
};

// Helper pedagógico para calcular formas y ejemplos declinados en los 14 casos
function getWord14Cases(wordItem) {
  const nom = wordItem.palabra || wordItem.word || '';
  const gen = wordItem.genitivo || (nom.endsWith('a') || nom.endsWith('e') || nom.endsWith('i') || nom.endsWith('o') || nom.endsWith('u') ? nom : `${nom}i`);
  const part = wordItem.partitivo || (nom.endsWith('a') || nom.endsWith('e') ? `${nom}t` : `${nom}it`);
  const esp = wordItem.traduccion || wordItem.translation || nom;

  const stem = gen; // En estonio los casos 4 al 14 se derivan de la raíz del genitivo

  return [
    { num: 1, caso: 'Nimetav (Nominativo)', pregunta: 'Kes? Mis?', forma: nom, ejemplo: `See on ${nom}.`, ejemplo_es: `Esto/a es un/a ${esp}.` },
    { num: 2, caso: 'Omastav (Genitivo)', pregunta: 'Kelle? Mille?', forma: gen, ejemplo: `See on ${gen} osa.`, ejemplo_es: `Esta es la parte del/de la ${esp}.` },
    { num: 3, caso: 'Osastav (Partitivo)', pregunta: 'Keda? Mida?', forma: part, ejemplo: `Ma näen ${part}.`, ejemplo_es: `Veo un/a ${esp}.` },
    { num: 4, caso: 'Sisseütlev (Illativo)', pregunta: 'Kuhu?', forma: `${stem}sse`, ejemplo: `Suunatud ${stem}sse.`, ejemplo_es: `Hacia dentro del/de la ${esp}.` },
    { num: 5, caso: 'Seesütlev (Inesivo)', pregunta: 'Kus?', forma: `${stem}s`, ejemplo: `See on ${stem}s.`, ejemplo_es: `Está dentro de ${esp}.` },
    { num: 6, caso: 'Seestütlev (Elativo)', pregunta: 'Kust?', forma: `${stem}st`, ejemplo: `Me räägime ${stem}st.`, ejemplo_es: `Hablamos de ${esp}.` },
    { num: 7, caso: 'Alaleütlev (Alativo)', pregunta: 'Kuhu?', forma: `${stem}le`, ejemplo: `Tähelepanu ${stem}le.`, ejemplo_es: `Atención a/hacia ${esp}.` },
    { num: 8, caso: 'Alalütlev (Adesivo)', pregunta: 'Kus?', forma: `${stem}l`, ejemplo: `${stem}l on väärtus.`, ejemplo_es: `El/la ${esp} tiene un valor.` },
    { num: 9, caso: 'Alaltütlev (Ablativo)', pregunta: 'Kust?', forma: `${stem}lt`, ejemplo: `Tagasi ${stem}lt.`, ejemplo_es: `De vuelta del/de la ${esp}.` },
    { num: 10, caso: 'Saav (Translativo)', pregunta: 'Kelleks?', forma: `${stem}ks`, ejemplo: `Saab heaks ${stem}ks.`, ejemplo_es: `Se convierte en un/a buen/a ${esp}.` },
    { num: 11, caso: 'Rajav (Terminativo)', pregunta: 'Kuni?', forma: `${stem}ni`, ejemplo: `Kuni ${stem}ni.`, ejemplo_es: `Hasta el/la ${esp}.` },
    { num: 12, caso: 'Olev (Esivo)', pregunta: 'Kena?', forma: `${stem}na`, ejemplo: `Tuntud ${stem}na.`, ejemplo_es: `Conocido/a como ${esp}.` },
    { num: 13, caso: 'Ilmaütlev (Abesivo)', pregunta: 'Milleta?', forma: `${stem}ta`, ejemplo: `Ilma ${stem}ta ei saa.`, ejemplo_es: `Sin ${esp} no se puede.` },
    { num: 14, caso: 'Kaasaütlev (Comitativo)', pregunta: 'Kellega?', forma: `${stem}ga`, ejemplo: `Koos ${stem}ga.`, ejemplo_es: `Junto con el/la ${esp}.` }
  ];
}

export const VocabularioView = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [playingWord, setPlayingWord] = useState(null);

  // Modos de visualización
  const [displayLayout, setDisplayLayout] = useState('grid'); // 'grid' | 'list'
  const [translationMode, setTranslationMode] = useState('both'); // 'both' | 'hide-es' | 'hide-et'
  const [revealedIds, setRevealedIds] = useState({});

  // Ficha de detalle in-situ para los 14 casos gramaticales de la palabra seleccionada
  const [selectedWordForCases, setSelectedWordForCases] = useState(null);

  const { speak, stop, isPlaying } = useSpeechSynthesis();
  const { savedVocabulary = [], dueVocabulary = [], reviewWordSRS } = useLesson();
  const { t, currentLang } = useTranslation();

  // Estados del Modo de Repaso SRS (Algoritmo SM-2)
  const [isSRSActive, setIsSRSActive] = useState(false);
  const [srsCurrentIndex, setSrsCurrentIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [srsCompleted, setSrsCompleted] = useState(false);

  // Palabras listas para repaso SRS (vencidas hoy o pendientes en Supabase)
  const dueSRSWords = useMemo(() => {
    if (dueVocabulary && dueVocabulary.length > 0) return dueVocabulary;
    return (savedVocabulary || []).filter(isDueForReview);
  }, [dueVocabulary, savedVocabulary]);

  const handleRateSRS = async (quality) => {
    const currentItem = dueSRSWords[srsCurrentIndex];
    if (!currentItem) return;

    const nextReview = calculateNextReview(
      quality,
      currentItem.ease_factor || 2.5,
      currentItem.interval_dias || 0,
      currentItem.repeticiones || 0
    );

    if (reviewWordSRS && currentItem.palabra) {
      await reviewWordSRS(currentItem.palabra, nextReview);
    }

    if (srsCurrentIndex + 1 < dueSRSWords.length) {
      setSrsCurrentIndex(prev => prev + 1);
      setIsCardFlipped(false);
    } else {
      setSrsCompleted(true);
    }
  };

  // Sincronización con query parameters (?buscar=, ?categoria=)
  const buscarParam = searchParams.get('buscar');
  const catParam = searchParams.get('categoria');

  useEffect(() => {
    if (buscarParam) {
      setSearchTerm(buscarParam);
    }
  }, [buscarParam]);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const cats = await vocabularyService.getCategories();
      setCategories(cats || []);

      // Si viene categoría por query parameter, seleccionarla
      if (catParam && cats && cats.length > 0) {
        const matched = cats.find(c => c.id === catParam || c.nombre?.toLowerCase().includes(catParam.toLowerCase()));
        if (matched) {
          setSelectedCat(matched);
          const catWords = await vocabularyService.getWordsByCategory(matched.id);
          setWords(catWords || []);
          setLoading(false);
          return;
        }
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
  }, [catParam]);

  const handleCategorySelect = async (cat) => {
    setSelectedCat(cat);
    setLoading(true);
    const catWords = await vocabularyService.getWordsByCategory(cat.id);
    setWords(catWords || []);
    setLoading(false);
  };

  const handlePlayWord = (wordText) => {
    if (playingWord === wordText && isPlaying) {
      stop();
      setPlayingWord(null);
    } else {
      setPlayingWord(wordText);
      speak(wordText);
    }
  };

  const toggleReveal = (id) => {
    setRevealedIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredWords = words.filter(w => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (w.palabra && w.palabra.toLowerCase().includes(q)) ||
      (w.traduccion && w.traduccion.toLowerCase().includes(q));
  });

  // ─────────────────────────────────────────────────────────────
  // VISTA DEDICADA: SESIÓN DE REPASO ESPACIADO (SRS - ALGORITMO SM-2)
  // ─────────────────────────────────────────────────────────────
  if (isSRSActive) {
    const currentWord = dueSRSWords[srsCurrentIndex];

    return (
      <div className="w-full font-sans select-none text-left pb-16 space-y-6 max-w-3xl mx-auto">
        {/* Barra superior del Repaso */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setIsSRSActive(false);
              setSrsCompleted(false);
              setSrsCurrentIndex(0);
              setIsCardFlipped(false);
            }}
            className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Volver a la Galería</span>
          </button>

          {!srsCompleted && currentWord && (
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-slate-500">
                Tarjeta {srsCurrentIndex + 1} de {dueSRSWords.length}
              </span>
              <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0072CE] rounded-full transition-all duration-300"
                  style={{ width: `${Math.round(((srsCurrentIndex + 1) / dueSRSWords.length) * 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {savedVocabulary.length === 0 ? (
          /* Estado 1: Aún no has guardado vocabulario (Usuario nuevo) */
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center space-y-5 shadow-2xs">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 text-slate-400 mx-auto flex items-center justify-center">
              <Bookmark size={32} strokeWidth={1.5} />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Aún no has guardado vocabulario
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Explora las lecciones y el Dashboard para guardar palabras con el icono de marcador y comenzar tu repaso espaciado con el algoritmo SM-2.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="px-6 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#005FA3] text-white text-xs font-bold transition-colors cursor-pointer shadow-2xs inline-flex items-center gap-2"
            >
              <span>Explorar Dashboard</span>
              <ArrowRight size={14} strokeWidth={1.5} />
            </button>
          </div>
        ) : (srsCompleted || !currentWord) ? (
          /* Estado 2: ¡Estás al día! (Tiene palabras guardadas, pero ninguna vencida hoy) */
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center space-y-5 shadow-2xs">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 size={36} strokeWidth={1.5} />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                ¡Estás al día!
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Has completado todas tus tarjetas de repaso programadas para hoy. Tu memoria a largo plazo ha sido reforzada mediante el algoritmo SM-2.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsSRSActive(false);
                setSrsCompleted(false);
                setSrsCurrentIndex(0);
                setIsCardFlipped(false);
              }}
              className="px-6 py-2.5 rounded-xl bg-[#002848] hover:bg-[#0072CE] text-white text-xs font-bold transition-colors cursor-pointer shadow-2xs"
            >
              Regresar al Vocabulario
            </button>
          </div>
        ) : (
          /* Tarjeta interactiva Flashcard */
          <div className="space-y-5">
            <div
              onClick={() => setIsCardFlipped(!isCardFlipped)}
              className="bg-[#0B1528] text-white rounded-3xl border border-slate-800 p-8 sm:p-12 text-center min-h-[300px] flex flex-col justify-between cursor-pointer hover:border-[#0072CE]/60 transition-all shadow-2xs group"
            >
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                  {t('vocabSm2Title') || 'Repaso SM-2 • Memoria Activa'}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (currentWord?.palabra) speak(currentWord.palabra);
                  }}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                  title="Escuchar audio"
                >
                  <Volume2 size={16} />
                </button>
              </div>

              <div className="space-y-3 py-6">
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                  {currentWord?.palabra}
                </h2>
                {currentWord?.fonetica && (
                  <p className="font-mono text-sm sm:text-base text-sky-200">
                    [{currentWord.fonetica}]
                  </p>
                )}

                {isCardFlipped ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="pt-4 border-t border-slate-800 space-y-1"
                  >
                    <p className="text-xl sm:text-2xl font-bold text-sky-400">
                      {currentWord?.traduccion || 'Traducción'}
                    </p>
                    {currentWord?.ejemplo && (
                      <p className="text-xs text-slate-300 italic">
                        "{currentWord.ejemplo}"
                      </p>
                    )}
                  </motion.div>
                ) : (
                  <p className="text-xs text-slate-400 font-medium pt-3">
                    {t('vocabFlipPrompt') || 'Toca la tarjeta para voltear y ver la respuesta'}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-mono">
                <span>{t('vocabInterval') || 'Intervalo'}: {currentWord?.interval_dias || 0}d</span>
                <span>•</span>
                <span>{t('vocabFactor') || 'Factor'}: {currentWord?.ease_factor || 2.5}</span>
                <span>•</span>
                <span>{t('vocabReps') || 'Repeticiones'}: {currentWord?.repeticiones || 0}</span>
              </div>
            </div>

            {/* Los 4 Botones de Calificación SM-2 (visibles tras voltear la tarjeta) */}
            {isCardFlipped ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleRateSRS(1)}
                  className="p-3.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 text-left transition-all cursor-pointer"
                >
                  <span className="block text-xs font-black">{t('vocabRating1') || '1. Otra vez'}</span>
                  <span className="block text-[10px] text-rose-600 font-mono mt-0.5">{t('vocabRating1Sub') || 'Olvidada (1 día)'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleRateSRS(2)}
                  className="p-3.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-left transition-all cursor-pointer"
                >
                  <span className="block text-xs font-black">{t('vocabRating2') || '2. Difícil'}</span>
                  <span className="block text-[10px] text-amber-700 font-mono mt-0.5">{t('vocabRating2Sub') || 'Con esfuerzo'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleRateSRS(3)}
                  className="p-3.5 rounded-2xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-[#002848] text-left transition-all cursor-pointer"
                >
                  <span className="block text-xs font-black">{t('vocabRating3') || '3. Bien'}</span>
                  <span className="block text-[10px] text-blue-700 font-mono mt-0.5">{t('vocabRating3Sub') || 'Intervalo óptimo'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleRateSRS(4)}
                  className="p-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 text-left transition-all cursor-pointer"
                >
                  <span className="block text-xs font-black">{t('vocabRating4') || '4. Fácil'}</span>
                  <span className="block text-[10px] text-emerald-700 font-mono mt-0.5">{t('vocabRating4Sub') || 'Dominada (+30%)'}</span>
                </button>
              </div>
            ) : (
              <div className="text-center py-2">
                <button
                  type="button"
                  onClick={() => setIsCardFlipped(true)}
                  className="px-6 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold transition-all cursor-pointer shadow-2xs"
                >
                  {t('vocabShowAnswer') || 'Mostrar Respuesta'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // VISTA IN-SITU DEDICADA: 14 CASOS DECLINADOS DE LA PALABRA
  // Reemplaza la ventana flotante por un apartado nativo en la app
  // ─────────────────────────────────────────────────────────────
  if (selectedWordForCases) {
    const wordCases = getWord14Cases(selectedWordForCases);
    return (
      <div className="w-full font-sans select-none text-left pb-16 space-y-6">
        {/* BARRA SUPERIOR DE NAVEGACIÓN Y BREADCRUMB */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedWordForCases(null)}
              className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs active:scale-95"
            >
              <ArrowLeft size={14} />
              <span>{t('vocabBackToGallery') || 'Volver a la Galería de Vocabulario'}</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-semibold">
              <span>/</span>
              <span className="text-[#0072CE] font-bold">{t('vocabOfficial') || 'Vocabulario Oficial'}</span>
              <span>/</span>
              <span className="text-slate-800 font-bold">{selectedWordForCases.palabra}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handlePlayWord(selectedWordForCases.palabra)}
              className="px-4 py-2 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Volume2 size={14} />
              <span>{t('vocabListenPronunciation') || 'Escuchar Pronunciación'}</span>
            </button>
          </div>
        </div>

        {/* HERO BANNER EDITORIAL */}
        <div className="relative w-full rounded-[28px] overflow-hidden bg-[#0B1528] text-white p-6 sm:p-8 border border-slate-800 shadow-2xs">
          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-[#0072CE] text-white text-xs font-black">
                {selectedWordForCases.categoria || (t('vocabOfficial') || 'Vocabulario Oficial')}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold">
                {t('vocab14DeclinedCases') || '14 Casos Declinados'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {selectedWordForCases.palabra}
            </h1>

            <p className="text-base sm:text-lg text-sky-200 font-medium">
              {selectedWordForCases.traduccion}
            </p>
          </div>
        </div>

        {/* TABLA DE LOS 14 CASOS GRAMATICALES */}
        <div className="bg-white rounded-[28px] border border-slate-200/90 p-6 md:p-8 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                {t('vocabMorphologyHeading') || 'Morfología y Sintaxis • Käänded'}
              </span>
              <h3 className="text-lg font-black text-[#111111]">
                {t('vocabMorphologyTitle') || 'Declinación en los 14 Casos del Idioma Estonio'}
              </h3>
            </div>
            <p className="text-xs text-slate-500">{t('vocabMorphologyHint') || 'Haz clic en "Ver caso" para profundizar en su lección'}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-600 font-mono font-bold text-[10.5px] uppercase tracking-wider border-b border-slate-200">
                  <th className="py-3 px-3.5 w-10">#</th>
                  <th className="py-3 px-3.5 w-44">{t('vocabTableColCase') || 'Caso Gramatical'}</th>
                  <th className="py-3 px-3.5 w-32">{t('vocabTableColQuestion') || 'Pregunta'}</th>
                  <th className="py-3 px-3.5 w-40 text-[#0072CE]">{t('vocabTableColDeclined') || 'Forma Declinada'}</th>
                  <th className="py-3 px-3.5">{t('vocabTableColSentence') || 'Oración en Contexto Real'}</th>
                  <th className="py-3 px-3.5 w-28 text-right">{t('vocabTableColLesson') || 'Lección'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans">
                {wordCases.map((c) => {
                  const caseSlug = getSlugFromCaseNum(c.num);
                  return (
                    <tr key={c.num} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-3.5 font-mono font-bold text-slate-400">
                        {c.num}
                      </td>
                      <td className="py-3 px-3.5 font-bold text-[#111111]">
                        {c.caso}
                      </td>
                      <td className="py-3 px-3.5 font-mono text-slate-500 text-[11px]">
                        {c.pregunta}
                      </td>
                      <td className="py-3 px-3.5 font-mono font-extrabold text-[#0072CE] text-sm">
                        <div className="flex items-center gap-1.5">
                          <span>{c.forma}</span>
                          <button
                            type="button"
                            onClick={() => handlePlayWord(c.forma)}
                            className="p-1 rounded-full text-slate-400 hover:text-[#0072CE] hover:bg-slate-100 transition-colors"
                            title="Escuchar audio"
                          >
                            <Volume2 size={13} />
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-3.5">
                        <span className="font-bold text-[#111111] block">
                          {c.ejemplo}
                        </span>
                        <span className="text-slate-500 text-[11px] block">
                          {c.ejemplo_es}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => navigate(`/gramatica/caso/${caseSlug}`)}
                          className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#0072CE] text-slate-700 hover:text-white font-mono text-[10px] font-bold transition-all inline-flex items-center gap-1 cursor-pointer shadow-2xs"
                        >
                          <span>{t('vocabViewCase') || 'Ver caso'}</span>
                          <ChevronRight size={11} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ECOSISTEMA INTERCONECTADO DE PRÁCTICA */}
        <div className="bg-[#FAF8F5] rounded-[28px] border border-[#E8E2D7] p-6 sm:p-7 space-y-4 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8E2D7] pb-3">
            <div>
              <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                {t('vocabEcosystemTitle') || 'Ecosistema Keeleleek • Todo Conectado'}
              </span>
              <h4 className="text-base font-black text-[#111111]">
                {t('vocabEcosystemSubtitle') || 'Aplica esta palabra en otras actividades'}
              </h4>
            </div>
            <span className="text-xs text-slate-500 font-medium">Navegación nativa integrada</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => navigate('/cuaderno')}
              className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#0072CE] group-hover:bg-[#0072CE] group-hover:text-white flex items-center justify-center transition-colors">
                <BookOpen size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Cuaderno Töövihik</span>
                <span className="text-[10.5px] text-slate-500">Ejercicios prácticos</span>
              </div>
            </button>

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
                <span className="text-[10.5px] text-slate-500">Reglas morfológicas</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('/practica?juego=bubbles')}
              className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-colors">
                <Sparkles size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Juegos Drops</span>
                <span className="text-[10.5px] text-slate-500">Minijuegos visuales</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('/ruta')}
              className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white flex items-center justify-center transition-colors">
                <Award size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Hoja de Ruta MCER</span>
                <span className="text-[10.5px] text-slate-500">Plan curricular oficial</span>
              </div>
            </button>
          </div>
        </div>

        {/* BARRA INFERIOR DE ACCIONES */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSelectedWordForCases(null)}
            className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <ArrowLeft size={14} />
            <span>Volver a la Galería de Vocabulario</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full font-sans select-none text-left pb-16">
      {/* Header Estilo Work in Estonia */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E3F5F7] text-[#0072CE] border border-[#CCE7EB] text-xs font-mono font-bold uppercase tracking-wider mb-2">
            <Volume2 size={13} />
            <span>SÕNAVARA • VOCABULARIO AUDITIVO</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#002244] tracking-tight">
            Vocabulario y Pronunciación Práctica
          </h1>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl">
            Inspirado en la metodología directa de escucha y repetición activa. Explora mazos temáticos, consulta sus 14 casos gramaticales y entrena con el sistema de repetición espaciada (SRS).
          </p>
        </div>

        {/* Acciones principales: Repaso Diario SRS + Buscador */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setIsSRSActive(true);
              setSrsCurrentIndex(0);
              setIsCardFlipped(false);
              setSrsCompleted(false);
            }}
            className="px-4 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#005FA3] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs whitespace-nowrap active:scale-[0.98]"
            title="Repasar vocabulario con el algoritmo de repetición espaciada SM-2"
          >
            <RotateCcw size={14} strokeWidth={2} />
            <span>Iniciar Repaso Diario ({dueSRSWords.length})</span>
          </button>

          <div className="relative w-full sm:w-64">
            <Search size={15} strokeWidth={1.5} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar palabra..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0072CE]/20 transition-all"
            />
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          VISTA 1: CATÁLOGO DE MAZOS DE VOCABULARIO DIDÁCTICO
         ───────────────────────────────────────────────────────────── */}
      {!selectedCat ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">
                Mazos de Vocabulario por Categorías
              </h2>
              <p className="text-xs text-[#5F5F5F] mt-0.5">
                Selecciona cualquier mazo temático para explorar sus tarjetas sonoras y sus 14 casos gramaticales.
              </p>
            </div>
            <span className="text-xs font-bold text-white bg-[#0072CE] px-3.5 py-1.5 rounded-full">
              {categories.length} Mazos
            </span>
          </div>

          {/* Grid de Mazos Didácticos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <LearningDeckCard
                key={cat.id || idx}
                title={cat.nombre}
                subtitle={cat.descripcion || cat.nombre_estonio || 'Vocabulario esencial y frases prácticas.'}
                level={cat.nivel || 'A1'}
                pinCount={cat.total_palabras || 20}
                progressPercent={100}
                coverImage={cat.imagen || null}
                previewItems={[
                  { title: cat.nombre_estonio || 'Sõnavara' },
                  { title: 'Audio + 14 Casos' }
                ]}
                primaryActionLabel="Abrir Mazo"
                onPrimaryClick={() => handleCategorySelect(cat)}
              />
            ))}
          </div>
        </div>
      ) : (
        /* ─────────────────────────────────────────────────────────────
            VISTA 2: PALABRAS DENTRO DE LA CATEGORÍA SELECCIONADA
           ───────────────────────────────────────────────────────────── */
        <div className="space-y-6">
          {/* Barra de Cabecera de Categoría Seleccionada */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedCat(null)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold text-[#002848] bg-[#E3F5F7] hover:bg-[#0072CE] hover:text-white border border-[#CCE7EB] transition-colors shadow-2xs group"
              >
                <span>← Volver a Categorías</span>
              </button>
              <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
                <span className="text-3xl">{selectedCat.icono}</span>
                <div>
                  <h2 className="text-xl font-black text-[#002848]">
                    {selectedCat.nombre}
                  </h2>
                  <span className="text-xs text-slate-500 font-mono">
                    {selectedCat.nombre_estonio}
                  </span>
                </div>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full bg-[#E3F5F7] text-[#0072CE] font-mono text-xs font-bold border border-[#CCE7EB]">
              Nivel {selectedCat.nivel || 'A1'}
            </span>
          </div>

          {/* Barra de Herramientas de Estudio (Azul Claro Keeleleek #E3F5F7 / #CCE7EB) */}
          <div className="bg-[#E3F5F7] border border-[#CCE7EB] text-[#002848] p-4 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
            {/* Selector de Ocultar / Mostrar Traducción */}
            <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
              <span className="text-xs font-bold text-[#002848] whitespace-nowrap">
                Elija cómo desea ver la traducción:
              </span>
              <select
                value={translationMode}
                onChange={(e) => {
                  setTranslationMode(e.target.value);
                  setRevealedIds({});
                }}
                className="bg-white text-slate-800 text-xs font-extrabold px-3 py-2 rounded-xl focus:outline-none cursor-pointer border border-[#CCE7EB] shadow-2xs"
              >
                <option value="both">Mostrar todo (Estonio + Español)</option>
                <option value="hide-es">Ocultar Español (Modo Repaso)</option>
                <option value="hide-et">Ocultar Estonio (Modo Desafío)</option>
              </select>
            </div>

            {/* Alternador de Vista: Tarjetas vs Lista */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
              <div className="flex items-center bg-white p-1 rounded-xl border border-[#CCE7EB] shadow-2xs">
                <button
                  onClick={() => setDisplayLayout('grid')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${displayLayout === 'grid'
                    ? 'bg-[#0072CE] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                    }`}
                  title="Vista en Tarjetas"
                >
                  <LayoutGrid size={14} />
                  <span>Tarjetas</span>
                </button>
                <button
                  onClick={() => setDisplayLayout('list')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${displayLayout === 'list'
                    ? 'bg-[#0072CE] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                    }`}
                  title="Vista en Lista"
                >
                  <List size={14} />
                  <span>Lista</span>
                </button>
              </div>

              <span className="text-[11px] text-slate-600 font-mono hidden lg:inline">
                Toca cualquier palabra para ver sus 14 casos
              </span>
            </div>
          </div>

          {/* Estado de Carga o Vacío */}
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center text-slate-400 font-mono text-xs">
              <div className="w-8 h-8 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin mb-3"></div>
              <span>Cargando vocabulario...</span>
            </div>
          ) : filteredWords.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 space-y-2">
              <p className="text-base font-bold text-slate-700">No se encontraron palabras en esta categoría.</p>
              <p className="text-xs text-slate-400">Intenta con otra búsqueda o selecciona una categoría diferente.</p>
            </div>
          ) : displayLayout === 'grid' ? (
            /* ─────────────────────────────────────────────────────────
               FORMATO A: TARJETAS DE VOCABULARIO DIDÁCTICO
               ───────────────────────────────────────────────────────── */
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5">
              {filteredWords.map((item, idx) => {
                const wordId = item.id || `${item.palabra}-${idx}`;
                const isRevealed = revealedIds[wordId];

                const hideEstonian = translationMode === 'hide-et' && !isRevealed;
                const hideSpanish = translationMode === 'hide-es' && !isRevealed;
                const heights = ['min-h-[235px]', 'min-h-[265px]', 'min-h-[250px]', 'min-h-[280px]'];

                // ─────────────────────────────────────────────────────────────
                // VISTA IN-SITU DEDICADA: 14 CASOS DECLINADOS DE LA PALABRA
                // Reemplaza la ventana flotante por un apartado nativo en la app
                // ─────────────────────────────────────────────────────────────
                if (selectedWordForCases) {
                  const wordCases = getWord14Cases(selectedWordForCases);
                  return (
                    <div className="w-full font-sans select-none text-left pb-16 space-y-6">
                      {/* BARRA SUPERIOR DE NAVEGACIÓN Y BREADCRUMB */}
                      <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedWordForCases(null)}
                            className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs active:scale-95"
                          >
                            <ArrowLeft size={14} />
                            <span>Volver a la Galería de Vocabulario</span>
                          </button>
                          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-semibold">
                            <span>/</span>
                            <span className="text-[#0072CE] font-bold">Vocabulario Oficial</span>
                            <span>/</span>
                            <span className="text-slate-800 font-bold">{selectedWordForCases.palabra}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handlePlayWord(selectedWordForCases.palabra)}
                            className="px-4 py-2 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                          >
                            <Volume2 size={14} />
                            <span>Escuchar Pronunciación</span>
                          </button>
                        </div>
                      </div>

        {/* HERO BANNER EDITORIAL */}
        <div className="relative w-full rounded-[28px] overflow-hidden bg-[#0B1528] text-white p-6 sm:p-8 border border-slate-800 shadow-2xs">
          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-[#0072CE] text-white text-xs font-black">
                {selectedWordForCases.categoria || 'Vocabulario Oficial'}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold">
                14 Casos Declinados
              </span>
            </div>

                          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                            {selectedWordForCases.palabra}
                          </h1>

                          <p className="text-base sm:text-lg text-sky-200 font-medium">
                            {selectedWordForCases.traduccion}
                          </p>
                        </div>
                      </div>

                      {/* TABLA DE LOS 14 CASOS GRAMATICALES */}
                      <div className="bg-white rounded-[28px] border border-slate-200/90 p-6 md:p-8 shadow-xs space-y-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                          <div>
                            <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                              Morfología y Sintaxis • Käänded
                            </span>
                            <h3 className="text-lg font-black text-[#111111]">
                              Declinación en los 14 Casos del Idioma Estonio
                            </h3>
                          </div>
                          <p className="text-xs text-slate-500">Haz clic en "Ver caso" para profundizar en su lección</p>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="bg-slate-50 text-slate-600 font-mono font-bold text-[10.5px] uppercase tracking-wider border-b border-slate-200">
                                <th className="py-3 px-3.5 w-10">#</th>
                                <th className="py-3 px-3.5 w-44">Caso Gramatical</th>
                                <th className="py-3 px-3.5 w-32">Pregunta</th>
                                <th className="py-3 px-3.5 w-40 text-[#0072CE]">Forma Declinada</th>
                                <th className="py-3 px-3.5">Oración en Contexto Real</th>
                                <th className="py-3 px-3.5 w-28 text-right">Lección</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 font-sans">
                              {wordCases.map((c) => {
                                const caseSlug = getSlugFromCaseNum(c.num);
                                return (
                                  <tr key={c.num} className="hover:bg-slate-50/80 transition-colors">
                                    <td className="py-3 px-3.5 font-mono font-bold text-slate-400">
                                      {c.num}
                                    </td>
                                    <td className="py-3 px-3.5 font-bold text-[#111111]">
                                      {c.caso}
                                    </td>
                                    <td className="py-3 px-3.5 font-mono text-slate-500 text-[11px]">
                                      {c.pregunta}
                                    </td>
                                    <td className="py-3 px-3.5 font-mono font-extrabold text-[#0072CE] text-sm">
                                      <div className="flex items-center gap-1.5">
                                        <span>{c.forma}</span>
                                        <button
                                          type="button"
                                          onClick={() => handlePlayWord(c.forma)}
                                          className="p-1 rounded-full text-slate-400 hover:text-[#0072CE] hover:bg-slate-100 transition-colors"
                                          title="Escuchar audio"
                                        >
                                          <Volume2 size={13} />
                                        </button>
                                      </div>
                                    </td>
                                    <td className="py-3 px-3.5">
                                      <span className="font-bold text-[#111111] block">
                                        {c.ejemplo}
                                      </span>
                                      <span className="text-slate-500 text-[11px] block">
                                        {c.ejemplo_es}
                                      </span>
                                    </td>
                                    <td className="py-3 px-3.5 text-right">
                                      <button
                                        type="button"
                                        onClick={() => navigate(`/gramatica/caso/${caseSlug}`)}
                                        className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#0072CE] text-slate-700 hover:text-white font-mono text-[10px] font-bold transition-all inline-flex items-center gap-1 cursor-pointer shadow-2xs"
                                      >
                                        <span>Ver caso</span>
                                        <ChevronRight size={11} />
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* ECOSISTEMA INTERCONECTADO DE PRÁCTICA */}
                      <div className="bg-[#FAF8F5] rounded-[28px] border border-[#E8E2D7] p-6 sm:p-7 space-y-4 text-left">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8E2D7] pb-3">
                          <div>
                            <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                              Ecosistema Keeleleek • Todo Conectado
                            </span>
                            <h4 className="text-base font-black text-[#111111]">
                              Aplica la palabra "{selectedWordForCases.palabra}" en otras actividades
                            </h4>
                          </div>
                          <span className="text-xs text-slate-500 font-medium">Navegación nativa integrada</span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <button
                            type="button"
                            onClick={() => navigate('/cuaderno')}
                            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
                          >
                            <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#0072CE] group-hover:bg-[#0072CE] group-hover:text-white flex items-center justify-center transition-colors">
                              <BookOpen size={16} />
                            </div>
                            <div>
                              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Cuaderno Töövihik</span>
                              <span className="text-[10.5px] text-slate-500">Ejercicios prácticos</span>
                            </div>
                          </button>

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
                              <span className="text-[10.5px] text-slate-500">Reglas morfológicas</span>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => navigate('/practica?juego=bubbles')}
                            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
                          >
                            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-colors">
                              <Sparkles size={16} />
                            </div>
                            <div>
                              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Juegos Drops</span>
                              <span className="text-[10.5px] text-slate-500">Minijuegos visuales</span>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => navigate('/ruta')}
                            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
                          >
                            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white flex items-center justify-center transition-colors">
                              <Award size={16} />
                            </div>
                            <div>
                              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Hoja de Ruta MCER</span>
                              <span className="text-[10.5px] text-slate-500">Plan curricular oficial</span>
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* BARRA INFERIOR DE ACCIONES */}
                      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setSelectedWordForCases(null)}
                          className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                        >
                          <ArrowLeft size={14} />
                          <span>Volver a la Galería de Vocabulario</span>
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <LearningCard
                    key={wordId}
                    id={`vocab-card-${wordId}`}
                    category={item.categoria || selectedCat?.nombre || 'Sustantivo'}
                    level={item.nivel || selectedCat?.nivel || 'A1'}
                    deck="Vocabulario Esencial"
                    badgeText={item.genitivo ? `Gen: ${item.genitivo}` : ''}
                    estonianWord={hideEstonian ? '•••••••• (Tocar para ver)' : item.palabra}
                    phonetic={item.partitivo ? `Part: ${item.partitivo}` : ''}
                    translation={hideSpanish ? '•••••••• (Tocar para ver)' : item.traduccion}
                    exampleEt={item.ejemplo}
                    exampleEs={item.ejemplo_es}
                    title={`${item.palabra} — ${item.traduccion}`}
                    subtitle="Haz clic para inspeccionar sus 14 casos gramaticales"
                    heightClass={heights[idx % heights.length]}
                    paletteIndex={idx}
                    audioText={item.palabra}
                    ctaLabel="Ver 14 casos"
                    footerMeta="14 casos + audio"
                    onClick={() => {
                      if (hideEstonian || hideSpanish) {
                        toggleReveal(wordId);
                      } else {
                        setSelectedWordForCases(item);
                      }
                    }}
                  />
                );
              })}
            </div>
          ) : (
            /* ─────────────────────────────────────────────────────────
               FORMATO B: LISTA TIPO 50LANGUAGES PHRASEBOOK
               ───────────────────────────────────────────────────────── */
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-[#E3F5F7] text-[#002848] border-b border-[#CCE7EB] uppercase text-[10px] font-mono font-extrabold tracking-wider">
                      <th className="py-3.5 px-4 w-12 text-center">#</th>
                      <th className="py-3.5 px-4 w-1/3">Español</th>
                      <th className="py-3.5 px-4 w-1/3">Estonio</th>
                      <th className="py-3.5 px-4 text-center w-20">Sonido</th>
                      <th className="py-3.5 px-4 text-right w-36">14 Casos</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredWords.map((item, idx) => {
                      const wordId = item.id || `${item.palabra}-${idx}`;
                      const isThisPlaying = playingWord === item.palabra && isPlaying;
                      const isRevealed = revealedIds[wordId];

                      const hideEstonian = translationMode === 'hide-et' && !isRevealed;
                      const hideSpanish = translationMode === 'hide-es' && !isRevealed;

                      // ─────────────────────────────────────────────────────────────
                      // VISTA IN-SITU DEDICADA: 14 CASOS DECLINADOS DE LA PALABRA
                      // Reemplaza la ventana flotante por un apartado nativo en la app
                      // ─────────────────────────────────────────────────────────────
                      if (selectedWordForCases) {
                        const wordCases = getWord14Cases(selectedWordForCases);
                        return (
                          <div className="w-full font-sans select-none text-left pb-16 space-y-6">
                            {/* BARRA SUPERIOR DE NAVEGACIÓN Y BREADCRUMB */}
                            <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => setSelectedWordForCases(null)}
                                  className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs active:scale-95"
                                >
                                  <ArrowLeft size={14} />
                                  <span>Volver a la Galería de Vocabulario</span>
                                </button>
                                <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-semibold">
                                  <span>/</span>
                                  <span className="text-[#0072CE] font-bold">Vocabulario Oficial</span>
                                  <span>/</span>
                                  <span className="text-slate-800 font-bold">{selectedWordForCases.palabra}</span>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handlePlayWord(selectedWordForCases.palabra)}
                                  className="px-4 py-2 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                                >
                                  <Volume2 size={14} />
                                  <span>Escuchar Pronunciación</span>
                                </button>
                              </div>
                            </div>

        {/* HERO BANNER EDITORIAL */}
        <div className="relative w-full rounded-[28px] overflow-hidden bg-[#0B1528] text-white p-6 sm:p-8 border border-slate-800 shadow-2xs">
          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-[#0072CE] text-white text-xs font-black">
                {selectedWordForCases.categoria || 'Vocabulario Oficial'}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold">
                14 Casos Declinados
              </span>
            </div>

                                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                                  {selectedWordForCases.palabra}
                                </h1>

                                <p className="text-base sm:text-lg text-sky-200 font-medium">
                                  {selectedWordForCases.traduccion}
                                </p>
                              </div>
                            </div>

                            {/* TABLA DE LOS 14 CASOS GRAMATICALES */}
                            <div className="bg-white rounded-[28px] border border-slate-200/90 p-6 md:p-8 shadow-xs space-y-5">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                                <div>
                                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                                    Morfología y Sintaxis • Käänded
                                  </span>
                                  <h3 className="text-lg font-black text-[#111111]">
                                    Declinación en los 14 Casos del Idioma Estonio
                                  </h3>
                                </div>
                                <p className="text-xs text-slate-500">Haz clic en "Ver caso" para profundizar en su lección</p>
                              </div>

                              <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs">
                                  <thead>
                                    <tr className="bg-slate-50 text-slate-600 font-mono font-bold text-[10.5px] uppercase tracking-wider border-b border-slate-200">
                                      <th className="py-3 px-3.5 w-10">#</th>
                                      <th className="py-3 px-3.5 w-44">Caso Gramatical</th>
                                      <th className="py-3 px-3.5 w-32">Pregunta</th>
                                      <th className="py-3 px-3.5 w-40 text-[#0072CE]">Forma Declinada</th>
                                      <th className="py-3 px-3.5">Oración en Contexto Real</th>
                                      <th className="py-3 px-3.5 w-28 text-right">Lección</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100 font-sans">
                                    {wordCases.map((c) => {
                                      const caseSlug = getSlugFromCaseNum(c.num);
                                      return (
                                        <tr key={c.num} className="hover:bg-slate-50/80 transition-colors">
                                          <td className="py-3 px-3.5 font-mono font-bold text-slate-400">
                                            {c.num}
                                          </td>
                                          <td className="py-3 px-3.5 font-bold text-[#111111]">
                                            {c.caso}
                                          </td>
                                          <td className="py-3 px-3.5 font-mono text-slate-500 text-[11px]">
                                            {c.pregunta}
                                          </td>
                                          <td className="py-3 px-3.5 font-mono font-extrabold text-[#0072CE] text-sm">
                                            <div className="flex items-center gap-1.5">
                                              <span>{c.forma}</span>
                                              <button
                                                type="button"
                                                onClick={() => handlePlayWord(c.forma)}
                                                className="p-1 rounded-full text-slate-400 hover:text-[#0072CE] hover:bg-slate-100 transition-colors"
                                                title="Escuchar audio"
                                              >
                                                <Volume2 size={13} />
                                              </button>
                                            </div>
                                          </td>
                                          <td className="py-3 px-3.5">
                                            <span className="font-bold text-[#111111] block">
                                              {c.ejemplo}
                                            </span>
                                            <span className="text-slate-500 text-[11px] block">
                                              {c.ejemplo_es}
                                            </span>
                                          </td>
                                          <td className="py-3 px-3.5 text-right">
                                            <button
                                              type="button"
                                              onClick={() => navigate(`/gramatica/caso/${caseSlug}`)}
                                              className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#0072CE] text-slate-700 hover:text-white font-mono text-[10px] font-bold transition-all inline-flex items-center gap-1 cursor-pointer shadow-2xs"
                                            >
                                              <span>Ver caso</span>
                                              <ChevronRight size={11} />
                                            </button>
                                          </td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                              </div>
                            </div>

                            {/* ECOSISTEMA INTERCONECTADO DE PRÁCTICA */}
                            <div className="bg-[#FAF8F5] rounded-[28px] border border-[#E8E2D7] p-6 sm:p-7 space-y-4 text-left">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8E2D7] pb-3">
                                <div>
                                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                                    Ecosistema Keeleleek • Todo Conectado
                                  </span>
                                  <h4 className="text-base font-black text-[#111111]">
                                    Aplica la palabra "{selectedWordForCases.palabra}" en otras actividades
                                  </h4>
                                </div>
                                <span className="text-xs text-slate-500 font-medium">Navegación nativa integrada</span>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                <button
                                  type="button"
                                  onClick={() => navigate('/cuaderno')}
                                  className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
                                >
                                  <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#0072CE] group-hover:bg-[#0072CE] group-hover:text-white flex items-center justify-center transition-colors">
                                    <BookOpen size={16} />
                                  </div>
                                  <div>
                                    <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Cuaderno Töövihik</span>
                                    <span className="text-[10.5px] text-slate-500">Ejercicios prácticos</span>
                                  </div>
                                </button>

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
                                    <span className="text-[10.5px] text-slate-500">Reglas morfológicas</span>
                                  </div>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => navigate('/practica?juego=bubbles')}
                                  className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
                                >
                                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-colors">
                                    <Sparkles size={16} />
                                  </div>
                                  <div>
                                    <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Juegos Drops</span>
                                    <span className="text-[10.5px] text-slate-500">Minijuegos visuales</span>
                                  </div>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => navigate('/ruta')}
                                  className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
                                >
                                  <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white flex items-center justify-center transition-colors">
                                    <Award size={16} />
                                  </div>
                                  <div>
                                    <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Hoja de Ruta MCER</span>
                                    <span className="text-[10.5px] text-slate-500">Plan curricular oficial</span>
                                  </div>
                                </button>
                              </div>
                            </div>

                            {/* BARRA INFERIOR DE ACCIONES */}
                            <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs flex items-center justify-between">
                              <button
                                type="button"
                                onClick={() => setSelectedWordForCases(null)}
                                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                              >
                                <ArrowLeft size={14} />
                                <span>Volver a la Galería de Vocabulario</span>
                              </button>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <tr key={wordId} className="hover:bg-slate-50/80 transition-colors">
                          {/* Número */}
                          <td className="py-3 px-4 font-mono font-bold text-slate-400 text-center">
                            {idx + 1}
                          </td>

                          {/* Español */}
                          <td className="py-3 px-4 text-sm font-semibold text-slate-700">
                            {hideSpanish ? (
                              <button
                                onClick={() => toggleReveal(wordId)}
                                className="py-1 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 font-mono text-xs flex items-center gap-1.5 border border-dashed border-slate-300"
                              >
                                <span>•••••••• (Revelar)</span>
                                <Eye size={12} />
                              </button>
                            ) : (
                              <span
                                onClick={() => translationMode === 'hide-es' && toggleReveal(wordId)}
                                className={translationMode === 'hide-es' ? 'cursor-pointer' : ''}
                              >
                                {item.traduccion}
                              </span>
                            )}
                          </td>

                          {/* Estonio */}
                          <td className="py-3 px-4 text-sm font-extrabold text-[#0072CE]">
                            {hideEstonian ? (
                              <button
                                onClick={() => toggleReveal(wordId)}
                                className="py-1 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 font-mono text-xs flex items-center gap-1.5 border border-dashed border-slate-300"
                              >
                                <span>•••••••• (Revelar)</span>
                                <Eye size={12} />
                              </button>
                            ) : (
                              <div className="flex items-center gap-2">
                                <span
                                  onClick={() => translationMode === 'hide-et' && toggleReveal(wordId)}
                                  className={translationMode === 'hide-et' ? 'cursor-pointer' : ''}
                                >
                                  {item.palabra}
                                </span>
                                {(item.genitivo || item.partitivo) && (
                                  <span className="text-[10px] font-mono font-normal text-slate-400">
                                    ({item.genitivo}, {item.partitivo})
                                  </span>
                                )}
                              </div>
                            )}
                          </td>

                          {/* Sonido */}
                          <td className="py-3 px-4 text-center">
                            <button
                              onClick={() => handlePlayWord(item.palabra)}
                              className={`w-8 h-8 mx-auto rounded-lg flex items-center justify-center transition-all ${isThisPlaying
                                ? 'bg-[#0072CE] text-white scale-105'
                                : 'bg-[#E3F5F7] text-[#0072CE] hover:bg-[#0072CE] hover:text-white'
                                }`}
                              title="Reproducir audio"
                            >
                              {isThisPlaying ? <Square size={12} /> : <Play size={12} className="ml-0.5 fill-current" />}
                            </button>
                          </td>

                          {/* 14 Casos Gramaticales */}
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => setSelectedWordForCases(item)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E3F5F7] hover:bg-[#0072CE] text-[#002848] hover:text-white font-mono text-[11px] font-extrabold border border-[#CCE7EB] transition-colors"
                            >
                              <Layers size={13} />
                              <span>14 Casos</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ECOSISTEMA INTERCONECTADO DE ESTUDIO (TODO CONECTADO) */}
      <div className="bg-[#FAF8F5] rounded-[28px] border border-[#E8E2D7] p-6 sm:p-7 space-y-4 text-left mt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8E2D7] pb-3">
          <div>
            <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
              Ecosistema Keeleleek • Todo Conectado
            </span>
            <h4 className="text-base font-black text-[#111111]">
              Aplica el vocabulario aprendido en los demás módulos de la plataforma
            </h4>
          </div>
          <span className="text-xs text-slate-500 font-medium">Navegación nativa integrada</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => navigate('/cuaderno')}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#0072CE] group-hover:bg-[#0072CE] group-hover:text-white flex items-center justify-center transition-colors">
              <BookOpen size={16} />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Cuaderno Töövihik</span>
              <span className="text-[10.5px] text-slate-500">Ejercicios de escritura y casos</span>
            </div>
          </button>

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
              <span className="text-[10.5px] text-slate-500">Reglas morfológicas</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/practica?juego=bubbles')}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Sparkles size={16} />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Juegos Drops</span>
              <span className="text-[10.5px] text-slate-500">Minijuegos visuales de palabras</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/situaciones')}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Compass size={16} />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Diálogos en Tallin</span>
              <span className="text-[10.5px] text-slate-500">Palabras en contexto real</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VocabularioView;
