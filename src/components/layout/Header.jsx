import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useProgress } from '../../hooks/useProgress';
import { useLesson } from '../../hooks/useLesson';
import { useThemeStore } from '../../stores/useThemeStore';
import { useUIStore } from '../../stores/useUIStore';
import { LogOut, Sun, Moon, Menu, User, ShieldAlert, CheckCircle, Layout } from 'lucide-react';

export const Header = () => {
  const navigate = useNavigate();
  const { profile, logout, isDemo } = useAuth();
  const { completedModules } = useProgress();
  const { modules } = useLesson();
  const { theme, toggleTheme } = useThemeStore();
  const { toggleSidebar } = useUIStore();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="h-16 border-b border-slate-200 bg-white/95 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-40 select-none text-slate-800 shadow-sm">
      <div className="flex items-center gap-4">
        {/* Toggle Sidebar */}
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-black transition-colors"
          title="Colapsar menú lateral"
        >
          <Menu size={18} />
        </button>

        {/* Demo Mode Badge */}
        {isDemo && (
          <div className="flex items-center gap-1 px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-600 font-mono text-[10px] rounded-lg uppercase tracking-wider font-bold">
            <ShieldAlert size={12} />
            <span>MODO_DEMO</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-5">
        {/* Exámenes Aprobados */}
        {profile && (
          <div
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-700 font-sans text-xs font-bold"
            title="Exámenes de módulo aprobados"
          >
            <CheckCircle size={14} className="text-emerald-600 animate-pulse" />
            <span>{completedModules.filter(m => m.aprobado).length} APROBADOS</span>
          </div>
        )}

        {/* Módulos Completados */}
        {profile && (
          <div
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-50 border border-blue-100 text-[#0072CE] font-sans text-xs font-bold"
            title="Módulos completados del curso"
          >
            <Layout size={14} className="text-[#0072CE]" />
            <span>{completedModules.filter(m => m.aprobado).length}/{modules.length || 9} MÓDULOS</span>
          </div>
        )}

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-black transition-colors"
          title={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* User Profile avatar dropdown info */}
        {profile ? (
          <div className="flex items-center gap-3 border-l border-slate-200 pl-5">
            <div
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-[#E3F5F7] flex items-center justify-center font-sans text-xs font-bold text-[#0072CE] border border-blue-200 group-hover:border-[#0072CE] transition-all">
                {(profile.nombre_usuario || 'U').substring(0, 2).toUpperCase()}
              </div>
              <span className="font-sans text-xs text-slate-700 group-hover:text-black font-semibold hidden sm:inline truncate max-w-[100px] lowercase">
                {profile.nombre_usuario || 'Desarrollador'}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-500 transition-colors"
              title="Cerrar Sesión"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className="font-sans text-xs text-[#0072CE] hover:underline flex items-center gap-1 font-bold"
          >
            <User size={14} /> Iniciar Sesión
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
