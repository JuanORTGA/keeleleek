import React, { useState } from 'react';
import {
  Code, Plus, Trash2, Save, Users,
  BookOpen, Layers, Volume2, Search, ArrowRight,
  Star, Image as ImageIcon, CheckCircle2, ChevronRight
} from 'lucide-react';
import { IT_COURSES_CATALOGO } from '../../data/itCoursesData';

export const AdminItEstonio = () => {
  // Cargar cursos desde localStorage o catálogo inicial
  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem('keeleleek_admin_it_courses');
      if (saved) return JSON.parse(saved);
    } catch { }
    return IT_COURSES_CATALOGO;
  });

  const [selectedCourse, setSelectedCourse] = useState(courses[0] || null);
  const [activeTab, setActiveTab] = useState('general'); // 'general' | 'lecciones' | 'dialogo' | 'vocabulario'
  const [notification, setNotification] = useState(null);

  // Formularios rápidos
  const [newLeccion, setNewLeccion] = useState({ titulo: '', descripcion: '', puntosClaveText: '' });
  const [newLinea, setNewLinea] = useState({ personajeId: '', etapa: '', estonio: '', espanol: '', audioPista: '' });
  const [newTerm, setNewTerm] = useState({ estonio: '', espanol: '', cat: 'Desarrollo' });

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const saveToStorage = (updatedList) => {
    setCourses(updatedList);
    try {
      localStorage.setItem('keeleleek_admin_it_courses', JSON.stringify(updatedList));
      showNotification('¡Cambios guardados con éxito!');
    } catch {
      showNotification('Error al guardar en almacenamiento local');
    }
  };

  // Guardar cambios generales (imagen de fondo, título, etc.)
  const handleUpdateGeneral = (field, value) => {
    const updated = {
      ...selectedCourse,
      [field]: value
    };
    const newList = courses.map(c => c.id === selectedCourse.id ? updated : c);
    saveToStorage(newList);
    setSelectedCourse(updated);
  };

  // Agregar nueva lección
  const handleAddLeccion = () => {
    if (!newLeccion.titulo) {
      alert('Por favor introduce el título de la lección');
      return;
    }
    const puntos = newLeccion.puntosClaveText
      ? newLeccion.puntosClaveText.split('\n').filter(Boolean)
      : ['Estructura técnica'];

    const leccObj = {
      id: `lec-${Date.now()}`,
      titulo: newLeccion.titulo,
      descripcion: newLeccion.descripcion,
      puntosClave: puntos
    };

    const updated = {
      ...selectedCourse,
      lecciones: [...(selectedCourse.lecciones || []), leccObj]
    };
    const newList = courses.map(c => c.id === selectedCourse.id ? updated : c);
    saveToStorage(newList);
    setSelectedCourse(updated);
    setNewLeccion({ titulo: '', descripcion: '', puntosClaveText: '' });
  };

  const handleDeleteLeccion = (lecId) => {
    const updated = {
      ...selectedCourse,
      lecciones: (selectedCourse.lecciones || []).filter(l => l.id !== lecId)
    };
    const newList = courses.map(c => c.id === selectedCourse.id ? updated : c);
    saveToStorage(newList);
    setSelectedCourse(updated);
  };

  // Agregar línea de diálogo
  const handleAddLinea = () => {
    if (!newLinea.estonio || !newLinea.espanol) {
      alert('Introduce el texto en estonio y español');
      return;
    }
    const lineaObj = {
      id: Date.now(),
      personajeId: newLinea.personajeId || selectedCourse.personajes?.[0]?.id || 'kaspar',
      etapa: newLinea.etapa || 'Reunión Técnica',
      estonio: newLinea.estonio,
      espanol: newLinea.espanol,
      audioPista: newLinea.audioPista || ''
    };

    const updated = {
      ...selectedCourse,
      dialogo: [...(selectedCourse.dialogo || []), lineaObj]
    };
    const newList = courses.map(c => c.id === selectedCourse.id ? updated : c);
    saveToStorage(newList);
    setSelectedCourse(updated);
    setNewLinea({ personajeId: selectedCourse.personajes?.[0]?.id || '', etapa: '', estonio: '', espanol: '', audioPista: '' });
  };

  const handleDeleteLinea = (lineaId) => {
    const updated = {
      ...selectedCourse,
      dialogo: (selectedCourse.dialogo || []).filter(d => d.id !== lineaId)
    };
    const newList = courses.map(c => c.id === selectedCourse.id ? updated : c);
    saveToStorage(newList);
    setSelectedCourse(updated);
  };

  // Agregar término técnico
  const handleAddTerm = () => {
    if (!newTerm.estonio || !newTerm.espanol) {
      alert('Introduce el término en estonio y español');
      return;
    }
    const updated = {
      ...selectedCourse,
      vocabulario: [...(selectedCourse.vocabulario || []), { ...newTerm }]
    };
    const newList = courses.map(c => c.id === selectedCourse.id ? updated : c);
    saveToStorage(newList);
    setSelectedCourse(updated);
    setNewTerm({ estonio: '', espanol: '', cat: 'Desarrollo' });
  };

  const handleDeleteTerm = (index) => {
    const updated = {
      ...selectedCourse,
      vocabulario: (selectedCourse.vocabulario || []).filter((_, idx) => idx !== index)
    };
    const newList = courses.map(c => c.id === selectedCourse.id ? updated : c);
    saveToStorage(newList);
    setSelectedCourse(updated);
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 text-left font-sans">
      {/* Header Estilo Pinterest Board */}
      <div className="bg-white border border-[#E5E5E5] rounded-[32px] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0072CE]/10 text-[#0072CE] text-xs font-bold uppercase tracking-wider mb-2">
            <Code size={14} />
            <span>Módulo Técnico • Tech & Startups de Estonia</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Gestor de Cursos y Módulos Tech
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Configura imágenes de fondo, lecciones curriculares, simulaciones de dailies/retros y glosario técnico de ingeniería.
          </p>
        </div>

        {notification && (
          <div className="bg-[#111111] text-white text-xs px-5 py-2.5 rounded-full flex items-center gap-2 font-bold shadow-2xs border border-slate-200/70">
            <CheckCircle2 size={16} className="text-[#0072CE]" />
            <span>{notification}</span>
          </div>
        )}
      </div>

      {/* Control Global: Imagen de Fondo para la Cabecera Principal */}
      <div className="bg-white rounded-[28px] border border-[#E5E5E5] p-6 shadow-xs space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">Imagen de Portada de la Cabecera (Banner Principal)</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Personaliza el fondo superior del módulo en la vista del estudiante. Pega cualquier URL de imagen de alta calidad.
            </p>
          </div>
          {localStorage.getItem('keeleleek_it_header_bg') && (
            <button
              onClick={() => {
                localStorage.removeItem('keeleleek_it_header_bg');
                showNotification('Fondo de cabecera restablecido');
              }}
              className="text-xs text-red-600 hover:text-red-700 font-bold cursor-pointer"
            >
              Restablecer
            </button>
          )}
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            defaultValue={localStorage.getItem('keeleleek_it_header_bg') || ''}
            onBlur={(e) => {
              if (e.target.value.trim()) {
                localStorage.setItem('keeleleek_it_header_bg', e.target.value.trim());
                showNotification('¡Imagen de fondo de cabecera guardada!');
              } else {
                localStorage.removeItem('keeleleek_it_header_bg');
              }
            }}
            placeholder="Pega la URL de la imagen de fondo (ej: https://images.unsplash.com/...)"
            className="flex-1 px-4 py-2.5 rounded-full border border-[#E5E5E5] text-xs bg-[#F9F9F9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0072CE]"
          />
        </div>
      </div>

      {/* Grid: Selector de Cursos (Columna Izq) + Editor (Columna Der) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Selector de Cursos */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs space-y-2">
            <span className="font-mono text-[10px] uppercase font-bold text-slate-400 block px-1">
              CURSOS ESPECIALIZADOS ({courses.length})
            </span>
            <div className="space-y-1.5 max-h-[620px] overflow-y-auto pr-1">
              {courses.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCourse(c)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${selectedCourse?.id === c.id
                      ? 'bg-[#E3F5F7] border-[#0072CE] text-[#002848] shadow-xs'
                      : 'bg-white border-slate-100 hover:border-slate-200 text-slate-700'
                    }`}
                >
                  <div className="space-y-0.5 truncate">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#0EA5E9] block truncate">
                      {c.categoria} • {c.nivel}
                    </span>
                    <h4 className="text-xs font-bold truncate">{c.titulo}</h4>
                    <p className="text-[10px] text-slate-400 truncate">{c.titulo_estonio}</p>
                  </div>
                  <ChevronRight size={14} className="text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Editor Detallado del Curso */}
        {selectedCourse && (
          <div className="lg:col-span-8 space-y-5">
            {/* Barra de pestañas del editor */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-full w-fit">
              <button
                onClick={() => setActiveTab('general')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${activeTab === 'general' ? 'bg-[#002848] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                Información e Imagen
              </button>
              <button
                onClick={() => setActiveTab('lecciones')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${activeTab === 'lecciones' ? 'bg-[#002848] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                Lecciones ({selectedCourse.lecciones?.length || 0})
              </button>
              <button
                onClick={() => setActiveTab('dialogo')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${activeTab === 'dialogo' ? 'bg-[#002848] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                Diálogo ({selectedCourse.dialogo?.length || 0})
              </button>
              <button
                onClick={() => setActiveTab('vocabulario')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${activeTab === 'vocabulario' ? 'bg-[#002848] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                Glosario ({selectedCourse.vocabulario?.length || 0})
              </button>
            </div>

            {/* PESTAÑA: INFORMACIÓN GENERAL E IMAGEN */}
            {activeTab === 'general' && (
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-2xs space-y-5">
                <h3 className="text-base font-bold text-[#002848] border-b pb-3">
                  Ajustes Generales e Imagen de Fondo
                </h3>

                {/* Vista previa de la imagen */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">
                    URL de la Imagen de Cabecera (o fondo)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={selectedCourse.imagenUrl || ''}
                      onChange={(e) => handleUpdateGeneral('imagenUrl', e.target.value)}
                      placeholder="https://images.unsplash.com/... o /images/it/standup.jpg"
                      className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-mono focus:outline-none focus:border-[#0072CE]"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Pega cualquier URL de imagen de alta resolución (Unsplash, Pexels o ruta local en /images/).
                  </p>

                  {/* Preview container */}
                  <div className="w-full h-44 rounded-xl border border-slate-200 overflow-hidden relative bg-slate-100 flex items-center justify-center">
                    {selectedCourse.imagenUrl ? (
                      <img
                        src={selectedCourse.imagenUrl}
                        alt={selectedCourse.titulo}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="flex flex-col items-center text-slate-400">
                        <ImageIcon size={24} className="mb-1" />
                        <span className="text-xs font-mono">Sin imagen asignada (mostrando marco por defecto)</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Título en Español</label>
                    <input
                      type="text"
                      value={selectedCourse.titulo || ''}
                      onChange={(e) => handleUpdateGeneral('titulo', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Título en Estonio</label>
                    <input
                      type="text"
                      value={selectedCourse.titulo_estonio || ''}
                      onChange={(e) => handleUpdateGeneral('titulo_estonio', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Categoría Técnica</label>
                    <input
                      type="text"
                      value={selectedCourse.categoria || ''}
                      onChange={(e) => handleUpdateGeneral('categoria', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 block">Nivel (Principiante / Intermedio / Avanzado)</label>
                    <input
                      type="text"
                      value={selectedCourse.nivel || ''}
                      onChange={(e) => handleUpdateGeneral('nivel', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Descripción del Curso</label>
                  <textarea
                    rows={3}
                    value={selectedCourse.descripcion || ''}
                    onChange={(e) => handleUpdateGeneral('descripcion', e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>
            )}

            {/* PESTAÑA: LECCIONES */}
            {activeTab === 'lecciones' && (
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-2xs space-y-5">
                <h3 className="text-base font-bold text-[#002848] border-b pb-3">
                  Plan Curricular de Lecciones ({selectedCourse.lecciones?.length || 0})
                </h3>

                {/* Formulario para añadir lección */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500">AÑADIR NUEVA LECCIÓN:</span>
                  <input
                    type="text"
                    placeholder="Título (ej: 5. Despliegues Canarios y Blue-Green)"
                    value={newLeccion.titulo}
                    onChange={(e) => setNewLeccion({ ...newLeccion, titulo: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Descripción pedagógica"
                    value={newLeccion.descripcion}
                    onChange={(e) => setNewLeccion({ ...newLeccion, descripcion: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                  />
                  <textarea
                    rows={2}
                    placeholder="Puntos clave (uno por línea)"
                    value={newLeccion.puntosClaveText}
                    onChange={(e) => setNewLeccion({ ...newLeccion, puntosClaveText: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-mono"
                  />
                  <button
                    onClick={handleAddLeccion}
                    className="px-4 py-2 rounded-lg bg-[#002848] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Añadir Lección</span>
                  </button>
                </div>

                {/* Lista de lecciones */}
                <div className="space-y-3">
                  {(selectedCourse.lecciones || []).map((lec) => (
                    <div key={lec.id} className="p-4 rounded-xl border border-slate-200 flex items-start justify-between gap-3 bg-white">
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-[#002848]">{lec.titulo}</h4>
                        <p className="text-xs text-slate-500">{lec.descripcion}</p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {lec.puntosClave?.map((pt, idx) => (
                            <span key={idx} className="text-[10px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                              {pt}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteLeccion(lec.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                        title="Eliminar lección"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PESTAÑA: DIÁLOGO */}
            {activeTab === 'dialogo' && (
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-2xs space-y-5">
                <h3 className="text-base font-bold text-[#002848] border-b pb-3">
                  Intervenciones de Diálogo de Equipo ({selectedCourse.dialogo?.length || 0})
                </h3>

                {/* Formulario para añadir línea */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500">AÑADIR INTERVENCIÓN DE DIÁLOGO:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={newLinea.personajeId}
                      onChange={(e) => setNewLinea({ ...newLinea, personajeId: e.target.value })}
                      className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                    >
                      <option value="">Seleccionar Personaje...</option>
                      {(selectedCourse.personajes || []).map(p => (
                        <option key={p.id} value={p.id}>{p.avatar} {p.nombre} ({p.rol})</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Etapa (ej: Solicitud de PR / Bloqueo)"
                      value={newLinea.etapa}
                      onChange={(e) => setNewLinea({ ...newLinea, etapa: e.target.value })}
                      className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Frase en Estonio (ej: Kas sa saad vaadata minu koodi?)"
                    value={newLinea.estonio}
                    onChange={(e) => setNewLinea({ ...newLinea, estonio: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Traducción en Español"
                    value={newLinea.espanol}
                    onChange={(e) => setNewLinea({ ...newLinea, espanol: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Pista técnica (opcional)"
                    value={newLinea.audioPista}
                    onChange={(e) => setNewLinea({ ...newLinea, audioPista: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                  />
                  <button
                    onClick={handleAddLinea}
                    className="px-4 py-2 rounded-lg bg-[#002848] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Añadir Línea de Diálogo</span>
                  </button>
                </div>

                {/* Lista de intervenciones */}
                <div className="space-y-3">
                  {(selectedCourse.dialogo || []).map((linea) => {
                    const personaje = (selectedCourse.personajes || []).find(p => p.id === linea.personajeId);
                    return (
                      <div key={linea.id} className="p-3.5 rounded-xl border border-slate-200 flex items-start justify-between gap-3 bg-white">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center font-mono text-[10px] font-bold">
                              {(personaje?.nombre || 'C')[0]}
                            </span>
                            <span className="text-xs font-bold text-slate-800">{personaje?.nombre || 'Colega'}</span>
                            <span className="text-[10px] font-mono text-slate-400">• {linea.etapa}</span>
                          </div>
                          <p className="text-xs font-bold text-[#002848] pt-1">{linea.estonio}</p>
                          <p className="text-xs text-slate-500">{linea.espanol}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteLinea(linea.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* PESTAÑA: GLOSARIO */}
            {activeTab === 'vocabulario' && (
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-2xs space-y-5">
                <h3 className="text-base font-bold text-[#002848] border-b pb-3">
                  Términos de Glosario Técnico ({selectedCourse.vocabulario?.length || 0})
                </h3>

                {/* Formulario para añadir término */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <span className="text-[10px] font-mono font-bold uppercase text-slate-500">AÑADIR TÉRMINO AL GLOSARIO:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      placeholder="Término en Estonio"
                      value={newTerm.estonio}
                      onChange={(e) => setNewTerm({ ...newTerm, estonio: e.target.value })}
                      className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Traducción en Español"
                      value={newTerm.espanol}
                      onChange={(e) => setNewTerm({ ...newTerm, espanol: e.target.value })}
                      className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Categoría (Desarrollo, DevOps, etc.)"
                      value={newTerm.cat}
                      onChange={(e) => setNewTerm({ ...newTerm, cat: e.target.value })}
                      className="px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>
                  <button
                    onClick={handleAddTerm}
                    className="px-4 py-2 rounded-lg bg-[#002848] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Añadir Término Técnico</span>
                  </button>
                </div>

                {/* Lista de términos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(selectedCourse.vocabulario || []).map((v, vIdx) => (
                    <div key={vIdx} className="p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-3 bg-white">
                      <div>
                        <span className="text-[9px] font-mono text-slate-400 font-bold uppercase block">{v.cat}</span>
                        <h4 className="text-xs font-bold text-[#002848]">{v.estonio}</h4>
                        <p className="text-[11px] text-slate-500">{v.espanol}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteTerm(vIdx)}
                        className="p-1 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminItEstonio;
