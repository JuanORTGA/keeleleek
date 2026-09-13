import React, { useState, useEffect } from 'react';
import { useAdminVocabulary } from '../../hooks/useAdminVocabulary';
import { Search, Edit2, Trash2, Filter, Loader2, BookOpen, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import VocabularyInspector from '../../components/admin/VocabularyInspector';
import AdminVocabularyModal from '../../components/admin/AdminVocabularyModal';

export const AdminVocabulary = () => {
  const { searchWords, deleteWord, loading } = useAdminVocabulary();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [words, setWords] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  
  const [selectedWord, setSelectedWord] = useState(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  // Debounced search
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

  const handleDelete = async (wordId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta palabra del diccionario global? Esta acción es irreversible.')) {
      await deleteWord(wordId);
      handleSearch(searchTerm); // Refresh list
    }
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
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>

          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-2 flex items-center gap-2 whitespace-nowrap">
            <BookOpen className="text-[#0072CE] w-6 h-6" />
            Gestor de Vocabulario
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Diccionario global: {totalCount} palabras registradas.
          </p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto bg-white p-2 rounded-full border border-slate-100 shadow-sm">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Buscar por palabra o traducción..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 pr-4 py-2 bg-transparent text-sm w-full outline-none"
            />
          </div>
          {!createModalOpen && (
            <button 
              className="bg-black hover:bg-slate-800 text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center transition-all shadow-md hover:shadow-lg whitespace-nowrap" 
              onClick={() => { setInspectorOpen(false); setCreateModalOpen(true); }}
            >
              <Plus size={16} className="mr-2" />
              Nueva Palabra
            </button>
          )}
          <button className="px-4 py-2.5 rounded-full text-slate-500 hover:bg-slate-100 transition-colors" title="Filtros avanzados">
            <Filter size={16} />
          </button>
        </div>
      </div>

      {/* Editor Forms */}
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

      <Card className="p-0 overflow-hidden rounded-[32px] border-slate-100 shadow-sm">
        {loading && words.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Loader2 className="animate-spin mb-2" size={24} />
            <span className="text-sm">Buscando palabras...</span>
          </div>
        ) : words.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <p>No se encontraron palabras que coincidan con la búsqueda.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold font-sans border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Palabra (Estonio)</th>
                  <th className="px-6 py-4">Traducción</th>
                  <th className="px-6 py-4">Categoría</th>
                  <th className="px-6 py-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {words.map((word) => (
                  <tr key={word.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-[#0072CE]">{word.palabra}</div>
                      <div className="text-xs text-slate-550 font-sans font-medium mt-0.5">{word.pronunciacion || '---'}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-700">
                      {word.traduccion}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded border text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-600 border-slate-200">
                        {word.categoria}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openInspector(word)}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0072CE]/5 text-[#0072CE] hover:bg-[#0072CE] hover:text-white transition-all shadow-sm"
                          title="Inspeccionar / Editar Casos"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(word.id)}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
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
      </Card>
    </div>
  );
};

export default AdminVocabulary;
