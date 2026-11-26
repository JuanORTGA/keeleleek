import React, { useState } from 'react';
import { 
  X, Plus, Trash2, Volume2, Mic, Headphones, 
  Sparkles, CheckCircle2, MessageSquare, BookOpen
} from 'lucide-react';
import { motion } from 'framer-motion';

export const AdminAudioOralModal = ({ isOpen, onClose, workbook, onSave }) => {
  const existingAudio = workbook?.modulo_oral_audio || {};

  const [titulo, setTitulo] = useState(existingAudio.titulo || 'Kuulamine ja Kõnelemine (Escucha y Habla)');
  const [instrucciones, setInstrucciones] = useState(
    existingAudio.instrucciones || 
    'Escucha atentamente cada frase modelo con pronunciación estonia nativa y luego presiona el micrófono para practicar tu pronunciación en voz alta.'
  );

  // Lista de ejemplos auditivos y orales
  const [ejemplos, setEjemplos] = useState(
    existingAudio.ejemplos && existingAudio.ejemplos.length > 0
      ? existingAudio.ejemplos
      : [
          {
            frase_estonio: '',
            traduccion_espanol: '',
            caso_o_enfoque: '',
            fonetica_guia: '',
            nivel_dificultad: 'A1'
          }
        ]
  );

  if (!isOpen) return null;

  const handleAddEjemplo = () => {
    setEjemplos(prev => [
      ...prev,
      {
        frase_estonio: '',
        traduccion_espanol: '',
        caso_o_enfoque: '',
        fonetica_guia: '',
        nivel_dificultad: workbook?.nivel || 'A1'
      }
    ]);
  };

  const handleRemoveEjemplo = (index) => {
    setEjemplos(prev => prev.filter((_, i) => i !== index));
  };

  const handleChangeEjemplo = (index, field, value) => {
    setEjemplos(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleTestAudio = (text) => {
    if (!text || typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = 'et-EE';
    utt.rate = 0.9;
    window.speechSynthesis.speak(utt);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEjemplos = ejemplos.filter(ej => ej.frase_estonio.trim());
    onSave({
      titulo,
      instrucciones,
      ejemplos: cleanEjemplos
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl max-w-3xl w-full p-6 lg:p-8 shadow-xs border border-slate-200/80 border border-slate-200 space-y-6 my-8 max-h-[90vh] flex flex-col"
      >
        {/* Cabecera del Modal */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-[#0072CE] text-white flex items-center justify-center shadow-md">
              <Headphones size={20} />
            </span>
            <div>
              <h3 className="font-bold text-lg text-[#002244]">
                Módulo de Escucha y Habla Interactiva
              </h3>
              <p className="text-xs text-slate-500">
                Configura los modelos fonéticos y retos de pronunciación para: <strong className="text-slate-800">{workbook?.titulo}</strong>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-6 flex-1 overflow-y-auto pr-2 text-xs">
          {/* Título e Instrucciones Generales */}
          <div className="grid grid-cols-1 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Título del Módulo Oral
              </label>
              <input
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                required
                placeholder="Kuulamine ja Kõnelemine (Escucha y Habla)"
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#0072CE] text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Instrucciones Didácticas para el Estudiante
              </label>
              <textarea
                value={instrucciones}
                onChange={(e) => setInstrucciones(e.target.value)}
                rows={2}
                placeholder="Explica cómo escuchar y cómo usar el micrófono para hablar..."
                className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#0072CE] text-xs leading-relaxed"
              />
            </div>
          </div>

          {/* Lista de Ejemplos de Escucha y Práctica Oral */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                  <Mic size={16} className="text-[#0072CE]" />
                  Frases Modelo de Pronunciación y Reconocimiento ({ejemplos.length})
                </span>
                <p className="text-[11px] text-slate-500">
                  Cada frase incluye audio nativo y un botón con micrófono para que el usuario hable y reciba retroalimentación instantánea.
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddEjemplo}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold hover:bg-[#0072CE] transition-all shadow-sm"
              >
                <Plus size={14} />
                <span>Añadir Frase</span>
              </button>
            </div>

            <div className="space-y-3">
              {ejemplos.map((ej, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 transition-all space-y-3 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-[#0072CE] bg-blue-50 px-2 py-0.5 rounded text-[11px]">
                      Frase #{idx + 1}
                    </span>

                    <div className="flex items-center gap-2">
                      {ej.frase_estonio && (
                        <button
                          type="button"
                          onClick={() => handleTestAudio(ej.frase_estonio)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-[#0072CE] px-2 py-1 rounded-lg hover:bg-slate-100"
                          title="Probar sintetizador de voz"
                        >
                          <Volume2 size={13} />
                          <span>Probar Audio</span>
                        </button>
                      )}

                      {ejemplos.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveEjemplo(idx)}
                          className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50"
                          title="Eliminar frase"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Frase en Estonio (Modelo Fonético) *
                      </label>
                      <input
                        type="text"
                        value={ej.frase_estonio}
                        onChange={(e) => handleChangeEjemplo(idx, 'frase_estonio', e.target.value)}
                        placeholder="Ej. Ma elan ilusas Tallinnas."
                        className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE] text-xs font-serif font-bold text-[#002244]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Traducción en Español *
                      </label>
                      <input
                        type="text"
                        value={ej.traduccion_espanol}
                        onChange={(e) => handleChangeEjemplo(idx, 'traduccion_espanol', e.target.value)}
                        placeholder="Ej. Vivo en la hermosa Tallin."
                        className="w-full px-3 py-2 border rounded-xl outline-none focus:border-[#0072CE] text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Enfoque Gramatical / Caso
                      </label>
                      <input
                        type="text"
                        value={ej.caso_o_enfoque}
                        onChange={(e) => handleChangeEjemplo(idx, 'caso_o_enfoque', e.target.value)}
                        placeholder="Ej. Inesivo (-s) / Kus?"
                        className="w-full px-3 py-1.5 border rounded-xl outline-none focus:border-[#0072CE] text-xs font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        Guía Fonética o Consejo de Pronunciación
                      </label>
                      <input
                        type="text"
                        value={ej.fonetica_guia}
                        onChange={(e) => handleChangeEjemplo(idx, 'fonetica_guia', e.target.value)}
                        placeholder="Ej. Pronuncia la 'i' larga y acentúa la primera sílaba."
                        className="w-full px-3 py-1.5 border rounded-xl outline-none focus:border-[#0072CE] text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Botones de acción del Modal */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#005bb5] text-white font-bold shadow-md transition-all active:scale-95"
            >
              <CheckCircle2 size={16} />
              <span>Guardar Módulo de Escucha y Habla</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminAudioOralModal;
