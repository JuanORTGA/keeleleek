import React, { useState } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';
import { useAdminVocabulary } from '../../hooks/useAdminVocabulary';
import { vocabularyService } from '../../services/vocabularyService';
import { motion } from 'framer-motion';

const AdminVocabularyModal = ({ onClose, onSave }) => {
  const { createWord } = useAdminVocabulary();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    palabra: '',
    traduccion: '',
    pronunciacion: '',
    categoria: 'General'
  });

  const [categoriesList, setCategoriesList] = useState([]);

  React.useEffect(() => {
    vocabularyService.getCategories().then(cats => {
      if (cats && cats.length > 0) setCategoriesList(cats);
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.palabra || !formData.traduccion) {
      setError('La palabra y la traducción son obligatorias.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await createWord({
        ...formData,
        etiquetas: [formData.categoria.toLowerCase()]
      });
      onSave();
    } catch (err) {
      setError(err.message || 'Error al guardar la palabra.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full mb-8">
      <div className="bg-white border border-[#0072CE]/20 rounded-[24px] shadow-md w-full overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-slate-100 bg-white">
          <div>
            <span className="inline-block px-2.5 py-1 bg-blue-50 text-[#0072CE] text-[10px] font-bold tracking-widest uppercase rounded-md mb-3">
              Entrada de Diccionario
            </span>
            <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Agregar nueva palabra</h2>
          </div>
          <button onClick={onClose} className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-all self-start -mt-2 -mr-2">
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50/50">
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-500 text-xs font-bold uppercase tracking-wider flex items-center gap-2 border border-red-100">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <form id="vocab-form" onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">palabra en estonio <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="palabra"
                  value={formData.palabra}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-white border border-slate-200/80 rounded-xl focus:border-[#0072CE] focus:ring-4 focus:ring-[#0072CE]/10 outline-none transition-all text-sm shadow-sm font-medium"
                  placeholder="Ej. Aitäh"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">traducción <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="traduccion"
                  value={formData.traduccion}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-white border border-slate-200/80 rounded-xl focus:border-[#0072CE] focus:ring-4 focus:ring-[#0072CE]/10 outline-none transition-all text-sm shadow-sm font-medium"
                  placeholder="Ej. Gracias"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">pronunciación figurada (opcional)</label>
              <input
                type="text"
                name="pronunciacion"
                value={formData.pronunciacion}
                onChange={handleChange}
                className="w-full px-4 py-3.5 bg-white border border-slate-200/80 rounded-xl focus:border-[#0072CE] focus:ring-4 focus:ring-[#0072CE]/10 outline-none transition-all text-sm shadow-sm font-medium text-slate-700"
                placeholder="Ej. /ɑitæh/"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Tema / Tarjeta de Categoría
              </label>
              <div className="space-y-2">
                {categoriesList.length > 0 && (
                  <select
                    value={formData.categoria}
                    onChange={(e) => setFormData(prev => ({ ...prev, categoria: e.target.value }))}
                    className="w-full px-4 py-3 bg-white border border-slate-200/80 rounded-xl focus:border-[#0072CE] outline-none text-sm font-semibold text-[#002848]"
                  >
                    <option value="">-- Selecciona una tarjeta de tema existente --</option>
                    {categoriesList.map(cat => (
                      <option key={cat.id} value={cat.nombre}>
                        {cat.icono} {cat.nombre} ({cat.nombre_estonio || cat.nivel})
                      </option>
                    ))}
                  </select>
                )}
                <input
                  type="text"
                  name="categoria"
                  value={formData.categoria}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-slate-200/80 rounded-xl focus:border-[#0072CE] outline-none text-sm shadow-sm font-medium"
                  placeholder="O escribe una categoría personalizada..."
                />
              </div>
            </div>
          </form>
        </div>

        <div className="p-6 md:p-8 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto">
          <button 
            type="button" 
            onClick={onClose}
            className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            form="vocab-form"
            disabled={loading}
            className="px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#0072CE] hover:bg-[#005CAD] transition-all flex items-center gap-2 disabled:opacity-50 shadow-md hover:shadow-2xs border border-slate-200/70"
          >
            {loading ? <span className="animate-pulse">Guardando...</span> : <><Save size={16} /> Guardar Palabra</>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminVocabularyModal;
