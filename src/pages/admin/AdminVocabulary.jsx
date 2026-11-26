import React, { useState, useEffect } from 'react';
import { useAdminVocabulary } from '../../hooks/useAdminVocabulary';
import { vocabularyService } from '../../services/vocabularyService';
import {
  Search, Edit2, Trash2, Filter, Loader2, BookOpen,
  Plus, LayoutGrid, Image as ImageIcon, Sparkles, Check, CheckCircle2, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../../components/ui/Card';
import VocabularyInspector from '../../components/admin/VocabularyInspector';
import AdminVocabularyModal from '../../components/admin/AdminVocabularyModal';
import AdminThemeModal from '../../components/admin/AdminThemeModal';

export const AdminVocabulary = () => {
  const { searchWords, deleteWord, loading } = useAdminVocabulary();

  // Pestaña activa: 'palabras' o 'temas'
  const [activeTab, setActiveTab] = useState('palabras');

  // Estado para Diccionario de Palabras
  const [searchTerm, setSearchTerm] = useState('');
  const [words, setWords] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [selectedWord, setSelectedWord] = useState(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  // Estado para Tarjetas de Temas / Categorías
  const [themes, setThemes] = useState([]);
  const [themesLoading, setThemesLoading] = useState(false);
  const [editingTheme, setEditingTheme] = useState(null);
  const [createThemeModalOpen, setCreateThemeModalOpen] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  // Cargar palabras y temas
  useEffect(() => {
    loadThemes();
  }, []);

  const loadThemes = async () => {
    setThemesLoading(true);
    try {
      const data = await vocabularyService.getCategories();
      setThemes(data || []);
    } catch (err) {
      console.error('Error cargando temas:', err);
    } finally {
      setThemesLoading(false);
    }
  };

  // Debounced search para palabras
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSearch = async (query) => {
    const { data, count } = await searchWords({ query, limit: 50, offset: 0 });
    setWords(data || []);
    setTotalCount(count || 0);
  };

  const handleDeleteWord = async (wordId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta palabra del diccionario global? Esta acción es irreversible.')) {
      await deleteWord(wordId);
      handleSearch(searchTerm);
      showFeedback('Palabra eliminada exitosamente');
    }
  };

  const handleDeleteTheme = async (themeId, themeName) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar la tarjeta del tema "${themeName}"?`)) {
      await vocabularyService.deleteCategory(themeId);
      await loadThemes();
      showFeedback('Tarjeta de tema eliminada');
    }
  };

  const handleSaveTheme = async (themeData) => {
    await vocabularyService.saveCategory(themeData);
    await loadThemes();
    setCreateThemeModalOpen(false);
    setEditingTheme(null);
    showFeedback('Tarjeta de tema guardada correctamente');
  };

  const showFeedback = (text) => {
    setFeedbackMsg(text);
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const openInspector = (word) => {
    setSelectedWord(word);
    setInspectorOpen(true);
  };

  const closeInspector = () => {
    setSelectedWord(null);
    setInspectorOpen(false);
  };

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto font-sans text-left">
      {/* Mensaje de feedback flotante */}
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

      {/* Cabecera Principal - Pinterest Board Header */}
      <div className="bg-white border border-[#E5E5E5] rounded-[32px] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-[#0072CE]/10 text-[#0072CE] rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen size={13} />
              <span>Diccionario & Léxico</span>
            </span>
            <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-full text-[10px] font-bold">
              {totalCount} Palabras • {themes.length} Temas
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Gestor de Vocabulario y Tarjetas de Temas
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-xl">
            Base de datos global con los 14 casos de declinación por palabra y catálogo de tarjetas temáticas ilustradas.
          </p>
        </div>

        {/* Pestañas de Navegación Estilo Pills de Pinterest */}
        <div className="flex items-center gap-2 bg-[#E9E9E9] p-1.5 rounded-full">
          <button
            onClick={() => setActiveTab('palabras')}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'palabras'
                ? 'bg-[#111111] text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
              }`}
          >
            <BookOpen size={14} />
            <span>Palabras & 14 Casos</span>
          </button>
          <button
            onClick={() => setActiveTab('temas')}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'temas'
                ? 'bg-[#111111] text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
              }`}
          >
            <LayoutGrid size={14} />
            <span>Tarjetas de Temas ({themes.length})</span>
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* SECCIÓN 1: GESTOR DE PALABRAS Y 14 CASOS                      */}
      {/* ============================================================== */}
      {activeTab === 'palabras' && (
        <div className="space-y-6">
          {/* Barra de Búsqueda y Botón Nueva Palabra */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3 bg-[#E9E9E9] rounded-full px-4 py-2.5 flex-1 min-w-[260px] max-w-md">
              <Search className="text-slate-500" size={16} />
              <input
                type="text"
                placeholder="Buscar palabra en estonio o traducción..."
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

            {!createModalOpen && (
              <button
                className="bg-[#0072CE] hover:bg-[#005bb5] text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-xs flex items-center gap-2"
                onClick={() => { setInspectorOpen(false); setCreateModalOpen(true); }}
              >
                <Plus size={16} />
                <span>Nueva Palabra</span>
              </button>
            )}
          </div>

          {/* Modal / Formulario Nueva Palabra */}
          <AnimatePresence>
            {createModalOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <AdminVocabularyModal
                  onClose={() => setCreateModalOpen(false)}
                  onSave={() => {
                    setCreateModalOpen(false);
                    handleSearch(searchTerm);
                  }}
                />
              </motion.div>
            )}

            {inspectorOpen && selectedWord && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <VocabularyInspector
                  word={selectedWord}
                  onClose={closeInspector}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tabla de Palabras */}
          <div className="bg-white border border-slate-200 overflow-hidden shadow-xs">
            {loading && words.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <Loader2 className="animate-spin mb-2" size={24} />
                <span className="text-xs">Buscando palabras...</span>
              </div>
            ) : words.length === 0 ? (
              <div className="text-center py-20 text-slate-500">
                <p className="text-sm">No se encontraron palabras que coincidan con la búsqueda.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-[#E3F5F7] text-[#002848] uppercase text-[10px] font-bold font-mono border-b border-[#CCE7EB]">
                    <tr>
                      <th className="px-6 py-3.5">Palabra (Estonio)</th>
                      <th className="px-6 py-3.5">Traducción</th>
                      <th className="px-6 py-3.5">Tema / Categoría</th>
                      <th className="px-6 py-3.5 text-right">14 Casos / Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-sans">
                    {words.map((word) => (
                      <tr key={word.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-extrabold text-[#002848]">{word.palabra}</div>
                          <div className="text-xs text-slate-400 font-mono mt-0.5">{word.pronunciacion || '—'}</div>
                        </td>
                        <td className="px-6 py-4 font-semibold text-slate-700">
                          {word.traduccion}
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-[#E3F5F7] text-[#0072CE] border border-[#CCE7EB]">
                            {word.categoria || 'General'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openInspector(word)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#E3F5F7] hover:bg-[#0072CE] text-[#0072CE] hover:text-white border border-[#CCE7EB] text-xs font-bold transition-colors"
                              title="Inspeccionar y editar los 14 casos"
                            >
                              <Edit2 size={13} />
                              <span>14 Casos</span>
                            </button>
                            <button
                              onClick={() => handleDeleteWord(word.id)}
                              className="inline-flex items-center justify-center p-1.5 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 transition-colors"
                              title="Eliminar Palabra"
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
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* SECCIÓN 2: GESTOR DE TARJETAS DE TEMAS CON IMAGEN             */}
      {/* ============================================================== */}
      {activeTab === 'temas' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 bg-white p-6 border border-[#E5E5E5] rounded-[28px] shadow-xs flex-wrap">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Catálogo de Tarjetas Temáticas
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Tarjetas visibles para estudiantes en <strong className="text-slate-700">/vocabulario</strong> con sus portadas e imágenes de contexto.
              </p>
            </div>
            <button
              onClick={() => {
                setEditingTheme(null);
                setCreateThemeModalOpen(true);
              }}
              className="bg-[#0072CE] hover:bg-[#005bb5] text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-xs flex items-center gap-2"
            >
              <Plus size={16} />
              <span>Nuevo Tema / Tarjeta</span>
            </button>
          </div>

          {/* Modal / Editor de Tema */}
          <AnimatePresence>
            {(createThemeModalOpen || editingTheme) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <AdminThemeModal
                  theme={editingTheme}
                  onClose={() => {
                    setCreateThemeModalOpen(false);
                    setEditingTheme(null);
                  }}
                  onSave={handleSaveTheme}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Listado en Pins de Pinterest */}
          {themesLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <Loader2 className="animate-spin mb-2" size={24} />
              <span className="text-xs">Cargando catálogo de tarjetas...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {themes.map((theme) => (
                <div
                  key={theme.id}
                  className="bg-white border border-[#E5E5E5] rounded-[28px] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    {/* Portada / Imagen */}
                    <div className="w-full h-40 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                      {theme.imagen ? (
                        <img
                          src={theme.imagen}
                          alt={theme.nombre}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-slate-400 p-2 text-center">
                          <BookOpen size={28} className="text-[#0072CE] mb-1" strokeWidth={1.5} />
                          <span className="text-[10px] uppercase text-slate-500 font-bold">
                            Sin imagen asignada
                          </span>
                        </div>
                      )}

                      {/* Badges de Nivel y Tipo */}
                      <span className="absolute top-3 left-3 px-3 py-1 bg-white/95 backdrop-blur-xs text-[#0072CE] rounded-full text-xs font-extrabold shadow-xs">
                        {theme.nivel || 'A1'}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 bg-black/60 backdrop-blur-xs text-white rounded-full text-[10px] font-bold capitalize">
                        {theme.tipo ? theme.tipo.replace('_', ' ') : 'Tema'}
                      </span>
                    </div>

                    {/* Contenido de la Tarjeta */}
                    <div className="p-5 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-base font-extrabold text-slate-900 group-hover:text-[#0072CE] transition-colors">
                            {theme.icono} {theme.nombre}
                          </h4>
                          {theme.nombre_estonio && (
                            <span className="text-xs font-semibold text-slate-500 block">
                              {theme.nombre_estonio}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {theme.descripcion || 'Sin descripción configurada.'}
                      </p>
                    </div>
                  </div>

                  {/* Acciones de la Tarjeta */}
                  <div className="p-5 pt-0 border-t border-slate-100 mt-3 flex items-center justify-between">
                    <button
                      onClick={() => {
                        setEditingTheme(theme);
                        setCreateThemeModalOpen(false);
                      }}
                      className="px-4 py-2 bg-[#111111] hover:bg-[#0072CE] text-white rounded-full text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
                    >
                      <Edit2 size={12} />
                      <span>Editar Portada</span>
                    </button>
                    <button
                      onClick={() => handleDeleteTheme(theme.id, theme.nombre)}
                      className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-500 text-red-600 hover:text-white flex items-center justify-center transition-colors"
                      title="Eliminar tema"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminVocabulary;
