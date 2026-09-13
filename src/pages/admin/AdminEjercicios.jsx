import React, { useState, useEffect } from 'react';
import { useAdminEjercicios } from '../../hooks/useAdminEjercicios';
import { Search, Plus, Filter, Loader2, Edit2, Trash2, PenTool } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import AdminEjercicioModal from '../../components/admin/AdminEjercicioModal';

export const AdminEjercicios = () => {
  const { getEjercicios, deleteEjercicio, loading } = useAdminEjercicios();
  
  const [ejercicios, setEjercicios] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEjercicio, setSelectedEjercicio] = useState(null);

  useEffect(() => {
    loadEjercicios();
  }, []);

  const loadEjercicios = async () => {
    const data = await getEjercicios();
    setEjercicios(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar este ejercicio?')) {
      await deleteEjercicio(id);
      loadEjercicios();
    }
  };

  const handleEdit = (ej) => {
    setSelectedEjercicio(ej);
    setIsModalOpen(true);
  };

  const handleNew = () => {
    setSelectedEjercicio(null);
    setIsModalOpen(true);
  };

  const filteredEjercicios = ejercicios.filter(ej => 
    ej.instrucciones.toLowerCase().includes(searchTerm.toLowerCase()) || 
    ej.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (ej.lecciones && ej.lecciones.titulo.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="font-sans text-[10px] text-[#0072CE] font-bold tracking-widest uppercase mb-1 block">
            Módulo de Práctica
          </span>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2 flex items-center gap-2">
            <PenTool className="text-[#0072CE] w-6 h-6" />
            Gestor de Ejercicios
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Administra los ejercicios prácticos para cada lección.
          </p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto bg-white p-2 rounded-full border border-slate-100 shadow-sm">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Buscar ejercicios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 pr-4 py-2 bg-transparent text-sm w-full outline-none"
            />
          </div>
          {!isModalOpen && (
            <button 
              className="bg-black hover:bg-slate-800 text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center transition-all shadow-md hover:shadow-lg whitespace-nowrap" 
              onClick={handleNew}
            >
              <Plus size={16} className="mr-2" />
              Nuevo Ejercicio
            </button>
          )}
        </div>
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
            <AdminEjercicioModal 
              ejercicioToEdit={selectedEjercicio}
              onClose={() => setIsModalOpen(false)}
              onSave={() => {
                setIsModalOpen(false);
                loadEjercicios();
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* List */}
      <Card className="p-0 overflow-hidden rounded-[32px] border-slate-100 shadow-sm">
        {loading && ejercicios.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Loader2 className="animate-spin mb-2" size={24} />
            <span className="text-sm">Cargando ejercicios...</span>
          </div>
        ) : filteredEjercicios.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <p>No se encontraron ejercicios.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold font-sans border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Instrucciones</th>
                  <th className="px-6 py-4">Tipo</th>
                  <th className="px-6 py-4">Lección / Módulo</th>
                  <th className="px-6 py-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEjercicios.map((ej) => (
                  <tr key={ej.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-700 line-clamp-2">
                        {ej.instrucciones}
                      </div>
                      {ej.contenido?.oracion && (
                        <div className="text-xs text-slate-500 mt-1 font-sans font-medium bg-slate-100/80 p-1 px-2 rounded inline-block">
                          {ej.contenido.oracion}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded border text-[10px] font-bold uppercase tracking-widest bg-emerald-50 text-emerald-600 border-emerald-100">
                        {ej.tipo.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {ej.lecciones ? (
                        <div>
                          <div className="font-medium text-[#0072CE]">{ej.lecciones.titulo}</div>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">Sin lección</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(ej)}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0072CE]/5 text-[#0072CE] hover:bg-[#0072CE] hover:text-white transition-all shadow-sm"
                          title="Editar"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(ej.id)}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                          title="Eliminar"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

    </div>
  );
};

export default AdminEjercicios;
