import React, { useState, useEffect } from 'react';
import { workbookService } from '../../services/workbookService';
import { 
  BookOpen, Plus, Search, Filter, Edit3, Trash2, 
  Layers, CheckCircle, HelpCircle, ArrowRight, X, 
  Sparkles, PenTool, Check, AlertCircle, FileText,
  Headphones, Mic, Volume2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AdminReadingTheoryModal from '../../components/admin/AdminReadingTheoryModal';
import AdminAudioOralModal from '../../components/admin/AdminAudioOralModal';

export const AdminCuadernos = () => {
  const [workbooks, setWorkbooks] = useState([]);
  const [selectedWb, setSelectedWb] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('ALL');

  // Modales
  const [isWbModalOpen, setIsWbModalOpen] = useState(false);
  const [wbToEdit, setWbToEdit] = useState(null);

  const [isReadingModalOpen, setIsReadingModalOpen] = useState(false);
  const [isAudioOralModalOpen, setIsAudioOralModalOpen] = useState(false);

  const [isSecModalOpen, setIsSecModalOpen] = useState(false);
  const [secToEdit, setSecToEdit] = useState(null);

  const [isExModalOpen, setIsExModalOpen] = useState(false);
  const [exToEdit, setExToEdit] = useState(null);
  const [targetSecId, setTargetSecId] = useState(null);

  const [notification, setNotification] = useState(null);

  useEffect(() => {
    loadWorkbooks();
  }, []);

  const showNotify = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const loadWorkbooks = async () => {
    setLoading(true);
    const data = await workbookService.getWorkbooks();
    setWorkbooks(data || []);
    if (data && data.length > 0) {
      // Cargar el detalle del primer cuaderno
      const full = await workbookService.getWorkbookById(data[0].id);
      setSelectedWb(full);
    }
    setLoading(false);
  };

  const handleSelectWorkbook = async (wb) => {
    setLoading(true);
    const full = await workbookService.getWorkbookById(wb.id);
    setSelectedWb(full);
    setLoading(false);
  };

  // ── Cuaderno CRUD ──
  const handleSaveWorkbook = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const payload = {
      titulo: formData.get('titulo'),
      subtitulo: formData.get('subtitulo'),
      slug: formData.get('slug'),
      nivel: formData.get('nivel'),
      categoria: formData.get('categoria'),
      tiempo_estimado_min: formData.get('tiempo_estimado_min'),
      descripcion: formData.get('descripcion'),
      icono: formData.get('icono') || 'BookOpen',
      color: formData.get('color') || '#0072CE',
      orden: formData.get('orden') || 0
    };

    if (wbToEdit) {
      const res = await workbookService.updateWorkbook(wbToEdit.id, payload);
      if (res.success) {
        showNotify('Cuaderno actualizado exitosamente');
        setIsWbModalOpen(false);
        loadWorkbooks();
      }
    } else {
      const res = await workbookService.createWorkbook(payload);
      if (res.success) {
        showNotify('Cuaderno creado exitosamente');
        setIsWbModalOpen(false);
        loadWorkbooks();
      }
    }
  };

  // ── Guardar Lectura Teórica Gramatical ──
  const handleSaveReading = async (readingPayload) => {
    if (!selectedWb) return;
    const updatedWb = {
      ...selectedWb,
      lectura_teorica: readingPayload
    };
    const res = await workbookService.updateWorkbook(selectedWb.id, updatedWb);
    if (res.success) {
      showNotify('Lectura gramatical guardada correctamente');
      setIsReadingModalOpen(false);
      setSelectedWb(updatedWb);
      loadWorkbooks();
    } else {
      showNotify('Error al guardar la lectura', 'error');
    }
  };

  // ── Guardar Módulo de Escucha y Habla ──
  const handleSaveAudioOral = async (audioPayload) => {
    if (!selectedWb) return;
    const updatedWb = {
      ...selectedWb,
      modulo_oral_audio: audioPayload
    };
    const res = await workbookService.updateWorkbook(selectedWb.id, updatedWb);
    if (res.success) {
      showNotify('Módulo de Escucha y Habla guardado correctamente');
      setIsAudioOralModalOpen(false);
      setSelectedWb(updatedWb);
      loadWorkbooks();
    } else {
      showNotify('Error al guardar el módulo de audio y habla', 'error');
    }
  };

  const handleDeleteWorkbook = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este cuaderno completo con todas sus secciones?')) {
      const res = await workbookService.deleteWorkbook(id);
      if (res.success) {
        showNotify('Cuaderno eliminado');
        loadWorkbooks();
      }
    }
  };

  // ── Secciones CRUD ──
  const handleSaveSection = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const payload = {
      cuaderno_id: selectedWb.id,
      titulo: formData.get('titulo'),
      slug: formData.get('slug') || `sec-${Date.now()}`,
      instrucciones: formData.get('instrucciones'),
      orden: formData.get('orden') || 0
    };

    if (secToEdit) {
      const res = await workbookService.updateSection(secToEdit.id, payload);
      if (res.success) {
        showNotify('Sección actualizada');
        setIsSecModalOpen(false);
        handleSelectWorkbook(selectedWb);
      }
    } else {
      const res = await workbookService.createSection(payload);
      if (res.success) {
        showNotify('Sección agregada');
        setIsSecModalOpen(false);
        handleSelectWorkbook(selectedWb);
      }
    }
  };

  const handleDeleteSection = async (secId) => {
    if (window.confirm('¿Eliminar esta sección y sus ejercicios?')) {
      const res = await workbookService.deleteSection(secId);
      if (res.success) {
        showNotify('Sección eliminada');
        handleSelectWorkbook(selectedWb);
      }
    }
  };

  // ── Ejercicios CRUD ──
  const handleSaveExercise = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const rawAceptables = formData.get('respuestas_aceptables') || '';
    const aceptablesArray = rawAceptables.split(',').map(s => s.trim()).filter(Boolean);

    const payload = {
      cuaderno_id: selectedWb.id,
      seccion_id: targetSecId,
      tipo: formData.get('tipo'),
      instruccion: formData.get('instruccion'),
      palabra_base: formData.get('palabra_base'),
      contexto_oracion: formData.get('contexto_oracion'),
      respuesta_correcta: formData.get('respuesta_correcta'),
      respuestas_aceptables: aceptablesArray,
      pista: formData.get('pista'),
      explicacion: formData.get('explicacion'),
      puntos_xp: formData.get('puntos_xp') || 10,
      orden: formData.get('orden') || 0
    };

    // Opciones para opción múltiple si aplica
    const rawOpciones = formData.get('opciones_custom') || '';
    if (rawOpciones.trim()) {
      payload.opciones = rawOpciones.split('\n').map(s => s.trim()).filter(Boolean);
    }

    if (exToEdit) {
      const res = await workbookService.updateExercise(exToEdit.id, payload);
      if (res.success) {
        showNotify('Ejercicio actualizado');
        setIsExModalOpen(false);
        handleSelectWorkbook(selectedWb);
      }
    } else {
      const res = await workbookService.createExercise(payload);
      if (res.success) {
        showNotify('Ejercicio agregado a la sección');
        setIsExModalOpen(false);
        handleSelectWorkbook(selectedWb);
      }
    }
  };

  const handleDeleteExercise = async (exId) => {
    if (window.confirm('¿Eliminar este ejercicio?')) {
      const res = await workbookService.deleteExercise(exId);
      if (res.success) {
        showNotify('Ejercicio eliminado');
        handleSelectWorkbook(selectedWb);
      }
    }
  };

  const filteredWorkbooks = workbooks.filter(wb => {
    const matchesLevel = filterLevel === 'ALL' || wb.nivel === filterLevel;
    const matchesSearch = (wb.titulo || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (wb.descripcion || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  return (
    <div className="w-full space-y-6 font-sans text-left">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-2xl shadow-2xs border border-slate-200/70 border text-xs font-bold ${
              notification.type === 'success' 
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}
          >
            {notification.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
            <span>{notification.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Estilo Pinterest Board */}
      <div className="bg-white border border-[#E5E5E5] rounded-[32px] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0072CE]/10 text-[#0072CE] text-xs font-bold uppercase tracking-wider mb-2">
            <BookOpen size={14} />
            <span>Cuadernos & Hojas de Trabajo (Töövihik)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            Gestor de Cuadernos de Gramática
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Crea y administra hojas de trabajo, secciones temáticas y ejercicios interactivos con soluciones y pistas.
          </p>
        </div>

        <button
          onClick={() => {
            setWbToEdit(null);
            setIsWbModalOpen(true);
          }}
          className="flex items-center gap-2 bg-[#0072CE] hover:bg-[#005bb5] text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-xs"
        >
          <Plus size={16} />
          <span>Nuevo Cuaderno</span>
        </button>
      </div>

      {/* Grid de 2 columnas: Lista a la izquierda / Detalle y Secciones a la derecha */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna Izquierda: Lista de Cuadernos */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 bg-white rounded-[28px] border border-[#E5E5E5] shadow-xs space-y-3">
            <div className="flex items-center gap-2 bg-[#E9E9E9] rounded-full px-4 py-2">
              <Search className="text-slate-500" size={15} />
              <input
                type="text"
                placeholder="Buscar cuaderno..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent text-xs text-slate-800 placeholder-slate-500 w-full focus:outline-none font-medium"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {['ALL', 'A1', 'A2', 'B1'].map(lvl => (
                <button
                  key={lvl}
                  onClick={() => setFilterLevel(lvl)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    filterLevel === lvl
                      ? 'bg-[#111111] text-white shadow-xs'
                      : 'bg-[#E9E9E9] text-slate-700 hover:bg-[#D9D9D9]'
                  }`}
                >
                  {lvl === 'ALL' ? 'Todos' : lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 max-h-[700px] overflow-y-auto pr-1">
            {filteredWorkbooks.map((wb, wbIdx) => {
              const isSelected = selectedWb?.id === wb.id;
              const hasReading = Boolean(wb.lectura_teorica?.texto_estonio);
              const totalExercises = wb.secciones?.reduce((acc, s) => acc + (s.ejercicios?.length || 0), 0) || 0;
              const totalSections = wb.secciones?.length || 0;

              return (
                <div
                  key={wb.id}
                  onClick={() => handleSelectWorkbook(wb)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all relative overflow-hidden ${
                    isSelected
                      ? 'bg-blue-50/70 border-[#0072CE] shadow-sm ring-2 ring-[#0072CE]/20'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                  }`}
                >
                  {/* Borde izquierdo distintivo según estado */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                    isSelected ? 'bg-[#0072CE]' : hasReading ? 'bg-amber-400' : 'bg-slate-300'
                  }`} />

                  <div className="pl-1 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[10px] font-bold uppercase">
                          {wb.nivel}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold">
                          {wb.categoria || 'Gramática'}
                        </span>
                      </div>

                      <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => {
                            setWbToEdit(wb);
                            setIsWbModalOpen(true);
                          }}
                          className="p-1 text-slate-400 hover:text-[#0072CE] rounded hover:bg-slate-100"
                          title="Editar cuaderno"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteWorkbook(wb.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50"
                          title="Eliminar cuaderno"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <h3 className="font-bold text-xs text-slate-800 line-clamp-1">
                      {wb.titulo.replace(/^Cuaderno:\s*/i, '')}
                    </h3>
                    
                    {wb.subtitulo && (
                      <p className="text-[11px] text-slate-500 line-clamp-1 italic">
                        {wb.subtitulo}
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[10px] font-mono text-slate-400">
                      <span>{totalSections} secciones • {totalExercises} ej.</span>
                      {hasReading ? (
                        <span className="text-amber-800 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded font-bold">
                          Con Lectura
                        </span>
                      ) : (
                        <span className="text-slate-400">Sin lectura</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Columna Derecha: Detalle del Cuaderno Seleccionado */}
        <div className="lg:col-span-8 space-y-6">
          {selectedWb ? (
            <div className="space-y-6">
              {/* Encabezado del Cuaderno Activo */}
              <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#E3F5F7] text-[#0072CE] font-bold">
                      {selectedWb.nivel}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">slug: {selectedWb.slug}</span>
                  </div>
                  <h2 className="text-xl font-bold text-[#002244]">{selectedWb.titulo}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{selectedWb.subtitulo}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setIsReadingModalOpen(true)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-sm"
                  >
                    <BookOpen size={14} />
                    {selectedWb.lectura_teorica?.texto_estonio ? 'Lectura Teórica' : '+ Lectura'}
                  </button>
                  <button
                    onClick={() => setIsAudioOralModalOpen(true)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-[#0072CE] hover:from-indigo-700 hover:to-[#005ba3] text-white text-xs font-bold transition-all shadow-sm"
                  >
                    <Headphones size={14} />
                    {selectedWb.modulo_oral_audio?.ejemplos?.length ? 'Escucha y Habla' : '+ Escucha y Habla'}
                  </button>
                  <button
                    onClick={() => {
                      setSecToEdit(null);
                      setIsSecModalOpen(true);
                    }}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-sm"
                  >
                    <Plus size={14} />
                    Nueva Sección
                  </button>
                </div>
              </div>

              {/* BLOQUE VISUAL DE LECTURA TEÓRICA GRAMATICAL */}
              <div className="p-6 bg-gradient-to-br from-amber-50/50 via-white to-slate-50 rounded-3xl border border-amber-200/70 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-amber-200/50 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-[#002848] text-[#38BDF8] flex items-center justify-center font-bold">
                      <BookOpen size={16} />
                    </span>
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase text-amber-800 tracking-wider">
                        Lectura e Interpretación Gramatical
                      </span>
                      <h3 className="text-base font-bold text-[#002848]">
                        {selectedWb.lectura_teorica?.titulo_lectura || 'Sin lectura configurada'}
                      </h3>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsReadingModalOpen(true)}
                    className="text-xs font-bold text-[#0072CE] hover:underline flex items-center gap-1"
                  >
                    <Edit3 size={13} />
                    <span>{selectedWb.lectura_teorica?.texto_estonio ? 'Gestionar Texto y Notas' : 'Crear Texto'}</span>
                  </button>
                </div>

                {selectedWb.lectura_teorica?.texto_estonio ? (
                  <div className="space-y-3">
                    <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                      <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Texto en Estonio:</span>
                      <p className="text-xs text-slate-800 font-serif leading-relaxed line-clamp-3">
                        {selectedWb.lectura_teorica.texto_estonio}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                      <span>{selectedWb.lectura_teorica.notas_gramaticales?.length || 0} notas gramaticales anotadas</span>
                      <span className="text-emerald-700 font-bold">✓ Activa para los estudiantes</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 text-center border border-dashed border-amber-300 rounded-2xl text-xs text-amber-900/70 space-y-2">
                    <p>Este cuaderno aún no tiene un texto de lectura gramatical.</p>
                    <button
                      onClick={() => setIsReadingModalOpen(true)}
                      className="px-4 py-1.5 rounded-full bg-[#002848] text-white text-xs font-bold hover:bg-[#0072CE] transition-colors"
                    >
                      + Redactar Lectura y Añadir Casos
                    </button>
                  </div>
                )}
              </div>

              {/* BLOQUE VISUAL DE ESCUCHA Y HABLA ORAL */}
              <div className="p-6 bg-gradient-to-br from-indigo-50/60 via-white to-blue-50/40 rounded-3xl border border-indigo-200/70 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-indigo-200/50 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-indigo-900 text-indigo-200 flex items-center justify-center font-bold">
                      <Headphones size={16} />
                    </span>
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase text-indigo-800 tracking-wider">
                        Entrenamiento Fonético e Interactivo
                      </span>
                      <h3 className="text-base font-bold text-[#002848]">
                        {selectedWb.modulo_oral_audio?.titulo || 'Módulo de Escucha y Habla'}
                      </h3>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsAudioOralModalOpen(true)}
                    className="text-xs font-bold text-indigo-700 hover:underline flex items-center gap-1"
                  >
                    <Edit3 size={13} />
                    <span>{selectedWb.modulo_oral_audio?.ejemplos?.length ? 'Gestionar Frases y Retos' : 'Configurar Módulo'}</span>
                  </button>
                </div>

                {selectedWb.modulo_oral_audio?.ejemplos?.length > 0 ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedWb.modulo_oral_audio.ejemplos.slice(0, 4).map((ej, eIdx) => (
                        <div key={eIdx} className="p-3 rounded-xl bg-white border border-slate-200 text-xs space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-serif font-bold text-[#002244] line-clamp-1">
                              {ej.frase_estonio}
                            </span>
                            <span className="text-[10px] font-mono text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded font-bold">
                              {ej.caso_o_enfoque || 'Audio'}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 italic line-clamp-1">{ej.traduccion_espanol}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500 font-mono pt-1">
                      <span>{selectedWb.modulo_oral_audio.ejemplos.length} frases modelo de escucha y reconocimiento de voz</span>
                      <span className="text-emerald-700 font-bold">✓ Activo en vista de usuario</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 text-center border border-dashed border-indigo-300 rounded-2xl text-xs text-indigo-900/70 space-y-2">
                    <p>Este cuaderno aún no tiene frases modelo para escucha fonética y práctica con micrófono.</p>
                    <button
                      onClick={() => setIsAudioOralModalOpen(true)}
                      className="px-4 py-1.5 rounded-full bg-indigo-900 text-white text-xs font-bold hover:bg-indigo-800 transition-colors"
                    >
                      + Configurar Frases de Escucha y Habla
                    </button>
                  </div>
                )}
              </div>

              {/* Secciones y sus Ejercicios */}
              <div className="space-y-6">
                {(selectedWb.secciones || []).length === 0 ? (
                  <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-slate-300 text-slate-400 text-xs">
                    No hay secciones creadas en este cuaderno. Añade la primera sección.
                  </div>
                ) : (
                  selectedWb.secciones.map((sec, secIdx) => (
                    <div key={sec.id} className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-sm">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-lg bg-[#0072CE] text-white font-mono text-xs font-bold flex items-center justify-center">
                            {secIdx + 1}
                          </span>
                          <div>
                            <h4 className="font-bold text-sm text-[#002244]">{sec.titulo}</h4>
                            <p className="text-[11px] text-slate-500">{sec.instrucciones}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setTargetSecId(sec.id);
                              setExToEdit(null);
                              setIsExModalOpen(true);
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 text-[#0072CE] hover:bg-blue-100 text-xs font-bold transition-colors"
                          >
                            <Plus size={13} />
                            Ejercicio
                          </button>
                          <button
                            onClick={() => {
                              setSecToEdit(sec);
                              setIsSecModalOpen(true);
                            }}
                            className="p-1.5 text-slate-400 hover:text-slate-700"
                            title="Editar sección"
                          >
                            <Edit3 size={15} />
                          </button>
                          <button
                            onClick={() => handleDeleteSection(sec.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600"
                            title="Eliminar sección"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>

                      {/* Lista de Ejercicios de esta Sección */}
                      <div className="space-y-3">
                        {(sec.ejercicios || []).length === 0 ? (
                          <p className="text-xs text-slate-400 italic py-2">
                            No hay ejercicios en esta sección todavía.
                          </p>
                        ) : (
                          sec.ejercicios.map((ex, exIdx) => (
                            <div key={ex.id} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-2">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-mono text-[10px] uppercase font-bold text-slate-400">
                                      #{secIdx + 1}.{exIdx + 1} • {ex.tipo}
                                    </span>
                                    <span className="font-mono text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full font-bold">
                                      +{ex.puntos_xp || 10} XP
                                    </span>
                                  </div>
                                  <p className="text-xs font-bold text-slate-800">{ex.instruccion}</p>
                                </div>

                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={() => {
                                      setTargetSecId(sec.id);
                                      setExToEdit(ex);
                                      setIsExModalOpen(true);
                                    }}
                                    className="p-1 text-slate-400 hover:text-[#0072CE]"
                                    title="Editar ejercicio"
                                  >
                                    <Edit3 size={14} />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteExercise(ex.id)}
                                    className="p-1 text-slate-400 hover:text-rose-600"
                                    title="Eliminar ejercicio"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1 border-t border-slate-100">
                                <div className="text-slate-600">
                                  <strong>Respuesta correcta:</strong> <span className="font-mono text-emerald-700 font-bold">{ex.respuesta_correcta}</span>
                                </div>
                                {ex.pista && (
                                  <div className="text-slate-500 truncate">
                                    <strong>Pista:</strong> {ex.pista}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            <div className="py-24 text-center text-slate-400 text-xs bg-white rounded-3xl border border-slate-200">
              Selecciona o crea un cuaderno para comenzar a editar.
            </div>
          )}
        </div>
      </div>

      {/* ── MODAL: Crear/Editar Cuaderno ── */}
      {isWbModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-xs border border-slate-200/80 border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-[#002244]">
                {wbToEdit ? 'Editar Cuaderno' : 'Nuevo Cuaderno de Gramática'}
              </h3>
              <button onClick={() => setIsWbModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveWorkbook} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Título del Cuaderno</label>
                <input
                  name="titulo"
                  defaultValue={wbToEdit?.titulo || ''}
                  required
                  placeholder="Ej. Cuaderno: Casos Locales Interiores"
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Subtítulo Pedagógico</label>
                <input
                  name="subtitulo"
                  defaultValue={wbToEdit?.subtitulo || ''}
                  placeholder="Ej. Inesivo (-s), Elativo (-st) e Ilativo (-sse)"
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Slug único</label>
                  <input
                    name="slug"
                    defaultValue={wbToEdit?.slug || ''}
                    placeholder="casos-locales-a1"
                    className="w-full px-3 py-2 border rounded-xl font-mono outline-none focus:border-[#0072CE]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nivel MCER</label>
                  <select
                    name="nivel"
                    defaultValue={wbToEdit?.nivel || 'A1'}
                    className="w-full px-3 py-2 border rounded-xl bg-white outline-none focus:border-[#0072CE]"
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                    <option value="C1">C1</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Categoría</label>
                  <select
                    name="categoria"
                    defaultValue={wbToEdit?.categoria || 'casos'}
                    className="w-full px-3 py-2 border rounded-xl bg-white outline-none focus:border-[#0072CE]"
                  >
                    <option value="casos">Casos</option>
                    <option value="verbos">Verbos</option>
                    <option value="pronombres">Pronombres</option>
                    <option value="objeto">Objeto</option>
                    <option value="sintaxis">Sintaxis</option>
                    <option value="vocabulario_it">Estonio IT</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Descripción</label>
                <textarea
                  name="descripcion"
                  defaultValue={wbToEdit?.descripcion || ''}
                  rows={3}
                  required
                  placeholder="Describe brevemente el objetivo y las habilidades que desarrollará el estudiante..."
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Tiempo estimado (min)</label>
                  <input
                    type="number"
                    name="tiempo_estimado_min"
                    defaultValue={wbToEdit?.tiempo_estimado || wbToEdit?.tiempo_estimado_min || 25}
                    className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Orden de presentación</label>
                  <input
                    type="number"
                    name="orden"
                    defaultValue={wbToEdit?.orden || 0}
                    className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsWbModalOpen(false)}
                  className="px-4 py-2 border rounded-xl text-slate-600 font-bold hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0072CE] text-white rounded-xl font-bold hover:bg-[#005bb5]"
                >
                  Guardar Cuaderno
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* ── MODAL: Crear/Editar Lectura Teórica Gramatical ── */}
      {isReadingModalOpen && selectedWb && (
        <AdminReadingTheoryModal
          workbook={selectedWb}
          onClose={() => setIsReadingModalOpen(false)}
          onSave={handleSaveReading}
        />
      )}

      {/* ── MODAL: Crear/Editar Módulo de Escucha y Habla Interactiva ── */}
      {isAudioOralModalOpen && selectedWb && (
        <AdminAudioOralModal
          isOpen={isAudioOralModalOpen}
          workbook={selectedWb}
          onClose={() => setIsAudioOralModalOpen(false)}
          onSave={handleSaveAudioOral}
        />
      )}

      {/* ── MODAL: Crear/Editar Sección ── */}
      {isSecModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xs border border-slate-200/80 border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-[#002244]">
                {secToEdit ? 'Editar Sección' : 'Nueva Sección'}
              </h3>
              <button onClick={() => setIsSecModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveSection} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Título de la Sección</label>
                <input
                  name="titulo"
                  defaultValue={secToEdit?.titulo || ''}
                  required
                  placeholder="Ej. Parte 1: Ubicación dentro de un lugar (Inesivo -s)"
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Instrucciones</label>
                <textarea
                  name="instrucciones"
                  defaultValue={secToEdit?.instrucciones || ''}
                  rows={2}
                  required
                  placeholder="Añade la terminación adecuada a la palabra entre paréntesis..."
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Orden</label>
                <input
                  type="number"
                  name="orden"
                  defaultValue={secToEdit?.orden || 0}
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsSecModalOpen(false)}
                  className="px-4 py-2 border rounded-xl text-slate-600 font-bold hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0072CE] text-white rounded-xl font-bold hover:bg-[#005bb5]"
                >
                  Guardar Sección
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* ── MODAL: Crear/Editar Ejercicio ── */}
      {isExModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-xs border border-slate-200/80 border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-[#002244]">
                {exToEdit ? 'Editar Ejercicio' : 'Nuevo Ejercicio de Práctica'}
              </h3>
              <button onClick={() => setIsExModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveExercise} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Tipo de Ejercicio</label>
                  <select
                    name="tipo"
                    defaultValue={exToEdit?.tipo || 'completar'}
                    className="w-full px-3 py-2 border rounded-xl bg-white outline-none focus:border-[#0072CE]"
                  >
                    <option value="completar">Rellenar espacio (completar)</option>
                    <option value="declinar">Declinar palabra</option>
                    <option value="corregir">Corregir frase</option>
                    <option value="traducir">Traducir frase</option>
                    <option value="opcion_multiple">Opción múltiple</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Puntos XP</label>
                  <input
                    type="number"
                    name="puntos_xp"
                    defaultValue={exToEdit?.puntos_xp || 10}
                    className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Enunciado / Instrucción</label>
                <input
                  name="instruccion"
                  defaultValue={exToEdit?.instruccion || ''}
                  required
                  placeholder="Ej. Ma elan ja töötan ________ (Tallinn)."
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Palabra Base (entre paréntesis)</label>
                  <input
                    name="palabra_base"
                    defaultValue={exToEdit?.palabra_base || ''}
                    placeholder="Ej. Tallinn, maja, kott"
                    className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Respuesta Correcta</label>
                  <input
                    name="respuesta_correcta"
                    defaultValue={exToEdit?.respuesta_correcta || ''}
                    required
                    placeholder="Ej. Tallinnas"
                    className="w-full px-3 py-2 border rounded-xl font-mono text-emerald-700 font-bold outline-none focus:border-[#0072CE]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Respuestas Aceptables adicionales (separadas por coma)
                </label>
                <input
                  name="respuestas_aceptables"
                  defaultValue={
                    Array.isArray(exToEdit?.respuestas_aceptables)
                      ? exToEdit.respuestas_aceptables.join(', ')
                      : (exToEdit?.respuestas_aceptables || '')
                  }
                  placeholder="Ej. Tallinnas, Tallinna"
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Opciones (una por línea, si es Opción Múltiple)
                </label>
                <textarea
                  name="opciones_custom"
                  defaultValue={(exToEdit?.opciones || []).join('\n')}
                  rows={3}
                  placeholder="Opción 1&#10;Opción 2&#10;Opción 3"
                  className="w-full px-3 py-2 border rounded-xl font-mono outline-none focus:border-[#0072CE]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Pista Pedagógica</label>
                <input
                  name="pista"
                  defaultValue={exToEdit?.pista || ''}
                  placeholder="Ej. Añade la vocal temática -a antes de la terminación -s..."
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Explicación de la Solución</label>
                <textarea
                  name="explicacion"
                  defaultValue={exToEdit?.explicacion || ''}
                  rows={2}
                  placeholder="Explica la regla morfológica o sintáctica aplicada..."
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsExModalOpen(false)}
                  className="px-4 py-2 border rounded-xl text-slate-600 font-bold hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0072CE] text-white rounded-xl font-bold hover:bg-[#005bb5]"
                >
                  Guardar Ejercicio
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminCuadernos;
