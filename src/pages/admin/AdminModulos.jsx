import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Layout, Plus, Edit2, Trash2, Save, X, AlertCircle, ArrowUp, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AdminModulos = () => {
  const [modulos, setModulos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form State
  const [isEditing, setIsEditing] = useState(false);
  const [currentMod, setCurrentMod] = useState({ id: null, nivel: 'A1', nombre: '', orden: 1, imagen_url: '', activo: true });

  useEffect(() => {
    fetchModulos();
  }, []);

  const fetchModulos = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('modulos')
        .select('*')
        .order('orden', { ascending: true });
      
      if (error) throw error;
      setModulos(data || []);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (mod) => {
    setCurrentMod({ ...mod, imagen_url: mod.imagen_url || '' });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este módulo? (Puede afectar lecciones vinculadas)')) return;
    try {
      const { error } = await supabase.from('modulos').delete().eq('id', id);
      if (error) throw error;
      setModulos(prev => prev.filter(m => m.id !== id));
    } catch (err) {
      alert('Error eliminando módulo: ' + err.message);
    }
  };

  const handleSave = async () => {
    try {
      if (!currentMod.nombre || !currentMod.nivel) {
        alert('Nombre y Nivel son requeridos');
        return;
      }
      
      let res;
      const modData = {
        nivel: currentMod.nivel,
        nombre: currentMod.nombre,
        orden: currentMod.orden,
        imagen_url: currentMod.imagen_url,
        activo: currentMod.activo
      };

      if (currentMod.id) {
        // Update
        res = await supabase.from('modulos').update(modData).eq('id', currentMod.id).select().single();
      } else {
        // Insert
        res = await supabase.from('modulos').insert([modData]).select().single();
      }

      if (res.error) throw res.error;

      setIsEditing(false);
      setCurrentMod({ id: null, nivel: 'A1', nombre: '', orden: 1, imagen_url: '', activo: true });
      fetchModulos();

    } catch (err) {
      alert('Error guardando módulo: ' + err.message);
    }
  };

  const handleSwapOrder = async (index, direction) => {
    const newModulos = [...modulos];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex < 0 || targetIndex >= newModulos.length) return;

    // Swap orden values
    const tempOrden = newModulos[index].orden;
    newModulos[index].orden = newModulos[targetIndex].orden;
    newModulos[targetIndex].orden = tempOrden;

    // Swap array positions for immediate UI update
    const temp = newModulos[index];
    newModulos[index] = newModulos[targetIndex];
    newModulos[targetIndex] = temp;

    setModulos(newModulos);

    // Save to DB
    try {
      await supabase.from('modulos').update({ orden: newModulos[index].orden }).eq('id', newModulos[index].id);
      await supabase.from('modulos').update({ orden: newModulos[targetIndex].orden }).eq('id', newModulos[targetIndex].id);
    } catch (err) {
      alert('Error actualizando el orden');
      fetchModulos(); // Revert on error
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-t-[#0072CE] border-slate-200 animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="font-sans text-[10px] text-[#0072CE] font-bold tracking-widest uppercase mb-1 block">
            Estructura Curricular
          </span>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Gestor de Módulos</h1>
          <p className="text-slate-500 font-medium mt-1">Crea, edita y ordena la estructura del plan de estudios.</p>
        </div>
        {!isEditing && (
          <button
            onClick={() => {
              setCurrentMod({ id: null, nivel: 'A1', nombre: '', orden: modulos.length > 0 ? modulos[modulos.length - 1].orden + 1 : 1, imagen_url: '', activo: true });
              setIsEditing(true);
            }}
            className="px-6 py-2.5 bg-black hover:bg-slate-800 text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
          >
            <Plus size={16} /> Nuevo Módulo
          </button>
        )}
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-start gap-3">
          <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Editor Form */}
      <AnimatePresence>
        {isEditing && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white border border-[#0072CE]/20 rounded-[32px] p-8 shadow-md mb-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {currentMod.id ? 'Editar Módulo' : 'Crear Nuevo Módulo'}
                </h3>
                <button onClick={() => setIsEditing(false)} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors self-start">
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Nombre del Módulo</label>
                  <input
                    type="text"
                    value={currentMod.nombre}
                    onChange={(e) => setCurrentMod({ ...currentMod, nombre: e.target.value })}
                    placeholder="Ej. Saludos y Presentaciones"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Nivel MCER</label>
                  <select
                    value={currentMod.nivel}
                    onChange={(e) => setCurrentMod({ ...currentMod, nivel: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm font-medium text-slate-700"
                  >
                    <option value="INTRO" className="bg-white text-slate-800 font-medium">INTRO</option>
                    <option value="A1" className="bg-white text-slate-800 font-medium">A1</option>
                    <option value="A2" className="bg-white text-slate-800 font-medium">A2</option>
                    <option value="B1" className="bg-white text-slate-800 font-medium">B1</option>
                    <option value="B2" className="bg-white text-slate-800 font-medium">B2</option>
                    <option value="C1" className="bg-white text-slate-800 font-medium">C1</option>
                    <option value="PROG" className="bg-white text-slate-800 font-medium">IT/PROG</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Portada (URL de imagen)</label>
                  <input
                    type="text"
                    value={currentMod.imagen_url}
                    onChange={(e) => setCurrentMod({ ...currentMod, imagen_url: e.target.value })}
                    placeholder="https://images.unsplash..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm"
                  />
                </div>

                <div className="space-y-2 flex flex-col justify-center">
                  <label className="flex items-center gap-3 cursor-pointer mt-6">
                    <input
                      type="checkbox"
                      checked={currentMod.activo}
                      onChange={(e) => setCurrentMod({ ...currentMod, activo: e.target.checked })}
                      className="w-5 h-5 rounded border-slate-300 text-[#0072CE] focus:ring-[#0072CE]"
                    />
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider ml-2">Módulo Activo (Visible)</span>
                  </label>
                </div>
              </div>

              <div className="mt-8 flex justify-end gap-3 border-t border-slate-100 pt-6">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2.5 border border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider rounded-full hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-2.5 bg-[#0072CE] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#005ba4] transition-colors flex items-center gap-2 shadow-md"
                >
                  <Save size={16} /> Guardar Módulo
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modules List */}
      <div className="bg-white border border-slate-100 rounded-[32px] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-sans uppercase tracking-widest text-slate-500 font-bold">
                <th className="px-6 py-4 w-24">Reordenar</th>
                <th className="px-6 py-4">Nivel</th>
                <th className="px-6 py-4">Nombre / Portada</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {modulos.map((mod, index) => (
                <tr key={mod.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-center gap-1">
                      <button 
                        onClick={() => handleSwapOrder(index, 'up')}
                        disabled={index === 0}
                        className="text-slate-300 hover:text-[#0072CE] disabled:opacity-30 disabled:hover:text-slate-300 transition-colors"
                      >
                        <ArrowUp size={18} />
                      </button>
                      <span className="text-xs font-sans font-bold text-slate-500">{mod.orden}</span>
                      <button 
                        onClick={() => handleSwapOrder(index, 'down')}
                        disabled={index === modulos.length - 1}
                        className="text-slate-300 hover:text-[#0072CE] disabled:opacity-30 disabled:hover:text-slate-300 transition-colors"
                      >
                        <ArrowDown size={18} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-[#0072CE]/10 text-[#0072CE] rounded-lg text-xs font-bold font-sans">
                      {mod.nivel}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {mod.imagen_url && (
                        <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-200 shadow-sm flex-shrink-0">
                          <img src={mod.imagen_url} alt="Cover" className="w-full h-full object-cover" />
                        </div>
                      )}
                      <span className="font-bold text-slate-800">{mod.nombre}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {mod.activo ? (
                      <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase rounded-md">Activo</span>
                    ) : (
                      <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold uppercase rounded-md">Oculto</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(mod)}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0072CE]/5 text-[#0072CE] hover:bg-[#0072CE] hover:text-white transition-all shadow-sm"
                        title="Editar"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(mod.id)}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                        title="Eliminar"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {modulos.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                    No hay módulos creados aún.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminModulos;
