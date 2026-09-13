import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress';
import { useLesson } from '../hooks/useLesson';
import { 
  Play, Lock, CheckCircle2, ChevronRight, Code, 
  ArrowRight, Award, Sparkles, BookOpen, Layers,
  List, X, Check, ArrowUpRight, Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BalticCompassSwallow,
  BalticStudyPlan,
  BalticProgressChart,
  BalticDictionary,
  BalticCultureTree,
  BalticChatBubbles,
  BalticGrammarCode,
  BalticFolkWriting,
  BalticModules
} from '../components/ui/BalticIcons';

// Paths to assets
const dashboardWelcomeImg = "/src/assets/images/dashboard-welcome.jpg";

export const Dashboard = () => {
  const navigate = useNavigate();
  const { profile, completedLessons = [], completedModules = [], isModuleApproved, isModuleUnlocked } = useProgress();
  const { modules = [], lessonLoading } = useLesson();

  const [activeModuleDrawer, setActiveModuleDrawer] = useState(null);

  const safeModules = useMemo(() => {
    return Array.isArray(modules) ? modules : [];
  }, [modules]);

  const getModuleBalticIcon = (nivel) => {
    switch (nivel) {
      case 'INTRO': return <BalticCompassSwallow size={26} />;
      case 'A1': return <BalticCompassSwallow size={26} />;
      case 'A2': return <BalticStudyPlan size={26} />;
      case 'B1': return <BalticChatBubbles size={26} />;
      case 'B2': return <BalticFolkWriting size={26} />;
      case 'C1': return <BalticCultureTree size={26} />;
      case 'PROG': return <BalticGrammarCode size={26} />;
      default: return <BalticModules size={26} />;
    }
  };

  // Map of specific custom module images
  const customModuleImages = {
    'mod-a1-fundamentos-esenciales': '/src/assets/images/fundamentos-esenciales.jpg',
    'mod-a1-introducci-n-y-fundamentos': '/src/assets/images/saludos-y-presentaciones.jpg',
    'mod-a1-la-estructura-de-la-oraci-n': '/src/assets/images/la-estructura-de-la-oracion.jpg',
    'mod-a1-la-vida-cotidiana': '/src/assets/images/la-vida-cotidiana.jpg',
    'mod-a1-mi-mundo': '/src/assets/images/familia-y-personas.jpg',
    'mod-a1-presente-y-pasado': '/src/assets/images/presente-y-pasado.jpg',
    'mod-a2-comunicaci-n-y-cultura': '/src/assets/images/comunicacion-y-cultura.jpg',
    'mod-a2-descripciones-y-comparaciones': '/src/assets/images/descripciones-y-comparaciones.jpg',
    'mod-a2-gustos-y-preferencias': '/src/assets/images/gustos-y-preferencias.jpg',
    'mod-a2-pasado-y-futuro': '/src/assets/images/pasado-y-futuro.jpg',
    'mod-b1-gram-tica-y-estructura': '/src/assets/images/gramatica-y-estructura.jpg',
    'mod-b1-m-dulo-4-adjetivos-adverbios-y-pronombres': '/src/assets/images/modulo-4-adjetivos-adverbios-pronombres.jpg',
    'mod-b1-opini-n-y-debate': '/src/assets/images/opinion-y-debate.jpg',
    'mod-b1-oraciones-y-conexiones': '/src/assets/images/oraciones-y-conexiones.jpg',
    'mod-b1-temas-actuales': '/src/assets/images/temas-actuales.jpg',
    'mod-b2-estilo-y-registro': '/src/assets/images/estilo-y-registro.jpg',
    'mod-b2-gram-tica-avanzada': '/src/assets/images/gramatica-avanzada.jpg',
    'mod-b2-m-dulo-5-modos-voz-pasiva-y-otros-temas': '/src/assets/images/modulo-5-modos-voz-pasiva.jpg',
    'mod-b2-sociedad-y-pol-tica': '/src/assets/images/sociedad-y-politica.jpg',
    'mod-b2-temas-especializados': '/src/assets/images/temas-especializados.jpg',
    'mod-c1-consolidaci-n-y-fluidez': '/src/assets/images/consolidacion-y-fluidez.jpg',
    'mod-c1-maestr-a-gramatical': '/src/assets/images/maestria-gramatical.jpg',
    'mod-c1-matices-y-estilo': '/src/assets/images/matices-y-estilo.jpg',
    'mod-c1-m-dulo-10-cultura-modismos-y-expresi-n-avanzada': '/src/assets/images/modulo-10-cultura-modismos.jpg',
    'mod-c1-m-dulo-11-consolidaci-n-y-certificaci-n-final-c1': '/src/assets/images/modulo-11-certificacion-final-c1.jpg',
    'mod-c1-m-dulo-6-palabras-avanzadas-y-cultura': '/src/assets/images/modulo-6-palabras-avanzadas-cultura.jpg',
    'mod-c1-m-dulo-9-pr-ctica-de-conversaci-n-y-negocios-en-tecnolog-a': '/src/assets/images/modulo-9-conversacion-negocios-tech.jpg',
    'mod-c1-temas-avanzados': '/src/assets/images/temas-avanzados.jpg',
    'mod-prog-especialidad-it-software-i-': '/src/assets/images/especialidad-it-software-1.jpg',
    'mod-prog-especialidad-it-software-ii-': '/src/assets/images/especialidad-it-software-2.jpg',
    'mod-prog-especialidad-it-software-iii-': '/src/assets/images/especialidad-it-software-3.jpg',
    'la-vida-cotidiana': '/src/assets/images/la-vida-cotidiana.jpg',
    'saludos-y-presentaciones': '/src/assets/images/saludos-y-presentaciones.jpg',
    'familia-y-personas': '/src/assets/images/familia-y-personas.jpg',
    'el-hogar-y-la-ciudad': '/src/assets/images/el-hogar-y-la-ciudad.jpg',
    'el-hogar-y-vida-cotidiana': '/src/assets/images/el-hogar-y-la-ciudad.jpg',
    'el-hogar': '/src/assets/images/el-hogar-y-la-ciudad.jpg',
    'rutinas-y-tiempo-libre': '/src/assets/images/rutinas-y-tiempo-libre.jpg',
    'tiempo-libre': '/src/assets/images/rutinas-y-tiempo-libre.jpg',
    'trabajo-y-vida-social': '/src/assets/images/trabajo-y-vida-social.jpg',
    'trabajo': '/src/assets/images/trabajo-y-vida-social.jpg',
    'vida-social': '/src/assets/images/trabajo-y-vida-social.jpg',
    'gustos-y-preferencias': '/src/assets/images/gustos-y-preferencias.jpg',
    'descripciones-y-comparaciones': '/src/assets/images/descripciones-y-comparaciones.jpg',
    'gramatica-y-estructura': '/src/assets/images/gramatica-y-estructura.jpg',
    'temas-actuales': '/src/assets/images/temas-actuales.jpg',
    'opinion-y-debate': '/src/assets/images/opinion-y-debate.jpg',
    'estilo-y-registro': '/src/assets/images/estilo-y-registro.jpg',
    'sociedad-y-politica': '/src/assets/images/sociedad-y-politica.jpg',
    'temas-especializados': '/src/assets/images/temas-especializados.jpg',
    'temas-avanzados': '/src/assets/images/temas-avanzados.jpg',
    'la-estructura-de-la-oracion': '/src/assets/images/la-estructura-de-la-oracion.jpg',
    'modulo-4-adjetivos-adverbios-pronombres': '/src/assets/images/modulo-4-adjetivos-adverbios-pronombres.jpg',
    'consolidacion-y-fluidez': '/src/assets/images/consolidacion-y-fluidez.jpg',
    'modulo-9-conversacion-negocios-tech': '/src/assets/images/modulo-9-conversacion-negocios-tech.jpg'
  };

  const getModuleBgImage = (mod) => {
    if (!mod) return '/src/assets/images/level-a1-bg.jpeg';
    
    // 1. Direct explicit bgImage or imagen_url property on module
    if (mod.bgImage) return mod.bgImage;
    if (mod.imagen_url) return mod.imagen_url;

    // 2. Specific module mapping by ID or clean ID
    const modId = (mod.id || '').toLowerCase();
    if (modId && customModuleImages[modId]) {
      return customModuleImages[modId];
    }
    const cleanId = modId.replace(/^mod-[a-z0-9]+-/, '');
    if (cleanId && customModuleImages[cleanId]) {
      return customModuleImages[cleanId];
    }

    // 3. Match by name keywords
    const normalizedName = (mod.nombre || '').toLowerCase();
    if (normalizedName.includes('negocios en tecnología') || normalizedName.includes('negocios en tecnologia') || normalizedName.includes('módulo 9') || normalizedName.includes('modulo 9')) {
      return '/src/assets/images/modulo-9-conversacion-negocios-tech.jpg';
    }
    if (normalizedName.includes('fluidez') || (normalizedName.includes('consolidaci') && !normalizedName.includes('certificaci') && !normalizedName.includes('módulo 11') && !normalizedName.includes('modulo 11'))) {
      return '/src/assets/images/consolidacion-y-fluidez.jpg';
    }
    if (normalizedName.includes('adjetivos') || normalizedName.includes('adverbios') || normalizedName.includes('pronombres') || normalizedName.includes('módulo 4') || normalizedName.includes('modulo 4')) {
      return '/src/assets/images/modulo-4-adjetivos-adverbios-pronombres.jpg';
    }
    if (normalizedName.includes('estructura de la oración') || normalizedName.includes('estructura de la oracion') || (normalizedName.includes('estructura') && !normalizedName.includes('gramática y estructura') && !normalizedName.includes('gramatica y estructura'))) {
      return '/src/assets/images/la-estructura-de-la-oracion.jpg';
    }
    if (normalizedName.includes('temas avanzados') || (normalizedName.includes('avanzados') && !normalizedName.includes('palabras') && !normalizedName.includes('expresi'))) {
      return '/src/assets/images/temas-avanzados.jpg';
    }
    if (normalizedName.includes('temas especializados') || (normalizedName.includes('especializados') && !normalizedName.includes('software'))) {
      return '/src/assets/images/temas-especializados.jpg';
    }
    if (normalizedName.includes('sociedad') || normalizedName.includes('política') || normalizedName.includes('politica')) {
      return '/src/assets/images/sociedad-y-politica.jpg';
    }
    if (normalizedName.includes('estilo') || normalizedName.includes('registro')) {
      return '/src/assets/images/estilo-y-registro.jpg';
    }
    if (normalizedName.includes('debate') || normalizedName.includes('opinión') || normalizedName.includes('opinion')) {
      return '/src/assets/images/opinion-y-debate.jpg';
    }
    if (normalizedName.includes('temas actuales') || normalizedName.includes('actuales')) {
      return '/src/assets/images/temas-actuales.jpg';
    }
    if (normalizedName.includes('gramática y estructura') || normalizedName.includes('gramatica y estructura')) {
      return '/src/assets/images/gramatica-y-estructura.jpg';
    }
    if (normalizedName.includes('gusto') || normalizedName.includes('preferencia')) {
      return '/src/assets/images/gustos-y-preferencias.jpg';
    }
    if (normalizedName.includes('descripci') || normalizedName.includes('comparaci')) {
      return '/src/assets/images/descripciones-y-comparaciones.jpg';
    }
    if (normalizedName.includes('comunicación') || normalizedName.includes('comunicacion') || (normalizedName.includes('cultura') && !normalizedName.includes('módulo 10') && !normalizedName.includes('módulo 6'))) {
      return '/src/assets/images/comunicacion-y-cultura.jpg';
    }
    if (normalizedName.includes('trabajo') || normalizedName.includes('laboral') || normalizedName.includes('vida social')) {
      return '/src/assets/images/trabajo-y-vida-social.jpg';
    }
    if (normalizedName.includes('tiempo libre') || normalizedName.includes('rutinas') || normalizedName.includes('ocio')) {
      return '/src/assets/images/rutinas-y-tiempo-libre.jpg';
    }
    if (normalizedName.includes('hogar') || normalizedName.includes('ciudad') || normalizedName.includes('casa') || normalizedName.includes('mueble')) {
      return '/src/assets/images/el-hogar-y-la-ciudad.jpg';
    }
    if (normalizedName.includes('cotidiana') || normalizedName.includes('vida')) {
      return '/src/assets/images/la-vida-cotidiana.jpg';
    }
    if (normalizedName.includes('negocios en tecnología') || normalizedName.includes('módulo 9') || normalizedName.includes('modulo 9')) {
      return '/src/assets/images/modulo-9-conversacion-negocios-tech.jpg';
    }
    if (normalizedName.includes('saludos') || normalizedName.includes('presentaciones') || normalizedName.includes('introducción') || normalizedName.includes('introduccion')) {
      return '/src/assets/images/saludos-y-presentaciones.jpg';
    }
    if (normalizedName.includes('futuro') || (normalizedName.includes('pasado') && normalizedName.includes('futuro'))) {
      return '/src/assets/images/pasado-y-futuro.jpg';
    }
    if (normalizedName.includes('presente') && normalizedName.includes('pasado')) {
      return '/src/assets/images/presente-y-pasado.jpg';
    }
    if (normalizedName.includes('familia') || normalizedName.includes('persona') || normalizedName.includes('mi mundo')) {
      return '/src/assets/images/familia-y-personas.jpg';
    }

    // 4. Stable default per level
    const nivel = typeof mod === 'string' ? mod : (mod.nivel || 'A1');
    const mapping = {
      'INTRO': '/src/assets/images/level-intro-bg.jpeg',
      'A1': '/src/assets/images/level-a1-bg.jpeg',
      'A2': '/src/assets/images/level-a2-bg.jpeg',
      'B1': '/src/assets/images/level-b1-bg.jpeg',
      'B2': '/src/assets/images/level-b2-bg.jpeg',
      'C1': '/src/assets/images/level-c1-bg.jpeg',
      'PROG': '/src/assets/images/level-it-bg.jpeg'
    };

    return mapping[nivel] || '/src/assets/images/level-a1-bg.jpeg';
  };

  const handleOpenModuleLessons = (mod, e) => {
    if (e) e.stopPropagation();
    setActiveModuleDrawer(mod);
  };

  const handleStartFirstLesson = (mod, e) => {
    if (e) e.stopPropagation();
    const lessonsList = mod?.lessons || [];
    if (lessonsList.length > 0) {
      const firstUncompleted = lessonsList.find(l => !completedLessons.includes(l.id)) || lessonsList[0];
      navigate(`/leccion/${firstUncompleted.id}`);
    }
  };

  if (lessonLoading && safeModules.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-28 space-y-4 bg-white text-slate-800">
        <div className="w-10 h-10 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin"></div>
        <span className="font-mono text-xs text-slate-500 font-bold tracking-wider">Cargando plan de estudios interactivo...</span>
      </div>
    );
  }

  // Bento Slots
  const heroModule = safeModules[0] || null;
  const tallDarkModule = safeModules[1] || null;
  const tallLightModule = safeModules[2] || null;
  const gridModules = safeModules.slice(3);

  return (
    <div className="space-y-12 font-sans text-slate-900 bg-white min-h-screen pb-20 max-w-7xl mx-auto">
      
      {/* ========================================================= */}
      {/* 1. WELCOME BANNER                                         */}
      {/* ========================================================= */}
      <div className="relative bg-gradient-to-br from-white via-slate-50/80 to-[#E3F5F7]/30 border border-[#CCE7EB] rounded-[36px] md:rounded-[44px] p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 shadow-xs overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#E3F5F7] rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none opacity-70"></div>

        <div className="flex flex-col sm:flex-row gap-6 items-center flex-1 w-full relative z-10 text-center sm:text-left">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[28px] overflow-hidden flex-shrink-0 bg-white border border-[#CCE7EB] shadow-xs flex items-center justify-center relative group">
            <img 
              src={dashboardWelcomeImg} 
              alt="Welcome Illustration" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
 
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#002244] tracking-tight leading-tight">
              Tere, <span className="text-[#0072CE] font-serif italic">{profile?.nombre_usuario || 'Desarrollador'}</span>!
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-md font-normal leading-relaxed font-sans">
              Avanza a tu propio ritmo en el plan de estudios interactivo inspirado en la metodología y estética de Estonia.
            </p>
          </div>
        </div>

        {/* Right Stats */}
        <div className="flex gap-4 w-full md:w-auto relative z-10 flex-shrink-0 justify-center">
          <div className="bg-white px-5 py-4 rounded-[28px] border border-[#CCE7EB] shadow-2xs flex flex-col items-center justify-center min-w-[110px] hover:-translate-y-1 transition-all duration-300">
            <div className="mb-1.5"><BalticProgressChart size={36} /></div>
            <span className="text-2xl font-black text-[#002244] font-mono leading-none mb-1">
              {completedModules ? completedModules.filter(m => m.aprobado).length : 0}
            </span>
            <span className="text-[9px] text-slate-400 uppercase font-mono font-bold tracking-wider text-center">
              exámenes aprobados
            </span>
          </div>

          <div className="bg-white px-5 py-4 rounded-[28px] border border-[#CCE7EB] shadow-2xs flex flex-col items-center justify-center min-w-[110px] hover:-translate-y-1 transition-all duration-300">
            <div className="mb-1.5"><BalticStudyPlan size={36} /></div>
            <span className="text-2xl font-black text-[#002244] font-mono leading-none mb-1">
              {completedModules ? completedModules.filter(m => m.aprobado).length : 0}/{safeModules.length || 31}
            </span>
            <span className="text-[9px] text-slate-400 uppercase font-mono font-bold tracking-wider text-center">
              módulos completados
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. COURSE MODULES BENTO GRID                              */}
      {/* ========================================================= */}
      <div className="space-y-8">
        
        {/* Clean Header without Filter Tabs */}
        <div className="border-b border-[#CCE7EB]/80 pb-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#0072CE] font-mono text-[10px] font-bold tracking-wider uppercase mb-1">
              <Layers size={13} />
              <span>PLAN DE ESTUDIOS</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif text-[#002244] font-bold tracking-tight">
              Módulos del curso de Estonio
            </h3>
          </div>
        </div>

        {/* Bento Grid Container */}
        {safeModules.length === 0 ? (
          <div className="p-16 text-center bg-white border border-[#CCE7EB] rounded-[40px] space-y-3">
            <BookOpen className="mx-auto text-slate-300" size={36} />
            <p className="font-mono text-sm text-slate-500 font-bold">No hay módulos disponibles en este momento.</p>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* ------------------------------------------------------- */}
            {/* ROW 1: Hero (2-Col) + Tall Dark + Tall Light             */}
            {/* ------------------------------------------------------- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* 1. HERO MODULE CARD (Spans 2 Columns) */}
              {heroModule && (() => {
                const isUnlocked = isModuleUnlocked(0, safeModules);
                const isApproved = isModuleApproved(heroModule.id);
                const moduleLessons = heroModule.lessons || [];
                const moduleLessonIds = moduleLessons.map(l => l.id);
                const completedCount = moduleLessonIds.filter(id => completedLessons.includes(id)).length;
                const progressPercent = moduleLessonIds.length > 0 ? Math.round((completedCount / moduleLessonIds.length) * 100) : 0;
                const bgImg = getModuleBgImage(heroModule);

                return (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => handleOpenModuleLessons(heroModule)}
                    className="lg:col-span-2 min-h-[380px] sm:min-h-[420px] rounded-[36px] overflow-hidden relative group border border-[#CCE7EB] shadow-xs flex flex-col justify-between p-8 sm:p-10 bg-[#526D82] text-white cursor-pointer hover:shadow-md transition-all"
                  >
                    {/* Photographic Background & Dark Gradient */}
                    <div className="absolute inset-0 z-0">
                      <img
                        src={bgImg}
                        alt={heroModule.nombre}
                        className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#203A43]/95 via-[#2C5364]/85 to-transparent"></div>
                    </div>

                    {/* Top Content */}
                    <div className="relative z-10 space-y-4 max-w-md">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono text-[10px] font-black uppercase tracking-[2px] text-[#0072CE]">
                          {heroModule.nivel} • MÓDULO PRINCIPAL
                        </span>
                        {isApproved && (
                          <span className="flex items-center gap-1 font-mono text-[9px] font-bold text-emerald-300 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                            <CheckCircle2 size={11} /> Aprobado
                          </span>
                        )}
                        <span className="font-mono text-[9px] text-slate-300">
                          {moduleLessons.length} temas interactivos
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-2xl sm:text-3xl lg:text-4xl font-serif leading-tight font-normal text-white">
                          {heroModule.nombre}
                        </h4>
                        <p className="text-slate-200 text-xs sm:text-sm font-sans leading-relaxed line-clamp-2">
                          {heroModule.descripcion || 'Estructura gramatical, vocabulario contextual y ejercicios interactivos.'}
                        </p>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-1.5 w-full max-w-xs pt-1">
                        <div className="flex items-center justify-between font-mono text-[9px] text-slate-300">
                          <span>Completadas: {completedCount}/{moduleLessonIds.length}</span>
                          <span className="font-bold text-[#0072CE]">{progressPercent}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#0072CE] transition-all duration-500 rounded-full"
                            style={{ width: `${progressPercent}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Area */}
                    <div className="relative z-10 pt-6 flex flex-wrap items-center justify-between gap-3">
                      {isUnlocked ? (
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={(e) => handleStartFirstLesson(heroModule, e)}
                            className="px-6 py-2.5 rounded-full bg-white hover:bg-blue-50 text-[#002244] font-mono text-xs font-bold transition-all shadow-md flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
                          >
                            <Play size={12} fill="currentColor" />
                            <span>{progressPercent > 0 ? 'Continuar Lección' : 'Iniciar Tema 1'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleOpenModuleLessons(heroModule, e)}
                            className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/30 text-white font-mono text-xs font-bold transition-all backdrop-blur-md flex items-center gap-1.5 border border-white/20 cursor-pointer"
                          >
                            <List size={13} />
                            <span>Ver Todos los Temas ({moduleLessons.length})</span>
                          </button>

                          {(progressPercent === 100 || isApproved) && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/examen/${heroModule.id}`);
                              }}
                              className="px-5 py-2.5 rounded-full bg-[#0072CE] hover:bg-[#005FA3] text-white font-mono text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                            >
                              <Award size={13} />
                              <span>{isApproved ? 'Examen Aprobado' : 'Tomar Examen'}</span>
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-300 bg-black/40 px-4 py-2 rounded-full backdrop-blur-md">
                          <Lock size={13} /> Módulo Bloqueado
                        </div>
                      )}

                      <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hidden sm:flex">
                        {getModuleBalticIcon(heroModule.nivel)}
                      </div>
                    </div>
                  </motion.div>
                );
              })()}

              {/* 2. TALL VERTICAL DARK PHOTO CARD (Module 2) */}
              {tallDarkModule && (() => {
                const isUnlocked = isModuleUnlocked(1, safeModules);
                const isApproved = isModuleApproved(tallDarkModule.id);
                const moduleLessons = tallDarkModule.lessons || [];
                const moduleLessonIds = moduleLessons.map(l => l.id);
                const completedCount = moduleLessonIds.filter(id => completedLessons.includes(id)).length;
                const progressPercent = moduleLessonIds.length > 0 ? Math.round((completedCount / moduleLessonIds.length) * 100) : 0;
                const bgImg = getModuleBgImage(tallDarkModule);

                return (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 }}
                    onClick={() => handleOpenModuleLessons(tallDarkModule)}
                    className={`min-h-[380px] sm:min-h-[420px] rounded-[36px] overflow-hidden relative group border border-[#CCE7EB] shadow-xs flex flex-col justify-between p-6 sm:p-7 bg-slate-900 text-white cursor-pointer hover:shadow-md transition-all ${
                      isUnlocked ? '' : 'opacity-85'
                    }`}
                  >
                    <div className="absolute inset-0 z-0">
                      <img
                        src={bgImg}
                        alt={tallDarkModule.nombre}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent"></div>
                    </div>

                    {/* Card Top */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-mono text-[9px] font-black uppercase tracking-[2px] text-slate-300">
                        {tallDarkModule.nivel} • MÓDULO 2
                      </span>
                      {!isUnlocked ? (
                        <div className="p-2 rounded-full bg-black/50 backdrop-blur-md text-slate-400">
                          <Lock size={12} />
                        </div>
                      ) : isApproved ? (
                        <CheckCircle2 size={16} className="text-emerald-400" />
                      ) : null}
                    </div>

                    {/* Card Bottom */}
                    <div className="relative z-10 space-y-2.5">
                      <h4 className="text-lg sm:text-xl font-serif leading-snug font-normal text-white break-words pr-1">
                        {tallDarkModule.nombre}
                      </h4>

                      <div className="space-y-1 w-full">
                        <div className="flex items-center justify-between font-mono text-[8.5px] text-slate-300">
                          <span>{moduleLessons.length} temas</span>
                          <span className="text-[#0072CE] font-bold">{progressPercent}%</span>
                        </div>
                        <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                          <div className="h-full bg-[#0072CE] rounded-full" style={{ width: `${progressPercent}%` }}></div>
                        </div>
                      </div>

                      <div className="pt-1 flex items-center justify-between">
                        <span className="inline-block text-[#0072CE] font-mono text-xs group-hover:translate-x-1 transition-transform font-bold">
                          Ver temas y lecciones →
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })()}

              {/* 3. TALL VERTICAL LIGHT CARD (Module 3 - Sand/Cream #EFEBE4) */}
              {tallLightModule && (() => {
                const isUnlocked = isModuleUnlocked(2, safeModules);
                const isApproved = isModuleApproved(tallLightModule.id);
                const moduleLessons = tallLightModule.lessons || [];
                const moduleLessonIds = moduleLessons.map(l => l.id);
                const completedCount = moduleLessonIds.filter(id => completedLessons.includes(id)).length;
                const progressPercent = moduleLessonIds.length > 0 ? Math.round((completedCount / moduleLessonIds.length) * 100) : 0;
                const bgImg = getModuleBgImage(tallLightModule);

                return (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 }}
                    onClick={() => handleOpenModuleLessons(tallLightModule)}
                    className={`min-h-[380px] sm:min-h-[420px] rounded-[36px] overflow-hidden relative group border border-[#E0D8CC] shadow-xs flex flex-col justify-between p-6 sm:p-7 bg-[#EFEBE4] text-[#2C241E] cursor-pointer hover:shadow-md transition-all ${
                      isUnlocked ? '' : 'opacity-85'
                    }`}
                  >
                    {/* Photo Thumbnail on top */}
                    <div className="h-36 sm:h-40 w-full rounded-2xl overflow-hidden relative mb-2 bg-stone-200 border border-stone-300/60">
                      <img
                        src={bgImg}
                        alt={tallLightModule.nombre}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {!isUnlocked && (
                        <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center text-white">
                          <Lock size={16} />
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <span className="font-mono text-[9px] font-black uppercase tracking-[2px] text-stone-500">
                        {tallLightModule.nivel} • MÓDULO 3
                      </span>
                      <h4 className="text-lg sm:text-xl font-serif text-[#2C241E] leading-snug font-normal break-words pr-1">
                        {tallLightModule.nombre}
                      </h4>
                    </div>

                    <div className="pt-1 flex items-center justify-between">
                      <span className="inline-block text-[#0072CE] font-mono text-xs group-hover:translate-x-1 transition-transform font-bold">
                        {moduleLessons.length} temas disponibles →
                      </span>
                      {isApproved && <CheckCircle2 size={16} className="text-emerald-600" />}
                    </div>
                  </motion.div>
                );
              })()}

            </div>

            {/* ------------------------------------------------------- */}
            {/* ROW 2+: 4-COLUMN BALANCED THEMATIC GRID CARDS            */}
            {/* ------------------------------------------------------- */}
            {gridModules.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
                {gridModules.map((mod, idx) => {
                  const isUnlocked = isModuleUnlocked(idx + 3, safeModules);
                  const isApproved = isModuleApproved(mod.id);
                  const moduleLessons = mod?.lessons || [];
                  const moduleLessonIds = moduleLessons.map(l => l.id);
                  const completedCount = moduleLessonIds.filter(id => completedLessons.includes(id)).length;
                  const progressPercent = moduleLessonIds.length > 0 ? Math.round((completedCount / moduleLessonIds.length) * 100) : 0;
                  const bgImg = getModuleBgImage(mod);

                  const cardThemes = [
                    'bg-[#2C3E50] text-white', // Navy
                    'bg-[#D8D2C2] text-[#2C241E]', // Sand / Coast
                    'bg-[#1E3A2F] text-white', // Deep Forest Green
                    'bg-[#8E979D] text-white'  // Muted Slate Blue
                  ];
                  const currentTheme = cardThemes[idx % cardThemes.length];

                  return (
                    <motion.div
                      key={mod.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.16 + idx * 0.04 }}
                      onClick={() => handleOpenModuleLessons(mod)}
                      className={`min-h-[290px] sm:min-h-[320px] rounded-[36px] overflow-hidden relative group border border-[#CCE7EB] shadow-xs flex flex-col justify-between p-6 ${currentTheme} cursor-pointer hover:shadow-md transition-all ${
                        isUnlocked ? '' : 'opacity-85'
                      }`}
                    >
                      {/* Photographic Background */}
                      <div className="absolute inset-0 z-0">
                        <img
                          src={bgImg}
                          alt={mod.nombre}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                      </div>

                      {/* Card Header */}
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-mono text-[9px] font-black uppercase tracking-[2px] text-slate-300">
                          {mod.nivel} • MÓDULO {idx + 4}
                        </span>
                        {!isUnlocked ? (
                          <div className="p-1.5 rounded-full bg-black/50 backdrop-blur-md text-slate-400">
                            <Lock size={12} />
                          </div>
                        ) : isApproved ? (
                          <CheckCircle2 size={16} className="text-emerald-400" />
                        ) : null}
                      </div>

                      {/* Card Bottom */}
                      <div className="relative z-10 space-y-2">
                        <h4 className="text-base sm:text-lg font-serif text-white leading-snug font-normal break-words line-clamp-2 pr-1">
                          {mod.nombre}
                        </h4>

                        {isUnlocked && (
                          <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden my-1">
                            <div className="h-full bg-[#0072CE] rounded-full" style={{ width: `${progressPercent}%` }}></div>
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-1">
                          <span className="inline-block text-[#0072CE] font-mono text-xs group-hover:translate-x-1 transition-transform font-bold">
                            {moduleLessons.length} temas →
                          </span>
                          
                          {(progressPercent === 100 || isApproved) && isUnlocked && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/examen/${mod.id}`);
                              }}
                              className="text-[10px] font-mono font-bold bg-[#0072CE] text-white px-2.5 py-1 rounded-full hover:bg-[#005FA3] transition-colors cursor-pointer"
                            >
                              Examen
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

          </div>
        )}

      </div>

      {/* ========================================================= */}
      {/* 3. INTERACTIVE TOPICS / LESSONS EXPLORER MODAL             */}
      {/* ========================================================= */}
      <AnimatePresence>
        {activeModuleDrawer && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setActiveModuleDrawer(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[40px] border border-[#CCE7EB] shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden text-slate-900"
            >
              {/* Modal Header */}
              <div className="p-6 sm:p-8 bg-[#E3F5F7] border-b border-[#CCE7EB] flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#002244] text-white font-mono text-[9.5px] font-black uppercase tracking-wider">
                      {activeModuleDrawer.nivel}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#0072CE]">
                      {(activeModuleDrawer.lessons || []).length} temas interactivos
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#002244] leading-tight">
                    {activeModuleDrawer.nombre}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-sans">
                    Selecciona cualquier tema para entrar directamente a la lección.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveModuleDrawer(null)}
                  className="p-2 text-slate-500 hover:text-black hover:bg-white/80 rounded-full transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Topics / Lessons List */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-3 flex-1">
                {(activeModuleDrawer.lessons || []).map((lesson, idx) => {
                  const isCompleted = completedLessons.includes(lesson.id);

                  return (
                    <div
                      key={lesson.id}
                      onClick={() => {
                        setActiveModuleDrawer(null);
                        navigate(`/leccion/${lesson.id}`);
                      }}
                      className="p-4 sm:p-5 rounded-2xl border border-slate-200/90 hover:border-[#0072CE] bg-[#F8FCFD] hover:bg-white shadow-2xs hover:shadow-md transition-all flex items-center justify-between gap-4 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 ${
                          isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-[#002244] group-hover:bg-[#0072CE] group-hover:text-white transition-colors'
                        }`}>
                          {isCompleted ? <Check size={14} /> : idx + 1}
                        </div>

                        <div className="space-y-0.5">
                          <h5 className="font-sans font-bold text-sm text-[#002244] group-hover:text-[#0072CE] transition-colors leading-snug">
                            {lesson.title || `Tema ${idx + 1}`}
                          </h5>
                          {lesson.subtitulo && (
                            <span className="font-mono text-[10.5px] text-slate-500 block">
                              {lesson.subtitulo}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-[#0072CE] font-mono text-xs font-bold opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0">
                        <span>Entrar</span>
                        <ChevronRight size={14} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Modal Footer with Direct Start */}
              <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-slate-500">
                  Progreso guardado automáticamente
                </span>

                <button
                  type="button"
                  onClick={() => {
                    const first = (activeModuleDrawer.lessons || [])[0];
                    setActiveModuleDrawer(null);
                    if (first) navigate(`/leccion/${first.id}`);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#0072CE] hover:bg-[#005FA3] text-white font-mono text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Play size={12} fill="currentColor" />
                  <span>Comenzar desde el Tema 1</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Dashboard;
