import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { 
  BookOpen, Database, Target, Trophy, Clock, AlertTriangle, Layout, PenTool,
  Bookmark, Layers, MessageSquare, Laptop, Newspaper, Award, Plus, ArrowRight,
  TrendingUp, CheckCircle2, Sparkles, Droplets
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getMinigames } from '../../data/minigamesData';
import { SITUACIONES_CATALOGO } from '../../data/situacionesData';
import { IT_COURSES_CATALOGO } from '../../data/itCoursesData';
import {
  BalticStudyPlan,
  BalticModules,
  BalticCultureTree,
  BalticDictionary,
  BalticFolkWriting,
  BalticHelpShield,
  BalticAdminSettings,
  BalticProgressChart
} from '../../components/ui/BalticIcons';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalLessons: 0,
    publishedLessons: 0,
    totalWords: 0,
    totalUsers: 0,
    totalModules: 0,
    totalBlogPosts: 0,
    totalGames: 0,
    totalSituaciones: 0,
    totalItCourses: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        
        // Count total lessons
        const { count: lessonsCount } = await supabase
          .from('lecciones')
          .select('*', { count: 'exact', head: true });
          
        // Count published lessons
        const { count: publishedCount } = await supabase
          .from('lecciones')
          .select('*', { count: 'exact', head: true })
          .eq('publicada', true);
          
        // Count words
        const { count: wordsCount } = await supabase
          .from('palabras')
          .select('*', { count: 'exact', head: true });
          
        // Count modules
        const { count: modulesCount } = await supabase
          .from('modulos')
          .select('*', { count: 'exact', head: true });

        // Count profiles
        const { count: usersCount } = await supabase
          .from('users')
          .select('*', { count: 'exact', head: true });

        // Count blog posts
        const { count: blogCount } = await supabase
          .from('blog_posts')
          .select('*', { count: 'exact', head: true });

        // Local catalog counts
        const games = getMinigames();
        let situaciones = SITUACIONES_CATALOGO;
        try {
          const savedSit = localStorage.getItem('keeleleek_admin_situaciones');
          if (savedSit) situaciones = JSON.parse(savedSit);
        } catch {}

        let itCourses = IT_COURSES_CATALOGO;
        try {
          const savedIt = localStorage.getItem('keeleleek_admin_it_courses');
          if (savedIt) itCourses = JSON.parse(savedIt);
        } catch {}

        setStats({
          totalLessons: lessonsCount || 0,
          publishedLessons: publishedCount || 0,
          totalWords: wordsCount || 0,
          totalModules: modulesCount || 0,
          totalUsers: usersCount || 0,
          totalBlogPosts: blogCount || 0,
          totalGames: games?.length || 0,
          totalSituaciones: situaciones?.length || 0,
          totalItCourses: itCourses?.length || 0,
        });
      } catch (err) {
        console.error('Error fetching admin stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    { 
      label: 'Total Lecciones', 
      value: stats.totalLessons, 
      tag: `${stats.publishedLessons} activas`,
      color: 'bg-[#0072CE]/10 text-[#0072CE]',
      icon: <BookOpen className="w-5 h-5 text-[#0072CE]" />,
      link: '/admin/lecciones'
    },
    { 
      label: 'Módulos Curriculares', 
      value: stats.totalModules, 
      tag: 'Estructura Ruta',
      color: 'bg-emerald-50 text-emerald-700',
      icon: <Layout className="w-5 h-5 text-emerald-600" />,
      link: '/admin/modulos'
    },
    { 
      label: 'Vocabulario Global', 
      value: stats.totalWords, 
      tag: '14 Casos incluidos',
      color: 'bg-amber-50 text-amber-700',
      icon: <Target className="w-5 h-5 text-amber-600" />,
      link: '/admin/vocabulario'
    },
    { 
      label: 'Minijuegos & Drops', 
      value: stats.totalGames, 
      tag: '6 Tiempos & Dibujos',
      color: 'bg-pink-50 text-pink-700',
      icon: <Droplets className="w-5 h-5 text-pink-600" />,
      link: '/admin/minijuegos'
    },
    { 
      label: 'Situaciones Reales', 
      value: stats.totalSituaciones, 
      tag: 'Diálogos de Vida',
      color: 'bg-cyan-50 text-cyan-700',
      icon: <MessageSquare className="w-5 h-5 text-cyan-600" />,
      link: '/admin/situaciones'
    },
    { 
      label: 'Revista Cultural', 
      value: stats.totalBlogPosts, 
      tag: 'Artículos Bilingües',
      color: 'bg-indigo-50 text-indigo-700',
      icon: <Newspaper className="w-5 h-5 text-indigo-600" />,
      link: '/admin/blog'
    },
  ];

  // All 12 management modules presented as Pinterest boards
  const adminBoards = [
    {
      title: 'Módulos de la Ruta',
      desc: 'Gestiona los niveles (A1, A2, B1...), portadas de imágenes, orden y colores de las tarjetas.',
      icon: <Layout className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/modulos',
      badge: `${stats.totalModules} Módulos`,
      action: 'Editar Módulos'
    },
    {
      title: 'Lecciones & Contenido',
      desc: 'Editor completo con parseador de IA, importación masiva y publicación de lecciones.',
      icon: <BookOpen className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/lecciones',
      badge: `${stats.totalLessons} Lecciones`,
      action: 'Gestionar Lecciones'
    },
    {
      title: 'Gramática & 14 Casos',
      desc: 'Reglas de los 14 casos bálticos, terminaciones, preguntas clave y temas gramaticales.',
      icon: <Bookmark className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/gramatica',
      badge: '14 Casos Oficiales',
      action: 'Editar Gramática'
    },
    {
      title: 'Minijuegos & Drops',
      desc: 'Tarjetas temáticas visuales, dibujos de objetos, sílabas flotantes y constructor de 6 tiempos.',
      icon: <Droplets className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/minijuegos',
      badge: `${stats.totalGames} Temáticas`,
      action: 'Gestionar Minijuegos'
    },
    {
      title: 'Diccionario & Temas',
      desc: 'Base de datos de vocabulario, declinaciones, ejemplos de oraciones y tarjetas temáticas.',
      icon: <Target className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/vocabulario',
      badge: `${stats.totalWords} Palabras`,
      action: 'Gestionar Vocabulario'
    },
    {
      title: 'Cuadernos de Práctica',
      desc: 'Ejercicios de declinación por casos gramaticales y hojas de ejercicios guiados.',
      icon: <Layers className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/cuadernos',
      badge: 'Töövihik',
      action: 'Editar Cuadernos'
    },
    {
      title: 'Ejercicios Interactivos',
      desc: 'Preguntas de opción múltiple, completar espacios, ordenar frases y quiz autocorregible.',
      icon: <PenTool className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/ejercicios',
      badge: 'Quizzes & Práctica',
      action: 'Gestionar Ejercicios'
    },
    {
      title: 'Situaciones Reales',
      desc: 'Simulaciones de conversación estonia en aeropuertos, cafés, supermercados y oficinas.',
      icon: <MessageSquare className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/situaciones',
      badge: `${stats.totalSituaciones} Escenarios`,
      action: 'Editar Situaciones'
    },
    {
      title: 'Estonia para IT',
      desc: 'Cursos técnicos en estonio para ingenieros de software, producto y metodologías ágiles.',
      icon: <Laptop className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/it-estonio',
      badge: `${stats.totalItCourses} Cursos Tech`,
      action: 'Gestionar IT'
    },
    {
      title: 'Blog & Revista Cultural',
      desc: 'Publicación de historias, tradiciones, festivales estonios y canciones nacionales.',
      icon: <Newspaper className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/blog',
      badge: `${stats.totalBlogPosts} Artículos`,
      action: 'Publicar Artículo'
    },
    {
      title: 'Exámenes & Certificación',
      desc: 'Evaluaciones diagnósticas, pruebas por niveles y banco de preguntas formales.',
      icon: <Award className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/examenes',
      badge: 'Pruebas HARNO',
      action: 'Gestionar Exámenes'
    },
    {
      title: 'Contenido Diario Pedagógico',
      desc: 'Palabras del día, proverbios estonios y frases IT gestionadas en tiempo real.',
      icon: <Sparkles className="w-6 h-6 text-[#0072CE]" />,
      link: '/admin/contenido-diario',
      badge: 'Feed Pedagógico',
      action: 'Gestionar Contenido Diario'
    },
  ];

  if (loading) {
    return (
      <div className="p-12 flex items-center justify-center min-h-[500px]">
        <div className="flex flex-col items-center text-slate-500 font-medium text-xs gap-3">
          <div className="w-8 h-8 rounded-full border-3 border-[#0072CE]/20 border-t-[#0072CE] animate-spin"></div>
          Cargando panel administrativo...
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 font-sans text-left">
      {/* Top Pinterest Board Header */}
      <div className="bg-white border border-[#E5E5E5] rounded-[32px] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-[#0072CE]/10 text-[#0072CE] rounded-full text-[11px] font-bold uppercase tracking-wider">
              Panel Administrativo KeeleLeek
            </span>
            <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[10px] font-bold">
              En Vivo
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Control de Contenido Curricular
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Edita, añade, actualiza y elimina información de cada módulo del sistema educativo estonio con la interfaz modular de KeeleLeek.
          </p>
        </div>

        {/* Pinterest Quick Pill Actions */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <Link
            to="/admin/lecciones/crear"
            className="px-5 py-2.5 bg-[#0072CE] hover:bg-[#005bb5] text-white rounded-full text-xs font-bold transition-all shadow-xs flex items-center gap-2"
          >
            <Plus size={15} />
            <span>Nueva Lección</span>
          </Link>
          <Link
            to="/admin/blog"
            className="px-5 py-2.5 bg-[#111111] hover:bg-black text-white rounded-full text-xs font-bold transition-all shadow-xs flex items-center gap-2"
          >
            <Plus size={15} />
            <span>Nuevo Post</span>
          </Link>
          <Link
            to="/ruta"
            className="px-4 py-2.5 bg-[#E9E9E9] hover:bg-[#D9D9D9] text-slate-800 rounded-full text-xs font-bold transition-all flex items-center gap-2"
          >
            <span>Ver como Alumno</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      {/* Alert if unpublished lessons exist */}
      {stats.totalLessons > 0 && stats.publishedLessons < stats.totalLessons && (
        <div className="bg-amber-50/80 border border-amber-200/80 rounded-[24px] p-5 flex gap-4 items-center">
          <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 text-amber-600">
            <AlertTriangle size={18} />
          </div>
          <div className="flex-1">
            <h4 className="text-amber-900 font-bold text-xs">
              {stats.totalLessons - stats.publishedLessons} lecciones pendientes de publicación
            </h4>
            <p className="text-amber-800/80 text-[11px] mt-0.5">
              Revisa y publica tus lecciones importadas para que los estudiantes puedan verlas en sus rutas de aprendizaje.
            </p>
          </div>
          <Link
            to="/admin/lecciones"
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-full text-xs font-bold transition-colors flex-shrink-0"
          >
            Revisar
          </Link>
        </div>
      )}

      {/* Stats Board Grid (Pinterest Pins Style) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((card, idx) => (
          <Link 
            key={idx} 
            to={card.link} 
            className="bg-white border border-[#E5E5E5] rounded-[28px] p-6 hover:shadow-md hover:border-[#0072CE]/40 transition-all duration-200 group block"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                {card.icon}
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${card.color}`}>
                {card.tag}
              </span>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-slate-900 tracking-tight">{card.value}</div>
              <div className="text-xs font-bold text-slate-600 mt-1">{card.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Main Boards Grid: All 12 Modules (Pinterest Pinboards) */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
              Módulos de Gestión Curricular
            </h2>
            <p className="text-xs text-slate-500">
              Accede a cada sección para crear, actualizar, editar o eliminar contenido.
            </p>
          </div>
          <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-[11px] font-bold">
            {adminBoards.length} Módulos Activos
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {adminBoards.map((board, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E5E5E5] rounded-[28px] p-5 flex flex-col justify-between hover:shadow-md hover:border-[#0072CE]/40 transition-all duration-200 group"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#0072CE]/10 flex items-center justify-center text-[#0072CE] group-hover:scale-105 transition-transform">
                    {board.icon}
                  </div>
                  <span className="px-2.5 py-1 bg-[#E9E9E9] text-slate-700 rounded-full text-[10px] font-bold">
                    {board.badge}
                  </span>
                </div>
                <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-[#0072CE] transition-colors">
                  {board.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  {board.desc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to={board.link}
                  className="w-full text-center py-2 px-4 bg-[#111111] hover:bg-[#0072CE] text-white rounded-full text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5"
                >
                  <span>{board.action}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Information Board */}
      <div className="bg-white border border-[#E5E5E5] rounded-[28px] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">Conexión con Base de Datos Activa</h4>
            <p className="text-[11px] text-slate-500">Supabase DB • Rol de Administrador verificado • Modo de edición continua</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-[#E9E9E9] text-slate-700 rounded-full text-xs font-bold">
            KeeleLeek Admin v2.4
          </span>
          <span className="px-3 py-1 bg-[#0072CE] text-white rounded-full text-xs font-bold">
            Bandera de Estonia
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
