import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useLessonStore } from '../../stores/useLessonStore';
import { 
  Layout, Plus, Edit2, Trash2, Save, X, AlertCircle, 
  ArrowUp, ArrowDown, Image as ImageIcon, Upload, CheckCircle2,
  Search, Eye, EyeOff, GraduationCap, RotateCcw, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getHarnoLevels, saveHarnoLevels, initialHarnoLevels } from '../../data/harnoLevelsData';
import { courseModules } from '../../data/modulesData';

export const AdminModulos = () => {
  const [activeTab, setActiveTab] = useState('modulos'); // 'modulos' | 'harno'
  const [modulos, setModulos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  // HARNO Levels State
  const [harnoLevels, setHarnoLevels] = useState(() => getHarnoLevels());
  const [editingHarno, setEditingHarno] = useState(null);

  // Form State
  const [isEditing, setIsEditing] = useState(false);
  const [currentMod, setCurrentMod] = useState({ 
    id: null, 
    nivel: 'A1', 
    nombre: '', 
    descripcion: '',
    orden: 1, 
    imagen_url: '', 
    color: '#0072CE',
    activo: true 
  });

  const PRESET_COLORS = [
    { label: 'Azul Báltico', hex: '#0072CE', text: '#FFFFFF' },
    { label: 'Negro Carbón', hex: '#111111', text: '#FFFFFF' },
    { label: 'Blanco Nieve', hex: '#FFFFFF', text: '#111111' },
    { label: 'Verde Salvia', hex: '#9CAF88', text: '#FFFFFF' },
    { label: 'Terracota', hex: '#E07A5F', text: '#FFFFFF' },
    { label: 'Lavanda Nórdica', hex: '#8E9AAF', text: '#FFFFFF' },
    { label: 'Gris Grafito', hex: '#334155', text: '#FFFFFF' }
  ];

  useEffect(() => {
    fetchModulos();
  }, []);

  const showFeedback = (text) => {
    setFeedbackMsg(text);
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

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
    setCurrentMod({ 
      id: mod.id,
      nivel: mod.nivel || 'A1',
      nombre: mod.nombre || '',
      descripcion: mod.descripcion || '',
      orden: mod.orden || 1,
      imagen_url: mod.imagen_url || '',
      color: mod.color || '#0072CE',
      activo: mod.activo !== false
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este módulo? (Puede afectar lecciones vinculadas)')) return;
    try {
      const { error } = await supabase.from('modulos').delete().eq('id', id);
      if (error) throw error;
      setModulos(prev => prev.filter(m => m.id !== id));
      useLessonStore.getState().fetchModules();
      showFeedback('Módulo eliminado exitosamente');
    } catch (err) {
      alert('Error eliminando módulo: ' + err.message);
    }
  };

  const handleImageFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('La imagen es demasiado pesada. El tamaño máximo recomendado es de 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentMod(prev => ({ ...prev, imagen_url: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    try {
      if (!currentMod.nombre.trim() || !currentMod.nivel) {
        alert('El nombre y el nivel son requeridos');
        return;
      }
      
      const modData = {
        nivel: currentMod.nivel,
        nombre: currentMod.nombre.trim(),
        descripcion: currentMod.descripcion?.trim() || null,
        orden: Number(currentMod.orden) || 1,
        imagen_url: currentMod.imagen_url || null,
        color: currentMod.color || '#0072CE',
        activo: Boolean(currentMod.activo)
      };

      let res;
      if (currentMod.id) {
        res = await supabase.from('modulos').update(modData).eq('id', currentMod.id).select().single();
      } else {
        res = await supabase.from('modulos').insert([modData]).select().single();
      }

      if (res.error) throw res.error;

      setIsEditing(false);
      setCurrentMod({ 
        id: null, 
        nivel: 'A1', 
        nombre: '', 
        descripcion: '',
        orden: modulos.length > 0 ? modulos[modulos.length - 1].orden + 1 : 1, 
        imagen_url: '', 
        color: '#0072CE',
        activo: true 
      });
      await fetchModulos();
      useLessonStore.getState().fetchModules();
      showFeedback('Módulo guardado exitosamente');

    } catch (err) {
      alert('Error guardando módulo: ' + err.message);
    }
  };

  const handleSwapOrder = async (index, direction) => {
    const newModulos = [...modulos];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex < 0 || targetIndex >= newModulos.length) return;

    const tempOrden = newModulos[index].orden;
    newModulos[index].orden = newModulos[targetIndex].orden;
    newModulos[targetIndex].orden = tempOrden;

    const temp = newModulos[index];
    newModulos[index] = newModulos[targetIndex];
    newModulos[targetIndex] = temp;

    setModulos(newModulos);

    try {
      await supabase.from('modulos').update({ orden: newModulos[index].orden }).eq('id', newModulos[index].id);
      await supabase.from('modulos').update({ orden: newModulos[targetIndex].orden }).eq('id', newModulos[targetIndex].id);
      useLessonStore.getState().fetchModules();
    } catch (err) {
      alert('Error actualizando el orden');
      fetchModulos();
    }
  };

  const handleEditHarno = (lvl) => {
    setEditingHarno({
      ...lvl,
      skillsText: (lvl.skills || []).join('\n')
    });
  };

  const handleSaveHarno = (e) => {
    e.preventDefault();
    const skills = editingHarno.skillsText
      ? editingHarno.skillsText.split('\n').map(s => s.trim()).filter(Boolean)
      : [];
    
    const updated = harnoLevels.map(l => l.level === editingHarno.level ? {
      ...editingHarno,
      skills
    } : l);

    setHarnoLevels(updated);
    saveHarnoLevels(updated);
    setEditingHarno(null);
    showFeedback(`Nivel HARNO ${editingHarno.level} actualizado`);
  };

  const handleSyncCanonicalModules = async () => {
    if (!window.confirm('¿Deseas sincronizar los 13 módulos canónicos de la guía pedagógica en Supabase? Esto actualizará o creará las etapas curriculares A1, A2, B1 e IT Tech.')) return;
    try {
      setLoading(true);
      for (let i = 0; i < courseModules.length; i++) {
        const cm = courseModules[i];
        const modPayload = {
          nivel: cm.level || 'A1',
          nombre: cm.title || cm.nombre,
          descripcion: cm.description || '',
          orden: i + 1,
          color: cm.color || '#0072CE',
          activo: true
        };
        const existing = (modulos || []).find(
          (m) => (m.nombre || '').trim().toLowerCase() === (modPayload.nombre || '').trim().toLowerCase() || m.orden === modPayload.orden
        );
        if (existing) {
          await supabase.from('modulos').update(modPayload).eq('id', existing.id);
        } else {
          await supabase.from('modulos').insert([modPayload]);
        }
      }
      await fetchModulos();
      useLessonStore.getState().fetchModules();
      showFeedback('¡13 módulos canónicos sincronizados en la base de datos!');
    } catch (err) {
      alert('Error sincronizando módulos: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredModulos = modulos.filter(m => 
    (m.nombre || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (m.nivel || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (m.descripcion || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading && modulos.length === 0) {
    return (
      <div className="p-12 flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 rounded-full border-3 border-t-[#0072CE] border-slate-200 animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 font-sans text-left">
      {/* Toast Feedback */}
      <AnimatePresence>
        {feedbackMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 bg-[#111111] text-white px-5 py-3 rounded-full shadow-xs border border-slate-200/80 flex items-center gap-3 text-xs font-bold"
          >
            <CheckCircle2 size={16} className="text-[#0072CE]" />
            <span>{feedbackMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Banner - Pinterest Board Style */}
      <div className="bg-white border border-[#E5E5E5] rounded-[32px] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-[#0072CE]/10 text-[#0072CE] rounded-full text-[11px] font-bold uppercase tracking-wider">
              Ruta Curricular
            </span>
            <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-full text-[10px] font-bold">
              {modulos.length} Módulos Totales
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Gestor de Módulos (Tarjetas de Ruta)
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Crea, edita, ordena y personaliza las tarjetas de cada etapa de aprendizaje para los estudiantes.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {activeTab === 'modulos' && !isEditing && (
            <>
              <button
                type="button"
                onClick={handleSyncCanonicalModules}
                className="px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 rounded-full text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                title="Sincronizar los 13 módulos de la guía curricular con la base de datos"
              >
                <Sparkles size={15} className="text-[#0072CE]" />
                <span>Sincronizar 13 Canónicos</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCurrentMod({ 
                    id: null, 
                    nivel: 'A1', 
                    nombre: '', 
                    descripcion: '',
                    orden: modulos.length > 0 ? modulos[modulos.length - 1].orden + 1 : 1, 
                    imagen_url: '', 
                    color: '#0072CE',
                    activo: true 
                  });
                  setIsEditing(true);
                }}
                className="px-5 py-2.5 bg-[#0072CE] hover:bg-[#005bb5] text-white rounded-full text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
              >
                <Plus size={16} />
                <span>Nuevo Módulo</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Tabs Estilo Pills de Pinterest */}
      <div className="flex items-center gap-2 bg-[#E9E9E9] p-1.5 rounded-full w-fit">
        <button
          onClick={() => setActiveTab('modulos')}
          className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'modulos' 
              ? 'bg-[#111111] text-white shadow-xs' 
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <Layout size={14} />
          <span>Módulos de la Ruta ({modulos.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('harno')}
          className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'harno' 
              ? 'bg-[#111111] text-white shadow-xs' 
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <GraduationCap size={15} />
          <span>Guía Oficial de Niveles HARNO ({harnoLevels.length})</span>
        </button>
      </div>

      {/* Formulario de Creación / Edición (Pinterest Pin Editor Card) */}
      <AnimatePresence>
        {isEditing && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white border-2 border-[#0072CE] rounded-[32px] p-6 sm:p-8 shadow-2xs border border-slate-200/70"
          >
            <div className="flex justify-between items-center pb-5 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0072CE]/10 text-[#0072CE] flex items-center justify-center font-bold">
                  <Layout size={18} />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {currentMod.id ? 'Editar Tarjeta de Módulo' : 'Crear Nuevo Módulo'}
                  </h3>
                  <p className="text-xs text-slate-500">Configura nombre, nivel, descripción, portada y color</p>
                </div>
              </div>
              <button 
                onClick={() => setIsEditing(false)}
                className="w-9 h-9 rounded-full bg-[#E9E9E9] hover:bg-[#D9D9D9] text-slate-700 flex items-center justify-center transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Nivel */}
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                    Nivel MCER
                  </label>
                  <select
                    value={currentMod.nivel}
                    onChange={(e) => setCurrentMod({ ...currentMod, nivel: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F9F9F9] border border-[#E5E5E5] rounded-full text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
                  >
                    <option value="A1">A1 — Principiante Básico</option>
                    <option value="A2">A2 — Elemental</option>
                    <option value="B1">B1 — Intermedio</option>
                    <option value="B2">B2 — Intermedio Alto</option>
                    <option value="C1">C1 — Avanzado Operativo</option>
                    <option value="C2">C2 — Maestría / Nativo</option>
                  </select>
                </div>

                {/* Nombre */}
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                    Título del Módulo
                  </label>
                  <input
                    type="text"
                    value={currentMod.nombre}
                    onChange={(e) => setCurrentMod({ ...currentMod, nombre: e.target.value })}
                    placeholder="ej: Fundamentos, Saludos & Presentación"
                    className="w-full px-4 py-2.5 bg-[#F9F9F9] border border-[#E5E5E5] rounded-full text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
                  />
                </div>
              </div>

              {/* Descripción */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                  Descripción Corta
                </label>
                <textarea
                  value={currentMod.descripcion}
                  onChange={(e) => setCurrentMod({ ...currentMod, descripcion: e.target.value })}
                  placeholder="Explica qué aprenderá el alumno en este módulo..."
                  rows={2}
                  className="w-full px-4 py-3 bg-[#F9F9F9] border border-[#E5E5E5] rounded-2xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
                />
              </div>

              {/* Color Presets */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                  Color Distintivo de la Tarjeta
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  {PRESET_COLORS.map(c => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => setCurrentMod({ ...currentMod, color: c.hex })}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 border transition-all ${
                        currentMod.color === c.hex 
                          ? 'border-[#0072CE] ring-2 ring-[#0072CE]/30 scale-105' 
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
                      <span>{c.label}</span>
                    </button>
                  ))}
                  <input
                    type="color"
                    value={currentMod.color || '#0072CE'}
                    onChange={(e) => setCurrentMod({ ...currentMod, color: e.target.value })}
                    className="w-8 h-8 rounded-full cursor-pointer border-0"
                    title="Color personalizado"
                  />
                </div>
              </div>

              {/* Orden y Estado */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                    Posición en la Secuencia
                  </label>
                  <input
                    type="number"
                    value={currentMod.orden}
                    onChange={(e) => setCurrentMod({ ...currentMod, orden: e.target.value })}
                    className="w-full px-4 py-2 bg-[#F9F9F9] border border-[#E5E5E5] rounded-full text-xs font-bold text-slate-800"
                  />
                </div>
                <div className="flex items-center gap-3 pt-6">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={currentMod.activo}
                      onChange={(e) => setCurrentMod({ ...currentMod, activo: e.target.checked })}
                      className="w-4 h-4 rounded text-[#0072CE] accent-[#0072CE]"
                    />
                    <span className="text-xs font-bold text-slate-800">Módulo Visible para Estudiantes</span>
                  </label>
                </div>
              </div>

              {/* Portada del Módulo */}
              <div className="p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="text-[#0072CE] w-4 h-4" />
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Imagen de Portada Curricular
                    </span>
                  </div>
                  {currentMod.imagen_url && (
                    <button
                      type="button"
                      onClick={() => setCurrentMod(prev => ({ ...prev, imagen_url: '' }))}
                      className="text-xs text-red-600 hover:underline font-bold"
                    >
                      Quitar imagen
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                  <div className="sm:col-span-2 space-y-2.5">
                    <input
                      type="text"
                      value={currentMod.imagen_url}
                      onChange={(e) => setCurrentMod({ ...currentMod, imagen_url: e.target.value })}
                      placeholder="https://images.unsplash.com/... o pega una URL"
                      className="w-full px-4 py-2.5 bg-white border border-[#E5E5E5] rounded-full text-xs text-slate-800 focus:outline-none"
                    />
                    <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-[#E5E5E5] rounded-full text-xs font-bold transition-colors">
                      <Upload size={14} />
                      <span>Subir desde dispositivo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="h-28 rounded-2xl border border-slate-200 overflow-hidden relative shadow-inner bg-slate-100 flex items-center justify-center">
                    {currentMod.imagen_url ? (
                      <img 
                        src={currentMod.imagen_url} 
                        alt="Vista previa" 
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <div className="text-center text-slate-400 p-2">
                        <ImageIcon size={20} className="mx-auto mb-1 opacity-50" />
                        <span className="text-[10px] font-bold uppercase">Sin imagen asignada</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Botones de Guardar */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-5 py-2.5 bg-[#E9E9E9] hover:bg-[#D9D9D9] text-slate-800 text-xs font-bold rounded-full transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-6 py-2.5 bg-[#111111] hover:bg-[#0072CE] text-white text-xs font-bold rounded-full transition-colors flex items-center gap-2 shadow-sm"
                >
                  <Save size={15} />
                  <span>Guardar Módulo</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TAB 1: MÓDULOS DE LA RUTA */}
      {activeTab === 'modulos' && (
        <div className="space-y-6">
          {/* Pinterest Pill Search Bar */}
          <div className="flex items-center gap-3 bg-[#E9E9E9] rounded-full px-4 py-2.5 max-w-md">
            <Search size={16} className="text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar módulo por nombre, nivel o contenido..."
              className="bg-transparent text-xs text-slate-800 placeholder-slate-500 w-full focus:outline-none font-medium"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="text-slate-400 hover:text-slate-700">
                <X size={14} />
              </button>
            )}
          </div>

          {/* Pinterest Board Grid: Módulos como Pins */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModulos.map((mod, index) => (
              <div
                key={mod.id}
                className="bg-white border border-[#E5E5E5] rounded-[28px] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 group flex flex-col justify-between"
              >
                {/* Pin Header: Cover Image or Color Block */}
                <div 
                  className="h-44 relative overflow-hidden flex items-center justify-center"
                  style={{ backgroundColor: mod.color || '#F1F5F9' }}
                >
                  {mod.imagen_url ? (
                    <img 
                      src={mod.imagen_url} 
                      alt={mod.nombre} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <div className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-xs mx-auto flex items-center justify-center text-[#0072CE] font-black text-sm mb-1 shadow-xs">
                        {mod.nivel}
                      </div>
                      <span className="text-xs font-bold text-slate-700">Módulo #{mod.orden}</span>
                    </div>
                  )}

                  {/* Overlaid badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-3 py-1 bg-white/95 backdrop-blur-xs text-[#0072CE] rounded-full text-xs font-extrabold shadow-xs">
                      {mod.nivel}
                    </span>
                    <span className="px-2.5 py-0.5 bg-black/60 backdrop-blur-xs text-white rounded-full text-[10px] font-bold">
                      #{mod.orden}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    {mod.activo ? (
                      <span className="px-2.5 py-1 bg-white/95 backdrop-blur-md text-emerald-700 border border-emerald-200/80 rounded-full text-[10px] font-mono font-bold shadow-xs flex items-center gap-1.5 uppercase tracking-wider">
                        <CheckCircle2 size={12} className="text-emerald-600 shrink-0" />
                        Activo
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-slate-900/85 backdrop-blur-md text-slate-300 border border-slate-700/80 rounded-full text-[10px] font-mono font-bold shadow-xs flex items-center gap-1.5 uppercase tracking-wider">
                        <EyeOff size={11} className="text-slate-400 shrink-0" />
                        Oculto
                      </span>
                    )}
                  </div>
                </div>

                {/* Pin Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900 group-hover:text-[#0072CE] transition-colors mb-1.5">
                      {mod.nombre}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {mod.descripcion || 'Sin descripción detallada para este módulo.'}
                    </p>
                  </div>

                  {/* Pin Footer Controls */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    {/* Reorder Arrows */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleSwapOrder(index, 'up')}
                        disabled={index === 0}
                        className="w-7 h-7 rounded-full bg-[#E9E9E9] hover:bg-[#D9D9D9] disabled:opacity-30 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                        title="Subir orden"
                      >
                        <ArrowUp size={13} />
                      </button>
                      <button
                        onClick={() => handleSwapOrder(index, 'down')}
                        disabled={index === modulos.length - 1}
                        className="w-7 h-7 rounded-full bg-[#E9E9E9] hover:bg-[#D9D9D9] disabled:opacity-30 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                        title="Bajar orden"
                      >
                        <ArrowDown size={13} />
                      </button>
                    </div>

                    {/* Edit & Delete Action Pills */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(mod)}
                        className="px-4 py-1.5 bg-[#111111] hover:bg-[#0072CE] text-white rounded-full text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <Edit2 size={12} />
                        <span>Editar</span>
                      </button>
                      <button
                        onClick={() => handleDelete(mod.id)}
                        className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-500 text-red-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                        title="Eliminar módulo"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredModulos.length === 0 && (
            <div className="bg-white border border-[#E5E5E5] rounded-[32px] p-12 text-center text-slate-400">
              <Layout size={32} className="mx-auto mb-2 opacity-40 text-[#0072CE]" />
              <h4 className="text-sm font-bold text-slate-700">No se encontraron módulos</h4>
              <p className="text-xs text-slate-500 mt-1">Prueba con otro término de búsqueda o crea un nuevo módulo.</p>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: GUÍA OFICIAL HARNO DE NIVELES ESTONIOS */}
      {activeTab === 'harno' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#E5E5E5] rounded-[28px] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Guía Curricular & Exámenes Oficiales de Estonia (HARNO)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Edita las competencias, propósitos legales y detalles de examen que se muestran a los alumnos en <strong className="text-slate-700">/ruta</strong>.
              </p>
            </div>
            <button
              onClick={() => {
                const defs = initialHarnoLevels;
                setHarnoLevels(defs);
                saveHarnoLevels(defs);
                showFeedback('Niveles HARNO restaurados a valores oficiales');
              }}
              className="px-4 py-2 bg-[#E9E9E9] hover:bg-[#D9D9D9] text-slate-700 rounded-full text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw size={13} />
              <span>Restaurar Fábrica</span>
            </button>
          </div>

          {/* Modal / Editor de Nivel HARNO */}
          <AnimatePresence>
            {editingHarno && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white border-2 border-[#0072CE] rounded-[32px] p-6 sm:p-8 shadow-xs border border-slate-200/80 space-y-6"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[10px] font-bold text-[#0072CE] uppercase tracking-wider block">
                      EDITAR DESCRIPCIÓN HARNO
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Nivel {editingHarno.level} — {editingHarno.title}
                    </h3>
                  </div>
                  <button 
                    onClick={() => setEditingHarno(null)}
                    className="w-8 h-8 rounded-full bg-[#E9E9E9] hover:bg-[#D9D9D9] flex items-center justify-center text-slate-700"
                  >
                    <X size={15} />
                  </button>
                </div>

                <form onSubmit={handleSaveHarno} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 uppercase block mb-1.5">Nombre en Estonio</label>
                      <input
                        type="text"
                        value={editingHarno.estName}
                        onChange={(e) => setEditingHarno({ ...editingHarno, estName: e.target.value })}
                        className="w-full px-4 py-2 bg-[#F9F9F9] border border-[#E5E5E5] rounded-full text-xs font-bold text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 uppercase block mb-1.5">Título en Español</label>
                      <input
                        type="text"
                        value={editingHarno.title}
                        onChange={(e) => setEditingHarno({ ...editingHarno, title: e.target.value })}
                        className="w-full px-4 py-2 bg-[#F9F9F9] border border-[#E5E5E5] rounded-full text-xs font-bold text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 uppercase block mb-1.5">Propósito Oficial / Requisito Legal</label>
                    <textarea
                      value={editingHarno.purpose}
                      onChange={(e) => setEditingHarno({ ...editingHarno, purpose: e.target.value })}
                      rows={2}
                      className="w-full px-4 py-2.5 bg-[#F9F9F9] border border-[#E5E5E5] rounded-2xl text-xs text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 uppercase block mb-1.5">Información del Examen</label>
                    <input
                      type="text"
                      value={editingHarno.examInfo}
                      onChange={(e) => setEditingHarno({ ...editingHarno, examInfo: e.target.value })}
                      className="w-full px-4 py-2 bg-[#F9F9F9] border border-[#E5E5E5] rounded-full text-xs text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 uppercase block mb-1.5">
                      Competencias y Habilidades (Una por línea)
                    </label>
                    <textarea
                      value={editingHarno.skillsText}
                      onChange={(e) => setEditingHarno({ ...editingHarno, skillsText: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2.5 bg-[#F9F9F9] border border-[#E5E5E5] rounded-2xl text-xs text-slate-800 font-sans"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setEditingHarno(null)}
                      className="px-5 py-2.5 bg-[#E9E9E9] hover:bg-[#D9D9D9] text-slate-700 rounded-full text-xs font-bold cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-[#111111] hover:bg-[#0072CE] text-white rounded-full text-xs font-bold flex items-center gap-2 shadow-xs cursor-pointer transition-colors"
                    >
                      <Save size={15} />
                      <span>Guardar Nivel HARNO</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Grid de Niveles HARNO */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {harnoLevels.map((lvl) => (
              <div
                key={lvl.level}
                className="bg-white border border-[#E5E5E5] rounded-[28px] p-6 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#111111] text-white text-xs font-bold">
                      {lvl.level === 'PROG' ? 'ESPECIALIDAD IT' : `NIVEL ${lvl.level}`}
                    </span>
                    <span className="text-xs font-bold text-[#0072CE]">{lvl.estName}</span>
                  </div>

                  <h4 className="font-extrabold text-base text-slate-900 group-hover:text-[#0072CE] transition-colors">
                    {lvl.title}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lvl.purpose}
                  </p>

                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl text-[11px] text-slate-500 font-medium">
                    <strong className="text-slate-700 block mb-0.5">Examen:</strong>
                    {lvl.examInfo}
                  </div>

                  <div className="space-y-1 pt-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Habilidades Clave:</span>
                    <ul className="space-y-1">
                      {(lvl.skills || []).map((sk, skIdx) => (
                        <li key={skIdx} className="text-xs text-slate-600 flex items-start gap-1.5">
                          <span className="text-[#0072CE] font-bold mt-0.5">•</span>
                          <span>{sk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-end">
                  <button
                    onClick={() => handleEditHarno(lvl)}
                    className="px-4 py-1.5 bg-[#111111] hover:bg-[#0072CE] text-white rounded-full text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <Edit2 size={12} />
                    <span>Editar Contenido</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminModulos;
