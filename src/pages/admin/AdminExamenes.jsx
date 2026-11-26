import React, { useState, useEffect } from 'react';
import { useAdminExamenes } from '../../hooks/useAdminExamenes';
import { Search, Plus, List, Loader2, Edit2, Trash2, Database, X, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import AdminExamenModal from '../../components/admin/AdminExamenModal';
import { supabase } from '../../lib/supabase';

export const AdminExamenes = () => {
  const { getExamenes, getPreguntas, deletePregunta, loading } = useAdminExamenes();
  
  const [activeTab, setActiveTab] = useState('examenes'); // 'examenes' or 'preguntas'
  
  const [examenes, setExamenes] = useState([]);
  const [preguntas, setPreguntas] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPregunta, setEditingPregunta] = useState(null);
  const [editingExamen, setEditingExamen] = useState(null);
  const [modules, setModules] = useState([]);

  const loadModules = async () => {
    try {
      const { data } = await supabase
        .from('modulos')
        .select('id, nombre, nivel')
        .order('nivel', { ascending: true })
        .order('orden', { ascending: true });
      setModules(data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveExamen = async () => {
    try {
      if (!editingExamen.titulo || !editingExamen.nivel_mcer) {
        alert('El título del examen y el nivel MCER son obligatorios.');
        return;
      }
      
      if (editingExamen.id === 'new') {
        const { error } = await supabase
          .from('examenes')
          .insert({
            titulo: editingExamen.titulo,
            descripcion: editingExamen.descripcion,
            duracion_min: editingExamen.duracion_min,
            nota_minima: editingExamen.nota_minima,
            nivel_mcer: editingExamen.nivel_mcer,
            modulo_id: editingExamen.modulo_id || null
          });
        if (error) throw error;
        alert('Examen creado correctamente.');
      } else {
        const { error } = await supabase
          .from('examenes')
          .update({
            titulo: editingExamen.titulo,
            descripcion: editingExamen.descripcion,
            duracion_min: editingExamen.duracion_min,
            nota_minima: editingExamen.nota_minima,
            nivel_mcer: editingExamen.nivel_mcer,
            modulo_id: editingExamen.modulo_id || null
          })
          .eq('id', editingExamen.id);
        if (error) throw error;
        alert('Examen guardado correctamente.');
      }
      
      setEditingExamen(null);
      loadExamenes();
    } catch (err) {
      console.error(err);
      alert('Error al guardar el examen: ' + err.message);
    }
  };

  const handleDeleteExamen = async (id, titulo) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar el examen "${titulo}"? Esto también eliminará las preguntas asociadas en cascada.`)) {
      try {
        const { error } = await supabase
          .from('examenes')
          .delete()
          .eq('id', id);
          
        if (error) throw error;
        
        alert('Examen eliminado correctamente.');
        loadExamenes();
      } catch (err) {
        console.error(err);
        alert('Error al eliminar el examen: ' + err.message);
      }
    }
  };

  const handleSavePregunta = async () => {
    try {
      if (!editingPregunta.pregunta || !editingPregunta.respuesta_correcta) {
        alert('El enunciado de la pregunta y la respuesta correcta son obligatorios.');
        return;
      }
      
      const { error } = await supabase
        .from('examenes_pool')
        .update({
          pregunta: editingPregunta.pregunta,
          examen_id: editingPregunta.examen_id,
          opciones: editingPregunta.opciones,
          respuesta_correcta: editingPregunta.respuesta_correcta
        })
        .eq('id', editingPregunta.id);

      if (error) throw error;
      
      alert('Pregunta guardada correctamente.');
      setEditingPregunta(null);
      loadPreguntas();
    } catch (err) {
      console.error(err);
      alert('Error al guardar la pregunta: ' + err.message);
    }
  };

  useEffect(() => {
    loadModules();
  }, []);

  useEffect(() => {
    if (activeTab === 'examenes') {
      loadExamenes();
    } else {
      loadPreguntas();
    }
  }, [activeTab]);

  const loadExamenes = async () => {
    const data = await getExamenes();
    setExamenes(data);
  };

  const loadPreguntas = async () => {
    const data = await getPreguntas();
    setPreguntas(data);
  };

  const handleDeletePregunta = async (id) => {
    if (window.confirm('¿Seguro que deseas eliminar esta pregunta?')) {
      await deletePregunta(id);
      loadPreguntas();
    }
  };

  const filteredExamenes = examenes.filter(ex => 
    ex.titulo.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (ex.modulos && ex.modulos.nombre.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredPreguntas = preguntas.filter(p => 
    p.pregunta.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.examenes && p.examenes.titulo.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto font-sans text-left">
      {/* Header Estilo Pinterest Board */}
      <div className="bg-white border border-[#E5E5E5] rounded-[32px] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0072CE]/10 text-[#0072CE] text-xs font-bold uppercase tracking-wider mb-2">
            <List size={14} />
            <span>Evaluación & Certificaciones</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Gestor de Exámenes & Banco de Preguntas
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Administra las evaluaciones curriculares de cada módulo, porcentaje de aprobación y preguntas autocalificadas.
          </p>
        </div>
        
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 bg-[#E9E9E9] rounded-full px-4 py-2 w-full sm:w-64">
            <Search className="text-slate-500" size={15} />
            <input
              type="text"
              placeholder={activeTab === 'examenes' ? "Buscar exámenes..." : "Buscar preguntas..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-xs text-slate-800 placeholder-slate-500 w-full focus:outline-none font-medium"
            />
          </div>
          {!isModalOpen && (
            <div className="flex gap-2">
              <button 
                className="bg-[#E9E9E9] hover:bg-[#D9D9D9] text-slate-800 px-5 py-2.5 rounded-full text-xs font-bold flex items-center transition-all cursor-pointer whitespace-nowrap" 
                onClick={() => setEditingExamen({ id: 'new', titulo: '', descripcion: '', duracion_min: 20, nota_minima: 70, nivel_mcer: 'A1', modulo_id: '' })}
              >
                <Plus size={15} className="mr-1.5 text-[#0072CE]" />
                Nuevo Examen
              </button>
              <button 
                className="bg-[#111111] hover:bg-[#0072CE] text-white px-5 py-2.5 rounded-full text-xs font-bold flex items-center transition-all shadow-xs cursor-pointer whitespace-nowrap" 
                onClick={() => setIsModalOpen(true)}
              >
                <Plus size={15} className="mr-1.5" />
                Importar Preguntas
              </button>
            </div>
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
            <AdminExamenModal 
              onClose={() => setIsModalOpen(false)}
              onSave={() => {
                setIsModalOpen(false);
                if (activeTab === 'preguntas') {
                  loadPreguntas();
                } else {
                  setActiveTab('preguntas');
                }
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tabs Estilo Pills de Pinterest */}
      <div className="flex items-center gap-2 bg-[#E9E9E9] p-1.5 rounded-full w-fit">
        <button
          onClick={() => setActiveTab('examenes')}
          className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'examenes' 
              ? 'bg-[#111111] text-white shadow-xs' 
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <List size={15} /> 
          <span>Exámenes Registrados ({examenes.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('preguntas')}
          className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'preguntas' 
              ? 'bg-[#111111] text-white shadow-xs' 
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <Database size={15} /> 
          <span>Banco de Preguntas ({preguntas.length})</span>
        </button>
      </div>

      {/* Content */}
      <Card className="p-0 overflow-hidden rounded-[32px] border-slate-100 shadow-sm">
        {loading && ((activeTab === 'examenes' && examenes.length === 0) || (activeTab === 'preguntas' && preguntas.length === 0)) ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Loader2 className="animate-spin mb-2" size={24} />
            <span className="text-sm">Cargando {activeTab}...</span>
          </div>
        ) : activeTab === 'examenes' ? (
          filteredExamenes.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <p>No se encontraron exámenes registrados.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold font-sans border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4">Examen</th>
                    <th className="px-6 py-4">Módulo</th>
                    <th className="px-6 py-4">Nivel / Duración</th>
                    <th className="px-6 py-4">Aprobación</th>
                    <th className="px-6 py-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredExamenes.map((ex) => (
                    <tr key={ex.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-[#0072CE]">{ex.titulo}</div>
                        <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{ex.descripcion}</div>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-700">
                        {ex.modulos ? ex.modulos.nombre : 'N/A'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-blue-50 text-blue-600 border-blue-100">
                            {ex.nivel_mcer}
                          </Badge>
                          <span className="text-xs text-slate-400">{ex.duracion_min} min</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-emerald-600 font-bold">{ex.nota_minima}%</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setEditingExamen(ex)}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0072CE]/5 text-[#0072CE] hover:bg-[#0072CE] hover:text-white transition-all shadow-sm"
                            title="Editar"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteExamen(ex.id, ex.titulo)}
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
          )
        ) : (
          filteredPreguntas.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <p>No se encontraron preguntas en el banco.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold font-sans border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4">Pregunta</th>
                    <th className="px-6 py-4">Examen Asociado</th>
                    <th className="px-6 py-4">Opciones / Correcta</th>
                    <th className="px-6 py-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPreguntas.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-800 line-clamp-2">{p.pregunta}</div>
                        <span className="mt-2 inline-block px-2.5 py-1 rounded border text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-600 border-slate-200">{p.tipo_pregunta}</span>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-700">
                        {p.examenes ? p.examenes.titulo : 'N/A'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1 mb-1">
                          {p.opciones?.map((opt, i) => (
                            <span key={i} className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${opt === p.respuesta_correcta ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                              {opt}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setEditingPregunta(p)}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0072CE]/5 text-[#0072CE] hover:bg-[#0072CE] hover:text-white transition-all shadow-sm"
                            title="Editar"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeletePregunta(p.id)}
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
          )
        )}
      </Card>

      {/* Modal para editar pregunta individual */}
      <AnimatePresence>
        {editingPregunta && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-slate-200 rounded-[24px] p-6 md:p-8 shadow-xs border border-slate-200/80 max-w-lg w-full space-y-6 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#0072CE]"></div>
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-[#0072CE] font-bold tracking-widest uppercase mb-1 block font-sans">
                    Editar Pregunta
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">Modificar Pregunta del Examen</h3>
                </div>
                <button
                  onClick={() => setEditingPregunta(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Enunciado de la Pregunta</label>
                  <input
                    type="text"
                    value={editingPregunta.pregunta}
                    onChange={(e) => setEditingPregunta({ ...editingPregunta, pregunta: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm font-semibold text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Examen Asociado</label>
                  <select
                    value={editingPregunta.examen_id}
                    onChange={(e) => setEditingPregunta({ ...editingPregunta, examen_id: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm font-medium text-slate-700"
                  >
                    {examenes.map(ex => (
                      <option key={ex.id} value={ex.id} className="bg-white text-slate-800 font-medium">{ex.titulo}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Opciones (separadas por comas)</label>
                  <input
                    type="text"
                    value={Array.isArray(editingPregunta.opciones) ? editingPregunta.opciones.join(', ') : editingPregunta.opciones}
                    onChange={(e) => setEditingPregunta({ ...editingPregunta, opciones: e.target.value.split(',').map(o => o.trim()).filter(o => o) })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm font-medium text-slate-700"
                    placeholder="Opción A, Opción B, Opción C"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Respuesta Correcta</label>
                  <input
                    type="text"
                    value={editingPregunta.respuesta_correcta}
                    onChange={(e) => setEditingPregunta({ ...editingPregunta, respuesta_correcta: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm font-bold text-slate-800"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={() => setEditingPregunta(null)}
                  className="px-5 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors text-xs"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSavePregunta}
                  className="px-6 py-2.5 bg-[#0072CE] text-white font-bold rounded-xl hover:bg-[#005ba4] transition-colors flex items-center gap-2 text-xs shadow-md"
                >
                  <Save size={14} /> Guardar Cambios
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Modal para editar examen individual */}
      <AnimatePresence>
        {editingExamen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-slate-200 rounded-[24px] p-6 md:p-8 shadow-xs border border-slate-200/80 max-w-lg w-full space-y-6 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#0072CE]"></div>
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-[#0072CE] font-bold tracking-widest uppercase mb-1 block font-sans">
                    {editingExamen.id === 'new' ? 'Crear Examen' : 'Editar Examen'}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    {editingExamen.id === 'new' ? 'Registrar Nuevo Examen' : 'Modificar Examen de Módulo'}
                  </h3>
                </div>
                <button
                  onClick={() => setEditingExamen(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Título del Examen</label>
                  <input
                    type="text"
                    value={editingExamen.titulo}
                    onChange={(e) => setEditingExamen({ ...editingExamen, titulo: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm font-semibold text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Descripción</label>
                  <textarea
                    value={editingExamen.descripcion || ''}
                    onChange={(e) => setEditingExamen({ ...editingExamen, descripcion: e.target.value })}
                    className="w-full h-20 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm font-medium text-slate-700 resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Duración (min)</label>
                    <input
                      type="number"
                      value={editingExamen.duracion_min}
                      onChange={(e) => setEditingExamen({ ...editingExamen, duracion_min: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm font-semibold text-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Nota Mínima (%)</label>
                    <input
                      type="number"
                      value={editingExamen.nota_minima}
                      onChange={(e) => setEditingExamen({ ...editingExamen, nota_minima: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm font-semibold text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Nivel MCER</label>
                    <select
                      value={editingExamen.nivel_mcer}
                      onChange={(e) => setEditingExamen({ ...editingExamen, nivel_mcer: e.target.value })}
                      className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm font-medium text-slate-700"
                    >
                      <option value="A1" className="bg-white text-slate-800 font-medium">A1</option>
                      <option value="A2" className="bg-white text-slate-800 font-medium">A2</option>
                      <option value="B1" className="bg-white text-slate-800 font-medium">B1</option>
                      <option value="B2" className="bg-white text-slate-800 font-medium">B2</option>
                      <option value="C1" className="bg-white text-slate-800 font-medium">C1</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Módulo Asociado</label>
                    <select
                      value={editingExamen.modulo_id || ''}
                      onChange={(e) => setEditingExamen({ ...editingExamen, modulo_id: e.target.value || null })}
                      className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] outline-none text-sm font-medium text-slate-700"
                    >
                      <option value="" className="bg-white text-slate-750 font-medium">Sin módulo</option>
                      {modules.map(mod => (
                        <option key={mod.id} value={mod.id} className="bg-white text-slate-800 font-medium">{mod.nombre} ({mod.nivel})</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={() => setEditingExamen(null)}
                  className="px-5 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors text-xs"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveExamen}
                  className="px-6 py-2.5 bg-[#0072CE] text-white font-bold rounded-xl hover:bg-[#005ba4] transition-colors flex items-center gap-2 text-xs shadow-md"
                >
                  <Save size={14} /> {editingExamen.id === 'new' ? 'Crear Examen' : 'Guardar Cambios'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminExamenes;
