import React, { useState, useEffect } from 'react';
import { useAdminVocabulary } from '../../hooks/useAdminVocabulary';
import { X, Save, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';

// Nombres de los 14 casos en Estonio
const ESTONIAN_CASES = [
  'nominativo', 'genitivo', 'partitivo', 'ilativo', 'inesivo', 'elativo', 
  'alativo', 'adesivo', 'ablativo', 'translativo', 'terminativo', 'esivo', 
  'abesivo', 'comitativo'
];

export const VocabularyInspector = ({ word, onClose }) => {
  const { getWordCases, updateWordCase, createWordCase, updateWord, loading } = useAdminVocabulary();
  
  const [cases, setCases] = useState({});
  const [audioUrl, setAudioUrl] = useState('');
  const [fetching, setFetching] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (word) {
      setAudioUrl(word.audio_url || '');
      loadCases();
    }
  }, [word]);

  const loadCases = async () => {
    setFetching(true);
    const data = await getWordCases(word.id);
    
    // Map cases by their name for easy editing
    const casesMap = {};
    if (data) {
      data.forEach(c => {
        casesMap[c.caso_nombre] = c;
      });
    }
    
    // Fill missing cases with empty strings
    ESTONIAN_CASES.forEach(caseName => {
      if (!casesMap[caseName]) {
        casesMap[caseName] = {
          caso_nombre: caseName,
          forma: '',
          forma_plural: '',
          isNew: true
        };
      }
    });

    setCases(casesMap);
    setFetching(false);
  };

  const handleInputChange = (caseName, field, value) => {
    setCases(prev => ({
      ...prev,
      [caseName]: {
        ...prev[caseName],
        [field]: value
      }
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      // Save Word level info (audio_url)
      await updateWord(word.id, { audio_url: audioUrl });

      // We will iterate and save/update only those that have a form
      for (const caseName of ESTONIAN_CASES) {
        const caseData = cases[caseName];
        if (caseData.forma.trim() !== '') {
          if (caseData.isNew) {
            // Create new
            await createWordCase(word.id, {
              caso_nombre: caseName,
              forma: caseData.forma,
              forma_plural: caseData.forma_plural || null
            });
          } else {
            // Update existing
            await updateWordCase(caseData.id, {
              forma: caseData.forma,
              forma_plural: caseData.forma_plural || null
            });
          }
        }
      }
      setMessage({ type: 'success', text: 'Datos y casos gramaticales guardados correctamente.' });
      setTimeout(() => setMessage(null), 3000);
      
      // Reload to ensure IDs are updated for new cases
      await loadCases();
    } catch (error) {
      setMessage({ type: 'error', text: 'Ocurrió un error al guardar los casos.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full mb-8">
      <Card className="w-full flex flex-col bg-white shadow-md border border-[#0072CE]/20 relative p-0 overflow-hidden rounded-[24px]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-slate-100 bg-white sticky top-0 z-10">
          <div>
            <span className="inline-block px-2.5 py-1 bg-blue-50 text-[#0072CE] text-[10px] font-bold tracking-widest uppercase rounded-md mb-3">
              Inspección de Casos • {word.categoria}
            </span>
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
              {word.palabra}
              <span className="text-lg text-slate-400 font-medium ml-3 bg-slate-100 px-3 py-1 rounded-lg">
                {word.traduccion}
              </span>
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-all self-start -mt-2 -mr-2"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50/50">
          
          {/* Audio Link Editor */}
          <div className="mb-8 p-6 bg-white border border-slate-100 rounded-[32px] shadow-sm max-w-xl">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-4">Archivo de Audio (Pronunciación)</h3>
            <Input
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
              placeholder="https://ejemplo.com/audio.mp3"
              className="!bg-slate-50"
            />
            {audioUrl && (
              <p className="text-xs text-emerald-600 mt-2 font-medium flex items-center gap-1">
                <CheckCircle size={14} /> Link de audio configurado
              </p>
            )}
          </div>

          {fetching ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <Loader2 className="animate-spin mb-2" size={32} />
              <span className="text-sm">Cargando 14 casos gramaticales...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ESTONIAN_CASES.map(caseName => {
                const data = cases[caseName];
                return (
                  <div key={caseName} className="p-6 md:p-8 bg-white border border-slate-100 rounded-[32px] shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-4 border-b border-slate-100 pb-3">
                      {caseName}
                    </h3>
                    <div className="space-y-3">
                      <Input
                        label="Singular"
                        value={data?.forma || ''}
                        onChange={(e) => handleInputChange(caseName, 'forma', e.target.value)}
                        placeholder={`Ej: ${word.palabra} (singular)`}
                        className="!bg-slate-50"
                      />
                      <Input
                        label="Plural (Opcional)"
                        value={data?.forma_plural || ''}
                        onChange={(e) => handleInputChange(caseName, 'forma_plural', e.target.value)}
                        placeholder={`Ej: ${word.palabra} (plural)`}
                        className="!bg-slate-50"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 md:p-8 border-t border-slate-100 bg-white">
          <div className="flex-1">
            {message && (
              <div className={`flex items-center gap-2 text-xs uppercase tracking-wider font-bold ${message.type === 'error' ? 'text-red-500' : 'text-emerald-600'}`}>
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
              disabled={saving || fetching}
              className="px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#0072CE] hover:bg-[#005ba4] text-white flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-2xs border border-slate-200/70 min-w-[180px]"
            >
              {saving ? <Loader2 className="animate-spin mr-2" size={16} /> : <Save size={16} className="mr-2" />}
              {saving ? 'Guardando...' : 'Guardar Casos'}
            </button>
          </div>
        </div>

      </Card>
    </div>
  );
};

export default VocabularyInspector;
