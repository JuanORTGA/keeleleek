import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Building2, ShoppingCart, Bus, Hospital, Key,
  CreditCard, PhoneCall, ArrowRight, Volume2, Plus,
  ChevronRight, Sparkles, Check, CheckCircle2, Star,
  GraduationCap, Mic, MicOff, Search, ArrowLeft,
  Users, MessageSquare, BookOpen, VolumeX, RefreshCw,
  Play, Pause, RotateCcw, Layers
} from 'lucide-react';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useTranslation } from '../stores/useLanguageStore';
import { motion, AnimatePresence } from 'framer-motion';
import { SITUACIONES_CATALOGO } from '../data/situacionesData';
import { LearningCard } from '../components/ui/LearningCard';

export const SituacionesView = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { speak, stop: stopSpeech } = useSpeechSynthesis();
  const { t, currentLang } = useTranslation();

  // Escenario seleccionado para vista in-situ detallada (null = grilla de tarjetas)
  const [selectedScenario, setSelectedScenario] = useState(null);

  // Sincronización con query parameters (?id=, ?slug=)
  const scenarioIdParam = searchParams.get('id') || searchParams.get('slug');
  useEffect(() => {
    if (scenarioIdParam && SITUACIONES_CATALOGO.length > 0) {
      const matched = SITUACIONES_CATALOGO.find(
        s => s.id === scenarioIdParam || s.slug === scenarioIdParam
      );
      if (matched) {
        setSelectedScenario(matched);
      }
    }
  }, [scenarioIdParam]);

  // Pestaña activa en la vista in-situ ('dialogo' | 'oral' | 'vocabulario')
  const [activeTab, setActiveTab] = useState('dialogo');

  // Filtro de categorías en la grilla principal
  const [selectedFilter, setSelectedFilter] = useState('ALL');

  // Estados para Práctica Oral con Reconocimiento de Voz
  const [recordingId, setRecordingId] = useState(null);
  const [oralFeedback, setOralFeedback] = useState({});

  // Estados para Reproducción Dinámica y Secuencial del Diálogo
  const [isPlayingFull, setIsPlayingFull] = useState(false);
  const [currentSpeakingIndex, setCurrentSpeakingIndex] = useState(-1);
  const playTimerRef = useRef(null);

  // Estados para el Banco de Vocabulario Masivo
  const [vocabSearch, setVocabSearch] = useState('');
  const [activeVocabCat, setActiveVocabCat] = useState('ALL');

  // Limpiar timer de reproducción automática al desmontar o cambiar escenario
  useEffect(() => {
    return () => {
      if (playTimerRef.current) clearTimeout(playTimerRef.current);
      stopSpeech();
    };
  }, [stopSpeech]);

  // Manejar parada de reproducción completa
  const handleStopFullDialoguePlay = () => {
    if (playTimerRef.current) clearTimeout(playTimerRef.current);
    stopSpeech();
    setIsPlayingFull(false);
    setCurrentSpeakingIndex(-1);
  };

  // Reproducción secuencial y automática línea por línea
  const handleStartFullDialoguePlay = () => {
    if (!selectedScenario?.dialogo || selectedScenario.dialogo.length === 0) return;

    handleStopFullDialoguePlay();
    setIsPlayingFull(true);

    const lines = selectedScenario.dialogo;
    let idx = 0;

    const playNext = () => {
      if (idx >= lines.length) {
        setIsPlayingFull(false);
        setCurrentSpeakingIndex(-1);
        return;
      }

      setCurrentSpeakingIndex(idx);
      const currentLine = lines[idx];

      // Auto scroll suave hacia la línea activa
      const lineEl = document.getElementById(`dialogue-line-${idx}`);
      if (lineEl) {
        lineEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // Reproducir audio en estonio
      speak(currentLine.estonio);

      // Calcular duración aproximada según longitud del texto + pausa natural
      const charCount = (currentLine.estonio || '').length;
      const durationMs = Math.max(2600, charCount * 85 + 1200);

      idx += 1;
      playTimerRef.current = setTimeout(playNext, durationMs);
    };

    playNext();
  };

  // Catálogo completo sincronizado con el Panel de Administrador (localStorage + fallback estático)
  const [scenarios, setScenarios] = useState(() => {
    try {
      const saved = localStorage.getItem('keeleleek_admin_situaciones');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (err) {
      console.warn('Error leyendo situaciones de localStorage:', err);
    }
    return SITUACIONES_CATALOGO;
  });

  useEffect(() => {
    const syncSituaciones = () => {
      try {
        const saved = localStorage.getItem('keeleleek_admin_situaciones');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) setScenarios(parsed);
        }
      } catch { }
    };
    window.addEventListener('storage', syncSituaciones);
    window.addEventListener('focus', syncSituaciones);
    return () => {
      window.removeEventListener('storage', syncSituaciones);
      window.removeEventListener('focus', syncSituaciones);
    };
  }, []);

  const filteredScenarios = useMemo(() => {
    return scenarios.filter(sc => {
      if (selectedFilter === 'ALL') return true;
      return sc.categoria === selectedFilter || sc.nivel === selectedFilter;
    });
  }, [scenarios, selectedFilter]);

  // Manejador del reconocimiento de voz del estudiante para una frase
  const handleStartSpeechRecognition = (phraseId, targetText) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Tu navegador no tiene activado el reconocimiento de voz. Te recomendamos usar Google Chrome o Microsoft Edge.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'et-EE';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setRecordingId(phraseId);
      };

      recognition.onend = () => {
        setRecordingId(null);
      };

      recognition.onerror = () => {
        setRecordingId(null);
        setOralFeedback(prev => ({
          ...prev,
          [phraseId]: {
            success: false,
            transcript: '',
            message: 'No logramos captar tu voz. Por favor activa el micrófono y habla claro.'
          }
        }));
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        const cleanTarget = targetText.toLowerCase().replace(/[^a-zõäöüšž0-9]/gi, '');
        const cleanSpoken = transcript.toLowerCase().replace(/[^a-zõäöüšž0-9]/gi, '');

        const isExact = cleanTarget === cleanSpoken;
        const isClose = cleanTarget.includes(cleanSpoken) || cleanSpoken.includes(cleanTarget) || (cleanTarget.length > 5 && cleanSpoken.length > 5 && (cleanTarget.slice(0, 5) === cleanSpoken.slice(0, 5)));

        setOralFeedback(prev => ({
          ...prev,
          [phraseId]: {
            success: isExact || isClose,
            transcript,
            message: isExact
              ? '¡Excelente pronunciación! Suena 100% nativo y claro.'
              : isClose
                ? '¡Muy bien! Se entendió con claridad la idea.'
                : `Has dicho: "${transcript}". Escucha el audio del personaje e inténtalo de nuevo.`
          }
        }));
      };

      recognition.start();
    } catch {
      setRecordingId(null);
    }
  };

  // ─────────────────────────────────────────────────────────────────
  // SI HAY UN ESCENARIO SELECCIONADO: RENDERIZAR LA VISTA IN-SITU
  // (Sin ventanas flotantes ni modales externos)
  // ─────────────────────────────────────────────────────────────────
  if (selectedScenario) {
    const personajesMap = (selectedScenario.personajes || []).reduce((acc, p) => {
      acc[p.id] = p;
      return acc;
    }, {});

    // Categorías de vocabulario presentes en este escenario
    const vocabCategories = ['ALL', ...new Set((selectedScenario.vocabularioTematico || []).map(v => v.cat))];

    // Vocabulario filtrado por término de búsqueda y subcategoría
    const filteredVocab = (selectedScenario.vocabularioTematico || []).filter(item => {
      const matchCat = activeVocabCat === 'ALL' || item.cat === activeVocabCat;
      const matchSearch = vocabSearch === '' ||
        item.estonio.toLowerCase().includes(vocabSearch.toLowerCase()) ||
        item.espanol.toLowerCase().includes(vocabSearch.toLowerCase());
      return matchCat && matchSearch;
    });

    return (
      <div className="w-full font-sans text-left pb-24 bg-white select-none">
        {/* Cabecera In-situ con botón de retorno */}
        <div className="border-b border-slate-100 pb-5 mb-6">
          <button
            onClick={() => {
              setSelectedScenario(null);
              setOralFeedback({});
              setVocabSearch('');
            }}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-500 hover:text-[#002848] mb-3 transition-colors cursor-pointer group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span>{t('situacionesBack') || '← Volver a todas las Situaciones Reales'}</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  {selectedScenario.categoria}
                </span>
                <span className="text-slate-300">/</span>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  {t('situacionesLevel') || 'Nivel'} {selectedScenario.nivel}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-black text-[#002848] tracking-tight">
                {selectedScenario.titulo}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {selectedScenario.titulo_estonio} — {selectedScenario.subtitulo}
              </p>
            </div>

            {/* Pestañas de Navegación In-Situ */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-full shrink-0">
              <button
                onClick={() => setActiveTab('dialogo')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === 'dialogo'
                  ? 'bg-[#002848] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                <Users size={14} />
                <span>{t('situacionesTabDialog') || 'Diálogo con Personajes'}</span>
              </button>

              <button
                onClick={() => setActiveTab('oral')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === 'oral'
                  ? 'bg-[#002848] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                <Mic size={14} />
                <span>{t('situacionesTabOral') || 'Práctica Oral & Voz'}</span>
              </button>

              <button
                onClick={() => setActiveTab('vocabulario')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === 'vocabulario'
                  ? 'bg-[#002848] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                <BookOpen size={14} />
                <span>{t('situacionesTabVocab') || 'Vocabulario'} ({selectedScenario.vocabularioTematico?.length || 0})</span>
              </button>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            PESTAÑA 1: DIÁLOGO COMPLETO CON PERSONAJES ANIMADOS
            ───────────────────────────────────────────────────────────── */}
        {activeTab === 'dialogo' && (
          <div className="space-y-6">
            {/* Barra de Reproducción Secuencial Dinámica */}
            <div className="bg-[#002848] text-white rounded-2xl p-4 sm:p-5 border border-slate-800 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-sky-200 block">
                  Reproducción Dinámica de Diálogo
                </span>
                <h3 className="text-base sm:text-lg font-serif font-black tracking-tight">
                  Escucha Completa de la Conversación
                </h3>
                <p className="text-xs text-blue-100 max-w-xl">
                  Escucha la conversación completa en orden natural. El personaje principal (Kaspar) está ubicado a la izquierda y sus interlocutores a la derecha.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                {!isPlayingFull ? (
                  <button
                    onClick={handleStartFullDialoguePlay}
                    className="px-5 py-2.5 rounded-full bg-white text-[#002848] hover:bg-sky-50 text-xs font-black flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    <Play size={15} className="fill-[#002848]" />
                    <span>Reproducir Todo</span>
                  </button>
                ) : (
                  <button
                    onClick={handleStopFullDialoguePlay}
                    className="px-5 py-2.5 rounded-full bg-red-500 hover:bg-red-600 text-white text-xs font-black flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer animate-pulse"
                  >
                    <Pause size={15} />
                    <span>Detener Audio</span>
                  </button>
                )}
              </div>
            </div>

            {/* Tarjeta resumen de personajes involucrados */}
            <div className="bg-[#F8FCFD] rounded-2xl border border-slate-200/90 p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase font-bold text-slate-400">
                  PERSONAJES EN ESTA SITUACIÓN:
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  👈 Izquierda: Principal (Kaspar) · Derecha: Interlocutor 👉
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {(selectedScenario.personajes || []).map((p) => {
                  const isMain = p.id === 'kaspar';
                  return (
                    <div
                      key={p.id}
                      className={`flex items-center gap-3 p-3 rounded-xl border shadow-2xs transition-all ${isMain
                        ? 'bg-sky-50/80 border-sky-200 ring-1 ring-sky-300/60'
                        : 'bg-white border-slate-200/80'
                        }`}
                    >
                      <span className="text-3xl">{p.avatar}</span>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-bold text-[#002848]">{p.nombre}</h4>
                          {isMain && (
                            <span className="text-[9px] font-mono font-bold bg-[#0072CE] text-white px-1.5 py-0.2 rounded-full">
                              TÚ (Principal)
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 font-mono">{p.rol}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Guion multietapa con burbujas alineadas: Kaspar a la izquierda, otros a la derecha */}
            <div className="space-y-5 pt-2">
              {(selectedScenario.dialogo || []).map((linea, lIdx) => {
                const personaje = personajesMap[linea.personajeId] || {
                  nombre: 'Hablante',
                  avatar: '👤',
                  rol: 'Personaje'
                };
                const isMainChar = linea.personajeId === 'kaspar';
                const isActiveSpeaking = currentSpeakingIndex === lIdx;

                return (
                  <div
                    key={linea.id || lIdx}
                    id={`dialogue-line-${lIdx}`}
                    className={`flex items-start gap-3 sm:gap-4 transition-all duration-300 ${isMainChar
                      ? 'flex-row justify-start mr-6 sm:mr-24'
                      : 'flex-row-reverse justify-start ml-6 sm:ml-24'
                      }`}
                  >
                    {/* Avatar del Personaje (a la izq para el principal, a la der para los otros) */}
                    <div className="flex flex-col items-center shrink-0 pt-1">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl transition-transform ${isActiveSpeaking ? 'scale-110 shadow-md ring-2 ring-[#0072CE]' : 'bg-slate-100'
                        } ${isMainChar ? 'bg-sky-100/90' : 'bg-amber-100/70'}`}>
                        {personaje.avatar}
                      </div>
                      <span className="text-[10px] font-mono font-bold text-slate-600 mt-1.5 text-center leading-tight max-w-[70px]">
                        {personaje.nombre}
                      </span>
                    </div>

                    {/* Burbuja de Diálogo con estilo diferenciado */}
                    <div
                      className={`flex-1 rounded-2xl p-4 sm:p-5 border transition-all duration-300 relative ${isActiveSpeaking
                        ? 'ring-2 ring-[#0072CE] shadow-2xs border border-slate-200/70 ' + (isMainChar ? 'bg-sky-50/90 border-sky-300' : 'bg-amber-50/90 border-amber-300')
                        : isMainChar
                          ? 'bg-sky-50/50 border-sky-200/80 shadow-2xs'
                          : 'bg-white border-slate-200/90 shadow-2xs'
                        }`}
                    >
                      {/* Cabecera de la burbuja */}
                      <div className={`flex items-center justify-between gap-2 pb-2 border-b mb-2.5 ${isMainChar ? 'border-sky-100' : 'border-slate-100'
                        }`}>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${isMainChar ? 'text-sky-700' : 'text-amber-800'
                            }`}>
                            {linea.etapa || personaje.rol}
                          </span>
                          {isActiveSpeaking && (
                            <span className="text-[10px] font-mono bg-[#0072CE] text-white px-2 py-0.5 rounded-full font-bold animate-pulse">
                              🔊 Hablando ahora...
                            </span>
                          )}
                        </div>

                        {/* Botones de acción individual: Escuchar & Probar Voz */}
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setCurrentSpeakingIndex(lIdx);
                              speak(linea.estonio);
                            }}
                            className="px-2.5 py-1 rounded-full bg-white hover:bg-slate-100 text-[#002848] border border-slate-200 text-xs font-bold flex items-center gap-1 shadow-2xs transition-all cursor-pointer"
                            title="Escuchar solo esta frase"
                          >
                            <Volume2 size={13} className="text-[#0072CE]" />
                            <span className="text-[11px] font-mono">Escuchar</span>
                          </button>

                          <button
                            onClick={() => {
                              setActiveTab('oral');
                              setTimeout(() => {
                                const el = document.getElementById(`oral-phrase-${linea.id}`);
                                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                              }, 150);
                            }}
                            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#002848] hover:text-white text-slate-700 text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                            title="Practicar pronunciación con micrófono"
                          >
                            <Mic size={13} />
                            <span className="text-[11px] font-mono">Practicar voz</span>
                          </button>
                        </div>
                      </div>

                      {/* Texto de diálogo en estonio */}
                      <p className="text-base sm:text-lg font-serif font-black text-[#002848] leading-snug">
                        {linea.estonio}
                      </p>

                      {/* Traducción al español */}
                      <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed mt-1">
                        {linea.espanol}
                      </p>

                      {/* Pista fonética o gramatical si existe */}
                      {linea.audioPista && (
                        <div className="pt-2">
                          <span className="inline-block text-[10.5px] font-mono text-sky-900 bg-white/80 px-2 py-0.5 rounded border border-sky-200/60 shadow-2xs">
                            💡 Pista: {linea.audioPista}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Banner de llamada a la acción para la práctica oral */}
            <div className="mt-8 bg-[#002848] text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-800">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="text-base font-serif font-black">¿Has escuchado atentamente la pronunciación?</h4>
                <p className="text-xs text-slate-300">
                  Ahora es tu turno de hablar. Pasa a la fase de práctica oral para grabar tu voz con micrófono y recibir corrección instantánea.
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveTab('oral');
                  window.scrollTo({ top: 350, behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-full bg-[#0072CE] hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all shrink-0 cursor-pointer active:scale-95"
              >
                <span>Comenzar Práctica Oral</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            PESTAÑA 2: PRÁCTICA ORAL & RECONOCIMIENTO DE VOZ
            ───────────────────────────────────────────────────────────── */}
        {activeTab === 'oral' && (
          <div className="space-y-6">
            <div className="bg-[#002848] text-white p-6 rounded-2xl border border-blue-900/40">
              <h3 className="text-lg font-serif font-black tracking-tight mb-1">
                🗣️ Entrenador de Voz & Pronunciación Nativa
              </h3>
              <p className="text-xs text-blue-100 leading-relaxed max-w-2xl">
                1. Escucha primero cómo lo pronuncia el personaje nativo.<br />
                2. Presiona el micrófono y repite la frase en voz alta.<br />
                3. El sistema evaluará tu pronunciación fonética en estonio y te dará retroalimentación inmediata.
              </p>
            </div>

            <div className="space-y-4">
              {(selectedScenario.dialogo || []).map((linea, idx) => {
                const personaje = personajesMap[linea.personajeId] || { nombre: 'Nativo', avatar: '🎙️' };
                const feedback = oralFeedback[linea.id];
                const isRecording = recordingId === linea.id;

                return (
                  <div
                    key={linea.id || idx}
                    id={`oral-phrase-${linea.id || idx}`}
                    className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-3 transition-all hover:border-[#0072CE]/60"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{personaje.avatar}</span>
                        <span className="text-xs font-mono font-bold text-slate-700">
                          {personaje.nombre} ({linea.etapa})
                        </span>
                      </div>
                      <span className="text-xs font-mono text-slate-400">Frase {idx + 1} de {selectedScenario.dialogo.length}</span>
                    </div>

                    <div className="space-y-1">
                      <p className="text-lg font-serif font-black text-[#002848]">
                        {linea.estonio}
                      </p>
                      <p className="text-xs text-slate-500 font-sans">
                        {linea.espanol}
                      </p>
                    </div>

                    {/* Botones de acción: Escuchar modelo + Grabar respuesta */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => speak(linea.estonio)}
                        className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#002848] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Volume2 size={14} className="text-[#0072CE]" />
                        <span>Escuchar modelo nativo</span>
                      </button>

                      <button
                        onClick={() => handleStartSpeechRecognition(linea.id, linea.estonio)}
                        disabled={isRecording}
                        className={`px-5 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs active:scale-95 ${isRecording
                          ? 'bg-red-500 text-white animate-pulse'
                          : 'bg-[#002848] hover:bg-[#001D36] text-white'
                          }`}
                      >
                        {isRecording ? <MicOff size={14} /> : <Mic size={14} />}
                        <span>{isRecording ? 'Escuchando tu voz...' : 'Presionar para repetir'}</span>
                      </button>
                    </div>

                    {/* Feedback del reconocimiento de voz */}
                    {feedback && (
                      <div className={`p-3.5 rounded-xl border text-xs space-y-1 ${feedback.success
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                        }`}>
                        <div className="flex items-center gap-1.5 font-bold">
                          {feedback.success ? <CheckCircle2 size={14} className="text-emerald-600" /> : <RefreshCw size={14} className="text-amber-600" />}
                          <span>{feedback.message}</span>
                        </div>
                        {feedback.transcript && (
                          <p className="font-mono text-[11px] opacity-80">
                            Lo que captó el sistema: "{feedback.transcript}"
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            PESTAÑA 3: BANCO EXHAUSTIVO DE VOCABULARIO TEMÁTICO (+150 PALABRAS)
            ───────────────────────────────────────────────────────────── */}
        {activeTab === 'vocabulario' && (
          <div className="space-y-5">
            {/* Barra de Búsqueda y Filtros de Categoría */}
            <div className="bg-[#F8FCFD] rounded-2xl border border-slate-200/90 p-5 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={vocabSearch}
                    onChange={(e) => setVocabSearch(e.target.value)}
                    placeholder="Buscar palabra en estonio o español..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-sans focus:outline-none focus:border-[#002848]"
                  />
                </div>

                <span className="font-mono text-xs text-slate-500 font-bold self-end sm:self-center">
                  Mostrando {filteredVocab.length} de {selectedScenario.vocabularioTematico?.length || 0} palabras
                </span>
              </div>

              {/* Filtros por subcategorías del tema */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {vocabCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveVocabCat(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${activeVocabCat === cat
                      ? 'bg-[#002848] text-white shadow-2xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                  >
                    {cat === 'ALL' ? 'Todas las subcategorías' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Muro de Tarjetas de Vocabulario del Escenario */}
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5">
              {filteredVocab.map((item, vIdx) => (
                <LearningCard
                  key={vIdx}
                  id={`sit-vocab-${selectedScenario.id}-${vIdx}`}
                  category={item.cat || 'Vocabulario'}
                  level={selectedScenario.nivel || 'A1'}
                  deck="Frases Cotidianas"
                  estonianWord={item.estonio}
                  phonetic={item.fonetica}
                  translation={item.espanol}
                  title={item.estonio}
                  subtitle={item.espanol}
                  heightClass="min-h-[200px]"
                  paletteIndex={vIdx}
                  audioText={item.estonio}
                  ctaLabel="Escuchar"
                  onClick={() => speak(item.estonio)}
                />
              ))}
            </div>
          </div>
        )}

        {/* ECOSISTEMA INTERCONECTADO DE PRÁCTICA (TODO CONECTADO) */}
        <div className="bg-[#FAF8F5] rounded-[28px] border border-[#E8E2D7] p-6 sm:p-7 space-y-4 text-left mt-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8E2D7] pb-3">
            <div>
              <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                Ecosistema Keeleleek • Todo Conectado
              </span>
              <h4 className="text-base font-black text-[#111111]">
                Aplica este escenario en los demás módulos de la plataforma
              </h4>
            </div>
            <span className="text-xs text-slate-500 font-medium">Navegación nativa integrada</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => navigate('/vocabulario')}
              className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
                <Volume2 size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Vocabulario Oficial</span>
                <span className="text-[10.5px] text-slate-500">Tarjetas con pronunciación</span>
              </div>
            </button>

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
                <span className="text-[10.5px] text-slate-500">Ejercicios interactivos</span>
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
              onClick={() => navigate('/practica')}
              className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-colors">
                <Sparkles size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Juegos Drops</span>
                <span className="text-[10.5px] text-slate-500">Práctica rápida</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────
  // VISTA PRINCIPAL: CUADRÍCULA DE TARJETAS (SIN FONDITOS EN TÍTULOS)
  // ─────────────────────────────────────────────────────────────────
  return (
    <div className="w-full font-sans text-left pb-24 select-none bg-white">
      {/* 1. HERO HEADER */}
      <div className="relative w-full rounded-[36px] overflow-hidden min-h-[320px] md:min-h-[360px] mb-8 shadow-2xs flex items-end p-8 md:p-14 bg-[#002848] text-white border border-slate-800">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=80"
            alt="Situaciones reales en Estonia"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 max-w-xl space-y-4">
          <span className="px-3 py-1 rounded-full bg-white/20 text-white font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
            ELU EESTIS · VIDA COTIDIANA
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-medium tracking-tight text-white leading-tight">
            Situaciones reales y diálogos
          </h1>
          <p className="text-slate-200 text-xs md:text-sm font-sans leading-relaxed">
            Aprende a comunicarte en supermercados, transporte, trámites y vida social en Estonia con personajes animados, pronunciación nativa y vocabulario temático exhaustivo.
          </p>

          <div className="pt-2">
            <button
              onClick={() => {
                setSelectedScenario(scenarios[0]);
                setActiveTab('dialogo');
              }}
              className="px-7 py-3 rounded-full bg-[#3B71CA] hover:bg-[#2563EB] text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
            >
              Explorar Supermercado y Tiendas
            </button>
          </div>
        </div>
      </div>

      {/* 2. BARRA DE PASTILLAS Y FILTROS MINIMALISTAS */}
      <div className="flex items-center justify-between gap-4 mb-8 overflow-x-auto pb-2">
        <div className="flex items-center gap-2">
          {[
            { id: 'ALL', label: currentLang === 'en' ? 'All Situations' : currentLang === 'et' ? 'Kõik olukorrad' : 'Todas las situaciones' },
            { id: 'Cotidiano', label: currentLang === 'en' ? 'Daily Life' : currentLang === 'et' ? 'Igapäevaelu' : 'Vida Cotidiana' },
            { id: 'Ciudad', label: currentLang === 'en' ? 'City & Transport' : currentLang === 'et' ? 'Linn ja transport' : 'Ciudad y Transporte' },
            { id: 'Trámites', label: currentLang === 'en' ? 'Procedures & Housing' : currentLang === 'et' ? 'Toimingud ja eluase' : 'Trámites y Vivienda' },
            { id: 'Salud', label: currentLang === 'en' ? 'Health & Pharmacy' : currentLang === 'et' ? 'Tervis ja apteek' : 'Salud y Farmacia' },
            { id: 'Trabajo', label: currentLang === 'en' ? 'Work & Office' : currentLang === 'et' ? 'Töö ja kontor' : 'Oficina y Trabajo' }
          ].map((pill) => (
            <button
              key={pill.id}
              onClick={() => setSelectedFilter(pill.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all border whitespace-nowrap cursor-pointer ${selectedFilter === pill.id
                ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        <span className="font-mono text-xs text-slate-400 font-bold whitespace-nowrap hidden md:block">
          {filteredScenarios.length} situaciones preparadas
        </span>
      </div>

      {/* 3. GALERÍA DE SITUACIONES REALES */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
        {filteredScenarios.map((sc, idx) => {
          const firstLine = sc.dialogo?.[0];
          const heights = ['min-h-[265px]', 'min-h-[295px]', 'min-h-[280px]'];
          return (
            <LearningCard
              key={sc.id || idx}
              id={`situacion-card-${sc.id || idx}`}
              category={sc.categoria || 'Cotidiano'}
              level={sc.nivel || 'A1'}
              deck="Frases Cotidianas"
              badgeText={`${sc.dialogo?.length || 0} líneas`}
              estonianWord={sc.titulo_estonio || sc.titulo}
              phonetic={sc.subtitulo}
              translation={sc.titulo}
              exampleEt={firstLine?.estonio || sc.descripcion}
              exampleEs={firstLine?.espanol || `${sc.vocabularioTematico?.length || 0} palabras clave`}
              title={sc.titulo}
              subtitle={sc.descripcion}
              image={sc.imagenUrl || null}
              heightClass={heights[idx % heights.length]}
              paletteIndex={idx}
              audioText={firstLine?.estonio || sc.titulo_estonio}
              ctaLabel="Ver Diálogo y Voz"
              footerMeta={`${sc.personajes?.length || 2} personajes · ${sc.vocabularioTematico?.length || 0} palabras`}
              onClick={() => {
                setSelectedScenario(sc);
                setActiveTab('dialogo');
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default SituacionesView;
