import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowLeft, LayoutDashboard } from 'lucide-react';
import { useTranslation } from '../../stores/useLanguageStore';
import { LanguageToggle } from '../blog/LanguageToggle';
import { RightPanel } from './RightPanel';

export const StandaloneModuleLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentLang, setLanguage, t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pathname = location.pathname;
  const searchParams = new URLSearchParams(location.search);
  const tab = searchParams.get('tab');

  // Determinar subtítulo bilingüe estilo Kultuuriblogi (Revista Cultural)
  const getModuleSubtitle = () => {
    if (pathname.startsWith('/ruta')) return 'Õpiteekond · Mi Ruta';
    if (pathname.startsWith('/gramatica')) return 'Keeleõpetus · Gramática';
    if (pathname.startsWith('/vocabulario')) {
      if (tab === 'pronunciacion') return 'Hääldus · Pronunciación';
      return 'Sõnavara · Vocabulario';
    }
    if (pathname.startsWith('/cuaderno')) {
      if (tab === 'escucha') return 'Kuulamine · Escucha';
      if (tab === 'lectura') return 'Lugemine · Lectura';
      return 'Töövihik · Mi Cuaderno';
    }
    if (pathname.startsWith('/practica')) {
      if (tab === 'srs') return 'Mälukaardid · Tarjetas (SRS)';
      if (tab === 'repaso') return 'Kordamine · Repaso Diario';
      return 'Keelemängud · Minijuegos';
    }
    if (pathname.startsWith('/situaciones')) return 'Elu Eestis · En Estonia';
    if (pathname.startsWith('/it-estonio')) return 'IT ja Tehnoloogia · Estonio IT';
    if (pathname.startsWith('/traductor')) return 'Tõlkestuudio · Traductor';
    if (pathname.startsWith('/leccion/')) return 'Õppetund · Lección Interactiva';
    if (pathname.startsWith('/examen/')) return 'Moodulieksam · Examen de Módulo';
    if (pathname.startsWith('/profile')) return 'Kasutajaprofiil · Mi Perfil';
    return 'Keelekeskkond · Módulo Independiente';
  };

  // Botón contextual secundario cuando estamos dentro de un sub-apartado
  const getParentBackAction = () => {
    if (pathname.startsWith('/gramatica/caso/')) {
      return { label: t('casoBackToGrammar'), to: '/gramatica' };
    }
    if (pathname.startsWith('/leccion/') || pathname.startsWith('/examen/')) {
      return { label: t('headerRuta'), to: '/ruta' };
    }
    return null;
  };

  const parentBack = getParentBackAction();

  const footerText = {
    es: {
      col1Title: 'Estudio & Recursos',
      col2Title: 'Módulos Independientes',
      col3Title: 'El proyecto',
      rights: '© 2026 Keeleleek. Creado con pasión por la lengua estonia y la tecnología.'
    },
    en: {
      col1Title: 'Study & Resources',
      col2Title: 'Independent Modules',
      col3Title: 'The Project',
      rights: '© 2026 Keeleleek. Created with passion for the Estonian language and technology.'
    },
    et: {
      col1Title: 'Õpe ja ressursid',
      col2Title: 'Iseseisvad moodulid',
      col3Title: 'Projektist',
      rights: '© 2026 Keeleleek. Loodud kirega eesti keele ja tehnoloogia vastu.'
    }
  }[currentLang] || {
    col1Title: 'Estudio & Recursos',
    col2Title: 'Módulos Independientes',
    col3Title: 'El proyecto',
    rights: '© 2026 Keeleleek. Creado con pasión por la lengua estonia y la tecnología.'
  };

  return (
    <div className="min-h-screen bg-[#F4F9FA] text-[#111111] font-sans antialiased flex flex-col">
      {/* 1. Navbar Superior Independiente Compacta y Proporcionada para Zoom 100% */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 py-1.5 w-full select-none shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
          {/* Left Side: Logo + Subtítulo del Módulo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2.5 group">
              <img
                src="/images/logo.png"
                alt="Keeleleek Logo"
                className="h-8 sm:h-9 w-auto object-contain group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col text-left">
                <span className="font-mono text-base sm:text-lg font-black tracking-widest text-[#002244] uppercase leading-none">
                  Keeleleek
                </span>
                <span className="font-sans text-[10.5px] text-[#0072CE] font-bold tracking-wide mt-0.5">
                  {getModuleSubtitle()}
                </span>
              </div>
            </Link>
          </div>

          {/* Center / Right Section: Language Pill Switcher + Ir al Panel */}
          <div className="flex items-center gap-3 sm:gap-4">
            {parentBack && (
              <button
                type="button"
                onClick={() => navigate(parentBack.to)}
                className="hidden sm:flex font-mono font-bold text-xs text-[#0072CE] hover:text-[#005FA3] items-center gap-1.5 transition-all bg-[#0072CE]/10 px-3.5 py-1.5 rounded-full border border-[#0072CE]/20 hover:bg-[#0072CE]/20 shadow-2xs cursor-pointer"
              >
                <ArrowLeft size={13} /> {parentBack.label}
              </button>
            )}

            {/* Exact Modern Language Switcher Pill */}
            <LanguageToggle currentLanguage={currentLang} onLanguageChange={setLanguage} />

            {/* Desktop Navigation Link: Siempre 'Ir al Panel' */}
            <div className="hidden sm:flex items-center gap-3 font-sans">
              <Link
                to="/dashboard"
                className="py-2 px-5 bg-[#002244] hover:bg-[#0072CE] text-white rounded-full transition-all font-bold uppercase tracking-wider text-xs shadow-xs flex items-center gap-2 hover:scale-103 active:scale-97"
              >
                <LayoutDashboard size={13} />
                <span>{t('examReturnDashboard')}</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-1.5 text-slate-700 hover:text-black rounded-lg hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-white p-5 space-y-4 text-xs font-bold font-sans text-slate-800 border-t border-slate-100 shadow-md text-left">
            <div className="flex flex-col space-y-3">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 hover:text-[#0072CE] py-1">
                Página Principal (Keeleleek)
              </Link>
              <Link to="/ruta" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 hover:text-[#0072CE] py-1">
                Mi Ruta
              </Link>
              <Link to="/gramatica" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 hover:text-[#0072CE] py-1">
                Gramática
              </Link>
              <Link to="/vocabulario" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 hover:text-[#0072CE] py-1">
                Vocabulario
              </Link>
              <Link to="/cuaderno" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 hover:text-[#0072CE] py-1">
                Mi Cuaderno
              </Link>
              <Link to="/practica?tab=juegos" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 hover:text-[#0072CE] py-1">
                Minijuegos y Práctica
              </Link>
              <Link to="/situaciones" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 hover:text-[#0072CE] py-1">
                En Estonia
              </Link>
              <Link to="/it-estonio" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 hover:text-[#0072CE] py-1">
                Estonio IT
              </Link>
              <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 hover:text-[#0072CE] py-1">
                Revista Cultural
              </Link>
              <Link to="/traductor" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 hover:text-[#0072CE] py-1">
                Traductor
              </Link>
              <div className="border-t border-slate-100 pt-3">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 px-5 bg-[#002244] hover:bg-[#0072CE] text-white rounded-full transition-all font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2"
                >
                  <LayoutDashboard size={13} />
                  <span>Ir al Panel</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 2. Contenido Principal Independiente con Espaciado Optimizado para Zoom 100% */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-5 sm:py-6 flex-1">
        <Outlet />
      </main>

      {/* Panel derecho de inspección morfológica cuando se selecciona una palabra */}
      <RightPanel />

      {/* 3. Footer Público Idéntico a Revista Cultural */}
      <footer className="bg-[#E3F5F7] border-t border-[#CCE7EB] pt-14 pb-10 text-slate-800 text-xs font-sans mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-300/60 text-left">
            <div className="md:col-span-3 space-y-3">
              <h5 className="font-bold text-black uppercase tracking-wider font-mono text-[11px]">
                {footerText.col1Title}
              </h5>
              <ul className="space-y-2 text-slate-600">
                <li><Link to="/ruta" className="hover:text-[#0072CE] transition-colors">Mi Ruta Curricular (A1–C1)</Link></li>
                <li><Link to="/gramatica" className="hover:text-[#0072CE] transition-colors">Los 14 Casos y Gramática</Link></li>
                <li><Link to="/vocabulario" className="hover:text-[#0072CE] transition-colors">Vocabulario y Pronunciación</Link></li>
                <li><Link to="/cuaderno" className="hover:text-[#0072CE] transition-colors">Cuaderno, Escucha y Lectura</Link></li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h5 className="font-bold text-black uppercase tracking-wider font-mono text-[11px]">
                {footerText.col2Title}
              </h5>
              <ul className="space-y-2 text-slate-600">
                <li><Link to="/practica?tab=juegos" className="hover:text-[#0072CE] transition-colors">Minijuegos y Tarjetas SRS</Link></li>
                <li><Link to="/situaciones" className="hover:text-[#0072CE] transition-colors">Situaciones Reales en Estonia</Link></li>
                <li><Link to="/it-estonio" className="hover:text-[#0072CE] transition-colors">Estonio Técnico para IT</Link></li>
                <li><Link to="/blog" className="hover:text-[#0072CE] transition-colors">Revista Cultural (Kultuuriblogi)</Link></li>
                <li><Link to="/traductor" className="hover:text-[#0072CE] transition-colors">Traductor y Análisis Morfológico</Link></li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h5 className="font-bold text-black uppercase tracking-wider font-mono text-[11px]">
                {footerText.col3Title}
              </h5>
              <ul className="space-y-2 text-slate-600">
                <li><Link to="/dashboard" className="hover:text-[#0072CE] transition-colors font-bold text-[#002244]">← Volver al Panel de Inicio</Link></li>
                <li><Link to="/" className="hover:text-[#0072CE] transition-colors">Portada Principal Keeleleek</Link></li>
                <li><a href="https://sonaveeb.ee/" target="_blank" rel="noopener noreferrer" className="hover:text-[#0072CE] transition-colors">Sõnaveeb (EKI Oficial)</a></li>
                <li><a href="https://keeleveeb.ee/" target="_blank" rel="noopener noreferrer" className="hover:text-[#0072CE] transition-colors">Keeleveeb Diccionarios</a></li>
              </ul>
            </div>

            <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
              <Link to="/" className="flex items-center gap-2.5 group">
                <img src="/images/logo.png" alt="Keeleleek Logo" className="h-10 w-auto object-contain" />
                <div className="flex flex-col text-left">
                  <span className="font-mono text-lg font-black tracking-widest text-[#002244] uppercase leading-none">
                    Keeleleek
                  </span>
                  <span className="font-sans text-[10px] text-[#0072CE] font-bold tracking-wide mt-0.5">
                    Eesti Keele Platvorm
                  </span>
                </div>
              </Link>
              <p className="text-[11px] text-slate-500 mt-4 md:text-right">
                Tallinn · Tartu · Mundo Hispano
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
            <p>{footerText.rights}</p>
            <div className="flex space-x-6 font-mono text-[10px]">
              <Link to="/dashboard" className="hover:text-[#0072CE] font-bold text-[#002244]">IR AL PANEL DE INICIO</Link>
              <Link to="/blog" className="hover:text-[#0072CE]">KULTUURIBLOGI</Link>
              <Link to="/traductor" className="hover:text-[#0072CE]">TÕLKESTUUDIO</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StandaloneModuleLayout;

