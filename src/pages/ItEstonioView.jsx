import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Code, Terminal, Layers, Play, Pause, Volume2, 
  ArrowLeft, ArrowRight, Star, Clock, BookOpen, 
  Users, CheckCircle2, Search, Sparkles, Plus,
  ChevronRight, Laptop, Briefcase, FileCode, ShieldCheck,
  ImageIcon, Lightbulb
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useTranslation } from '../stores/useLanguageStore';
import { IT_COURSES_CATALOGO } from '../data/itCoursesData';
import { LearningCard } from '../components/ui/LearningCard';

export const ItEstonioView = () => {
  const { speak, stop: stopSpeech } = useSpeechSynthesis();
  const { t, currentLang } = useTranslation();

  // Imagen de fondo de cabecera configurable desde localStorage
  const [headerBg, setHeaderBg] = useState(() => {
    try {
      return localStorage.getItem('keeleleek_it_header_bg') || '';
    } catch {
      return '';
    }
  });

  // Curso/Módulo seleccionado para la vista in-situ detallada
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Pestañas in-situ: 'lecciones' | 'dialogo' | 'vocabulario'
  const [activeTab, setActiveTab] = useState('lecciones');

  // Filtro de categoría en la cuadrícula de tarjetas
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // Estados para Reproducción Secuencial Dinámica de Diálogo de Equipo
  const [isPlayingFull, setIsPlayingFull] = useState(false);
  const [currentSpeakingIndex, setCurrentSpeakingIndex] = useState(-1);
  const playTimerRef = useRef(null);

  // Estados para búsqueda de vocabulario técnico
  const [vocabSearch, setVocabSearch] = useState('');
  const [activeVocabCat, setActiveVocabCat] = useState('ALL');

  // Limpiar temporizador de audio al salir o cambiar
  useEffect(() => {
    return () => {
      if (playTimerRef.current) clearTimeout(playTimerRef.current);
      stopSpeech();
    };
  }, [stopSpeech]);

  const handleStopFullDialoguePlay = () => {
    if (playTimerRef.current) clearTimeout(playTimerRef.current);
    stopSpeech();
    setIsPlayingFull(false);
    setCurrentSpeakingIndex(-1);
  };

  const handleStartFullDialoguePlay = () => {
    if (!selectedCourse?.dialogo || selectedCourse.dialogo.length === 0) return;
    
    handleStopFullDialoguePlay();
    setIsPlayingFull(true);

    const lines = selectedCourse.dialogo;
    let idx = 0;

    const playNext = () => {
      if (idx >= lines.length) {
        setIsPlayingFull(false);
        setCurrentSpeakingIndex(-1);
        return;
      }

      setCurrentSpeakingIndex(idx);
      const currentLine = lines[idx];

      const lineEl = document.getElementById(`it-dialogue-line-${idx}`);
      if (lineEl) {
        lineEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      speak(currentLine.estonio);

      const charCount = (currentLine.estonio || '').length;
      const durationMs = Math.max(2700, charCount * 85 + 1300);

      idx += 1;
      playTimerRef.current = setTimeout(playNext, durationMs);
    };

    playNext();
  };

  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem('keeleleek_admin_it_courses');
      if (saved) return JSON.parse(saved);
    } catch {}
    return IT_COURSES_CATALOGO;
  });

  useEffect(() => {
    const syncItData = () => {
      try {
        const saved = localStorage.getItem('keeleleek_admin_it_courses');
        if (saved) setCourses(JSON.parse(saved));
        setHeaderBg(localStorage.getItem('keeleleek_it_header_bg') || '');
      } catch {}
    };
    window.addEventListener('storage', syncItData);
    window.addEventListener('focus', syncItData);
    return () => {
      window.removeEventListener('storage', syncItData);
      window.removeEventListener('focus', syncItData);
    };
  }, []);

  const categories = useMemo(() => {
    return ['ALL', ...new Set(courses.map(c => c.categoria))];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    if (selectedCategory === 'ALL') return courses;
    return courses.filter(c => c.categoria === selectedCategory);
  }, [courses, selectedCategory]);

  // ─────────────────────────────────────────────────────────────────
  // VISTA DETALLADA IN-SITU DEL CURSO/TEMA TÉCNICO SELECCIONADO
  // ─────────────────────────────────────────────────────────────────
  if (selectedCourse) {
    const personajesMap = (selectedCourse.personajes || []).reduce((acc, p) => {
      acc[p.id] = p;
      return acc;
    }, {});

    const vocabCats = ['ALL', ...new Set((selectedCourse.vocabulario || []).map(v => v.cat))];

    const filteredVocab = (selectedCourse.vocabulario || []).filter(item => {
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
              setSelectedCourse(null);
              setVocabSearch('');
              handleStopFullDialoguePlay();
            }}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-500 hover:text-[#002848] mb-3 transition-colors cursor-pointer group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span>← Volver a todos los Módulos de Estonia para IT</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  {selectedCourse.categoria}
                </span>
                <span className="text-slate-300">/</span>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0EA5E9]">
                  Nivel {selectedCourse.nivel}
                </span>
                <span className="text-slate-300">/</span>
                <span className="text-[11px] font-mono text-amber-500 font-bold flex items-center gap-1">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  {selectedCourse.rating} ({selectedCourse.reviewsCount})
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-black text-[#002848] tracking-tight">
                {selectedCourse.titulo}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {selectedCourse.titulo_estonio} — {selectedCourse.subtitulo}
              </p>
            </div>

            {/* Pestañas de Navegación In-Situ */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-full shrink-0">
              <button
                onClick={() => setActiveTab('lecciones')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'lecciones'
                    ? 'bg-[#002848] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen size={14} />
                <span>Lecciones ({selectedCourse.lecciones?.length || 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('dialogo')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'dialogo'
                    ? 'bg-[#002848] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Users size={14} />
                <span>Diálogo de Equipo ({selectedCourse.dialogo?.length || 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('vocabulario')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'vocabulario'
                    ? 'bg-[#002848] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers size={14} />
                <span>Glosario Técnico ({selectedCourse.vocabulario?.length || 0})</span>
              </button>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            PESTAÑA 1: LECCIONES Y CONTENIDOS COMPLETOS DEL TEMA
            ───────────────────────────────────────────────────────────── */}
        {activeTab === 'lecciones' && (
          <div className="space-y-6">
            <div className="bg-[#F8FCFD] rounded-2xl border border-slate-200/90 p-5 space-y-2">
              <span className="font-mono text-[10px] uppercase font-bold text-slate-400">
                {t('itCurriculumPlan')}
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('itCurriculumDesc')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(selectedCourse.lecciones || []).map((lec) => (
                <div
                  key={lec.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs hover:border-[#0EA5E9] transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#0EA5E9] tracking-wider block">
                      LECCIÓN OFICIAL
                    </span>
                    <h3 className="text-base font-bold text-[#002848] leading-snug">
                      {lec.titulo}
                    </h3>
                    <p className="text-xs text-slate-500 font-sans leading-relaxed">
                      {lec.descripcion}
                    </p>

                    <div className="pt-2 space-y-1.5">
                      <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block">
                        Estructuras y patrones clave:
                      </span>
                      {lec.puntosClave?.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-center gap-2 text-xs font-mono text-[#002848] bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                          <CheckCircle2 size={12} className="text-[#0EA5E9] shrink-0" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-400">{t('itReadyToStudy')}</span>
                    <button
                      onClick={() => {
                        setActiveTab('dialogo');
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#002848] text-white hover:bg-[#001D36] text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>{t('itViewDialogues')}</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            PESTAÑA 2: DIÁLOGO MULTIETAPA CON PERSONAJES (IZQ / DER)
            ───────────────────────────────────────────────────────────── */}
        {activeTab === 'dialogo' && (
          <div className="space-y-6">
            {/* Barra de Reproducción Secuencial Dinámica */}
            <div className="bg-[#002848] text-white rounded-2xl p-4 sm:p-5 border border-slate-800 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-sky-200 block">
                  Reproducción Dinámica de Diálogo de Equipo
                </span>
                <h3 className="text-base sm:text-lg font-serif font-black tracking-tight">
                  {t('itListenSpeaking')}
                </h3>
                <p className="text-xs text-blue-100 max-w-xl">
                  {t('itDialogueHint')}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                {!isPlayingFull ? (
                  <button
                    onClick={handleStartFullDialoguePlay}
                    className="px-5 py-2.5 rounded-full bg-white text-[#002848] hover:bg-sky-50 text-xs font-black flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    <Play size={15} className="fill-[#002848]" />
                    <span>{t('itPlayAll')}</span>
                  </button>
                ) : (
                  <button
                    onClick={handleStopFullDialoguePlay}
                    className="px-5 py-2.5 rounded-full bg-red-500 hover:bg-red-600 text-white text-xs font-black flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer animate-pulse"
                  >
                    <Pause size={15} />
                    <span>{t('itStopAudio')}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Tarjeta resumen de personajes involucrados en la reunión */}
            <div className="bg-[#F8FCFD] rounded-2xl border border-slate-200/90 p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase font-bold text-slate-400">
                  {t('itTeamSprint')}
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  {t('itTeamHint')}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {(selectedCourse.personajes || []).map((p) => {
                  const isMain = p.id === 'kaspar';
                  return (
                    <div 
                      key={p.id} 
                      className={`flex items-center gap-3 p-3 rounded-xl border shadow-2xs transition-all ${
                        isMain 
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
                              {t('itYouMain')}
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

            {/* Guion multietapa con burbujas alineadas: Kaspar izq, colegas der */}
            <div className="space-y-5 pt-2">
              {(selectedCourse.dialogo || []).map((linea, lIdx) => {
                const personaje = personajesMap[linea.personajeId] || {
                  nombre: 'Colega',
                  avatar: '🧑🏽‍💻',
                  rol: 'Team Member'
                };
                const isMainChar = linea.personajeId === 'kaspar';
                const isActiveSpeaking = currentSpeakingIndex === lIdx;

                return (
                  <div
                    key={linea.id || lIdx}
                    id={`it-dialogue-line-${lIdx}`}
                    className={`flex items-start gap-3 sm:gap-4 transition-all duration-300 ${
                      isMainChar 
                        ? 'flex-row justify-start mr-6 sm:mr-24' 
                        : 'flex-row-reverse justify-start ml-6 sm:ml-24'
                    }`}
                  >
                    {/* Avatar del Personaje */}
                    <div className="flex flex-col items-center shrink-0 pt-1">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl transition-transform ${
                        isActiveSpeaking ? 'scale-110 shadow-md ring-2 ring-[#0072CE]' : 'bg-slate-100'
                      } ${isMainChar ? 'bg-sky-100/90' : 'bg-amber-100/70'}`}>
                        {personaje.avatar}
                      </div>
                      <span className="text-[10px] font-mono font-bold text-slate-600 mt-1.5 text-center leading-tight max-w-[70px]">
                        {personaje.nombre}
                      </span>
                    </div>

                    {/* Burbuja de Diálogo con estilo diferenciado */}
                    <div
                      className={`flex-1 rounded-2xl p-4 sm:p-5 border transition-all duration-300 relative ${
                        isActiveSpeaking
                          ? 'ring-2 ring-[#0072CE] shadow-2xs border border-slate-200/70 ' + (isMainChar ? 'bg-sky-50/90 border-sky-300' : 'bg-amber-50/90 border-amber-300')
                          : isMainChar
                          ? 'bg-sky-50/50 border-sky-200/80 shadow-2xs'
                          : 'bg-white border-slate-200/90 shadow-2xs'
                      }`}
                    >
                      {/* Cabecera de la burbuja */}
                      <div className={`flex items-center justify-between gap-2 pb-2 border-b mb-2.5 ${
                        isMainChar ? 'border-sky-100' : 'border-slate-100'
                      }`}>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                            isMainChar ? 'text-sky-700' : 'text-amber-800'
                          }`}>
                            {linea.etapa || personaje.rol}
                          </span>
                          {isActiveSpeaking && (
                            <span className="text-[10px] font-mono bg-[#0072CE] text-white px-2 py-0.5 rounded-full font-bold flex items-center gap-1 animate-pulse">
                              <Volume2 size={11} className="inline" /> Hablando ahora...
                            </span>
                          )}
                        </div>

                        {/* Botón para escuchar esta frase específica */}
                        <button
                          onClick={() => {
                            setCurrentSpeakingIndex(lIdx);
                            speak(linea.estonio);
                          }}
                          className="px-3 py-1 rounded-full bg-white hover:bg-slate-100 text-[#002848] border border-slate-200 text-xs font-bold flex items-center gap-1 shadow-2xs transition-all cursor-pointer"
                          title="Escuchar pronunciación técnica"
                        >
                          <Volume2 size={13} className="text-[#0072CE]" />
                          <span className="text-[11px] font-mono">Escuchar</span>
                        </button>
                      </div>

                      {/* Texto de diálogo en estonio */}
                      <p className="text-base sm:text-lg font-serif font-black text-[#002848] leading-snug">
                        {linea.estonio}
                      </p>

                      {/* Traducción al español */}
                      <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed mt-1">
                        {linea.espanol}
                      </p>

                      {/* Pista técnica si existe */}
                      {linea.audioPista && (
                        <div className="pt-2">
                          <span className="inline-flex items-center gap-1 text-[10.5px] font-mono text-sky-900 bg-white/80 px-2 py-0.5 rounded border border-sky-200/60 shadow-2xs">
                            <Lightbulb size={12} className="text-amber-500 inline shrink-0" strokeWidth={1.5} /> Pista: {linea.audioPista}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            PESTAÑA 3: BANCO EXHAUSTIVO DE VOCABULARIO TÉCNICO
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
                    placeholder={t('itSearchPlaceholder')}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-sans focus:outline-none focus:border-[#002848]"
                  />
                </div>

                <span className="font-mono text-xs text-slate-500 font-bold self-end sm:self-center">
                  {t('itShowingCount')} {filteredVocab.length} {t('itOfTerms')} {selectedCourse.vocabulario?.length || 0} {t('itTerms')}
                </span>
              </div>

              {/* Filtros por subcategorías del tema */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {vocabCats.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveVocabCat(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      activeVocabCat === cat
                        ? 'bg-[#002848] text-white shadow-2xs'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {cat === 'ALL' ? t('itAllSubcats') : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Muro de Tarjetas de Glosario Técnico IT */}
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5">
              {filteredVocab.map((item, vIdx) => (
                <LearningCard
                  key={vIdx}
                  id={`it-vocab-${selectedCourse.id}-${vIdx}`}
                  category={item.cat || 'IT Tech'}
                  level={selectedCourse.nivel || 'B1'}
                  deck="IT & Trabajo en Tallinn"
                  estonianWord={item.estonio}
                  translation={item.espanol}
                  title={item.estonio}
                  subtitle={item.espanol}
                  heightClass="min-h-[200px]"
                  paletteIndex={vIdx + 1}
                  audioText={item.estonio}
                  ctaLabel="Escuchar"
                  onClick={() => speak(item.estonio)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────
  // VISTA PRINCIPAL: ARQUITECTURA VISUAL "EXPERT-LED COURSES"
  // Cuadrícula limpia con espacio para imágenes, ratings, niveles y lecciones
  // ─────────────────────────────────────────────────────────────────
  return (
    <div className="w-full font-sans text-left pb-24 select-none bg-white">
      {/* 1. SECCIÓN DE CABECERA EDITORIAL CON SOPORTE PARA IMAGEN DE FONDO */}
      <div className={`relative w-full rounded-[32px] overflow-hidden mb-8 border border-slate-200/80 transition-all ${
        headerBg 
          ? 'min-h-[280px] sm:min-h-[320px] flex items-end p-6 sm:p-12 text-white shadow-md' 
          : 'bg-[#F8FCFD] py-8 sm:py-12 px-6 text-center border-slate-100'
      }`}>
        {headerBg && (
          <div className="absolute inset-0 z-0">
            <img
              src={headerBg}
              alt="Estonia para IT"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/75" />
          </div>
        )}

        <div className={`relative z-10 max-w-2xl ${headerBg ? 'space-y-3' : 'mx-auto space-y-2.5'}`}>
          <div className={`flex items-center gap-2 ${headerBg ? '' : 'justify-center'}`}>
            <span className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
              headerBg 
                ? 'bg-white/20 text-white backdrop-blur-xs' 
                : 'bg-[#E3F5F7] text-[#0072CE] border border-[#CCE7EB]'
            }`}>
              {t('itTag')}
            </span>
          </div>

          <span className={`font-serif text-3xl sm:text-4xl tracking-tight block ${
            headerBg ? 'text-white' : 'text-slate-900'
          }`}>
            {t('itSectionHeading')}
          </span>

          <h1 className={`text-2xl sm:text-3xl md:text-4xl font-serif font-black tracking-tight leading-tight ${
            headerBg ? 'text-white' : 'text-[#002848]'
          }`}>
            {t('itTitle')}
          </h1>

          <p className={`text-xs sm:text-sm font-sans leading-relaxed ${
            headerBg ? 'text-slate-200' : 'text-slate-500'
          }`}>
            {t('itSubtitle')}
          </p>
        </div>
      </div>

      {/* 2. BARRA DE PASTILLAS MEJORADA (ESTILO MODERNO SIN BORDES PESADOS) */}
      <div className="flex items-center justify-between gap-4 mb-8 bg-slate-50/80 p-2 rounded-2xl border border-slate-200/70">
        <div className="flex items-center gap-2 overflow-x-auto py-1 px-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shadow-2xs ${
                selectedCategory === cat
                  ? 'bg-[#002848] text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              {cat === 'ALL' ? t('itFilterAll') : cat}
            </button>
          ))}
        </div>

        <span className="font-mono text-xs text-slate-500 font-bold whitespace-nowrap hidden md:block px-3">
          {filteredCourses.length} {t('itCoursesCount')}
        </span>
      </div>

      {/* 3. GALERÍA DE MÓDULOS DE IT ESTONIO */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
        {filteredCourses.map((c, idx) => {
          const sampleLine = c.dialogo?.[0];
          const heights = ['min-h-[265px]', 'min-h-[295px]', 'min-h-[280px]'];
          return (
            <LearningCard
              key={c.id || idx}
              id={`it-card-${c.id || idx}`}
              category={c.categoria || 'IT & Tech'}
              level={c.nivel || 'B1'}
              deck="IT & Trabajo en Tallinn"
              badgeText={`★ ${c.rating || '4.9'}`}
              estonianWord={c.titulo_estonio || c.titulo}
              phonetic={c.duracion || 'Módulo Tech'}
              translation={c.titulo}
              exampleEt={sampleLine?.estonio || c.subtitulo}
              exampleEs={sampleLine?.espanol || c.descripcion}
              title={c.titulo}
              subtitle={c.descripcion}
              image={c.imagenUrl || null}
              heightClass={heights[idx % heights.length]}
              paletteIndex={idx + 1}
              audioText={sampleLine?.estonio || c.titulo_estonio}
              ctaLabel="Explorar Lecciones y Diálogo"
              footerMeta={`${c.lecciones?.length || 4} lecciones · ${c.vocabulario?.length || 15} términos`}
              onClick={() => {
                setSelectedCourse(c);
                setActiveTab('lecciones');
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ItEstonioView;
