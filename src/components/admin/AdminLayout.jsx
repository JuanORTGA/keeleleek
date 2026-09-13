import {
  BalticCompassSwallow,
  BalticModules,
  BalticStudyPlan,
  BalticDictionary,
  BalticGrammarCode,
  BalticHelpShield,
  BalticCultureTree
} from '../ui/BalticIcons';
import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { BookOpen, Search, Home, Layout, List, Database, PenTool, LogOut, ChevronLeft } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const AdminLayout = () => {
  const location = useLocation();
  const { profile, user, logout } = useAuth();

  const navItems = [
    { path: '/admin', icon: <BalticCompassSwallow size={20} />, label: 'Dashboard' },
    { path: '/admin/modulos', icon: <BalticModules size={20} />, label: 'Gestor de Módulos' },
    { path: '/admin/lecciones', icon: <BalticStudyPlan size={20} />, label: 'Lecciones de Teoría' },
    { path: '/admin/vocabulario', icon: <BalticDictionary size={20} />, label: 'Vocabulario' },
    { path: '/admin/ejercicios', icon: <BalticGrammarCode size={20} />, label: 'Ejercicios' },
    { path: '/admin/examenes', icon: <BalticHelpShield size={20} />, label: 'Exámenes' },
    { path: '/admin/blog', icon: <BalticCultureTree size={20} />, label: 'Blog Cultural' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-800 font-sans selection:bg-[#0072CE]/30">
      
      {/* Sidebar Admin (Luminoso, estilo Work in Estonia) */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-full flex-shrink-0 shadow-sm z-20">
        
        {/* Logo / Header Area */}
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <Link to="/admin" className="flex items-center gap-3">
            <img src="/images/logo.png" alt="Keeleleek Logo" className="h-9 w-auto object-contain" />
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-[#0072CE] leading-none">
                KeeleLeek
              </span>
              <span className="font-sans text-[9px] text-slate-500 font-bold tracking-widest uppercase mt-0.5">
                Panel de Control
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-5 py-2.5 rounded-full text-[13px] font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#E3F5F7] text-[#0072CE] shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer Area */}
        <div className="p-4 border-t border-slate-100 space-y-2 bg-slate-50/50">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-5 py-2.5 rounded-full text-[13px] font-bold text-slate-600 hover:text-slate-900 hover:bg-white border border-transparent hover:border-slate-200 transition-all shadow-sm"
          >
            <ChevronLeft size={18} />
            Volver a la App
          </Link>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-5 py-2.5 rounded-full text-[13px] font-bold text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors"
          >
            <LogOut size={18} />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Topbar */}
        <header className="h-16 flex items-center justify-end px-8 border-b border-slate-200 bg-white/80 backdrop-blur-md z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Buscar globalmente..."
                className="bg-slate-50 border border-slate-200 rounded-full py-2 pl-10 pr-4 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] w-64 transition-all shadow-inner"
              />
            </div>
            <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
              <div className="w-9 h-9 rounded-full bg-[#E3F5F7] border border-[#0072CE]/20 text-[#0072CE] flex items-center justify-center font-sans font-bold text-xs shadow-sm" title={user?.email}>
                {(profile?.nombre_usuario || user?.email || 'AD').substring(0, 2).toUpperCase()}
              </div>
              <span className="font-sans text-xs text-slate-700 font-semibold hidden sm:inline truncate max-w-[120px]">
                {profile?.nombre_usuario || 'Administrador'}
              </span>
            </div>
          </div>
        </header>

        {/* Dynamic Route Content */}
        <div className="flex-1 overflow-auto bg-slate-50/50">
          <Outlet />
        </div>
      </main>

    </div>
  );
};

export default AdminLayout;
