import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useLessonStore } from '../../stores/useLessonStore';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Edit, CheckCircle, XCircle, Filter, Plus, Trash2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';
import AdminLessonCreateModal from '../../components/admin/AdminLessonCreateModal';

export const AdminLessonsList = () => {
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterModule, setFilterModule] = useState('ALL');
  const [modules, setModules] = useState([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch modules for filtering
      const { data: modsData } = await supabase
        .from('modulos')
        .select('id, nombre, nivel')
        .order('nivel', { ascending: true })
        .order('orden', { ascending: true });
      
      setModules(modsData || []);

      // Fetch lessons
      const { data: lessonsData } = await supabase
        .from('lecciones')
        .select(`
          id,
          titulo,
          nivel_mcer,
          orden,
          publicada,
          modulos ( id, nombre )
        `)
        .order('nivel_mcer', { ascending: true })
        .order('orden', { ascending: true });

      setLessons(lessonsData || []);
    } catch (err) {
      console.error('Error fetching lessons:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, titulo) => {
    if (window.confirm(`¿Estás completamente seguro de eliminar la lección "${titulo}"? Esta acción no se puede deshacer.`)) {
      try {
        setLoading(true);
        const { error } = await supabase.from('lecciones').delete().eq('id', id);
        if (error) throw error;
        
        // Refetch after delete
        fetchData();
        useLessonStore.getState().fetchModules();
      } catch (error) {
        console.error('Error deleting lesson:', error);
        alert('Error al eliminar la lección.');
        setLoading(false);
      }
    }
  };

  const filteredLessons = lessons.filter(l => {
    const matchesSearch = l.titulo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesModule = filterModule === 'ALL' || (l.modulos && l.modulos.id === filterModule);
    return matchesSearch && matchesModule;
  });

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto font-sans text-left">
      {/* Header Estilo Pinterest Board */}
      <div className="bg-white border border-[#E5E5E5] rounded-[32px] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0072CE]/10 text-[#0072CE] text-xs font-bold uppercase tracking-wider mb-2">
            <span>Ruta Curricular • Contenido Didáctico</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Gestión de Lecciones
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Administra, procesa con IA y edita las {lessons.length} lecciones curriculares de todos los niveles.
          </p>
        </div>

        {!isModalOpen && (
          <button 
            className="bg-[#111111] hover:bg-[#0072CE] text-white px-6 py-2.5 rounded-full text-xs font-bold flex items-center transition-all shadow-xs cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={16} className="mr-1.5" />
            <span>Nueva Lección</span>
          </button>
        )}
      </div>

      {/* Editor Form */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <AdminLessonCreateModal 
              modules={modules}
              onClose={() => setIsModalOpen(false)}
              onSuccess={(newLessonId) => {
                setIsModalOpen(false);
                navigate(`/admin/lecciones/${newLessonId}`);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters Bar Estilo Pills de Pinterest */}
      <div className="bg-white border border-[#E5E5E5] shadow-xs rounded-[28px] p-4 flex flex-col sm:flex-row gap-4 items-center">
        <div className="flex items-center gap-2 bg-[#E9E9E9] rounded-full px-4 py-2 flex-1 w-full">
          <Search className="text-slate-500" size={16} />
          <input 
            type="text" 
            placeholder="Buscar por título o slug..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs text-slate-800 placeholder-slate-500 w-full focus:outline-none font-medium"
          />
        </div>
        
        <div className="flex items-center gap-2 bg-[#E9E9E9] rounded-full px-4 py-2 w-full sm:w-auto">
          <Filter className="text-slate-500" size={15} />
          <select 
            value={filterModule}
            onChange={(e) => setFilterModule(e.target.value)}
            className="bg-transparent text-xs text-slate-800 font-bold focus:outline-none cursor-pointer"
          >
            <option value="ALL">Todos los módulos</option>
            {modules.map(mod => (
              <option key={mod.id} value={mod.id}>
                [{mod.nivel}] {mod.nombre}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-[32px] overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center">
            <div className="w-8 h-8 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-widest text-slate-500 font-bold">
                  <th className="p-4 pl-6">Nivel</th>
                  <th className="p-4">Lección</th>
                  <th className="p-4">Módulo</th>
                  <th className="p-4 text-center">Estado</th>
                  <th className="p-4 pr-6 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLessons.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-500 text-sm font-medium">
                      No se encontraron lecciones.
                    </td>
                  </tr>
                ) : (
                  filteredLessons.map((lesson) => (
                    <tr key={lesson.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="p-4 pl-6 align-middle">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-sans font-bold ${
                          lesson.nivel_mcer === 'A1' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                          lesson.nivel_mcer === 'A2' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                          lesson.nivel_mcer === 'B1' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                          lesson.nivel_mcer === 'B2' ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                          lesson.nivel_mcer === 'C1' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                          'bg-purple-50 text-purple-600 border border-purple-100'
                        }`}>
                          {lesson.nivel_mcer}
                        </span>
                      </td>
                      <td className="p-4 align-middle">
                        <div className="font-bold text-slate-800 text-sm">{lesson.titulo}</div>
                      </td>
                      <td className="p-4 align-middle text-sm font-medium text-slate-600">
                        {lesson.modulos?.nombre || 'Sin módulo'}
                      </td>
                      <td className="p-4 align-middle text-center">
                        {lesson.publicada ? (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-100 text-emerald-600 text-xs font-bold">
                            <CheckCircle size={14} />
                            Publicada
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-500 text-xs font-bold">
                            <XCircle size={14} />
                            Borrador
                          </div>
                        )}
                      </td>
                      <td className="p-4 pr-6 align-middle text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link 
                            to={`/admin/lecciones/${lesson.id}`}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0072CE]/5 text-[#0072CE] border border-[#0072CE]/20 hover:bg-[#0072CE] hover:text-white hover:border-[#0072CE] transition-all text-[11px] uppercase tracking-wider font-bold shadow-sm"
                            title="Editar Lección"
                          >
                            <Edit size={14} />
                          </Link>
                          <button 
                            onClick={() => handleDelete(lesson.id, lesson.titulo)}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 text-red-500 border border-red-100 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all text-[11px] uppercase tracking-wider font-bold shadow-sm"
                            title="Eliminar Lección"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminLessonsList;
