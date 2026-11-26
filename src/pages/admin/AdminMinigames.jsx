import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Image as ImageIcon, 
  X, 
  CheckCircle, 
  Volume2, 
  Layers, 
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ArrowDown,
  Droplets,
  Check,
  Zap
} from 'lucide-react';
import { getMinigames, saveMinigames, initialMinigamesData } from '../../data/minigamesData';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import {
  DropsObjectIllustration,
  DROPS_OBJECT_CATALOG,
  resolveObjectKey
} from '../../components/games/DropsObjectIllustration';

const TENSE_FIELDS = [
  { key: 'presente', label: 'Presente (Olevik)', hint: 'ej: Taevas on täna sinine.' },
  { key: 'pasado', label: 'Pasado Simple (Lihtminevik)', hint: 'ej: Eile oli meri sinine.' },
  { key: 'perfecto', label: 'Pretérito Perfecto (Täisminevik)', hint: 'ej: Maja on alati olnud sinine.' },
  { key: 'futuro', label: 'Futuro Contextual (Tulevik)', hint: 'ej: Homme värvin seina siniseks.' },
  { key: 'condicional', label: 'Condicional (Tingiv -ks)', hint: 'ej: Ma valiksin sinise auto.' },
  { key: 'imperativo', label: 'Imperativo (Käskiv)', hint: 'ej: Võta see sinine pliiats!' }
];

function autoSuggestSyllables(word = '') {
  const clean = word.trim();
  if (!clean) return '';
  if (clean.includes(' ')) {
    return clean.split(/\s+/).join('-');
  }
  if (clean.length <= 3) return clean;
  const parts = [];
  for (let i = 0; i < clean.length; i += 2) {
    if (i + 3 === clean.length) {
      parts.push(clean.slice(i));
      break;
    }
    parts.push(clean.slice(i, i + 2));
  }
  return parts.join('-');
}

