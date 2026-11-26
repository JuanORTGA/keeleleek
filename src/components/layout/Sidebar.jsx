import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from '../../stores/useLanguageStore';
import {
  Shield,
  Home,
  Compass,
  BookOpen,
  Layers,
  PenTool,
  Gamepad2,
  Building2,
  Code2,
  Newspaper,
  Settings
} from 'lucide-react';

export const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);

  const navigationItems = [
    { id: 'inicio', label: t('nav_inicio') || 'Inicio', sub: t('nav_inicio_sub') || 'Feed y novedades', path: '/dashboard', icon: Home },
    { id: 'ruta', label: t('nav_ruta') || 'Mi Ruta', sub: t('nav_ruta_sub') || 'Plan de estudio', path: '/ruta', icon: Compass },
    { id: 'gramatica', label: t('nav_gramatica') || 'Gramática', sub: t('nav_gramatica_sub') || 'Los 14 casos', path: '/gramatica', icon: BookOpen },
    { id: 'vocabulario', label: t('nav_vocabulario') || 'Vocabulario', sub: t('nav_vocabulario_sub') || 'Tarjetas SRS', path: '/vocabulario', icon: Layers },
    { id: 'cuaderno', label: t('nav_cuaderno') || 'Cuaderno', sub: t('nav_cuaderno_sub') || 'Töövihik bilingüe', path: '/cuaderno', icon: PenTool },
    { id: 'practica', label: t('nav_practica') || 'Práctica', sub: t('nav_practica_sub') || 'Drops y minijuegos', path: '/practica', icon: Gamepad2 },
    { id: 'situaciones', label: t('nav_situaciones') || 'Situaciones', sub: t('nav_situaciones_sub') || 'Diálogos en Tallin', path: '/situaciones', icon: Building2 },
    { id: 'it-estonio', label: t('nav_it') || 'IT Estonio', sub: t('nav_it_sub') || 'Software & Startups', path: '/it-estonio', icon: Code2 },
    { id: 'blog', label: t('nav_blog') || 'Revista', sub: t('nav_blog_sub') || 'Cultura estonia', path: '/blog', icon: Newspaper },
  ];

  return (
    <>
      {/* Riel Espaciador Estático para empujar el contenido (72px fijo) */}
      <div className="w-[72px] shrink-0 h-screen hidden md:block" />

      {/* Riel Lateral Fijo con Expansión Suave Hover estilo Instagram Web */}
      <aside
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`fixed left-0 top-0 h-screen bg-white border-r border-slate-200/80 shadow-xs z-40 flex flex-col justify-between py-3 select-none text-left transition-all duration-300 ease-out overflow-hidden ${
          isHovered ? 'w-[230px] shadow-2xl' : 'w-[72px]'
        }`}
      >
        {/* Parte Superior: Escudo Azul y Logo */}
        <div className="flex flex-col px-3">
          <div
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-3 cursor-pointer py-1 group/logo"
            title="Keeleleek - Inicio"
          >
            <div className="w-10 h-10 shrink-0 rounded-full bg-[#0072CE] text-white flex items-center justify-center shadow-xs group-hover/logo:scale-105 transition-transform ml-1">
              <Shield size={22} fill="currentColor" strokeWidth={0} />
            </div>

            <div
              className={`transition-opacity duration-200 whitespace-nowrap overflow-hidden ${
                isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <h2 className="text-sm font-black text-slate-900 tracking-tight leading-none">
                Keeleleek
              </h2>
              <span className="text-[10px] font-mono text-[#0072CE] font-bold uppercase tracking-wider block mt-0.5">
                Eesti keel
              </span>
            </div>
          </div>

          <div className="w-full h-px bg-slate-100 my-2.5" />
        </div>

        {/* Lista de Navegación Vertical */}
        <div className="flex-1 overflow-y-auto space-y-1 scrollbar-none flex flex-col px-2.5 py-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.path === '/dashboard'
                ? location.pathname === '/dashboard' || location.pathname === '/'
                : location.pathname.startsWith(item.path);

            return (
              <div key={item.id} className="relative w-full flex items-center my-0.5">
                {/* Pestaña indicadora azul en el borde izquierdo para el item activo */}
                {isActive && (
                  <div className="absolute -left-2.5 w-1.5 h-6 bg-[#0072CE] rounded-r-full" />
                )}

                <button
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-3.5 w-full rounded-[18px] transition-all cursor-pointer ${
                    isHovered ? 'px-3 py-2.5' : 'w-12 h-12 justify-center mx-auto'
                  } ${
                    isActive
                      ? 'bg-[#EBF5FB] border-2 border-[#0072CE] text-[#0072CE] shadow-2xs'
                      : 'text-[#0072CE] hover:bg-[#EBF5FB]/60 border-2 border-transparent'
                  }`}
                  title={item.label}
                >
                  <Icon
                    size={22}
                    strokeWidth={isActive ? 2.3 : 1.9}
                    className="text-[#0072CE] shrink-0"
                  />

                  <div
                    className={`transition-opacity duration-200 text-left whitespace-nowrap overflow-hidden ${
                      isHovered ? 'opacity-100' : 'opacity-0 hidden'
                    }`}
                  >
                    <span className={`text-xs block font-bold leading-tight ${
                      isActive ? 'text-[#0072CE]' : 'text-slate-800'
                    }`}>
                      {item.label}
                    </span>
                    <span className="text-[10px] text-slate-400 block leading-tight font-normal">
                      {item.sub}
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Parte Inferior: Ajustes y Perfil */}
        <div className="flex flex-col px-3 pt-2 space-y-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className={`flex items-center gap-3 w-full py-1.5 rounded-2xl text-[#0072CE] hover:bg-[#EBF5FB] transition-colors cursor-pointer ${
              isHovered ? 'px-2' : 'justify-center'
            }`}
            title={t('settingsAndProfile') || 'Ajustes y Perfil'}
          >
            <div className="w-9 h-9 shrink-0 flex items-center justify-center">
              <Settings size={20} strokeWidth={1.9} />
            </div>

            <div
              className={`transition-opacity duration-200 text-left whitespace-nowrap overflow-hidden ${
                isHovered ? 'opacity-100' : 'opacity-0 hidden'
              }`}
            >
              <span className="text-xs font-bold text-slate-800 block leading-tight">
                {t('settingsAndProfile') || 'Ajustes & Perfil'}
              </span>
              <span className="text-[10px] text-slate-400 block leading-tight">
                {t('configuration') || 'Configuración'}
              </span>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
