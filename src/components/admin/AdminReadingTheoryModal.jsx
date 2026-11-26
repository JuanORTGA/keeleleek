import React, { useState } from 'react';
import { X, Save, BookOpen, Plus, Trash2, HelpCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const AdminReadingTheoryModal = ({ workbook, onClose, onSave }) => {
  const currentReading = workbook?.lectura_teorica || {};

  const [tituloLectura, setTituloLectura] = useState(currentReading.titulo_lectura || '');
  const [subtitulo, setSubtitulo] = useState(currentReading.subtitulo || '');
  const [textoEstonio, setTextoEstonio] = useState(currentReading.texto_estonio || '');
  const [traduccionEspanol, setTraduccionEspanol] = useState(currentReading.traduccion_espanol || '');
  const [notas, setNotas] = useState(
    Array.isArray(currentReading.notas_gramaticales) && currentReading.notas_gramaticales.length > 0
      ? currentReading.notas_gramaticales
      : [
          { frase_estonia: '', caso: '', explicacion: '' }
        ]
  );

  const handleAddNota = () => {
    setNotas(prev => [...prev, { frase_estonia: '', caso: '', explicacion: '' }]);
  };

  const handleRemoveNota = (index) => {
    setNotas(prev => prev.filter((_, i) => i !== index));
  };

  const handleNotaChange = (index, field, value) => {
    setNotas(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tituloLectura.trim() || !textoEstonio.trim()) {
      alert('El título y el texto en estonio son obligatorios');
      return;
    }

    const payload = {
      titulo_lectura: tituloLectura.trim(),
      subtitulo: subtitulo.trim(),
      texto_estonio: textoEstonio.trim(),
      traduccion_espanol: traduccionEspanol.trim(),
      notas_gramaticales: notas.filter(n => n.frase_estonia.trim() || n.explicacion.trim())
    };

    onSave(payload);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className="bg-white rounded-[32px] max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-xs border border-slate-200/80 border border-slate-200 text-left font-sans"
      >
        {/* Cabecera */}
        <div className="p-6 bg-[#E3F5F7] border-b border-[#CCE7EB] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white text-[#0072CE] flex items-center justify-center shadow-xs">
              <BookOpen size={20} />
            </div>
            <div>
              <span className="font-mono text-[10px] font-bold text-[#0072CE] uppercase tracking-wider block">
                Editor de Contenido • Cuaderno de Lectura y Gramática
              </span>
              <h3 className="text-xl font-black text-[#002848]">
                Lectura Teórica & Interpretación: {workbook?.titulo}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white hover:bg-slate-200 border border-slate-200 flex items-center justify-center text-slate-500 font-bold transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Formulario */}
        <form id="reading-form" onSubmit={handleSubmit} className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-xs">
          
          {/* Título y Subtítulo de la Lectura */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block font-bold text-slate-700 uppercase tracking-wide">
                Título de la Lectura <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={tituloLectura}
                onChange={(e) => setTituloLectura(e.target.value)}
                placeholder="Ej. Kus me elame ja töötame?"
                required
                className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:border-[#0072CE] font-semibold text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-bold text-slate-700 uppercase tracking-wide">
                Subtítulo Pedagógico
              </label>
              <input
                type="text"
                value={subtitulo}
                onChange={(e) => setSubtitulo(e.target.value)}
                placeholder="Ej. Análisis de casos locales en contexto real"
                className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:border-[#0072CE] font-semibold text-sm"
              />
            </div>
          </div>

          {/* Textos en Paralelo: Estonio y Español */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Texto en Estonio */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block font-bold text-[#002848] uppercase tracking-wide">
                  Texto Completo en Estonio <span className="text-red-500">*</span>
                </label>
                <span className="text-[10px] text-slate-400 font-mono">Lectura principal</span>
              </div>
              <textarea
                rows={9}
                value={textoEstonio}
                onChange={(e) => setTextoEstonio(e.target.value)}
                placeholder="Escribe aquí la lectura o historia en estonio. Los estudiantes podrán leerla, escuchar cada párrafo con audio nativo y analizar su gramática..."
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl outline-none focus:border-[#0072CE] font-serif text-sm leading-relaxed text-slate-900"
              />
            </div>

            {/* Traducción al Español */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block font-bold text-slate-700 uppercase tracking-wide">
                  Traducción Guía en Español
                </label>
                <span className="text-[10px] text-slate-400 font-mono">Interpretación de apoyo</span>
              </div>
              <textarea
                rows={9}
                value={traduccionEspanol}
                onChange={(e) => setTraduccionEspanol(e.target.value)}
                placeholder="Escribe la traducción paralela en español para que el estudiante pueda verificar su comprensión..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl outline-none focus:border-[#0072CE] font-sans text-xs leading-relaxed text-slate-700"
              />
            </div>
          </div>

          {/* Desglose Gramatical: Notas de Casos y Reglas */}
          <div className="space-y-3 pt-2 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-[#002848] uppercase tracking-wide">
                  Notas de Desglose Gramatical (Teoría Aplicada)
                </h4>
                <p className="text-[11px] text-slate-500">
                  Explica las oraciones o declinaciones clave que aparecen en el texto para que el estudiante aprenda a interpretarlas.
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddNota}
                className="px-3.5 py-1.5 rounded-xl bg-[#E3F5F7] text-[#0072CE] hover:bg-[#0072CE] hover:text-white font-bold text-xs flex items-center gap-1.5 transition-colors border border-[#CCE7EB]"
              >
                <Plus size={14} />
                <span>Añadir Caso / Nota</span>
              </button>
            </div>

            <div className="space-y-3">
              {notas.map((nota, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 relative group">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-slate-400 uppercase">
                      Nota #{idx + 1}
                    </span>
                    {notas.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveNota(idx)}
                        className="text-slate-400 hover:text-red-500 p-1 transition-colors"
                        title="Eliminar nota"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-1">
                        Frase u oración del texto (Estonio)
                      </label>
                      <input
                        type="text"
                        value={nota.frase_estonia}
                        onChange={(e) => handleNotaChange(idx, 'frase_estonia', e.target.value)}
                        placeholder="Ej. elan kaunis Tallinnas"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#0072CE] font-semibold text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-1">
                        Caso gramatical / Regla
                      </label>
                      <input
                        type="text"
                        value={nota.caso}
                        onChange={(e) => handleNotaChange(idx, 'caso', e.target.value)}
                        placeholder="Ej. Inesivo (-s / Kus?)"
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#0072CE] font-mono text-xs text-[#0072CE] font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">
                      Explicación teórica para el estudiante
                    </label>
                    <textarea
                      rows={2}
                      value={nota.explicacion}
                      onChange={(e) => handleNotaChange(idx, 'explicacion', e.target.value)}
                      placeholder="Explica por qué se usa este caso, qué vocal cambia, o qué preposición o verbo rige esta forma..."
                      className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#0072CE] text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </form>

        {/* Pie de acción */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full border border-slate-300 text-slate-600 font-bold hover:bg-slate-100 transition-colors text-xs uppercase tracking-wider"
          >
            Cancelar
          </button>
          <button
            type="submit"
            form="reading-form"
            className="px-7 py-2.5 rounded-full bg-[#002848] hover:bg-[#0072CE] text-white font-bold transition-colors text-xs uppercase tracking-wider shadow-sm flex items-center gap-2"
          >
            <Save size={15} />
            <span>Guardar Lectura Teórica</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminReadingTheoryModal;
