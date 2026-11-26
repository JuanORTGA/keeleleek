import React, { useState } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  BookOpen,
  FileCode,
  PenTool,
  Bookmark,
  ListChecks,
  Gamepad2,
  Building2,
  Code,
  Newspaper,
  GraduationCap,
  ChevronLeft,
  LogOut,
  Search,
  Plus,
  ArrowUpRight,
  Menu,
  X,
  Check,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { AnimatePresence, motion } from 'framer-motion';

export const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, user, logout } = useAuth();

  const [hoveredId, setHoveredId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  const adminNavItems = [
    {
      id: 'dashboard',
      path: '/admin',
      icon: LayoutDashboard,
      label: 'Dashboard',
      sub: 'Métricas y visión general',
      color: 'bg-[#0072CE]'
    },
    {
      id: 'modulos',
      path: '/admin/modulos',
      icon: Layers,
      label: 'Módulos Curriculares',
      sub: 'Niveles A1 a C1 y Especialidades',
      color: 'bg-[#111111]'
    },
    {
      id: 'lecciones',
      path: '/admin/lecciones',
      icon: BookOpen,
      label: 'Lecciones de Teoría',
      sub: 'Temas, gramática y fonética',
      color: 'bg-[#0058A3]'
    },
    {
      id: 'gramatica',
      path: '/admin/gramatica',
      icon: FileCode,
      label: 'Gramática y 14 Casos',
      sub: 'Morfología, declinación y ejemplos',
      color: 'bg-[#1B4332]'
    },
    {
      id: 'cuadernos',
      path: '/admin/cuadernos',
      icon: PenTool,
      label: 'Cuadernos (Töövihik)',
      sub: 'Lectura bilingüe y ejercicios',
      color: 'bg-[#3D2C2E]'
    },
    {
      id: 'vocabulario',
      path: '/admin/vocabulario',
      icon: Bookmark,
      label: 'Vocabulario y Diccionario',
      sub: 'Palabras, audio y 14 casos',
      color: 'bg-[#0072CE]'
    },
    {
      id: 'ejercicios',
      path: '/admin/ejercicios',
      icon: ListChecks,
      label: 'Banco de Ejercicios',
      sub: 'Evaluaciones y reactivos',
      color: 'bg-[#2B2D42]'
    },
    {
      id: 'minijuegos',
      path: '/admin/minijuegos',
      icon: Gamepad2,
      label: 'Minijuegos & Drops',
      sub: 'Palabras, ilustraciones y 6 tiempos',
      color: 'bg-[#0072CE]'
    },
    {
      id: 'situaciones',
      path: '/admin/situaciones',
      icon: Building2,
      label: 'Situaciones Reales',
      sub: 'Diálogos, personajes y audio',
      color: 'bg-[#1E293B]'
    },
    {
      id: 'it-estonio',
      path: '/admin/it-estonio',
      icon: Code,
      label: 'Estonia para IT',
      sub: 'Jerga tech, standups y cursos',
      color: 'bg-[#0F172A]'
    },
    {
      id: 'blog',
      path: '/admin/blog',
      icon: Newspaper,
      label: 'Revista Cultural',
      sub: 'Artículos, fotos y slugs',
      color: 'bg-[#002848]'
    },
    {
      id: 'examenes',
      path: '/admin/examenes',
      icon: GraduationCap,
      label: 'Exámenes HARNO',
      sub: 'Pruebas de certificación estatal',
      color: 'bg-[#3D2C2E]'
    },
    {
      id: 'contenido-diario',
      path: '/admin/contenido-diario',
      icon: Sparkles,
      label: 'Contenido Diario',
      sub: 'Palabras del día, proverbios e IT',
      color: 'bg-[#0072CE]'
    }
  ];

  const adminName =
    profile?.nombre_usuario ||
    user?.user_metadata?.nombre ||
    user?.email?.split('@')[0] ||
    'Administrador';
  const initial = adminName.charAt(0).toUpperCase();

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    if (!globalSearch.trim()) return;
    navigate(`/admin/vocabulario?q=${encodeURIComponent(globalSearch.trim())}`);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white text-[#111111] font-sans selection:bg-[#0072CE]/20">
      {/* =================================================================== */}
      {/* 1. RIEL LATERAL ESTÁTICO DE PINTEREST PARA ADMIN (72px fijo)        */}
      {/* =================================================================== */}
      <aside className="w-[72px] h-screen bg-white border-r border-[#EFEFEF] flex flex-col items-center justify-between py-3.5 select-none z-40 relative flex-shrink-0">
        {/* PARTE SUPERIOR: Logo + Botón Flyout de Módulos */}
        <div className="flex flex-col items-center gap-1.5 w-full">
          {/* Logo Pin Azul de Estonia (#0072CE) */}
          <div
            className="relative flex items-center justify-center mb-1"
            onMouseEnter={() => setHoveredId('admin-logo')}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Link
              to="/admin"
              className="w-12 h-12 rounded-full hover:bg-[#F0F4F8] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-[#0072CE] text-white flex items-center justify-center shadow-xs relative overflow-hidden">
                <img
                  src="/images/logo.png"
                  alt="Keeleleek Logo"
                  className="w-6 h-6 object-contain brightness-0 invert"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <span className="font-black text-xs sr-only">KL</span>
              </div>
            </Link>

            {hoveredId === 'admin-logo' && (
              <div className="fixed left-[78px] px-3 py-1.5 bg-[#111111] text-white text-xs font-bold rounded-xl shadow-xs border border-slate-200/80 whitespace-nowrap z-50 pointer-events-none">
                Keeleleek Admin · Panel Central
              </div>
            )}
          </div>

          {/* Botón de Menú Desplegable Completo de Pinterest */}
          <div
            className="relative flex items-center justify-center"
            onMouseEnter={() => setHoveredId('admin-drawer-toggle')}
            onMouseLeave={() => setHoveredId(null)}
          >
            <button
              type="button"
              onClick={() => setDrawerOpen(!drawerOpen)}
              className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${drawerOpen
                  ? 'bg-[#0072CE] text-white shadow-xs'
                  : 'text-[#111111] hover:bg-[#F0F0F0]'
                }`}
            >
              {drawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {hoveredId === 'admin-drawer-toggle' && (
              <div className="fixed left-[78px] px-3 py-1.5 bg-[#111111] text-white text-xs font-semibold rounded-xl shadow-xs border border-slate-200/80 whitespace-nowrap z-50 pointer-events-none">
                {drawerOpen ? 'Cerrar Menú' : 'Desplegar Todos los Gestores'}
              </div>
            )}
          </div>

          <div className="w-7 h-[1px] bg-[#EFEFEF] my-1" />

          {/* Iconos Verticales de todos los Módulos de Administración */}
          <div className="flex flex-col items-center gap-1 overflow-y-auto no-scrollbar max-h-[calc(100vh-270px)] w-full px-2">
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === '/admin'
                  ? location.pathname === '/admin'
                  : location.pathname.startsWith(item.path);

              return (
                <div
                  key={item.id}
                  className="relative flex items-center justify-center w-full"
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Línea indicadora lateral en Azul Bandera de Estonia (#0072CE) */}
                  {isActive && (
                    <span className="absolute left-0 w-1 h-6 bg-[#0072CE] rounded-r-full" />
                  )}

                  <Link
                    to={item.path}
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${isActive
                        ? 'bg-[#111111] text-white shadow-xs'
                        : 'text-[#5F5F5F] hover:text-[#111111] hover:bg-[#F0F0F0]'
                      }`}
                  >
                    <Icon size={20} strokeWidth={isActive ? 2.4 : 2} />
                  </Link>

                  {/* Tooltip instantáneo de Pinterest */}
                  {hoveredId === item.id && (
                    <div className="fixed left-[78px] px-3 py-1.5 bg-[#111111] text-white text-xs font-semibold rounded-xl shadow-xs border border-slate-200/80 whitespace-nowrap z-50 pointer-events-none flex flex-col text-left">
                      <span>{item.label}</span>
                      <span className="text-[10px] text-neutral-300 font-normal">{item.sub}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* PARTE INFERIOR: Botón Volver a la App + Cerrar Sesión */}
        <div className="flex flex-col items-center gap-2 pt-2 border-t border-[#EFEFEF] w-full">
          {/* Volver a la App */}
          <div
            className="relative flex items-center justify-center"
            onMouseEnter={() => setHoveredId('back-to-app')}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Link
              to="/dashboard"
              className="w-11 h-11 rounded-2xl text-[#111111] hover:bg-[#EBF3F9] hover:text-[#0072CE] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft size={22} strokeWidth={2.4} />
            </Link>
            {hoveredId === 'back-to-app' && (
              <div className="fixed left-[78px] bottom-14 px-3 py-1.5 bg-[#111111] text-white text-xs font-semibold rounded-xl shadow-xs border border-slate-200/80 whitespace-nowrap z-50 pointer-events-none">
                Volver a la App de Estudiante
              </div>
            )}
          </div>

          {/* Cerrar Sesión */}
          <div
            className="relative flex items-center justify-center"
            onMouseEnter={() => setHoveredId('admin-logout')}
            onMouseLeave={() => setHoveredId(null)}
          >
            <button
              type="button"
              onClick={logout}
              className="w-11 h-11 rounded-2xl text-rose-500 hover:bg-rose-50 flex items-center justify-center transition-colors cursor-pointer"
            >
              <LogOut size={19} />
            </button>
            {hoveredId === 'admin-logout' && (
              <div className="fixed left-[78px] bottom-3 px-3 py-1.5 bg-rose-600 text-white text-xs font-semibold rounded-xl shadow-xs border border-slate-200/80 whitespace-nowrap z-50 pointer-events-none">
                Cerrar Sesión de Administrador
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* =================================================================== */}
      {/* 2. CAJÓN DESPLEGABLE DE MÓDULOS ADMIN (FLYOUT DRAWER PINTEREST)     */}
      {/* =================================================================== */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 left-[72px] bg-black/25 z-40"
            />

            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="fixed left-[72px] top-0 h-screen w-[340px] sm:w-[380px] bg-white border-r border-[#EFEFEF] shadow-xs border border-slate-200/80 z-50 flex flex-col select-none text-left"
            >
              <div className="p-5 border-b border-[#EFEFEF] flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0072CE] block">
                    Gestor Completo Keeleleek
                  </span>
                  <h3 className="text-lg font-extrabold text-[#111111] tracking-tight">
                    Módulos de Administración
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="w-9 h-9 rounded-full hover:bg-[#F0F0F0] flex items-center justify-center text-[#5F5F5F] hover:text-[#111111] cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {adminNavItems.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.path === '/admin'
                      ? location.pathname === '/admin'
                      : location.pathname.startsWith(item.path);

                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      onClick={() => setDrawerOpen(false)}
                      className={`p-3 rounded-2xl flex items-center justify-between gap-3 transition-all ${isActive
                          ? 'bg-[#EBF3F9] border border-[#0072CE]/30'
                          : 'hover:bg-[#F5F5F5] border border-transparent'
                        }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-11 h-11 rounded-2xl ${item.color} text-white flex items-center justify-center shrink-0 shadow-2xs`}
                        >
                          <Icon size={19} />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-[#111111] truncate">{item.label}</h4>
                          <p className="text-xs text-[#5F5F5F] truncate">{item.sub}</p>
                        </div>
                      </div>

                      <span className="px-3 py-1.5 rounded-full bg-[#0072CE] text-white text-[11px] font-bold shrink-0">
                        Gestionar
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="p-4 border-t border-[#EFEFEF] bg-[#F9F9F9] flex items-center justify-between">
                <Link
                  to="/dashboard"
                  onClick={() => setDrawerOpen(false)}
                  className="px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 transition-colors"
                >
                  ← Ir a la App
                </Link>
                <span className="text-[11px] font-semibold text-[#5F5F5F]">
                  CRUD 100% Activo
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/* 3. CONTENIDO PRINCIPAL + HEADER DE PINTEREST PARA ADMIN             */}
      {/* =================================================================== */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative text-left">
        {/* Cabecera Superior con Buscador Omnipresente estilo Pinterest */}
        <header className="h-[68px] bg-white px-6 sm:px-8 flex items-center justify-between gap-4 border-b border-[#EFEFEF] z-20 shrink-0 select-none">
          {/* Lado Izquierdo: Botones Rápidos estilo Pinterest */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <Link
              to="/admin"
              className={`px-4 py-2.5 rounded-full text-xs font-bold transition-colors ${location.pathname === '/admin'
                  ? 'bg-[#111111] text-white'
                  : 'text-[#111111] hover:bg-[#F0F0F0]'
                }`}
            >
              Dashboard
            </Link>

            <Link
              to="/admin/modulos"
              className={`px-4 py-2.5 rounded-full text-xs font-bold transition-colors ${location.pathname.startsWith('/admin/modulos')
                  ? 'bg-[#0072CE] text-white'
                  : 'text-[#111111] hover:bg-[#F0F0F0]'
                }`}
            >
              Módulos
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="px-3.5 py-2.5 rounded-full text-xs font-bold text-[#111111] hover:bg-[#F0F0F0] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Gestores</span>
              <span className="text-[10px] text-[#5F5F5F]">▾</span>
            </button>
          </div>

          {/* Centro: Barra de Búsqueda Gris en Píldora de Pinterest */}
          <form onSubmit={handleGlobalSearch} className="flex-1 max-w-2xl">
            <div className="w-full h-11 rounded-full bg-[#E9E9E9] hover:bg-[#E1E1E1] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#0072CE]/20 focus-within:border-[#0072CE] border border-transparent flex items-center px-4 gap-2.5 transition-all">
              <Search size={17} className="text-[#5F5F5F]" strokeWidth={2.4} />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Buscar módulos, lecciones, palabras o situaciones..."
                className="flex-1 bg-transparent text-xs sm:text-[13.5px] font-medium text-[#111111] placeholder-[#5F5F5F] focus:outline-none"
              />
              {globalSearch && (
                <button
                  type="button"
                  onClick={() => setGlobalSearch('')}
                  className="w-5 h-5 rounded-full bg-[#5F5F5F] hover:bg-[#111111] text-white flex items-center justify-center cursor-pointer text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </form>

          {/* Lado Derecho: Acciones de Admin + Perfil */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Botón Negro de Pinterest para volver a la App */}
            <Link
              to="/dashboard"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#111111] hover:bg-neutral-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <span>Ver App</span>
              <ArrowUpRight size={13} />
            </Link>

            {/* Perfil de Administrador en Azul Estonio (#0072CE) */}
            <div className="flex items-center gap-2 pl-2 border-l border-[#EFEFEF]">
              <div
                className="w-9 h-9 rounded-full bg-[#0072CE] text-white font-extrabold text-xs flex items-center justify-center shadow-2xs"
                title={`Admin: ${adminName}`}
              >
                {initial}
              </div>
              <div className="hidden lg:flex flex-col text-left leading-tight">
                <span className="text-xs font-bold text-[#111111] truncate max-w-[120px]">
                  {adminName}
                </span>
                <span className="text-[10px] font-semibold text-[#0072CE] uppercase tracking-wider">
                  Super Admin
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Zona Dinámica de Contenido con Fondo Blanco y Espaciado Óptimo */}
        <div className="flex-1 overflow-y-auto bg-white p-6 sm:p-8 lg:p-10">
          <div className="max-w-[1520px] mx-auto w-full">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
