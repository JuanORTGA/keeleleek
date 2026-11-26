import React, { useState } from 'react';
import {
  Building2, Plus, Edit2, Trash2, Save, Users,
  MessageSquare, BookOpen, Volume2, Search, ArrowRight,
  CheckCircle2, AlertCircle, X, ChevronRight
} from 'lucide-react';
import { SITUACIONES_CATALOGO } from '../../data/situacionesData';

export const AdminSituaciones = () => {
  // Cargar situaciones desde localStorage o catálogo inicial
  const [situaciones, setSituaciones] = useState(() => {
    try {
      const saved = localStorage.getItem('keeleleek_admin_situaciones');
      if (saved) return JSON.parse(saved);
    } catch { }
    return SITUACIONES_CATALOGO;
  });

  const [selectedSit, setSelectedSit] = useState(situaciones[0] || null);
  const [activeTab, setActiveTab] = useState('personajes'); // 'personajes' | 'dialogo' | 'vocabulario'
  const [searchWord, setSearchWord] = useState('');
  const [notification, setNotification] = useState(null);

  // Estados de formularios rápidos para añadir
  const [newPersonaje, setNewPersonaje] = useState({ id: '', nombre: '', rol: '', avatar: 'ET', descripcion: '' });
  const [newLinea, setNewLinea] = useState({ personajeId: '', etapa: '', estonio: '', espanol: '', audioPista: '' });
  const [newPalabra, setNewPalabra] = useState({ estonio: '', espanol: '', cat: 'General', fonetica: '' });

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const saveToStorage = (updatedList) => {
    setSituaciones(updatedList);
    try {
      localStorage.setItem('keeleleek_admin_situaciones', JSON.stringify(updatedList));
      showNotification('¡Cambios guardados con éxito!');
    } catch {
      showNotification('Error al guardar en almacenamiento local');
    }
  };

  // ── GESTIÓN DE PERSONAJES ──
  const handleAddPersonaje = () => {
    if (!newPersonaje.nombre || !newPersonaje.rol) {
      alert('Por favor indica nombre y rol del personaje');
      return;
    }
    const charId = newPersonaje.id || newPersonaje.nombre.toLowerCase().replace(/\s+/g, '_');
    const updated = {
      ...selectedSit,
      personajes: [...(selectedSit.personajes || []), { ...newPersonaje, id: charId }]
    };
    const newList = situaciones.map(s => s.id === selectedSit.id ? updated : s);
    saveToStorage(newList);
    setSelectedSit(updated);
    setNewPersonaje({ id: '', nombre: '', rol: '', avatar: 'ET', descripcion: '' });
  };

  const handleDeletePersonaje = (charId) => {
    if (!confirm('¿Eliminar este personaje?')) return;
    const updated = {
      ...selectedSit,
      personajes: (selectedSit.personajes || []).filter(p => p.id !== charId)
    };
    const newList = situaciones.map(s => s.id === selectedSit.id ? updated : s);
    saveToStorage(newList);
    setSelectedSit(updated);
  };

  // ── GESTIÓN DE LÍNEAS DE DIÁLOGO ──
  const handleAddLinea = () => {
    if (!newLinea.estonio || !newLinea.espanol) {
      alert('Por favor indica la frase en estonio y español');
      return;
    }
    const newId = (selectedSit.dialogo?.length || 0) + 1;
    const updated = {
      ...selectedSit,
      dialogo: [...(selectedSit.dialogo || []), { ...newLinea, id: newId }]
    };
    const newList = situaciones.map(s => s.id === selectedSit.id ? updated : s);
    saveToStorage(newList);
    setSelectedSit(updated);
    setNewLinea({ personajeId: selectedSit.personajes?.[0]?.id || '', etapa: '', estonio: '', espanol: '', audioPista: '' });
  };

  const handleDeleteLinea = (lineaId) => {
    const updated = {
      ...selectedSit,
      dialogo: (selectedSit.dialogo || []).filter(d => d.id !== lineaId)
    };
    const newList = situaciones.map(s => s.id === selectedSit.id ? updated : s);
    saveToStorage(newList);
    setSelectedSit(updated);
  };

  // ── GESTIÓN DE PALABRAS DE VOCABULARIO ──
  const handleAddPalabra = () => {
    if (!newPalabra.estonio || !newPalabra.espanol) {
      alert('Por favor indica la palabra en estonio y español');
      return;
    }
    const updated = {
      ...selectedSit,
      vocabularioTematico: [newPalabra, ...(selectedSit.vocabularioTematico || [])]
    };
    const newList = situaciones.map(s => s.id === selectedSit.id ? updated : s);
    saveToStorage(newList);
    setSelectedSit(updated);
    setNewPalabra({ estonio: '', espanol: '', cat: newPalabra.cat || 'General', fonetica: '' });
  };

  const handleDeletePalabra = (wordEstonio) => {
    const updated = {
      ...selectedSit,
      vocabularioTematico: (selectedSit.vocabularioTematico || []).filter(w => w.estonio !== wordEstonio)
    };
    const newList = situaciones.map(s => s.id === selectedSit.id ? updated : s);
    saveToStorage(newList);
    setSelectedSit(updated);
  };

  // Filtro de vocabulario para búsqueda en admin
  const filteredWords = (selectedSit?.vocabularioTematico || []).filter(w =>
    w.estonio.toLowerCase().includes(searchWord.toLowerCase()) ||
    w.espanol.toLowerCase().includes(searchWord.toLowerCase())
  );

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 font-sans text-left">
      {/* Notificación de guardado */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 bg-[#111111] text-white px-5 py-3 rounded-full shadow-xs border border-slate-200/80 flex items-center gap-2 text-xs font-bold">
          <CheckCircle2 size={16} className="text-[#0072CE]" />
          <span>{notification}</span>
        </div>
      )}

      {/* Cabecera del Panel - Pinterest Board Header */}
      <div className="bg-white border border-[#E5E5E5] rounded-[32px] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0072CE]/10 text-[#0072CE] text-xs font-bold uppercase tracking-wider mb-2">
            <MessageSquare size={14} />
            <span>Inmersión Práctica & Diálogos</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Situaciones Reales, Personajes & Diálogos
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Edita temas de la vida cotidiana en Estonia, configura personajes animados, guiones de diálogo y bancos masivos de vocabulario contextual.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 bg-[#E9E9E9] text-slate-700 rounded-full text-xs font-bold">
            {situaciones.length} Situaciones Disponibles
          </span>
        </div>
      </div>

      {/* Selector de Situación / Tarjeta en Pills de Pinterest */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {situaciones.map((sit) => (
          <button
            key={sit.id}
            onClick={() => setSelectedSit(sit)}
            className={`p-4 rounded-[22px] text-left border transition-all cursor-pointer ${selectedSit?.id === sit.id
                ? 'bg-[#111111] text-white border-[#111111] shadow-sm'
                : 'bg-white text-slate-700 border-[#E5E5E5] hover:border-slate-300 hover:shadow-xs'
              }`}
          >
            <span className="text-[10px] uppercase font-bold opacity-70 block mb-1">
              {sit.nivel} • {sit.categoria}
            </span>
            <h4 className="font-extrabold text-xs leading-snug line-clamp-1">{sit.titulo}</h4>
            <span className="text-[10px] font-bold block mt-2 opacity-80">
              {sit.vocabularioTematico?.length || 0} palabras
            </span>
          </button>
        ))}
      </div>

      {selectedSit && (
        <div className="bg-white rounded-[32px] border border-[#E5E5E5] shadow-xs p-6 sm:p-8 space-y-6">
          {/* Header de la situación activa */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#0072CE] uppercase">{selectedSit.categoria}</span>
                <span className="text-slate-300">/</span>
                <span className="text-xs font-bold text-slate-500">Nivel {selectedSit.nivel}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">{selectedSit.titulo}</h2>
              <p className="text-xs text-slate-500">{selectedSit.titulo_estonio} — {selectedSit.subtitulo}</p>
            </div>

            {/* Pestañas de edición en Pills de Pinterest */}
            <div className="flex items-center gap-1.5 p-1.5 bg-[#E9E9E9] rounded-full self-start sm:self-auto flex-wrap">
              <button
                onClick={() => setActiveTab('personajes')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === 'personajes' ? 'bg-[#111111] text-white shadow-xs' : 'text-slate-700 hover:text-slate-900'
                  }`}
              >
                <Users size={14} />
                <span>Personajes ({selectedSit.personajes?.length || 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('dialogo')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === 'dialogo' ? 'bg-[#111111] text-white shadow-xs' : 'text-slate-700 hover:text-slate-900'
                  }`}
              >
                <MessageSquare size={14} />
                <span>Diálogo ({selectedSit.dialogo?.length || 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('vocabulario')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === 'vocabulario' ? 'bg-[#111111] text-white shadow-xs' : 'text-slate-700 hover:text-slate-900'
                  }`}
              >
                <BookOpen size={14} />
                <span>Vocabulario ({selectedSit.vocabularioTematico?.length || 0})</span>
              </button>
            </div>
          </div>

          {/* ─────────────────────────────────────────────────────────────
              PESTAÑA: GESTIÓN DE PERSONAJES
              ───────────────────────────────────────────────────────────── */}
          {activeTab === 'personajes' && (
            <div className="space-y-6">
              {/* Formulario nuevo personaje */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h4 className="font-bold text-xs font-mono uppercase text-slate-700">Agregar nuevo personaje animado</h4>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <input
                    type="text"
                    placeholder="Avatar o Iniciales (ej: KA, MA, LI)"
                    value={newPersonaje.avatar}
                    onChange={(e) => setNewPersonaje({ ...newPersonaje, avatar: e.target.value })}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Nombre (ej: Kertu)"
                    value={newPersonaje.nombre}
                    onChange={(e) => setNewPersonaje({ ...newPersonaje, nombre: e.target.value })}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Rol (ej: Kassapidaja / Cajera)"
                    value={newPersonaje.rol}
                    onChange={(e) => setNewPersonaje({ ...newPersonaje, rol: e.target.value })}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                  <button
                    onClick={handleAddPersonaje}
                    className="py-2.5 px-4 rounded-xl bg-[#002848] text-white text-xs font-bold hover:bg-[#001D36] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Guardar Personaje</span>
                  </button>
                </div>
              </div>

              {/* Lista de personajes existentes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(selectedSit.personajes || []).map((p) => (
                  <div key={p.id} className="p-4 rounded-2xl border border-slate-200 bg-white shadow-2xs flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{p.avatar}</span>
                      <div className="space-y-0.5">
                        <h4 className="font-bold text-sm text-[#002848]">{p.nombre}</h4>
                        <p className="text-xs text-slate-500 font-mono">{p.rol}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeletePersonaje(p.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Eliminar personaje"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              PESTAÑA: GESTIÓN DE DIÁLOGO
              ───────────────────────────────────────────────────────────── */}
          {activeTab === 'dialogo' && (
            <div className="space-y-6">
              {/* Formulario nueva línea de diálogo */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h4 className="font-bold text-xs font-mono uppercase text-slate-700">Agregar intervención al guion</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <select
                    value={newLinea.personajeId}
                    onChange={(e) => setNewLinea({ ...newLinea, personajeId: e.target.value })}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold"
                  >
                    <option value="">Seleccionar personaje...</option>
                    {(selectedSit.personajes || []).map(p => (
                      <option key={p.id} value={p.id}>{p.avatar} {p.nombre} ({p.rol})</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Etapa / Contexto (ej: En la caja, Al pedir tíquet)"
                    value={newLinea.etapa}
                    onChange={(e) => setNewLinea({ ...newLinea, etapa: e.target.value })}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Pista / Explicación rápida"
                    value={newLinea.audioPista}
                    onChange={(e) => setNewLinea({ ...newLinea, audioPista: e.target.value })}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Frase en estonio (ej: Tere päevast! Kas teil on Partnerkaart?)"
                    value={newLinea.estonio}
                    onChange={(e) => setNewLinea({ ...newLinea, estonio: e.target.value })}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Traducción al español (ej: ¡Buenas tardes! ¿Tiene tarjeta Partnerkaart?)"
                    value={newLinea.espanol}
                    onChange={(e) => setNewLinea({ ...newLinea, espanol: e.target.value })}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                </div>
                <button
                  onClick={handleAddLinea}
                  className="py-2.5 px-5 rounded-xl bg-[#002848] text-white text-xs font-bold hover:bg-[#001D36] transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Añadir línea al diálogo</span>
                </button>
              </div>

              {/* Lista de intervenciones */}
              <div className="space-y-3">
                {(selectedSit.dialogo || []).map((linea, idx) => (
                  <div key={linea.id || idx} className="p-4 rounded-2xl border border-slate-200 bg-white shadow-2xs flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#0072CE]">#{idx + 1}</span>
                        <span className="font-mono text-xs text-slate-400">[{linea.etapa || 'Diálogo'}]</span>
                        <span className="font-bold text-xs text-slate-700">Personaje: {linea.personajeId}</span>
                      </div>
                      <p className="font-bold text-sm text-[#002848]">{linea.estonio}</p>
                      <p className="text-xs text-slate-500">{linea.espanol}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteLinea(linea.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Eliminar línea"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              PESTAÑA: GESTIÓN DE VOCABULARIO TEMÁTICO (+150 PALABRAS)
              ───────────────────────────────────────────────────────────── */}
          {activeTab === 'vocabulario' && (
            <div className="space-y-6">
              {/* Formulario nueva palabra */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h4 className="font-bold text-xs font-mono uppercase text-slate-700">Añadir palabra al banco temático</h4>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <input
                    type="text"
                    placeholder="Estonio (ej: kohuke)"
                    value={newPalabra.estonio}
                    onChange={(e) => setNewPalabra({ ...newPalabra, estonio: e.target.value })}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Español (ej: dulce de requesón)"
                    value={newPalabra.espanol}
                    onChange={(e) => setNewPalabra({ ...newPalabra, espanol: e.target.value })}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Subcategoría (ej: Lácteos & Huevos)"
                    value={newPalabra.cat}
                    onChange={(e) => setNewPalabra({ ...newPalabra, cat: e.target.value })}
                    className="p-2.5 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                  <button
                    onClick={handleAddPalabra}
                    className="py-2.5 px-4 rounded-xl bg-[#002848] text-white text-xs font-bold hover:bg-[#001D36] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Guardar Palabra</span>
                  </button>
                </div>
              </div>

              {/* Buscador de palabras en admin */}
              <div className="flex items-center justify-between gap-4">
                <div className="relative max-w-sm flex-1">
                  <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Buscar en el catálogo..."
                    value={searchWord}
                    onChange={(e) => setSearchWord(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <span className="font-mono text-xs text-slate-500 font-bold">
                  {filteredWords.length} palabras encontradas
                </span>
              </div>

              {/* Tabla de palabras */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredWords.map((word, wIdx) => (
                  <div key={wIdx} className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-2 shadow-2xs">
                    <div>
                      <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">{word.cat}</span>
                      <h5 className="font-bold text-xs text-[#002848]">{word.estonio}</h5>
                      <p className="text-[11px] text-slate-500">{word.espanol}</p>
                    </div>
                    <button
                      onClick={() => handleDeletePalabra(word.estonio)}
                      className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Eliminar palabra"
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
  );
};

export default AdminSituaciones;
