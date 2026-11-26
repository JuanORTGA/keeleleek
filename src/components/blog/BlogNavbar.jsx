import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Menu, X, ArrowLeft, LayoutDashboard } from 'lucide-react';
import LanguageToggle from './LanguageToggle';

export const BlogNavbar = ({ isArticlePage = false, blogLang = 'es', changeLanguage = () => {} }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 py-1.5 w-full select-none shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
        {/* Left Side: Logo */}
        <div className="flex items-center">
          <Link to="/" className="flex items-center gap-2.5 group">
            <img src="/images/logo.png" alt="Keeleleek Logo" className="h-8 sm:h-9 w-auto object-contain group-hover:scale-105 transition-transform" />
            <div className="flex flex-col">
              <span className="font-mono text-base sm:text-lg font-black tracking-widest text-[#002244] uppercase leading-none">
                Keeleleek
              </span>
              <span className="font-sans text-[10.5px] text-[#0072CE] font-bold tracking-wide mt-0.5">
                Kultuuriblogi · Revista Cultural
              </span>
            </div>
          </Link>
        </div>

        {/* Center / Right Section: Language Pill Switcher + Action links */}
        <div className="flex items-center gap-3 sm:gap-4">
          {isArticlePage && (
            <button
              type="button"
              onClick={() => navigate('/blog')}
              className="hidden sm:flex font-mono font-bold text-xs text-[#0072CE] hover:text-[#005FA3] items-center gap-1.5 transition-all bg-[#0072CE]/10 px-3.5 py-1.5 rounded-full border border-[#0072CE]/20 hover:bg-[#0072CE]/20 shadow-2xs cursor-pointer"
            >
              <ArrowLeft size={13} /> Volver al blog
            </button>
          )}

          {/* Exact Modern Language Switcher Pill */}
          <LanguageToggle currentLanguage={blogLang} onLanguageChange={changeLanguage} />

          {/* Desktop Navigation Link: Siempre 'Ir al Panel' */}
          <div className="hidden sm:flex items-center gap-3 font-sans">
            <Link
              to="/dashboard"
              className="py-2 px-5 bg-[#002244] hover:bg-[#0072CE] text-white rounded-full transition-all font-bold uppercase tracking-wider text-xs shadow-xs flex items-center gap-2 hover:scale-103 active:scale-97"
            >
              <LayoutDashboard size={13} />
              <span>Ir al Panel</span>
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
        <div className="sm:hidden bg-white p-5 space-y-4 text-xs font-bold font-sans text-slate-800 border-t border-slate-100 shadow-md">
          <div className="flex flex-col space-y-3">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 hover:text-[#0072CE] py-1">Inicio (Keeleleek)</Link>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="text-[#0072CE] py-1">Blog Cultural</Link>
            {isArticlePage && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/blog');
                }}
                className="text-left text-slate-700 hover:text-[#0072CE] py-1 flex items-center gap-1.5"
              >
                <ArrowLeft size={13} /> Volver a lista de artículos
              </button>
            )}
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
  );
};

export default BlogNavbar;
