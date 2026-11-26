import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle, CheckCircle, RefreshCw, Info } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { useAdminEjercicios } from '../../hooks/useAdminEjercicios';

export const AdminEjercicioModal = ({ onClose, onSave, ejercicioToEdit }) => {
  const { createEjercicio, updateEjercicio, getLeccionesList } = useAdminEjercicios();
  
  const [lecciones, setLecciones] = useState([]);
  const [selectedLeccion, setSelectedLeccion] = useState('');
  
  const [rawText, setRawText] = useState('');
  const [parsedChunks, setParsedChunks] = useState([]);
  
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadLecciones();
    
    if (ejercicioToEdit) {
      setSelectedLeccion(ejercicioToEdit.leccion_id);
      
      // Reconstruct rawText from sentence and answers
      if (ejercicioToEdit.contenido && ejercicioToEdit.contenido.oracion) {
        let text = ejercicioToEdit.contenido.oracion;
        const answers = ejercicioToEdit.contenido.respuestas || [];
        
        // Replace ___ with **answer**
        answers.forEach(ans => {
          text = text.replace('___', `**${ans}**`);
        });
        
        setRawText(text);
      }
    }
  }, [ejercicioToEdit]);

  const loadLecciones = async () => {
    const data = await getLeccionesList();
    setLecciones(data || []);
  };

  // Parses the text looking for **word**
  const parseText = () => {
    if (!rawText.trim()) return;

    // Split text using Regex to capture everything inside ** **
    const parts = rawText.split(/(\*\*.*?\*\*)/g);
    
    let indexCount = 0;
    const newChunks = parts.map((part) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const text = part.substring(2, part.length - 2);
        return {
          id: `chunk-${indexCount++}`,
          text: text,
          isGap: true
        };
      } else if (part.length > 0) {
        // We will split normal text by words so the user can click any word to make it a gap later
        const words = part.match(/\S+|\s+/g) || [];
        return words.map(w => ({
          id: `chunk-${indexCount++}`,
          text: w,
          isGap: false,
          isWhitespace: /\s/.test(w)
        }));
      }
      return null;
    }).flat().filter(Boolean);

    setParsedChunks(newChunks);
  };

  // Toggle a word to be a gap or normal text
  const toggleGap = (id) => {
    setParsedChunks(prev => prev.map(chunk => {
      if (chunk.id === id && !chunk.isWhitespace) {
        return { ...chunk, isGap: !chunk.isGap };
      }
      return chunk;
    }));
  };

  const handleSave = async () => {
    if (!selectedLeccion) {
      setMessage({ type: 'error', text: 'Selecciona una lección primero.' });
      return;
    }
    
    const gaps = parsedChunks.filter(c => c.isGap).map(c => c.text);
    if (gaps.length === 0) {
      setMessage({ type: 'error', text: 'Debes definir al menos un hueco (gap) en el texto.' });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      // Reconstruct full text and options
      let fullSentence = '';
      let options = [];
      let correctAnswer = [];

      parsedChunks.forEach(chunk => {
        if (chunk.isGap) {
          fullSentence += '___';
          options.push(chunk.text);
          correctAnswer.push(chunk.text);
        } else {
          fullSentence += chunk.text;
        }
      });

      // Simple implementation: "completar_espacios" type
      const ejercicioData = {
        leccion_id: selectedLeccion,
        tipo: 'completar_espacios',
        instrucciones: 'Completa los espacios en blanco de la siguiente oración.',
        contenido: {
          oracion: fullSentence.trim(),
          opciones: options, // In a real scenario we could add distractors here
          respuestas: correctAnswer
        }
      };

      if (ejercicioToEdit) {
        await updateEjercicio(ejercicioToEdit.id, ejercicioData);
        setMessage({ type: 'success', text: 'Ejercicio actualizado exitosamente.' });
      } else {
        await createEjercicio(ejercicioData);
        setMessage({ type: 'success', text: 'Ejercicio creado exitosamente.' });
      }
      
      setTimeout(() => {
        onSave();
      }, 1500);

    } catch (error) {
      setMessage({ type: 'error', text: 'Error al guardar el ejercicio.' });
      setSaving(false);
    }
  };

  return (
    <div className="w-full mb-8">
      <Card className="w-full flex flex-col bg-white shadow-md border border-[#0072CE]/20 relative p-0 overflow-hidden rounded-[24px]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-slate-100 bg-white">
          <div>
            <span className="inline-block px-2.5 py-1 bg-blue-50 text-[#0072CE] text-[10px] font-bold tracking-widest uppercase rounded-md mb-3">
              Ejercicio Interactivo
            </span>
            <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Nuevo ejercicio: Completar huecos</h2>
            <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4 flex gap-3 text-xs text-[#0072CE] font-sans font-medium mt-3 leading-relaxed">
              <Info size={16} className="flex-shrink-0 mt-0.5" />
              <div>
                Escribe una oración completa y encierra las respuestas entre <strong className="text-slate-900">** **</strong>, o haz clic en las palabras en la visualización de la derecha para convertirlas en huecos interactivos:
                <span className="block font-bold mt-1 text-slate-850 bg-white/80 border border-blue-100/50 py-1.5 px-3 rounded-lg select-all font-sans">
                  Tallinn es la **capital** de **Estonia**.
                </span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-all self-start -mt-2 -mr-2"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Izquierda: Entrada RAW */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 font-sans">Asignar a Lección</label>
                <div className="relative">
                  <select 
                    className="w-full bg-white border border-slate-200/80 rounded-xl py-3.5 px-4 text-sm text-slate-700 focus:outline-none focus:border-[#0072CE] focus:ring-4 focus:ring-[#0072CE]/10 shadow-sm appearance-none font-medium cursor-pointer transition-all"
                    value={selectedLeccion}
                    onChange={(e) => setSelectedLeccion(e.target.value)}
                  >
                    <option value="">-- Selecciona una lección --</option>
                    {Array.isArray(lecciones) && lecciones.map(l => (
                      <option key={l.id} value={l.id}>{l.titulo}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 font-sans">Texto del Ejercicio</label>
                <textarea
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Ejemplo: Tallinn es la **capital** de **Estonia**."
                  className="w-full h-32 bg-white border border-slate-200/80 rounded-xl py-3 px-4 text-sm text-slate-700 focus:outline-none focus:border-[#0072CE] focus:ring-4 focus:ring-[#0072CE]/10 resize-none shadow-sm transition-all font-sans font-medium leading-relaxed"
                />
              </div>

              <button 
                onClick={parseText}
                disabled={!rawText.trim()}
                className="w-full flex items-center justify-center px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#0072CE]/10 hover:bg-[#0072CE]/20 text-[#0072CE] transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-[#0072CE]/15 shadow-sm"
              >
                <RefreshCw size={16} className="mr-2" />
                Parsear Oración
              </button>
            </div>

            {/* Derecha: Editor Visual */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 font-sans">Visualización (Clic para Ocultar Palabra)</label>
              <div className="bg-slate-50/50 border border-slate-200/80 rounded-xl p-6 min-h-[240px] shadow-inner flex flex-wrap content-start gap-y-3 gap-x-1">
                {parsedChunks.length === 0 ? (
                  <div className="w-full text-center text-slate-400 mt-10 text-sm">
                    Parsea el texto primero para visualizar las fichas del ejercicio.
                  </div>
                ) : (
                  parsedChunks.map(chunk => {
                    if (chunk.isWhitespace) {
                      return <span key={chunk.id} className="whitespace-pre">{chunk.text}</span>;
                    }
                    return (
                      <button
                        key={chunk.id}
                        onClick={() => toggleGap(chunk.id)}
                        className={`inline-block mx-0.5 px-2.5 py-1 rounded-lg transition-all font-medium text-sm font-sans ${
                          chunk.isGap 
                            ? 'bg-[#0072CE] text-white shadow-md transform -translate-y-0.5' 
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/50'
                        }`}
                      >
                        {chunk.text}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 md:p-8 border-t border-slate-100 bg-white mt-auto">
          <div className="flex-1">
            {message && (
              <div className={`flex items-center gap-2 text-xs uppercase font-bold tracking-wider ${message.type === 'error' ? 'text-red-500' : 'text-emerald-600'}`}>
                {message.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
                {message.text}
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose} 
              disabled={saving}
              className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSave} 
              disabled={saving || parsedChunks.length === 0}
              className="px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#0072CE] hover:bg-[#005CAD] text-white flex items-center transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-2xs border border-slate-200/70"
            >
              {saving ? 'Guardando...' : 'Guardar Ejercicio'}
            </button>
          </div>
        </div>

      </Card>
    </div>
  );
};

export default AdminEjercicioModal;
