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
import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { BookOpen, Database, Target, Trophy, Clock, AlertTriangle, Layout, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalLessons: 0,
    publishedLessons: 0,
    totalWords: 0,
    totalUsers: 0,
    totalModules: 0,
    totalBlogPosts: 0,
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

        setStats({
          totalLessons: lessonsCount || 0,
          publishedLessons: publishedCount || 0,
          totalWords: wordsCount || 0,
          totalModules: modulesCount || 0,
          totalUsers: usersCount || 0,
          totalBlogPosts: blogCount || 0,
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
      icon: <BalticStudyPlan size={38} />,
      desc: `${stats.publishedLessons} publicadas`,
      link: '/admin/lecciones'
    },
    { 
      label: 'Módulos', 
      value: stats.totalModules, 
      icon: <BalticModules size={38} />,
      desc: 'Estructura curricular',
      link: '/admin/modulos'
    },
    { 
      label: 'Blog Cultural', 
      value: stats.totalBlogPosts, 
      icon: <BalticCultureTree size={38} />,
      desc: 'Artículos publicados',
      link: '/admin/blog'
    },
    { 
      label: 'Vocabulario', 
      value: stats.totalWords, 
      icon: <BalticDictionary size={38} />,
      desc: 'Palabras registradas',
      link: '/admin/vocabulario'
    },
  ];

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[500px]">
        <div className="flex flex-col items-center text-slate-500 font-medium text-sm gap-4">
          <div className="w-8 h-8 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin"></div>
          Cargando métricas...
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <span className="font-sans text-[10px] text-[#0072CE] font-bold tracking-widest uppercase mb-1 block">
            Resumen
          </span>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Dashboard de Administración</h1>
          <p className="text-slate-500 text-sm">Resumen global del contenido de KeeleLeek</p>
        </div>
      </div>

      {/* Warning/Alert if many lessons are unpublished */}
      {stats.totalLessons > 0 && stats.publishedLessons < stats.totalLessons && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-4 items-start shadow-sm">
          <AlertTriangle className="text-amber-500 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="text-amber-800 font-bold text-sm mb-1">Hay lecciones pendientes de publicación</h4>
            <p className="text-amber-700/80 text-xs leading-relaxed">
              Tienes {stats.totalLessons - stats.publishedLessons} lecciones importadas pero no publicadas. 
              Ve a la sección de lecciones para revisarlas, parsear su contenido y publicarlas para los estudiantes.
            </p>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <Link key={idx} to={card.link} className="bg-white border border-slate-100 rounded-[32px] p-8 hover:border-[#0072CE]/30 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-slate-50 rounded-xl group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
            </div>
            <div className="space-y-1">
              <h3 className="text-3xl font-extrabold text-slate-800 tracking-tight">{card.value}</h3>
              <p className="text-slate-600 text-sm font-semibold">{card.label}</p>
              <p className="text-slate-400 text-xs font-medium">{card.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Activity / Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        
        {/* Quick Actions */}
        <div className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 mb-6 tracking-tight">Acciones Rápidas</h3>
          <div className="space-y-3">
            <Link to="/admin/lecciones" className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#0072CE]/30 transition-all hover:shadow-sm group">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center justify-center group-hover:scale-105 transition-transform"><BalticFolkWriting size={28} /></div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Procesar Lecciones</h4>
                  <p className="text-xs text-slate-500 font-medium">Usar el parseador de texto de IA</p>
                </div>
              </div>
              <span className="text-[#0072CE] font-bold text-xs opacity-0 group-hover:opacity-100 transition-opacity">IR &rarr;</span>
            </Link>

            <Link to="/admin/blog" className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-emerald-500/30 transition-all hover:shadow-sm group">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center justify-center group-hover:scale-105 transition-transform"><BalticCultureTree size={28} /></div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Crear Post del Blog</h4>
                  <p className="text-xs text-slate-500 font-medium">Editor de artículos culturales</p>
                </div>
              </div>
              <span className="text-emerald-600 font-bold text-xs opacity-0 group-hover:opacity-100 transition-opacity">IR &rarr;</span>
            </Link>

            <Link to="/admin/vocabulario" className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-cyan-500/30 transition-all hover:shadow-sm group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                  <Database size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Añadir Vocabulario</h4>
                  <p className="text-xs text-slate-500 font-medium">Importador masivo por temas</p>
                </div>
              </div>
              <span className="text-cyan-600 font-bold text-xs opacity-0 group-hover:opacity-100 transition-opacity">IR &rarr;</span>
            </Link>
          </div>
        </div>

        {/* System Info */}
        <div className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 mb-6 tracking-tight">Estado del Sistema</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium text-sm">Conexión Supabase</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-emerald-600 text-xs font-bold">ONLINE</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium text-sm">Rol actual</span>
              <span className="text-[#0072CE] px-2 py-0.5 bg-[#0072CE]/10 rounded text-xs font-bold">ADMINISTRADOR</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600 font-medium text-sm">Versión del Panel</span>
              <span className="text-slate-400 text-xs font-sans font-semibold">v1.0.0-alpha</span>
            </div>
            
            <div className="pt-4 mt-4 border-t border-slate-100">
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Este panel está optimizado para procesar contenido de IA. 
                Utiliza las herramientas de parseo masivo para evitar la introducción manual de datos.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
