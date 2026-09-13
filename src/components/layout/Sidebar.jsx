import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLesson } from '../../hooks/useLesson';
import { useProgress } from '../../hooks/useProgress';
import { useUIStore } from '../../stores/useUIStore';
import {
  LayoutDashboard,
  Newspaper,
  Languages,
  ChevronDown,
  ChevronRight,
  Check,
  Lock,
  ArrowUpRight,
  BookOpen,
  Layers,
  GraduationCap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { modules = [], lessonLoading } = useLesson();
  const { completedLessons = [], isModuleApproved, isModuleUnlocked } = useProgress();
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const [expandedFolders, setExpandedFolders] = useState({
    'mod-a1-introduccion-y-fundamentos': true,
    'MOD_A1_01': true
  });
  const [hoveredNav, setHoveredNav] = useState(null);

  const safeModules = Array.isArray(modules) ? modules : [];

  const toggleFolder = (folderId) => {
    setExpandedFolders(prev => ({ ...prev, [folderId]: !prev[folderId] }));
  };

  const handleLessonClick = (lessonId) => {
    navigate(`/leccion/${lessonId}`);
  };

  const handleExamClick = (moduleId) => {
    navigate(`/examen/${moduleId}`);
  };

  const totalLessons = safeModules.reduce((acc, m) => acc + (m.lessons?.length || 0), 0);
  const completedCount = completedLessons.length;
  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  // Navegación inspirada en la arquitectura de Work in Estonia
  const navItems = [
    {
      id: 'dashboard',
      label: 'Töölaud (Panel)',
      sub: 'Plan de Estudios',
      path: '/dashboard',
      icon: LayoutDashboard
    },
    {
      id: 'blog',
      label: 'Kultuuriajakiri',
      sub: 'Revista Cultural',
      path: '/blog',
      icon: Newspaper,
      tag: 'EESTI'
    },
    {
      id: 'traductor',
      label: 'Tõlkemootor',
      sub: 'Traductor & Fonética',
      path: '/#traductor',
      icon: Languages
    }
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarOpen ? 300 : 72 }}
      transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
      className="bg-[#FFFFFF] border-r border-[#E5E7EB] flex flex-col h-screen select-none z-30 relative flex-shrink-0 text-[#111827]"
    >
      {/* 1. Header Oficial Estilo Brand Estonia / Work in Estonia */}
      <div 
        className="flex items-center gap-3.5 px-5 py-4 border-b border-[#E5E7EB] cursor-pointer bg-[#FFFFFF] hover:bg-[#F9FAFB] transition-colors"
        onClick={() => navigate('/dashboard')}
      >
        <div className="relative flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-[#000000] text-white">
          <img 
            src="/images/logo.png" 
            alt="Keeleleek Logo" 
            className="h-6 w-6 object-contain" 
            onError={(e) => { e.target.style.display = 'none'; }} 
          />
        </div>

        {sidebarOpen && (
          <div className="flex flex-col text-left min-w-0">
            <span className="font-sans font-black tracking-tight text-[15px] text-[#000000] leading-none">
              KEELELEEK
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0072CE]"></span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#0072CE] font-bold">
                WORK IN ESTONIA • A1-B2
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 2. Navegación Principal (Diseño Geométrico Plano y Elegante) */}
      <div className="p-3 border-b border-[#E5E7EB] space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.path === '/dashboard' 
            ? (location.pathname === '/dashboard' || location.pathname === '/')
            : item.path === '/blog' 
            ? location.pathname.startsWith('/blog')
            : location.hash === '#traductor';

          return (
            <div
              key={item.id}
              onClick={() => {
                if (item.path.startsWith('/#')) {
                  navigate('/');
                  setTimeout(() => {
                    const el = document.getElementById('traductor');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                } else {
                  navigate(item.path);
                }
              }}
              onMouseEnter={() => setHoveredNav(item.id)}
              onMouseLeave={() => setHoveredNav(null)}
              className="relative"
            >
              <div
                className={`flex items-center gap-3 py-2.5 px-3 rounded-xl cursor-pointer transition-all ${
                  isActive
                    ? 'bg-[#0072CE] text-[#FFFFFF] font-semibold'
                    : 'text-[#374151] hover:bg-[#F3F4F6] hover:text-[#000000]'
                } ${!sidebarOpen ? 'justify-center px-0' : ''}`}
              >
                <Icon size={18} className={isActive ? 'text-[#FFFFFF]' : 'text-[#0072CE]'} strokeWidth={2} />

                {sidebarOpen && (
                  <div className="flex-1 flex items-center justify-between min-w-0 text-left">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold leading-tight">{item.label}</span>
                      <span className={`text-[10px] leading-none ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>
                        {item.sub}
                      </span>
                    </div>
                    {item.tag && (
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                        isActive 
                          ? 'bg-white/20 text-white' 
                          : 'bg-[#EBF1F5] text-[#0072CE]'
                      }`}>
                        {item.tag}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Tooltip flotante minimalista en modo colapsado */}
              {!sidebarOpen && hoveredNav === item.id && (
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-1.5 bg-[#000000] text-[#FFFFFF] text-xs font-bold rounded-lg shadow-lg whitespace-nowrap z-50 pointer-events-none flex flex-col text-left">
                  <span>{item.label}</span>
                  <span className="text-[10px] text-slate-400 font-normal">{item.sub}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 3. Contenedor de Plan de Estudios (Estructura Nórdica Limpia) */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2.5 font-sans">
        {sidebarOpen ? (
          <>
            <div className="flex items-center justify-between px-2 pb-1">
              <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-slate-400">
                Õppekava (Currículo)
              </span>
              <span className="font-mono text-[10px] font-bold text-[#0072CE] bg-[#F0F7FC] px-2 py-0.5 rounded border border-[#CCE2F5]">
                {completedCount}/{totalLessons}
              </span>
            </div>

            {lessonLoading && (
              <div className="flex items-center justify-center py-8">
                <span className="font-mono text-xs text-slate-400">Laadimine...</span>
              </div>
            )}

            <div className="space-y-2">
              {safeModules.map((mod, modIdx) => {
                const isUnlocked = isModuleUnlocked(modIdx, safeModules);
                const isApproved = isModuleApproved(mod.id);
                const isExpanded = Boolean(expandedFolders[mod.id] || (modIdx === 0 && expandedFolders[mod.id] === undefined));
                const lessonsList = mod.lessons || [];
                const completedInMod = lessonsList.filter(l => completedLessons.includes(l.id)).length;
                const isModComplete = lessonsList.length > 0 && completedInMod === lessonsList.length;

                return (
                  <div 
                    key={mod.id || modIdx} 
                    className={`rounded-xl border transition-all ${
                      isExpanded
                        ? 'border-[#0072CE]/40 bg-[#FFFFFF] shadow-sm'
                        : 'border-[#E5E7EB] bg-[#FFFFFF] hover:border-slate-300'
                    } ${!isUnlocked ? 'opacity-50 bg-[#F9FAFB]' : ''}`}
                  >
                    {/* Encabezado del Módulo */}
                    <div
                      onClick={() => isUnlocked && toggleFolder(mod.id)}
                      className={`flex items-center gap-2.5 p-3 cursor-pointer select-none ${
                        isUnlocked ? 'hover:bg-[#F9FAFB]' : 'cursor-not-allowed'
                      }`}
                    >
                      <div className={`flex items-center justify-center w-7 h-7 rounded-lg text-xs font-mono font-bold ${
                        !isUnlocked
                          ? 'bg-[#F3F4F6] text-slate-400'
                          : isModComplete
                          ? 'bg-[#0072CE] text-white'
                          : isExpanded
                          ? 'bg-[#000000] text-white'
                          : 'bg-[#F3F6F8] text-[#0072CE]'
                      }`}>
                        {!isUnlocked ? (
                          <Lock size={12} strokeWidth={2} />
                        ) : isModComplete ? (
                          <Check size={14} strokeWidth={3} />
                        ) : (
                          String(modIdx + 1).padStart(2, '0')
                        )}
                      </div>

                      <div className="flex-1 min-w-0 text-left">
                        <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#0072CE] block">
                          MOODUL {modIdx + 1}
                        </span>
                        <h4 className="text-xs font-bold text-[#111827] truncate">
                          {mod.nombre}
                        </h4>
                      </div>

                      {isUnlocked && (
                        <div className="text-slate-400">
                          {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        </div>
                      )}
                    </div>

                    {/* Lista de Lecciones */}
                    {isUnlocked && isExpanded && (
                      <div className="px-2 pb-2.5 pt-1 border-t border-[#F3F4F6] space-y-1">
                        {lessonsList.map((les, lIdx) => {
                          const isCompleted = completedLessons.includes(les.id);
                          const isCurrent = location.pathname.includes(`/leccion/${les.id}`);

                          return (
                            <div
                              key={les.id || lIdx}
                              onClick={() => handleLessonClick(les.id)}
                              className={`flex items-center gap-2.5 py-2 px-2.5 rounded-lg cursor-pointer transition-all ${
                                isCurrent
                                  ? 'bg-[#0072CE] text-white font-bold shadow-sm'
                                  : isCompleted
                                  ? 'bg-[#F9FAFB] hover:bg-[#F3F4F6] text-[#374151]'
                                  : 'hover:bg-[#F3F4F6] text-[#4B5563]'
                              }`}
                            >
                              <span className={`font-mono text-[10px] font-bold w-4 text-center ${
                                isCurrent ? 'text-white' : 'text-slate-400'
                              }`}>
                                {lIdx + 1}
                              </span>

                              <span className="truncate flex-1 text-xs text-left">
                                {les.title || les.subtitulo || `Teema ${lIdx + 1}`}
                              </span>

                              {isCompleted && !isCurrent && (
                                <Check size={13} className="text-[#0072CE]" strokeWidth={3} />
                              )}
                            </div>
                          );
                        })}

                        {/* Examen Oficial */}
                        <div
                          onClick={() => handleExamClick(mod.id)}
                          className={`mt-1.5 flex items-center gap-2 py-2 px-2.5 rounded-lg cursor-pointer border transition-all ${
                            location.pathname.includes(`/examen/${mod.id}`)
                              ? 'bg-[#000000] text-white border-black font-bold'
                              : isApproved
                              ? 'bg-[#F0FDF4] text-emerald-800 border-emerald-200 font-bold'
                              : 'bg-[#F9FAFB] hover:bg-[#F3F4F6] text-[#111827] border-[#E5E7EB] font-bold'
                          }`}
                        >
                          <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-black/10 text-inherit">
                            TEST
                          </span>
                          <span className="truncate flex-1 text-xs text-left">
                            Mooduli eksam
                          </span>
                          {isApproved && (
                            <Check size={13} className="text-emerald-600" strokeWidth={3} />
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          /* MODO COLAPSADO (Rail Minimalista Nórdico) */
          <div className="flex flex-col items-center space-y-2 pt-1">
            {safeModules.map((mod, modIdx) => {
              const isUnlocked = isModuleUnlocked(modIdx, safeModules);
              const isApproved = isModuleApproved(mod.id);
              const lessonsList = mod.lessons || [];
              const completedInMod = lessonsList.filter(l => completedLessons.includes(l.id)).length;
              const isModComplete = lessonsList.length > 0 && completedInMod === lessonsList.length;

              return (
                <div
                  key={mod.id || modIdx}
                  onClick={() => {
                    if (isUnlocked) {
                      toggleSidebar();
                      toggleFolder(mod.id);
                    }
                  }}
                  className={`group relative flex items-center justify-center w-10 h-10 rounded-xl cursor-pointer transition-all ${
                    !isUnlocked
                      ? 'bg-[#F3F4F6] text-slate-400 cursor-not-allowed'
                      : isModComplete
                      ? 'bg-[#0072CE] text-white'
                      : 'bg-[#F3F6F8] text-[#0072CE] hover:bg-[#000000] hover:text-white'
                  }`}
                >
                  {!isUnlocked ? (
                    <Lock size={13} />
                  ) : isModComplete ? (
                    <Check size={14} strokeWidth={3} />
                  ) : (
                    <span className="font-mono text-xs font-bold">{modIdx + 1}</span>
                  )}

                  {/* Tooltip */}
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-1.5 bg-[#000000] text-[#FFFFFF] text-xs font-bold rounded-lg shadow-lg whitespace-nowrap z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity flex flex-col text-left">
                    <span className="text-[9px] text-[#0072CE] font-mono uppercase">Moodul {modIdx + 1}</span>
                    <span>{mod.nombre}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. Footer con Barra de Progreso Minimalista Brand Estonia */}
      <div className="p-3.5 border-t border-[#E5E7EB] bg-[#FFFFFF]">
        {sidebarOpen ? (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="font-bold text-slate-500 uppercase tracking-wider">Progress</span>
              <span className="font-bold text-[#0072CE]">{progressPercent}%</span>
            </div>
            <div className="w-full bg-[#E5E7EB] h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-[#0072CE] h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <span className="font-mono text-[10px] font-bold text-[#0072CE]">{progressPercent}%</span>
            <div className="w-6 bg-[#E5E7EB] h-1 rounded-full overflow-hidden mt-1">
              <div 
                className="bg-[#0072CE] h-full"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>
    </motion.aside>
  );
};

export default Sidebar;