export const AdminMinigames = () => {
  const { speak } = useSpeechSynthesis();
  const [games, setGames] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [wordSearchTerm, setWordSearchTerm] = useState('');
  const [editingGame, setEditingGame] = useState(null);
  const [isCreatingGame, setIsCreatingGame] = useState(false);
  const [selectedGameForItems, setSelectedGameForItems] = useState(null);
  const [expandedItemId, setExpandedItemId] = useState(null);
  const [showAddWordForm, setShowAddWordForm] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const [newWordDraft, setNewWordDraft] = useState({
    palabra_et: '',
    palabra_es: '',
    silabas: '',
    pronunciacion: '',
    categoriaItem: 'Vocabulario',
    icono: 'color_blue',
    imagenPalabra: '',
    colorMuestra: '',
    frase_et: '',
    frase_es: '',
    nota: '',
    tiempos: {
      presente: { et: '', es: '' },
      pasado: { et: '', es: '' },
      perfecto: { et: '', es: '' },
      futuro: { et: '', es: '' },
      condicional: { et: '', es: '' },
      imperativo: { et: '', es: '' }
    }
  });

  useEffect(() => {
    setGames(getMinigames());
  }, []);

  const showNotification = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3200);
  };

  const handleSaveGameDetails = (e) => {
    e.preventDefault();
    let updated;
    if (isCreatingGame) {
      const newCard = {
        ...editingGame,
        id: editingGame.id || `tema-${Date.now()}`,
        activo: true,
        items: editingGame.items || []
      };
      updated = [...games, newCard];
    } else {
      updated = games.map(g => g.id === editingGame.id ? editingGame : g);
    }
    setGames(updated);
    saveMinigames(updated);
    if (selectedGameForItems && editingGame.id === selectedGameForItems.id) {
      setSelectedGameForItems(editingGame);
    }
    setEditingGame(null);
    setIsCreatingGame(false);
    showNotification('¡Tarjeta temática guardada y sincronizada con el panel de usuarios!');
  };

  const handleOpenNewGameModal = () => {
    setIsCreatingGame(true);
    setEditingGame({
      id: `tema-${Date.now()}`,
      categoria: 'cotidiano',
      nombre: '',
      subtitulo: '',
      descripcion: '',
      tiempo: '5 min',
      xp: '+100 XP',
      nivel: 'A1 - A2',
      badgeColor: '#0072CE',
      imagen: '',
      placeholderTag: 'Ilustraciones: Nueva Temática',
      activo: true,
      items: []
    });
  };

  const handleDeleteGameCard = (id, nombre) => {
    if (window.confirm(`¿Seguro que deseas eliminar la tarjeta temática "${nombre}"?`)) {
      const updated = games.filter(g => g.id !== id);
      setGames(updated);
      saveMinigames(updated);
      showNotification('Tarjeta temática eliminada.');
    }
  };

  const handleToggleActivo = (id) => {
    const updated = games.map(g => g.id === id ? { ...g, activo: !g.activo } : g);
    setGames(updated);
    saveMinigames(updated);
    showNotification('Visibilidad de la tarjeta actualizada.');
  };

  const handleResetDefaults = () => {
    if (window.confirm('¿Deseas restaurar todas las tarjetas temáticas y sus dibujos a los valores iniciales?')) {
      setGames(initialMinigamesData);
      saveMinigames(initialMinigamesData);
      if (selectedGameForItems) {
        const refreshed = initialMinigamesData.find(g => g.id === selectedGameForItems.id);
        setSelectedGameForItems(refreshed || null);
      }
      showNotification('Secuencias y dibujos restaurados a los valores iniciales.');
    }
  };

  const handleAutoFillDraftTenses = () => {
    const etWord = newWordDraft.palabra_et.trim() || 'sõna';
    const esWord = newWordDraft.palabra_es.trim() || 'palabra';
    const fraseEt = newWordDraft.frase_et.trim() || `See on ${etWord.toLowerCase()}`;
    const fraseEs = newWordDraft.frase_es.trim() || `Esto es ${esWord.toLowerCase()}`;

    setNewWordDraft((prev) => ({
      ...prev,
      frase_et: prev.frase_et || fraseEt,
      frase_es: prev.frase_es || fraseEs,
      tiempos: {
        presente: {
          et: prev.tiempos.presente.et || `${fraseEt}.`,
          es: prev.tiempos.presente.es || `${fraseEs}.`
        },
        pasado: {
          et: prev.tiempos.pasado.et || `Eile oli teemaks ${etWord.toLowerCase()}.`,
          es: prev.tiempos.pasado.es || `Ayer el tema fue ${esWord.toLowerCase()}.`
        },
        perfecto: {
          et: prev.tiempos.perfecto.et || `Ma olen õppinud sõna ${etWord.toLowerCase()}.`,
          es: prev.tiempos.perfecto.es || `He aprendido la palabra ${esWord.toLowerCase()}.`
        },
        futuro: {
          et: prev.tiempos.futuro.et || `Homme kasutan ma sõna ${etWord.toLowerCase()}.`,
          es: prev.tiempos.futuro.es || `Mañana usaré la palabra ${esWord.toLowerCase()}.`
        },
        condicional: {
          et: prev.tiempos.condicional.et || `Ma valiksin kohe ${etWord.toLowerCase()}.`,
          es: prev.tiempos.condicional.es || `Yo elegiría enseguida ${esWord.toLowerCase()}.`
        },
        imperativo: {
          et: prev.tiempos.imperativo.et || `Korda valjusti: ${etWord}!`,
          es: prev.tiempos.imperativo.es || `¡Repite en voz alta: ${esWord}!`
        }
      }
    }));
  };

  const handleCreateNewWordSubmit = (e) => {
    e.preventDefault();
    if (!selectedGameForItems) return;
    if (!newWordDraft.palabra_et.trim() || !newWordDraft.palabra_es.trim()) return;

    const finalSyllables = newWordDraft.silabas.trim() || autoSuggestSyllables(newWordDraft.palabra_et);
    const finalFraseEt = newWordDraft.frase_et.trim() || newWordDraft.palabra_et.trim();
    const finalFraseEs = newWordDraft.frase_es.trim() || newWordDraft.palabra_es.trim();

    const createdItem = {
      id: `item-${Date.now()}`,
      palabra_et: newWordDraft.palabra_et.trim(),
      palabra_es: newWordDraft.palabra_es.trim(),
      silabas: finalSyllables,
      pronunciacion: newWordDraft.pronunciacion.trim() || finalSyllables.toLowerCase(),
      categoriaItem: newWordDraft.categoriaItem.trim() || selectedGameForItems.subtitulo || 'Vocabulario',
      icono: newWordDraft.icono || resolveObjectKey(newWordDraft),
      imagenPalabra: newWordDraft.imagenPalabra.trim(),
      colorMuestra: newWordDraft.colorMuestra.trim(),
      frase_et: finalFraseEt,
      frase_es: finalFraseEs,
      nota: newWordDraft.nota.trim() || `Palabra clave: ${newWordDraft.palabra_et.trim()} (${newWordDraft.palabra_es.trim()}).`,
      tiempos: {
        presente: {
          et: newWordDraft.tiempos.presente.et.trim() || finalFraseEt,
          es: newWordDraft.tiempos.presente.es.trim() || finalFraseEs
        },
        pasado: {
          et: newWordDraft.tiempos.pasado.et.trim() || finalFraseEt,
          es: newWordDraft.tiempos.pasado.es.trim() || finalFraseEs
        },
        perfecto: {
          et: newWordDraft.tiempos.perfecto.et.trim() || finalFraseEt,
          es: newWordDraft.tiempos.perfecto.es.trim() || finalFraseEs
        },
        futuro: {
          et: newWordDraft.tiempos.futuro.et.trim() || finalFraseEt,
          es: newWordDraft.tiempos.futuro.es.trim() || finalFraseEs
        },
        condicional: {
          et: newWordDraft.tiempos.condicional.et.trim() || finalFraseEt,
          es: newWordDraft.tiempos.condicional.es.trim() || finalFraseEs
        },
        imperativo: {
          et: newWordDraft.tiempos.imperativo.et.trim() || finalFraseEt,
          es: newWordDraft.tiempos.imperativo.es.trim() || finalFraseEs
        }
      }
    };

    const updatedGame = {
      ...selectedGameForItems,
      items: [createdItem, ...(selectedGameForItems.items || [])]
    };

    const updatedGames = games.map(g => g.id === updatedGame.id ? updatedGame : g);
    setGames(updatedGames);
    setSelectedGameForItems(updatedGame);
    saveMinigames(updatedGames);

    setNewWordDraft({
      palabra_et: '',
      palabra_es: '',
      silabas: '',
      pronunciacion: '',
      categoriaItem: 'Vocabulario',
      icono: 'color_blue',
      imagenPalabra: '',
      colorMuestra: '',
      frase_et: '',
      frase_es: '',
      nota: '',
      tiempos: {
        presente: { et: '', es: '' },
        pasado: { et: '', es: '' },
        perfecto: { et: '', es: '' },
        futuro: { et: '', es: '' },
        condicional: { et: '', es: '' },
        imperativo: { et: '', es: '' }
      }
    });
    setShowAddWordForm(false);
    setExpandedItemId(createdItem.id);
    showNotification(`¡Palabra "${createdItem.palabra_et}" añadida con su dibujo y disponible en los juegos!`);
  };

  const handleUpdateSequenceItem = (itemId, field, value) => {
    const updatedItems = (selectedGameForItems.items || []).map((it) => {
      if (it.id !== itemId) return it;
      const updated = { ...it, [field]: value };
      if (field === 'palabra_et' && (!it.silabas || it.silabas === autoSuggestSyllables(it.palabra_et))) {
        updated.silabas = autoSuggestSyllables(value);
      }
      return updated;
    });

    const updatedGame = { ...selectedGameForItems, items: updatedItems };
    const updatedGames = games.map(g => g.id === updatedGame.id ? updatedGame : g);
    setGames(updatedGames);
    setSelectedGameForItems(updatedGame);
    saveMinigames(updatedGames);
  };

  const handleUpdateItemTense = (itemId, tenseKey, langField, value) => {
    const updatedItems = (selectedGameForItems.items || []).map((it) => {
      if (it.id !== itemId) return it;
      const currentTiempos = it.tiempos || {};
      const currentTenseObj = currentTiempos[tenseKey] || { et: '', es: '' };
      return {
        ...it,
        tiempos: {
          ...currentTiempos,
          [tenseKey]: {
            ...currentTenseObj,
            [langField]: value
          }
        }
      };
    });

    const updatedGame = { ...selectedGameForItems, items: updatedItems };
    const updatedGames = games.map(g => g.id === updatedGame.id ? updatedGame : g);
    setGames(updatedGames);
    setSelectedGameForItems(updatedGame);
    saveMinigames(updatedGames);
  };

  const handleMoveItemOrder = (index, direction) => {
    const items = [...(selectedGameForItems.items || [])];
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= items.length) return;
    const temp = items[index];
    items[index] = items[targetIdx];
    items[targetIdx] = temp;

    const updatedGame = { ...selectedGameForItems, items };
    const updatedGames = games.map(g => g.id === updatedGame.id ? updatedGame : g);
    setGames(updatedGames);
    setSelectedGameForItems(updatedGame);
    saveMinigames(updatedGames);
    showNotification('Orden de la secuencia actualizado.');
  };

  const handleDeleteSequenceItem = (itemId, palabraEt) => {
    if (window.confirm(`¿Eliminar la palabra "${palabraEt}" y sus oraciones de esta tarjeta?`)) {
      const updatedItems = (selectedGameForItems.items || []).filter(it => it.id !== itemId);
      const updatedGame = { ...selectedGameForItems, items: updatedItems };
      const updatedGames = games.map(g => g.id === updatedGame.id ? updatedGame : g);
      setGames(updatedGames);
      setSelectedGameForItems(updatedGame);
      saveMinigames(updatedGames);
      showNotification(`Palabra "${palabraEt}" eliminada.`);
    }
  };

  const filteredGames = games.filter(g => 
    (g.nombre || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (g.subtitulo || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (g.categoria || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredWords = (selectedGameForItems?.items || []).filter(it =>
    (it.palabra_et || '').toLowerCase().includes(wordSearchTerm.toLowerCase()) ||
    (it.palabra_es || '').toLowerCase().includes(wordSearchTerm.toLowerCase()) ||
    (it.frase_et || '').toLowerCase().includes(wordSearchTerm.toLowerCase())
  );

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto font-sans text-left">
      {successMsg && (
        <div className="fixed top-6 right-6 z-50 bg-[#111111] text-white px-5 py-3 rounded-full shadow-xs border border-slate-200/80 flex items-center gap-3 text-xs font-bold">
          <CheckCircle size={16} className="text-[#0072CE]" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Cabecera Principal - Pinterest Board Header */}
      <div className="bg-white border border-[#E5E5E5] rounded-[32px] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-[#0072CE]/10 text-[#0072CE] rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Droplets size={13} />
              <span>Minijuegos & Drops Visual</span>
            </span>
            <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-full text-[10px] font-bold">
              {games.length} Tarjetas Temáticas
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Gestor de Tarjetas Temáticas & 6 Tiempos
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Añade, edita y elimina palabras, dibujos vectoriales de objetos, burbujas de sílabas y oraciones en los 6 tiempos verbales.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={handleResetDefaults}
            className="px-4 py-2 bg-[#E9E9E9] hover:bg-[#D9D9D9] text-slate-700 rounded-full text-xs font-bold transition-all cursor-pointer"
          >
            Restaurar Valores
          </button>
          {!selectedGameForItems && (
            <button
              onClick={handleOpenNewGameModal}
              className="px-5 py-2.5 bg-[#0072CE] hover:bg-[#005bb5] text-white rounded-full text-xs font-bold flex items-center gap-2 transition-all shadow-xs cursor-pointer"
            >
              <Plus size={15} />
              <span>Nueva Tarjeta Temática</span>
            </button>
          )}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          VISTA 1: CATÁLOGO DE TARJETAS TEMÁTICAS EN FORMATO PINS DE PINTEREST
          ═══════════════════════════════════════════════════════════════════════ */}
      {!selectedGameForItems ? (
        <div className="space-y-6">
          {/* Pinterest Search Pill */}
          <div className="flex items-center gap-3 bg-[#E9E9E9] rounded-full px-4 py-2.5 max-w-md">
            <Search size={16} className="text-slate-500" />
            <input
              type="text"
              placeholder="Buscar tarjeta por nombre, categoría o temática..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-xs text-slate-800 placeholder-slate-500 w-full focus:outline-none font-medium"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="text-slate-400 hover:text-slate-700">
                <X size={14} />
              </button>
            )}
          </div>

          {/* Pinterest Pin Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGames.map((game) => (
              <div 
                key={game.id} 
                className="bg-white border border-[#E5E5E5] rounded-[28px] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 group flex flex-col justify-between"
              >
                {/* Hero Header with Drawing / Picture */}
                <div 
                  className="h-44 relative overflow-hidden flex items-center justify-center p-4"
                  style={{ backgroundColor: game.badgeColor || '#F1F5F9' }}
                >
                  {game.imagen ? (
                    <img 
                      src={game.imagen} 
                      alt={game.nombre} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 rounded-2xl" 
                    />
                  ) : (
                    <div className="transform group-hover:scale-110 transition-transform duration-300">
                      <DropsObjectIllustration
                        item={game.items?.[0]}
                        size="md"
                        animateFloat={false}
                      />
                    </div>
                  )}

                  {/* Overlaid Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-white/95 backdrop-blur-xs text-[#0072CE] rounded-full text-[10px] font-extrabold shadow-xs uppercase">
                      {game.categoria || 'Vocabulario'}
                    </span>
                    <span className="px-2 py-0.5 bg-black/60 backdrop-blur-xs text-white rounded-full text-[10px] font-bold">
                      {game.nivel}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <button
                      onClick={() => handleToggleActivo(game.id)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold shadow-xs transition-colors cursor-pointer ${
                        game.activo 
                          ? 'bg-emerald-500 text-white' 
                          : 'bg-slate-700 text-white'
                      }`}
                    >
                      {game.activo ? 'Visible' : 'Oculto'}
                    </button>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900 group-hover:text-[#0072CE] transition-colors mb-1">
                      {game.nombre}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {game.subtitulo || 'Sesión práctica interactiva de estonio.'}
                    </p>

                    <div className="flex items-center gap-2 mt-3">
                      <span className="px-2.5 py-0.5 bg-[#E9E9E9] text-slate-700 rounded-full text-[10px] font-bold">
                        {(game.items || []).length} palabras
                      </span>
                      <span className="px-2.5 py-0.5 bg-blue-50 text-[#0072CE] rounded-full text-[10px] font-bold">
                        {game.tiempo} • {game.xp}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Action Controls */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        setSelectedGameForItems(game);
                        setExpandedItemId(game.items?.[0]?.id || null);
                        setShowAddWordForm(false);
                      }}
                      className="flex-1 py-2 px-3 bg-[#111111] hover:bg-[#0072CE] text-white rounded-full text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Layers size={13} />
                      <span>Gestionar Palabras</span>
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setIsCreatingGame(false);
                          setEditingGame(game);
                        }}
                        className="w-8 h-8 rounded-full bg-[#E9E9E9] hover:bg-[#D9D9D9] text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                        title="Editar portada o datos"
                      >
                        <Edit3 size={13} />
                      </button>
                      <button
                        onClick={() => handleDeleteGameCard(game.id, game.nombre)}
                        className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-500 text-red-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                        title="Eliminar tarjeta"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredGames.length === 0 && (
            <div className="bg-white border border-[#E5E5E5] rounded-[32px] p-12 text-center text-slate-400">
              <Droplets size={32} className="mx-auto mb-2 opacity-40 text-[#0072CE]" />
              <h4 className="text-sm font-bold text-slate-700">No se encontraron tarjetas temáticas</h4>
              <p className="text-xs text-slate-500 mt-1">Prueba con otra palabra clave o agrega una nueva tarjeta.</p>
            </div>
          )}
        </div>
      ) : (
        /* ═══════════════════════════════════════════════════════════════════════
           VISTA 2: GESTOR DE PALABRAS, DIBUJOS, SÍLABAS Y 6 TIEMPOS
           ═══════════════════════════════════════════════════════════════════════ */
        <div className="space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-[#E5E5E5] rounded-[28px] shadow-xs">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setSelectedGameForItems(null);
                  setShowAddWordForm(false);
                }}
                className="px-4 py-2 bg-[#E9E9E9] hover:bg-[#D9D9D9] text-slate-800 rounded-full text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft size={15} />
                <span>Volver a Tarjetas</span>
              </button>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#0072CE] font-bold block">
                  Tarjeta Activa • {(selectedGameForItems.items || []).length} Palabras Ilustradas
                </span>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {selectedGameForItems.nombre} — <span className="font-medium text-slate-500">{selectedGameForItems.subtitulo}</span>
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => {
                  setIsCreatingGame(false);
                  setEditingGame(selectedGameForItems);
                }}
                className="px-4 py-2 bg-[#E9E9E9] hover:bg-[#D9D9D9] text-slate-700 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Edit3 size={14} />
                <span>Portada & Datos</span>
              </button>

              <button
                onClick={() => setShowAddWordForm(!showAddWordForm)}
                className={`px-5 py-2.5 text-white text-xs font-bold rounded-full flex items-center gap-2 transition-all shadow-xs cursor-pointer ${
                  showAddWordForm ? 'bg-[#111111] hover:bg-black' : 'bg-[#0072CE] hover:bg-[#005bb5]'
                }`}
              >
                {showAddWordForm ? <X size={15} /> : <Plus size={15} />}
                <span>{showAddWordForm ? 'Cerrar Formulario' : 'Agregar Nueva Palabra'}</span>
              </button>
            </div>
          </div>

          {/* FORMULARIO RÁPIDO PARA AGREGAR UNA NUEVA PALABRA + VISTA PREVIA CON SU DIBUJO */}
          {showAddWordForm && (
            <form
              onSubmit={handleCreateNewWordSubmit}
              className="bg-[#F8FAFC] border-2 border-[#0072CE] p-6 space-y-5 shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0072CE] block">
                    NUEVA GOTA ILUSTRADA PARA {selectedGameForItems.nombre.toUpperCase()}
                  </span>
                  <h3 className="text-base font-extrabold text-[#002848]">
                    Configura la Palabra, su Dibujo del Objeto, Sílabas, Frase y Tiempos
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleAutoFillDraftTenses}
                  className="px-3 py-1.5 bg-[#E3F5F7] hover:bg-[#cbeff3] text-[#0072CE] text-xs font-bold cursor-pointer rounded-lg flex items-center gap-1.5"
                >
                  <Zap size={13} className="text-[#0072CE]" strokeWidth={1.5} />
                  <span>Autocompletar plantilla de 6 tiempos</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Palabra en Estonio *
                    </label>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        required
                        placeholder="ej: Külmkapp"
                        value={newWordDraft.palabra_et}
                        onChange={(e) => {
                          const val = e.target.value;
                          const detectedIcon = resolveObjectKey({
                            palabra_et: val,
                            palabra_es: newWordDraft.palabra_es
                          });
                          setNewWordDraft((prev) => ({
                            ...prev,
                            palabra_et: val,
                            silabas: autoSuggestSyllables(val),
                            icono: detectedIcon
                          }));
                        }}
                        className="w-full text-xs p-2.5 bg-white border border-slate-300 font-bold text-[#002848]"
                      />
                      <button
                        type="button"
                        onClick={() => newWordDraft.palabra_et && speak(newWordDraft.palabra_et, 'et')}
                        className="px-3 bg-slate-200 hover:bg-[#0072CE] hover:text-white text-slate-700 cursor-pointer"
                        title="Probar pronunciación en estonio"
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Traducción en Español *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="ej: Refrigerador"
                      value={newWordDraft.palabra_es}
                      onChange={(e) => {
                        const val = e.target.value;
                        const detectedIcon = resolveObjectKey({
                          palabra_et: newWordDraft.palabra_et,
                          palabra_es: val
                        });
                        setNewWordDraft((prev) => ({
                          ...prev,
                          palabra_es: val,
                          icono: detectedIcon
                        }));
                      }}
                      className="w-full text-xs p-2.5 bg-white border border-slate-300"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Sílabas para el Juego Rosa (separadas por guion)
                    </label>
                    <input
                      type="text"
                      placeholder="ej: Külm-kapp"
                      value={newWordDraft.silabas}
                      onChange={(e) => setNewWordDraft({ ...newWordDraft, silabas: e.target.value })}
                      className="w-full text-xs p-2.5 bg-white border border-slate-300 font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Dibujo del Objeto Correspondiente
                    </label>
                    <select
                      value={newWordDraft.icono}
                      onChange={(e) => setNewWordDraft({ ...newWordDraft, icono: e.target.value })}
                      className="w-full text-xs p-2.5 bg-white border border-slate-300"
                    >
                      {DROPS_OBJECT_CATALOG.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      URL de Imagen Propia de la Palabra (Opcional)
                    </label>
                    <input
                      type="text"
                      placeholder="https://... o /images/objeto.png"
                      value={newWordDraft.imagenPalabra}
                      onChange={(e) => setNewWordDraft({ ...newWordDraft, imagenPalabra: e.target.value })}
                      className="w-full text-xs p-2.5 bg-white border border-slate-300"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">
                      Pronunciación Figurada
                    </label>
                    <input
                      type="text"
                      placeholder="ej: külm-kapp"
                      value={newWordDraft.pronunciacion}
                      onChange={(e) => setNewWordDraft({ ...newWordDraft, pronunciacion: e.target.value })}
                      className="w-full text-xs p-2.5 bg-white border border-slate-300 font-mono"
                    />
                  </div>
                </div>

                {/* Tarjeta de Vista Previa en Vivo con el Dibujo del Objeto */}
                <div className="rounded-2xl bg-gradient-to-b from-[#E0115F] to-[#9B0D48] text-white p-5 flex flex-col items-center justify-between text-center shadow-md">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-white/80">
                    VISTA PREVIA EN VIVO • DIBUJO + BURBUJAS
                  </span>
                  <div className="my-2">
                    <DropsObjectIllustration item={newWordDraft} size="md" animateFloat={false} />
                    <div className="text-base font-black mt-2">
                      {newWordDraft.palabra_es || 'Objeto Ilustrado'}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 my-2">
                    {(newWordDraft.silabas || autoSuggestSyllables(newWordDraft.palabra_et) || 'sí-la-bas')
                      .split(/[-·\s]+/)
                      .filter(Boolean)
                      .map((s, idx) => (
                        <span
                          key={idx}
                          className="w-10 h-10 rounded-full bg-white/25 border border-white/60 flex items-center justify-center text-xs font-black lowercase"
                        >
                          {s}
                        </span>
                      ))}
                  </div>
                  <div className="w-full rounded-full bg-white/20 px-4 py-1 text-xs font-mono">
                    {newWordDraft.palabra_et || '_ _ _ _ _'}
                  </div>
                </div>
              </div>

              {/* Frase corta clave */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 border border-slate-200">
                <div>
                  <label className="text-[11px] font-bold text-[#002848] block mb-1">
                    Frase Corta Clave en Estonio *
                  </label>
                  <input
                    type="text"
                    placeholder="ej: Piim on külmkapis"
                    value={newWordDraft.frase_et}
                    onChange={(e) => setNewWordDraft({ ...newWordDraft, frase_et: e.target.value })}
                    className="w-full text-xs p-2.5 border border-slate-300"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#002848] block mb-1">
                    Frase Corta Clave en Español *
                  </label>
                  <input
                    type="text"
                    placeholder="ej: La leche está en el refrigerador"
                    value={newWordDraft.frase_es}
                    onChange={(e) => setNewWordDraft({ ...newWordDraft, frase_es: e.target.value })}
                    className="w-full text-xs p-2.5 border border-slate-300"
                  />
                </div>
              </div>

              {/* Los 6 Tiempos Verbales */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono font-bold uppercase text-[#0072CE] block">
                  ORACIONES EN LOS 6 TIEMPOS VERBALES:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {TENSE_FIELDS.map((tf) => (
                    <div key={tf.key} className="bg-white p-3 border border-slate-200 space-y-2">
                      <span className="text-[10px] font-mono font-bold uppercase text-[#002848] block">
                        • {tf.label}
                      </span>
                      <input
                        type="text"
                        placeholder={tf.hint}
                        value={newWordDraft.tiempos[tf.key]?.et || ''}
                        onChange={(e) =>
                          setNewWordDraft({
                            ...newWordDraft,
                            tiempos: {
                              ...newWordDraft.tiempos,
                              [tf.key]: { ...newWordDraft.tiempos[tf.key], et: e.target.value }
                            }
                          })
                        }
                        className="w-full text-xs p-2 border border-slate-300"
                      />
                      <input
                        type="text"
                        placeholder="Traducción en español"
                        value={newWordDraft.tiempos[tf.key]?.es || ''}
                        onChange={(e) =>
                          setNewWordDraft({
                            ...newWordDraft,
                            tiempos: {
                              ...newWordDraft.tiempos,
                              [tf.key]: { ...newWordDraft.tiempos[tf.key], es: e.target.value }
                            }
                          })
                        }
                        className="w-full text-xs p-2 border border-slate-200 text-slate-600"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddWordForm(false)}
                  className="px-4 py-2 border border-slate-300 bg-white text-slate-600 text-xs font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#002848] hover:bg-[#0072CE] text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Check size={15} />
                  <span>Guardar Palabra en {selectedGameForItems.nombre}</span>
                </button>
              </div>
            </form>
          )}

          {/* Buscador rápido de palabras */}
          <div className="flex items-center gap-3 bg-white p-3 border border-slate-200">
            <Search size={16} className="text-slate-400 ml-1" />
            <input
              type="text"
              placeholder={`Filtrar palabras dentro de ${selectedGameForItems.nombre}...`}
              value={wordSearchTerm}
              onChange={(e) => setWordSearchTerm(e.target.value)}
              className="w-full text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
            />
          </div>

          {/* LISTA DE PALABRAS CON SU DIBUJO CORRESPONDIENTE */}
          <div className="space-y-3">
            {filteredWords.map((item, itemIdx) => {
              const isExpanded = expandedItemId === item.id;
              const syllablesList = (item.silabas || autoSuggestSyllables(item.palabra_et))
                .split(/[-·\s]+/)
                .filter(Boolean);

              return (
                <div
                  key={item.id || itemIdx}
                  className={`bg-white border transition-all ${
                    isExpanded ? 'border-[#0072CE] shadow-md' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {/* Fila Resumen de la Palabra + Dibujo del Objeto */}
                  <div className="p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 bg-[#002848] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        #{itemIdx + 1}
                      </span>

                      {/* Miniatura del Dibujo Correspondiente del Objeto */}
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center p-1 shadow-xs shrink-0"
                        style={{ backgroundColor: selectedGameForItems.badgeColor || '#0072CE' }}
                      >
                        <DropsObjectIllustration item={item} size="xs" animateFloat={false} />
                      </div>

                      <button
                        type="button"
                        onClick={() => speak(item.palabra_et, 'et')}
                        className="w-8 h-8 rounded-full bg-[#E3F5F7] hover:bg-[#0072CE] text-[#0072CE] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        title="Escuchar pronunciación estonia"
                      >
                        <Volume2 size={15} />
                      </button>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-[#002848]">{item.palabra_et}</span>
                          <span className="text-slate-400">→</span>
                          <span className="font-bold text-sm text-[#0072CE]">{item.palabra_es}</span>
                        </div>
                        <span className="text-[11px] text-slate-500 block">
                          Frase: «{item.frase_et}» ({item.frase_es})
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-1 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-full">
                        <span className="text-[9px] font-mono uppercase text-rose-700 font-bold mr-1">
                          Sílabas:
                        </span>
                        {syllablesList.map((syl, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 rounded-full bg-[#E0115F] text-white text-[10px] font-bold lowercase"
                          >
                            {syl}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleMoveItemOrder(itemIdx, -1)}
                          disabled={itemIdx === 0}
                          className="p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                          title="Subir en la secuencia"
                        >
                          <ArrowUp size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveItemOrder(itemIdx, 1)}
                          disabled={itemIdx === filteredWords.length - 1}
                          className="p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                          title="Bajar en la secuencia"
                        >
                          <ArrowDown size={14} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedItemId(isExpanded ? null : item.id)}
                        className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                          isExpanded
                            ? 'bg-[#0072CE] text-white'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        <Edit3 size={13} />
                        <span>{isExpanded ? 'Cerrar Editor' : 'Editar Palabra y Dibujo'}</span>
                        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteSequenceItem(item.id, item.palabra_et)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Eliminar palabra"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  {/* Panel Desplegable de Edición Completa */}
                  {isExpanded && (
                    <div className="border-t border-slate-200 p-5 bg-slate-50/70 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <label className="text-[11px] font-bold text-slate-600 block mb-1">
                            Palabra en Estonio *
                          </label>
                          <input
                            type="text"
                            value={item.palabra_et || ''}
                            onChange={(e) => handleUpdateSequenceItem(item.id, 'palabra_et', e.target.value)}
                            className="w-full text-xs p-2.5 bg-white border border-slate-300 font-bold text-[#002848]"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-slate-600 block mb-1">
                            Traducción en Español *
                          </label>
                          <input
                            type="text"
                            value={item.palabra_es || ''}
                            onChange={(e) => handleUpdateSequenceItem(item.id, 'palabra_es', e.target.value)}
                            className="w-full text-xs p-2.5 bg-white border border-slate-300"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-rose-700 block mb-1">
                            Sílabas para Burbujas Rosa (separadas por -)
                          </label>
                          <input
                            type="text"
                            value={item.silabas || autoSuggestSyllables(item.palabra_et)}
                            onChange={(e) => handleUpdateSequenceItem(item.id, 'silabas', e.target.value)}
                            placeholder="ej: Si-ni-ne"
                            className="w-full text-xs p-2.5 bg-white border border-rose-300 font-mono"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-slate-600 block mb-1">
                            Pronunciación Figurada
                          </label>
                          <input
                            type="text"
                            value={item.pronunciacion || ''}
                            onChange={(e) => handleUpdateSequenceItem(item.id, 'pronunciacion', e.target.value)}
                            className="w-full text-xs p-2.5 bg-white border border-slate-300 font-mono"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-[#0072CE] block mb-1">
                            Dibujo del Objeto Correspondiente
                          </label>
                          <select
                            value={resolveObjectKey(item)}
                            onChange={(e) => handleUpdateSequenceItem(item.id, 'icono', e.target.value)}
                            className="w-full text-xs p-2.5 bg-white border border-slate-300"
                          >
                            {DROPS_OBJECT_CATALOG.map((opt) => (
                              <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="text-[11px] font-bold text-slate-600 block mb-1">
                            URL de Imagen Propia (Opcional)
                          </label>
                          <input
                            type="text"
                            placeholder="Pega URL si prefieres foto/icono propio"
                            value={item.imagenPalabra || ''}
                            onChange={(e) => handleUpdateSequenceItem(item.id, 'imagenPalabra', e.target.value)}
                            className="w-full text-xs p-2.5 bg-white border border-slate-300"
                          />
                        </div>
                      </div>

                      {/* Fila 2: Frase Clave */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 border border-slate-200">
                        <div>
                          <label className="text-[11px] font-bold text-[#002848] block mb-1">
                            Frase Clave en Estonio
                          </label>
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={item.frase_et || ''}
                              onChange={(e) => handleUpdateSequenceItem(item.id, 'frase_et', e.target.value)}
                              className="w-full text-xs p-2.5 border border-slate-300"
                            />
                            <button
                              type="button"
                              onClick={() => item.frase_et && speak(item.frase_et, 'et')}
                              className="px-3 bg-slate-100 hover:bg-[#0072CE] hover:text-white text-slate-700 cursor-pointer"
                              title="Escuchar frase"
                            >
                              <Volume2 size={14} />
                            </button>
                          </div>
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-[#002848] block mb-1">
                            Frase Clave en Español
                          </label>
                          <input
                            type="text"
                            value={item.frase_es || ''}
                            onChange={(e) => handleUpdateSequenceItem(item.id, 'frase_es', e.target.value)}
                            className="w-full text-xs p-2.5 border border-slate-300"
                          />
                        </div>
                      </div>

                      {/* Fila 3: Oraciones en los 6 Tiempos Verbales */}
                      <div className="space-y-2">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                          ORACIONES CONJUGADAS EN LOS 6 TIEMPOS VERBALES:
                        </span>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                          {TENSE_FIELDS.map((tf) => {
                            const tVal = item.tiempos?.[tf.key] || { et: '', es: '' };
                            return (
                              <div key={tf.key} className="p-3.5 border border-slate-200 bg-white space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[10px] font-mono font-bold uppercase text-[#002848]">
                                    • {tf.label}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => tVal.et && speak(tVal.et, 'et')}
                                    className="text-slate-400 hover:text-[#0072CE] cursor-pointer"
                                    title="Escuchar oración"
                                  >
                                    <Volume2 size={13} />
                                  </button>
                                </div>
                                <input
                                  type="text"
                                  placeholder={`Oración en estonio (${tf.label})`}
                                  value={tVal.et || ''}
                                  onChange={(e) => handleUpdateItemTense(item.id, tf.key, 'et', e.target.value)}
                                  className="w-full text-xs p-2 border border-slate-300 font-medium"
                                />
                                <input
                                  type="text"
                                  placeholder="Traducción en español"
                                  value={tVal.es || ''}
                                  onChange={(e) => handleUpdateItemTense(item.id, tf.key, 'es', e.target.value)}
                                  className="w-full text-xs p-2 border border-slate-200 text-slate-600"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-4">
                        <div className="flex-1">
                          <label className="text-[11px] font-bold text-slate-600 block mb-1">
                            Nota Gramatical / Tip de Declinación
                          </label>
                          <input
                            type="text"
                            value={item.nota || ''}
                            onChange={(e) => handleUpdateSequenceItem(item.id, 'nota', e.target.value)}
                            className="w-full text-xs p-2.5 bg-white border border-slate-300"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            saveMinigames(games);
                            setExpandedItemId(null);
                            showNotification(`¡Cambios en "${item.palabra_et}" guardados y sincronizados!`);
                          }}
                          className="px-5 py-2.5 bg-[#002848] hover:bg-[#0072CE] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                        >
                          <Check size={15} />
                          <span>Listo y Sincronizado</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL PARA EDITAR O CREAR LA TARJETA TEMÁTICA GENERAL */}
      {editingGame && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-300 w-full max-w-lg shadow-xs border border-slate-200/80 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-[#002848]">
                {isCreatingGame ? 'Crear Nueva Tarjeta Temática' : `Editar Tarjeta: ${editingGame.nombre}`}
              </h3>
              <button
                onClick={() => {
                  setEditingGame(null);
                  setIsCreatingGame(false);
                }}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveGameDetails} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Nombre en Estonio *</label>
                  <input
                    type="text"
                    placeholder="ej. Loomad ja Loodus"
                    value={editingGame.nombre}
                    onChange={(e) => setEditingGame({ ...editingGame, nombre: e.target.value })}
                    className="w-full p-2 border border-slate-300"
                    required
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Categoría Temática *</label>
                  <select
                    value={editingGame.categoria}
                    onChange={(e) => setEditingGame({ ...editingGame, categoria: e.target.value })}
                    className="w-full p-2 border border-slate-300 bg-white"
                  >
                    <option value="colores">Colores (colores)</option>
                    <option value="numeros">Números y Tiempo (numeros)</option>
                    <option value="familia">Familia (familia)</option>
                    <option value="cocina">Objetos de Cocina (cocina)</option>
                    <option value="cotidiano">Frases y Verbos (cotidiano)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Subtítulo en Español *</label>
                <input
                  type="text"
                  placeholder="ej. Animales, Flora y Naturaleza"
                  value={editingGame.subtitulo}
                  onChange={(e) => setEditingGame({ ...editingGame, subtitulo: e.target.value })}
                  className="w-full p-2 border border-slate-300"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Descripción</label>
                <textarea
                  rows={3}
                  value={editingGame.descripcion}
                  onChange={(e) => setEditingGame({ ...editingGame, descripcion: e.target.value })}
                  className="w-full p-2 border border-slate-300"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Nivel</label>
                  <input
                    type="text"
                    value={editingGame.nivel}
                    onChange={(e) => setEditingGame({ ...editingGame, nivel: e.target.value })}
                    className="w-full p-2 border border-slate-300"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Duración</label>
                  <input
                    type="text"
                    value={editingGame.tiempo}
                    onChange={(e) => setEditingGame({ ...editingGame, tiempo: e.target.value })}
                    className="w-full p-2 border border-slate-300"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Recompensa XP</label>
                  <input
                    type="text"
                    value={editingGame.xp}
                    onChange={(e) => setEditingGame({ ...editingGame, xp: e.target.value })}
                    className="w-full p-2 border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Ruta o URL de la Imagen de Portada
                </label>
                <input
                  type="text"
                  placeholder="Pega aquí la URL o ruta local (ej. /images/colores.jpg)"
                  value={editingGame.imagen || ''}
                  onChange={(e) => setEditingGame({ ...editingGame, imagen: e.target.value })}
                  className="w-full p-2 border border-slate-300"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setEditingGame(null);
                    setIsCreatingGame(false);
                  }}
                  className="px-4 py-2 border border-slate-300 text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#002848] hover:bg-[#0072CE] text-white font-bold cursor-pointer"
                >
                  Guardar Tarjeta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMinigames;
