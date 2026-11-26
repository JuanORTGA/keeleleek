import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle, CheckCircle, RefreshCw, Info } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { useAdminExamenes } from '../../hooks/useAdminExamenes';
import { supabase } from '../../lib/supabase'; // We'll need this to insert to examenes_pool directly for now

export const AdminExamenModal = ({ onClose, onSave }) => {
  const { getExamenes } = useAdminExamenes();
  
  const [examenes, setExamenes] = useState([]);
  const [selectedExamen, setSelectedExamen] = useState('');
  
  const [rawText, setRawText] = useState('');
  const [parsedQuestions, setParsedQuestions] = useState([]);
  
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadExamenes();
  }, []);

  const loadExamenes = async () => {
    const data = await getExamenes();
    setExamenes(data);
  };

  const parseText = () => {
    if (!rawText.trim()) return;

    // Split by newlines (each line is a question)
    const lines = rawText.split('\n').map(l => l.trim()).filter(l => l);
    
    const newQuestions = [];
    
    lines.forEach(line => {
      // Expected format: PREGUNTA? || OpcionA, OpcionB, OpcionC || RESPUESTA
      const parts = line.split('||').map(p => p.trim());
      
      if (parts.length >= 3) {
        const pregunta = parts[0];
        const opciones = parts[1].split(',').map(o => o.trim()).filter(o => o);
        const respuesta = parts[2];
        
        newQuestions.push({
          pregunta,
          opciones,
          respuesta_correcta: respuesta,
          tipo_pregunta: 'seleccion_multiple'
        });
      }
    });

    setParsedQuestions(newQuestions);
  };

  const handleSave = async () => {
    if (!selectedExamen) {
      setMessage({ type: 'error', text: 'Selecciona un examen destino primero.' });
      return;
    }
    
    if (parsedQuestions.length === 0) {
      setMessage({ type: 'error', text: 'No hay preguntas válidas para guardar.' });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      // Prepare data for insertion into examenes_pool
      const poolData = parsedQuestions.map(q => ({
        examen_id: selectedExamen,
        pregunta: q.pregunta,
        tipo_pregunta: q.tipo_pregunta,
        opciones: q.opciones,
        respuesta_correcta: q.respuesta_correcta
      }));

      const { error } = await supabase
        .from('examenes_pool')
        .insert(poolData);

      if (error) throw error;
      
      setMessage({ type: 'success', text: `${parsedQuestions.length} preguntas importadas exitosamente.` });
      setTimeout(() => {
        onSave();
      }, 1500);

    } catch (error) {
      console.error(error);
      setMessage({ type: 'error', text: 'Error al guardar las preguntas.' });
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
              Importador de Exámenes
            </span>
            <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Importador rápido de preguntas</h2>
            <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4 flex gap-3 text-xs text-[#0072CE] font-sans font-medium mt-3 leading-relaxed">
              <Info size={16} className="flex-shrink-0 mt-0.5" />
              <div>
                Pega tus preguntas de forma rápida y sencilla en el cuadro inferior. Cada línea debe seguir este formato exacto:
                <span className="block font-bold mt-1 text-slate-850 bg-white/80 border border-blue-100/50 py-1.5 px-3 rounded-lg select-all">
                  Pregunta? || Opción A, Opción B, Opción C || Respuesta Correcta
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
          
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            
            {/* Izquierda: Entrada RAW */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 font-sans">Asignar a Examen (Pool)</label>
                <div className="relative">
                  <select 
                    className="w-full bg-white border border-slate-200/80 rounded-xl py-3.5 px-4 text-sm text-slate-700 focus:outline-none focus:border-[#0072CE] focus:ring-4 focus:ring-[#0072CE]/10 shadow-sm appearance-none font-medium cursor-pointer transition-all"
                    value={selectedExamen}
                    onChange={(e) => setSelectedExamen(e.target.value)}
                  >
                    <option value="" className="bg-white text-slate-700">-- Selecciona un examen existente --</option>
                    {examenes.map(e => (
                      <option key={e.id} value={e.id} className="bg-white text-slate-800 font-medium">
                        {e.titulo} {e.modulos ? `(Módulo: ${e.modulos.nombre})` : ''}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
                {examenes.length === 0 && (
                  <p className="text-xs text-amber-500 mt-2 font-medium">No hay exámenes registrados. Crea uno primero.</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 font-sans">Bloque de Preguntas</label>
                <textarea
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Ejemplo:&#10;¿Cómo se dice Hola? || Tere, Head aega, Aitäh || Tere&#10;¿Cuál es la capital de Estonia? || Riga, Tallinn, Helsinki || Tallinn"
                  className="w-full h-48 bg-white text-slate-700 font-sans text-sm border border-slate-200/80 rounded-xl py-4 px-4 focus:outline-none focus:border-[#0072CE] focus:ring-4 focus:ring-[#0072CE]/10 resize-none shadow-sm transition-all leading-relaxed placeholder:text-slate-400 font-medium"
                />
              </div>

              <button 
                onClick={parseText}
                disabled={!rawText.trim()}
                className="w-full flex items-center justify-center px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#0072CE]/10 hover:bg-[#0072CE]/20 text-[#0072CE] transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-[#0072CE]/15 shadow-sm"
              >
                <RefreshCw size={16} className="mr-2" />
                Validar y Extraer Preguntas
              </button>
            </div>

            {/* Derecha: Previsualización */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 font-sans">Preguntas Extraídas ({parsedQuestions.length})</label>
              <div className="bg-slate-50/50 border border-slate-200/80 rounded-xl p-4 h-[350px] overflow-y-auto shadow-inner space-y-4">
                {parsedQuestions.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-center text-slate-400 text-sm">
                    Esperando formato válido...
                  </div>
                ) : (
                  parsedQuestions.map((q, idx) => (
                    <div key={idx} className="bg-white border border-slate-100 shadow-sm rounded-xl p-4">
                      <p className="font-bold text-sm text-slate-800 mb-3">{idx + 1}. {q.pregunta}</p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {q.opciones.map((opt, i) => (
                          <span key={i} className="text-[11px] font-sans font-bold bg-slate-50 text-slate-650 px-2.5 py-1 rounded-lg border border-slate-100/60">
                            {opt}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-emerald-650 font-bold flex items-center gap-1.5">
                        <CheckCircle size={14} /> Correcta: <span className="underline decoration-emerald-350 underline-offset-2">{q.respuesta_correcta}</span>
                      </p>
                    </div>
                  ))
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
              disabled={saving || parsedQuestions.length === 0}
              className="px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#0072CE] hover:bg-[#005CAD] text-white flex items-center transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-2xs border border-slate-200/70"
            >
              {saving ? 'Importando...' : 'Importar al Pool'}
            </button>
          </div>
        </div>

      </Card>
    </div>
  );
};

export default AdminExamenModal;
