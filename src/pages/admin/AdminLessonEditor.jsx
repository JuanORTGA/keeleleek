import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useLessonStore } from '../../stores/useLessonStore';
import { 
  ArrowLeft, Save, FileText, CheckCircle, Zap, RefreshCw, Eye, BookOpen, 
  AlertCircle, Plus, Trash2, Image, MessageCircle, Sparkles, GraduationCap, 
  Compass, MessageSquareQuote, PenTool, Lightbulb, Layers, Download, Check
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

// Dynamic lazy import of local JSON lessons for canonical syncing
const localLessonModules = import.meta.glob('../../content/lecciones/*.json');

export const AdminLessonEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('teoria'); // 'teoria', 'cuaderno', 'continuidad', 'dialogos'
  
  // RAW text for parser
  const [rawText, setRawText] = useState('');

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('lecciones')
          .select(`
            *,
            modulos ( id, nombre )
          `)
          .eq('id', id)
          .single();
          
        if (error) throw error;

        // Asegurar estructura base completa si el contenido está vacío
        if (!data.contenido) data.contenido = {};
        if (!data.contenido.teoria) data.contenido.teoria = { introduccion: '', reglas: '', cultura: '' };
        if (!data.contenido.dialogo) data.contenido.dialogo = [];
        if (!data.contenido.imagenes) data.contenido.imagenes = [];
        if (!data.contenido.ejemplos) data.contenido.ejemplos = [];
        
        // Estructuras canónicas de Cuaderno y Continuidad
        if (!data.contenido.tarea_cuaderno) {
          data.contenido.tarea_cuaderno = {
            titulo: 'Tarea para el Cuaderno: Práctica y Escritura a Mano',
            instrucciones: 'Copia estos ejercicios a mano en tu cuaderno o libreta para afianzar la memoria ortográfica.',
            guia_apoyo: { resumen_rapido: '', errores_comunes: '', consejo_estudio: '' },
            secciones: []
          };
        }
        if (!data.contenido.ingrediente_anterior) {
          data.contenido.ingrediente_anterior = { titulo: '', resumen: '', conexion: '' };
        }
        if (!data.contenido.siguiente_ingrediente) {
          data.contenido.siguiente_ingrediente = { titulo: '', descripcion: '', puente: '' };
        }
        if (!data.contenido.objetivos) {
          data.contenido.objetivos = Array.isArray(data.objetivos) ? data.objetivos : [];
        }
        
        setLesson(data);
      } catch (err) {
        console.error('Error fetching lesson:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchLesson();
  }, [id]);

  const handleSave = async () => {
    try {
      setSaving(true);
      const { error } = await supabase
        .from('lecciones')
        .update({
          titulo: lesson.titulo,
          publicada: lesson.publicada,
          objetivos: lesson.contenido.objetivos || lesson.objetivos || [],
          contenido: lesson.contenido
        })
        .eq('id', id);

      if (error) throw error;
      useLessonStore.getState().fetchModules();
      alert('¡Lección y plantilla del cuaderno guardadas correctamente!');
    } catch (err) {
      console.error('Error saving lesson:', err);
      alert('Error al guardar la lección: ' + (err.message || 'Verifica la consola'));
    } finally {
      setSaving(false);
    }
  };

  // Carga e importa la plantilla canónica local (JSON) correspondiente
  const handleLoadCanonicalTemplate = async () => {
    try {
      const candidates = [
        lesson.subtitulo,
        lesson.id_leccion,
        lesson.id
      ].filter(Boolean).map(s => String(s).toLowerCase().trim());

      let matchedLoader = null;
      let matchedName = '';

      for (const [pathKey, loader] of Object.entries(localLessonModules)) {
        const filename = pathKey.split('/').pop().replace('.json', '').toLowerCase();
        if (candidates.some(c => c === filename || filename.endsWith(c) || c.endsWith(filename))) {
          matchedLoader = loader;
          matchedName = filename.toUpperCase();
          break;
        }
      }

      if (!matchedLoader && lesson.subtitulo) {
        // Intento con código numérico (ej. "Lección 1" -> "L001")
        const numMatch = lesson.subtitulo.match(/\d+/);
        if (numMatch) {
          const padded = 'l' + numMatch[0].padStart(3, '0');
          for (const [pathKey, loader] of Object.entries(localLessonModules)) {
            const filename = pathKey.split('/').pop().replace('.json', '').toLowerCase();
            if (filename === padded) {
              matchedLoader = loader;
              matchedName = filename.toUpperCase();
              break;
            }
          }
        }
      }

      if (matchedLoader) {
        const mod = await matchedLoader();
        const raw = mod.default || mod;

        setLesson(prev => ({
          ...prev,
          titulo: raw.titulo || prev.titulo,
          contenido: {
            ...prev.contenido,
            teoria: {
              introduccion: raw.explicacion?.texto || prev.contenido.teoria?.introduccion || '',
              reglas: prev.contenido.teoria?.reglas || '',
              cultura: prev.contenido.teoria?.cultura || ''
            },
            ejemplos: Array.isArray(raw.explicacion?.ejemplos) ? raw.explicacion.ejemplos : prev.contenido.ejemplos,
            dialogo: Array.isArray(raw.dialogos) && raw.dialogos[0]?.lineas ? raw.dialogos[0].lineas.map(l => ({
              personaje: l.hablante || 'Hablante',
              estonio: l.texto || '',
              espanol: l.traduccion || '',
              nota: ''
            })) : prev.contenido.dialogo,
            tarea_cuaderno: raw.tarea_cuaderno || prev.contenido.tarea_cuaderno,
            ingrediente_anterior: raw.ingrediente_anterior || prev.contenido.ingrediente_anterior,
            siguiente_ingrediente: raw.siguiente_ingrediente || prev.contenido.siguiente_ingrediente,
            objetivos: raw.objetivos || prev.contenido.objetivos || []
          }
        }));
        alert(`¡Plantilla canónica de ${matchedName} cargada con éxito! Revisa las secciones del cuaderno y guarda los cambios.`);
      } else {
        alert(`No se detectó un archivo canónico directo para "${lesson.subtitulo || lesson.titulo}". Puedes editar la plantilla manualmente.`);
      }
    } catch (err) {
      console.error('Error cargando plantilla:', err);
      alert('Error: ' + err.message);
    }
  };

  const updateContent = (section, field, value) => {
    setLesson(prev => {
      const newLesson = { ...prev };
      if (section === 'teoria') {
        newLesson.contenido.teoria[field] = value;
      }
      return newLesson;
    });
  };

  // Métodos de Tarea para el Cuaderno
  const updateWorkbook = (field, value) => {
    setLesson(prev => ({
      ...prev,
      contenido: {
        ...prev.contenido,
        tarea_cuaderno: {
          ...(prev.contenido.tarea_cuaderno || {}),
          [field]: value
        }
      }
    }));
  };

  const updateWorkbookGuia = (field, value) => {
    setLesson(prev => ({
      ...prev,
      contenido: {
        ...prev.contenido,
        tarea_cuaderno: {
          ...(prev.contenido.tarea_cuaderno || {}),
          guia_apoyo: {
            ...(prev.contenido.tarea_cuaderno?.guia_apoyo || {}),
            [field]: value
          }
        }
      }
    }));
  };

  const addWorkbookSection = () => {
    const currentSections = lesson.contenido.tarea_cuaderno?.secciones || [];
    const secNumber = currentSections.length + 1;
    const newSec = {
      seccion: `Sección ${secNumber}: Práctica en Cuaderno`,
      tipo: 'analisis',
      instruccion: 'Escribe a mano en tu cuaderno los siguientes ejercicios.',
      items: ['1. Primer ejercicio práctico a transcribir y resolver.']
    };
    updateWorkbook('secciones', [...currentSections, newSec]);
  };

  const updateWorkbookSection = (sIdx, field, value) => {
    const currentSections = [...(lesson.contenido.tarea_cuaderno?.secciones || [])];
    if (currentSections[sIdx]) {
      currentSections[sIdx] = {
        ...currentSections[sIdx],
        [field]: value
      };
      updateWorkbook('secciones', currentSections);
    }
  };

  const removeWorkbookSection = (sIdx) => {
    const currentSections = [...(lesson.contenido.tarea_cuaderno?.secciones || [])];
    currentSections.splice(sIdx, 1);
    updateWorkbook('secciones', currentSections);
  };

  const addWorkbookItem = (sIdx) => {
    const currentSections = [...(lesson.contenido.tarea_cuaderno?.secciones || [])];
    if (currentSections[sIdx]) {
      const currentItems = currentSections[sIdx].items || currentSections[sIdx].ejercicios || [];
      const itemNumber = currentItems.length + 1;
      const updatedItems = [...currentItems, `${itemNumber}. Nuevo ejercicio práctico.`];
      currentSections[sIdx] = {
        ...currentSections[sIdx],
        items: updatedItems
      };
      updateWorkbook('secciones', currentSections);
    }
  };

  const updateWorkbookItem = (sIdx, iIdx, value) => {
    const currentSections = [...(lesson.contenido.tarea_cuaderno?.secciones || [])];
    if (currentSections[sIdx]) {
      const currentItems = [...(currentSections[sIdx].items || currentSections[sIdx].ejercicios || [])];
      currentItems[iIdx] = value;
      currentSections[sIdx] = {
        ...currentSections[sIdx],
        items: currentItems
      };
      updateWorkbook('secciones', currentSections);
    }
  };

  const removeWorkbookItem = (sIdx, iIdx) => {
    const currentSections = [...(lesson.contenido.tarea_cuaderno?.secciones || [])];
    if (currentSections[sIdx]) {
      const currentItems = [...(currentSections[sIdx].items || currentSections[sIdx].ejercicios || [])];
      currentItems.splice(iIdx, 1);
      currentSections[sIdx] = {
        ...currentSections[sIdx],
        items: currentItems
      };
      updateWorkbook('secciones', currentSections);
    }
  };

  // Métodos de Continuidad Pedagógica (Ingredientes)
  const updateIngredienteAnterior = (field, value) => {
    setLesson(prev => ({
      ...prev,
      contenido: {
        ...prev.contenido,
        ingrediente_anterior: {
          ...(prev.contenido.ingrediente_anterior || {}),
          [field]: value
        }
      }
    }));
  };

  const updateSiguienteIngrediente = (field, value) => {
    setLesson(prev => ({
      ...prev,
      contenido: {
        ...prev.contenido,
        siguiente_ingrediente: {
          ...(prev.contenido.siguiente_ingrediente || {}),
          [field]: value
        }
      }
    }));
  };

  // Métodos de Objetivos
  const addObjective = () => {
    const objs = lesson.contenido.objetivos || [];
    setLesson(prev => ({
      ...prev,
      contenido: {
        ...prev.contenido,
        objetivos: [...objs, 'Nuevo objetivo de aprendizaje.']
      }
    }));
  };

  const updateObjective = (idx, value) => {
    const objs = [...(lesson.contenido.objetivos || [])];
    objs[idx] = value;
    setLesson(prev => ({
      ...prev,
      contenido: {
        ...prev.contenido,
        objetivos: objs
      }
    }));
  };

  const removeObjective = (idx) => {
    const objs = [...(lesson.contenido.objetivos || [])];
    objs.splice(idx, 1);
    setLesson(prev => ({
      ...prev,
      contenido: {
        ...prev.contenido,
        objetivos: objs
      }
    }));
  };

  // Métodos de Imágenes y Ejemplos
  const addImage = () => {
    setLesson(prev => {
      const newLesson = { ...prev };
      if (!newLesson.contenido.imagenes) newLesson.contenido.imagenes = [];
      newLesson.contenido.imagenes.push({ url: '', alt: '' });
      return newLesson;
    });
  };

  const updateImage = (index, field, value) => {
    setLesson(prev => {
      const newLesson = { ...prev };
      newLesson.contenido.imagenes[index][field] = value;
      return newLesson;
    });
  };

  const removeImage = (index) => {
    setLesson(prev => {
      const newLesson = { ...prev };
      newLesson.contenido.imagenes.splice(index, 1);
      return newLesson;
    });
  };

  const addEjemplo = () => {
    setLesson(prev => {
      const newLesson = { ...prev };
      if (!newLesson.contenido.ejemplos) newLesson.contenido.ejemplos = [];
      newLesson.contenido.ejemplos.push({ estonio: '', espanol: '' });
      return newLesson;
    });
  };

  const updateEjemplo = (index, field, value) => {
    setLesson(prev => {
      const newLesson = { ...prev };
      newLesson.contenido.ejemplos[index][field] = value;
      return newLesson;
    });
  };

  const removeEjemplo = (index) => {
    setLesson(prev => {
      const newLesson = { ...prev };
      newLesson.contenido.ejemplos.splice(index, 1);
      return newLesson;
    });
  };

  const handleParseText = () => {
    if (!rawText.trim()) return;

    const newContent = { ...lesson.contenido };
    if (!newContent.teoria) newContent.teoria = {};
    if (!newContent.imagenes) newContent.imagenes = [];
    if (!newContent.ejemplos) newContent.ejemplos = [];
    
    const extractSection = (text, startTag, endTags) => {
      const startIndex = text.indexOf(startTag);
      if (startIndex === -1) return null;
      
      let contentStartIndex = startIndex + startTag.length;
      let endIndex = text.length;
      
      for (const tag of endTags) {
        const idx = text.indexOf(tag, contentStartIndex);
        if (idx !== -1 && idx < endIndex) {
          endIndex = idx;
        }
      }
      
      return text.substring(contentStartIndex, endIndex).trim();
    };

    const tags = ['==INTRODUCCION==', '==REGLAS_GRAMATICALES==', '==CULTURA==', '==DIALOGO==', '==IMAGENES==', '==EJEMPLOS=='];

    const intro = extractSection(rawText, '==INTRODUCCION==', tags);
    if (intro) newContent.teoria.introduccion = intro;

    const reglas = extractSection(rawText, '==REGLAS_GRAMATICALES==', tags);
    if (reglas) newContent.teoria.reglas = reglas;

    const cultura = extractSection(rawText, '==CULTURA==', tags);
    if (cultura) newContent.teoria.cultura = cultura;

    // Parseo de Diálogo
    const dialogoRaw = extractSection(rawText, '==DIALOGO==', tags);
    if (dialogoRaw) {
      const lineas = dialogoRaw.split('\n').filter(l => l.trim().length > 0);
      const dialogoArray = [];
      
      for (const linea of lineas) {
        const match = linea.match(/^([^:]+):(.*)/);
        if (match) {
          const personaje = match[1].trim();
          const resto = match[2].trim();
          const partes = resto.split('||').map(p => p.trim());
          
          dialogoArray.push({
            personaje,
            estonio: partes[0] || '',
            espanol: partes[1] || '',
            nota: partes[2] || ''
          });
        }
      }
      if (dialogoArray.length > 0) newContent.dialogo = dialogoArray;
    }

    setLesson({ ...lesson, contenido: newContent });
    setRawText('');
    alert('Texto procesado e insertado correctamente.');
  };

  if (loading) {
    return (
      <div className="p-12 flex justify-center items-center h-[calc(100vh-100px)]">
        <div className="w-8 h-8 rounded-full border-2 border-t-[#0072CE] border-slate-200 animate-spin"></div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="p-8 text-center text-slate-400 font-sans">
        Lección no encontrada.
      </div>
    );
  }

  const tareaCuaderno = lesson.contenido?.tarea_cuaderno;
  const ingredienteAnt = lesson.contenido?.ingrediente_anterior;
  const ingredienteSig = lesson.contenido?.siguiente_ingrediente;
  const objetivosList = lesson.contenido?.objetivos || [];

  return (
    <div className="p-4 md:p-8 max-w-[1700px] mx-auto space-y-6 h-[calc(100vh-80px)] flex flex-col font-sans">
      
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-sm flex-shrink-0">
        <div>
          <div className="flex items-center gap-2 text-xs font-sans font-semibold mb-2">
            <Link to="/admin/lecciones" className="text-slate-500 hover:text-[#0072CE] transition-colors flex items-center gap-1">
              <ArrowLeft size={14} /> Lecciones
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-400">{lesson.modulos?.nombre || 'Módulo'}</span>
            <span className="text-slate-300">/</span>
            <span className="font-mono text-sky-600 font-bold">{lesson.subtitulo || lesson.id_leccion}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{lesson.titulo}</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            type="button"
            onClick={handleLoadCanonicalTemplate}
            className="px-4 py-2.5 bg-sky-50 hover:bg-sky-100 text-[#0072CE] border border-sky-200 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-2xs"
            title="Cargar la plantilla canónica local enriquecida con las 4 secciones y teoría"
          >
            <Download size={15} />
            <span>Sincronizar Plantilla Canónica</span>
          </button>

          <button 
            type="button"
            onClick={() => setLesson({...lesson, publicada: !lesson.publicada})}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              lesson.publicada 
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100 shadow-sm' 
                : 'bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100 hover:text-slate-700 shadow-sm'
            }`}
          >
            <CheckCircle size={15} />
            {lesson.publicada ? 'PUBLICADA' : 'BORRADOR'}
          </button>
          
          <button 
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-2.5 bg-[#0072CE] hover:bg-[#005A9C] text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md hover:shadow-2xs border border-transparent disabled:opacity-50"
          >
            <Save size={15} />
            {saving ? 'GUARDANDO...' : 'GUARDAR CAMBIOS'}
          </button>
        </div>
      </div>

      {/* Split Screen Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-hidden">
        
        {/* Left Column: Editor Tabs */}
        <div className="flex flex-col gap-4 overflow-hidden bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
          
          {/* Editor Tab Navigation */}
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3 flex-wrap">
            <button
              type="button"
              onClick={() => setActiveTab('teoria')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'teoria' 
                  ? 'bg-[#0072CE] text-white shadow-xs' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <BookOpen size={14} />
              <span>Teoría y Gramática</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('cuaderno')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'cuaderno' 
                  ? 'bg-[#0072CE] text-white shadow-xs' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <PenTool size={14} />
              <span>Tarea Cuaderno (Töövihik)</span>
              {tareaCuaderno?.secciones?.length > 0 && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20 font-mono">
                  {tareaCuaderno.secciones.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('continuidad')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'continuidad' 
                  ? 'bg-[#0072CE] text-white shadow-xs' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <Layers size={14} />
              <span>Continuidad y Objetivos</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('dialogos')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'dialogos' 
                  ? 'bg-[#0072CE] text-white shadow-xs' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <MessageCircle size={14} />
              <span>Diálogo y Multimedia</span>
            </button>
          </div>

          {/* Tab Content Panels (Scrollable) */}
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6 pt-2 pb-8">
            
            {/* ──────────────── TAB 1: TEORÍA Y GRAMÁTICA ──────────────── */}
            {activeTab === 'teoria' && (
              <div className="space-y-6">
                {/* Título de la Lección */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
                    <FileText size={14} className="text-[#0072CE]" /> Título Oficial
                  </label>
                  <input 
                    type="text" 
                    value={lesson.titulo}
                    onChange={(e) => setLesson({...lesson, titulo: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 font-bold focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] transition-all"
                  />
                </div>

                {/* Parseador Mágico */}
                <div className="bg-[#F0F7FF] border border-[#D0E2FF] rounded-2xl p-4 space-y-3">
                  <h4 className="font-extrabold text-[#0072CE] text-xs flex items-center gap-2">
                    <Zap size={14} /> Parseador Rápido de Contenido
                  </h4>
                  <p className="text-[11px] text-slate-600 font-medium">
                    Etiquetas: <code className="bg-white px-1.5 py-0.5 rounded border border-[#D0E2FF] text-[#0072CE]">==INTRODUCCION==</code>, <code className="bg-white px-1.5 py-0.5 rounded border border-[#D0E2FF] text-[#0072CE]">==REGLAS_GRAMATICALES==</code>, <code className="bg-white px-1.5 py-0.5 rounded border border-[#D0E2FF] text-[#0072CE]">==CULTURA==</code>, <code className="bg-white px-1.5 py-0.5 rounded border border-[#D0E2FF] text-[#0072CE]">==DIALOGO==</code>
                  </p>
                  <textarea
                    value={rawText}
                    onChange={(e) => setRawText(e.target.value)}
                    placeholder="Pega aquí texto con etiquetas de sección..."
                    className="w-full h-24 bg-white border border-[#D0E2FF] rounded-xl p-3 text-xs text-slate-700 font-mono resize-none"
                  />
                  <button 
                    type="button"
                    onClick={handleParseText}
                    disabled={!rawText.trim()}
                    className="w-full py-2 bg-[#0072CE] hover:bg-[#005A9C] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50"
                  >
                    Procesar e Insertar en Teoría
                  </button>
                </div>

                {/* Campos de Teoría */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Introducción Teórica</label>
                    <textarea
                      value={lesson.contenido.teoria?.introduccion || ''}
                      onChange={(e) => updateContent('teoria', 'introduccion', e.target.value)}
                      className="w-full h-28 bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 leading-relaxed resize-none focus:border-[#0072CE]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Reglas Gramaticales</label>
                    <textarea
                      value={lesson.contenido.teoria?.reglas || ''}
                      onChange={(e) => updateContent('teoria', 'reglas', e.target.value)}
                      className="w-full h-28 bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 leading-relaxed resize-none focus:border-[#0072CE]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Cultura y Contexto Estonio</label>
                    <textarea
                      value={lesson.contenido.teoria?.cultura || ''}
                      onChange={(e) => updateContent('teoria', 'cultura', e.target.value)}
                      className="w-full h-20 bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 leading-relaxed resize-none focus:border-[#0072CE]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ──────────────── TAB 2: TAREA PARA EL CUADERNO (TÖÖVIHIK) ──────────────── */}
            {activeTab === 'cuaderno' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <PenTool size={16} className="text-[#0072CE]" /> Plantilla de Trabajo para Libreta
                    </h3>
                    <p className="text-[11px] text-slate-500 font-medium">
                      Define las secciones de escritura a mano que el alumno transcribirá y resolverá en su cuaderno.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addWorkbookSection}
                    className="px-3 py-1.5 bg-[#0072CE] hover:bg-[#005A9C] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-2xs"
                  >
                    <Plus size={14} /> Añadir Sección
                  </button>
                </div>

                {/* Título e Instrucciones Generales */}
                <div className="grid grid-cols-1 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 uppercase">Título de la Tarea</label>
                    <input
                      type="text"
                      value={tareaCuaderno?.titulo || ''}
                      onChange={(e) => updateWorkbook('titulo', e.target.value)}
                      placeholder="Tarea para el Cuaderno: ..."
                      className="w-full bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-800 font-semibold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 uppercase">Instrucciones Generales</label>
                    <textarea
                      value={tareaCuaderno?.instrucciones || ''}
                      onChange={(e) => updateWorkbook('instrucciones', e.target.value)}
                      placeholder="Copia estos ejercicios a mano con bolígrafo azul o negro..."
                      className="w-full h-16 bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-700 resize-none"
                    />
                  </div>
                </div>

                {/* Guía de Apoyo (Salvavidas) */}
                <div className="bg-[#F0F7FF] border border-[#D0E2FF] p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold text-[#0072CE] flex items-center gap-1.5 uppercase tracking-wider">
                    <Lightbulb size={14} /> Guía de Apoyo Didáctico
                  </h4>
                  
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Resumen Rápido de la Regla:</label>
                    <input
                      type="text"
                      value={tareaCuaderno?.guia_apoyo?.resumen_rapido || ''}
                      onChange={(e) => updateWorkbookGuia('resumen_rapido', e.target.value)}
                      placeholder="Ej. En oraciones negativas usa siempre el partitivo..."
                      className="w-full bg-white border border-[#D0E2FF] rounded-lg py-1.5 px-3 text-xs text-slate-800 font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Errores Comunes a Evitar:</label>
                    <input
                      type="text"
                      value={tareaCuaderno?.guia_apoyo?.errores_comunes || ''}
                      onChange={(e) => updateWorkbookGuia('errores_comunes', e.target.value)}
                      placeholder="Ej. Evita confundir la desinencia del comitativo con la del abesivo..."
                      className="w-full bg-white border border-[#D0E2FF] rounded-lg py-1.5 px-3 text-xs text-slate-800 font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Consejo de Estudio Práctico:</label>
                    <input
                      type="text"
                      value={tareaCuaderno?.guia_apoyo?.consejo_estudio || ''}
                      onChange={(e) => updateWorkbookGuia('consejo_estudio', e.target.value)}
                      placeholder="Ej. Pronuncia cada palabra en voz alta mientras la trazas..."
                      className="w-full bg-white border border-[#D0E2FF] rounded-lg py-1.5 px-3 text-xs text-slate-800 font-medium"
                    />
                  </div>
                </div>

                {/* Lista de Secciones del Cuaderno */}
                <div className="space-y-4">
                  {(!tareaCuaderno?.secciones || tareaCuaderno.secciones.length === 0) ? (
                    <div className="p-6 text-center text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-xs">
                      No hay secciones configuradas. Pulsa en "Añadir Sección" o "Sincronizar Plantilla Canónica".
                    </div>
                  ) : (
                    tareaCuaderno.secciones.map((sec, sIdx) => (
                      <div key={sIdx} className="bg-slate-50/80 rounded-xl border border-slate-200 p-4 space-y-3">
                        <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 pb-2">
                          <div className="flex items-center gap-2 flex-1">
                            <span className="w-6 h-6 rounded-md bg-[#0072CE] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                              {sIdx + 1}
                            </span>
                            <input
                              type="text"
                              value={sec.seccion || sec.titulo || ''}
                              onChange={(e) => updateWorkbookSection(sIdx, 'seccion', e.target.value)}
                              placeholder={`Sección ${sIdx + 1}: Título...`}
                              className="w-full bg-white border border-slate-200 rounded-lg py-1 px-2.5 text-xs text-slate-800 font-bold"
                            />
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              value={sec.tipo || 'analisis'}
                              onChange={(e) => updateWorkbookSection(sIdx, 'tipo', e.target.value)}
                              className="bg-white border border-slate-200 rounded-lg py-1 px-2 text-[11px] font-bold text-slate-700"
                            >
                              <option value="analisis">Análisis</option>
                              <option value="transformacion">Transformación</option>
                              <option value="traduccion_activa">Traducción</option>
                              <option value="redaccion">Redacción</option>
                            </select>

                            <button
                              type="button"
                              onClick={() => removeWorkbookSection(sIdx)}
                              className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                              title="Eliminar sección"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        {/* Instrucción específica de la sección */}
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Instrucción de la sección:</label>
                          <textarea
                            value={sec.instruccion || sec.descripcion || ''}
                            onChange={(e) => updateWorkbookSection(sIdx, 'instruccion', e.target.value)}
                            placeholder="Detalle de lo que el alumno debe hacer en esta sección..."
                            className="w-full h-12 bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-700 resize-none font-medium"
                          />
                        </div>

                        {/* Ítems / Ejercicios de la sección */}
                        <div className="space-y-2 pt-1">
                          <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                            <span>Ítems / Ejercicios a mano:</span>
                            <button
                              type="button"
                              onClick={() => addWorkbookItem(sIdx)}
                              className="text-[#0072CE] hover:text-[#005A9C] font-bold flex items-center gap-1 text-[11px]"
                            >
                              <Plus size={12} /> Añadir Ítem
                            </button>
                          </div>

                          {Array.isArray(sec.items || sec.ejercicios) && (
                            <div className="space-y-1.5">
                              {(sec.items || sec.ejercicios).map((item, iIdx) => (
                                <div key={iIdx} className="flex items-center gap-2">
                                  <span className="w-5 h-5 rounded-md bg-slate-200 text-slate-600 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                                    {iIdx + 1}
                                  </span>
                                  <input
                                    type="text"
                                    value={item}
                                    onChange={(e) => updateWorkbookItem(sIdx, iIdx, e.target.value)}
                                    className="flex-1 bg-white border border-slate-200 rounded-lg py-1 px-2.5 text-xs text-slate-800 font-medium"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => removeWorkbookItem(sIdx, iIdx)}
                                    className="p-1 text-slate-400 hover:text-red-500 rounded transition-colors"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* ──────────────── TAB 3: CONTINUIDAD Y OBJETIVOS ──────────────── */}
            {activeTab === 'continuidad' && (
              <div className="space-y-6">
                {/* Objetivos de Aprendizaje */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                      <GraduationCap size={15} className="text-[#0072CE]" /> Objetivos de Aprendizaje
                    </h4>
                    <button
                      type="button"
                      onClick={addObjective}
                      className="text-[#0072CE] hover:text-[#005A9C] font-bold flex items-center gap-1 text-xs"
                    >
                      <Plus size={13} /> Añadir Objetivo
                    </button>
                  </div>

                  <div className="space-y-2">
                    {objetivosList.map((obj, oIdx) => (
                      <div key={oIdx} className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-sky-100 text-[#0072CE] font-bold text-[10px] flex items-center justify-center shrink-0">
                          {oIdx + 1}
                        </span>
                        <input
                          type="text"
                          value={obj}
                          onChange={(e) => updateObjective(oIdx, e.target.value)}
                          className="flex-1 bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-800 font-medium"
                        />
                        <button
                          type="button"
                          onClick={() => removeObjective(oIdx)}
                          className="p-1 text-slate-400 hover:text-red-500 rounded"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ingrediente Anterior */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                    <Layers size={14} className="text-[#0072CE]" /> Ingrediente Anterior (Conexión Previa)
                  </h4>
                  
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Título de la Lección Anterior:</label>
                    <input
                      type="text"
                      value={ingredienteAnt?.titulo || ''}
                      onChange={(e) => updateIngredienteAnterior('titulo', e.target.value)}
                      placeholder="Ej. Módulo 3: El Trío de Oro..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-800 font-semibold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Resumen del Tema Previo:</label>
                    <textarea
                      value={ingredienteAnt?.resumen || ''}
                      onChange={(e) => updateIngredienteAnterior('resumen', e.target.value)}
                      placeholder="Qué aprendió el alumno en la lección anterior..."
                      className="w-full h-14 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-700 resize-none font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Conexión con esta Lección:</label>
                    <textarea
                      value={ingredienteAnt?.conexion || ''}
                      onChange={(e) => updateIngredienteAnterior('conexion', e.target.value)}
                      placeholder="Por qué este nuevo tema se conecta lógicamente con lo ya visto..."
                      className="w-full h-14 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-700 resize-none font-medium"
                    />
                  </div>
                </div>

                {/* Siguiente Ingrediente */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                    <Compass size={14} className="text-[#0072CE]" /> Siguiente Ingrediente (Anticipación)
                  </h4>
                  
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Título de la Próxima Lección:</label>
                    <input
                      type="text"
                      value={ingredienteSig?.titulo || ''}
                      onChange={(e) => updateSiguienteIngrediente('titulo', e.target.value)}
                      placeholder="Ej. L005: Verbos Básicos..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-800 font-semibold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Descripción del Próximo Paso:</label>
                    <textarea
                      value={ingredienteSig?.descripcion || ''}
                      onChange={(e) => updateSiguienteIngrediente('descripcion', e.target.value)}
                      placeholder="Qué nuevo ingrediente añadirá el estudiante en la siguiente clase..."
                      className="w-full h-14 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-700 resize-none font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">Puente Cognitivo:</label>
                    <textarea
                      value={ingredienteSig?.puente || ''}
                      onChange={(e) => updateSiguienteIngrediente('puente', e.target.value)}
                      placeholder="Cómo se enlaza este aprendizaje con el siguiente reto..."
                      className="w-full h-14 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-700 resize-none font-medium"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ──────────────── TAB 4: DIÁLOGO Y MULTIMEDIA ──────────────── */}
            {activeTab === 'dialogos' && (
              <div className="space-y-6">
                {/* Diálogo */}
                <div className="space-y-3">
                  <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 pb-2">
                    <MessageSquareQuote size={15} className="text-[#0072CE]" /> Diálogo Práctico
                  </h3>
                  
                  {(!lesson.contenido?.dialogo || lesson.contenido.dialogo.length === 0) ? (
                    <p className="text-xs text-slate-400 italic">No hay líneas de diálogo configuradas.</p>
                  ) : (
                    lesson.contenido.dialogo.map((line, idx) => (
                      <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Personaje"
                            value={line.personaje}
                            onChange={(e) => {
                              const newDiag = [...lesson.contenido.dialogo];
                              newDiag[idx].personaje = e.target.value;
                              setLesson({ ...lesson, contenido: { ...lesson.contenido, dialogo: newDiag } });
                            }}
                            className="w-1/3 bg-white border border-slate-200 rounded-lg p-1.5 text-xs font-bold text-slate-800"
                          />
                          <input
                            type="text"
                            placeholder="Frase en Estonio"
                            value={line.estonio}
                            onChange={(e) => {
                              const newDiag = [...lesson.contenido.dialogo];
                              newDiag[idx].estonio = e.target.value;
                              setLesson({ ...lesson, contenido: { ...lesson.contenido, dialogo: newDiag } });
                            }}
                            className="flex-1 bg-white border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800 font-bold"
                          />
                        </div>
                        <input
                          type="text"
                          placeholder="Traducción en Español"
                          value={line.espanol}
                          onChange={(e) => {
                            const newDiag = [...lesson.contenido.dialogo];
                            newDiag[idx].espanol = e.target.value;
                            setLesson({ ...lesson, contenido: { ...lesson.contenido, dialogo: newDiag } });
                          }}
                          className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs text-slate-600 italic"
                        />
                      </div>
                    ))
                  )}
                </div>

                {/* Galería de Imágenes */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                      <Image size={15} className="text-slate-500" /> Galería de Imágenes
                    </h3>
                    <Button variant="secondary" onClick={addImage} className="text-xs py-1 px-2.5">
                      <Plus size={12} className="mr-1" /> Añadir
                    </Button>
                  </div>

                  {lesson.contenido?.imagenes?.map((img, index) => (
                    <div key={index} className="flex gap-2 items-center">
                      <input 
                        type="text" 
                        placeholder="URL de imagen" 
                        value={img.url}
                        onChange={(e) => updateImage(index, 'url', e.target.value)}
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-2.5 text-xs"
                      />
                      <input 
                        type="text" 
                        placeholder="Texto Alt" 
                        value={img.alt}
                        onChange={(e) => updateImage(index, 'alt', e.target.value)}
                        className="w-1/3 bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-2.5 text-xs"
                      />
                      <button onClick={() => removeImage(index)} className="p-1.5 text-red-500 hover:bg-red-50 rounded">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Ejemplos Prácticos */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                      <MessageCircle size={15} className="text-slate-500" /> Ejemplos Prácticos
                    </h3>
                    <Button variant="secondary" onClick={addEjemplo} className="text-xs py-1 px-2.5">
                      <Plus size={12} className="mr-1" /> Añadir
                    </Button>
                  </div>

                  {lesson.contenido?.ejemplos?.map((ej, index) => (
                    <div key={index} className="flex gap-2 items-center bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      <input 
                        type="text" 
                        placeholder="Estonio" 
                        value={ej.estonio}
                        onChange={(e) => updateEjemplo(index, 'estonio', e.target.value)}
                        className="flex-1 bg-white border border-slate-200 rounded py-1 px-2 text-xs font-bold"
                      />
                      <input 
                        type="text" 
                        placeholder="Español" 
                        value={ej.espanol}
                        onChange={(e) => updateEjemplo(index, 'espanol', e.target.value)}
                        className="flex-1 bg-white border border-slate-200 rounded py-1 px-2 text-xs italic"
                      />
                      <button onClick={() => removeEjemplo(index)} className="p-1 text-red-500 hover:bg-red-50 rounded">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Right Column: Live Student Preview */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl flex flex-col shadow-inner overflow-hidden">
          {/* Preview Header */}
          <div className="bg-white border-b border-slate-200 p-3.5 flex items-center justify-between flex-shrink-0 z-10 shadow-2xs">
            <h3 className="font-bold text-slate-800 text-xs flex items-center gap-2 uppercase tracking-wider">
              <Eye size={14} className="text-[#0072CE]" /> Previsualización en Vivo de la Clase
            </h3>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#0072CE] bg-[#F0F7FF] border border-[#D0E2FF] px-2.5 py-0.5 rounded-full">
              Vista del Alumno
            </span>
          </div>

          {/* Preview Content Area */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-slate-100/50">
            <div className="max-w-2xl mx-auto space-y-6 pb-12">
              
              {/* Lección Header Banner */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs text-left space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0072CE] text-white text-[10px]">
                    {lesson.nivel_mcer || 'A1'}
                  </span>
                  <span>·</span>
                  <span>{lesson.modulos?.nombre || 'Módulo'}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">{lesson.titulo}</h2>
              </div>

              {/* Objetivos */}
              {objetivosList.length > 0 && (
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-2.5 text-left">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Check size={14} className="text-emerald-600" /> Objetivos de la Sesión
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {objetivosList.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#0072CE] font-bold">•</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Ingrediente Anterior */}
              {ingredienteAnt?.titulo && (
                <div className="bg-sky-50/70 border border-sky-200 rounded-2xl p-4 text-left space-y-1.5">
                  <span className="text-[10px] font-bold text-[#0072CE] uppercase tracking-wider flex items-center gap-1">
                    <Layers size={12} /> Ingrediente Anterior
                  </span>
                  <h5 className="text-xs font-bold text-slate-900">{ingredienteAnt.titulo}</h5>
                  <p className="text-xs text-slate-700 leading-relaxed">{ingredienteAnt.conexion || ingredienteAnt.resumen}</p>
                </div>
              )}

              {/* Teoría */}
              {lesson.contenido?.teoria?.introduccion && (
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs text-left space-y-2">
                  <h4 className="text-xs font-bold text-[#0072CE] uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen size={14} /> Introducción Teórica
                  </h4>
                  <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {lesson.contenido.teoria.introduccion}
                  </div>
                </div>
              )}

              {lesson.contenido?.teoria?.reglas && (
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs text-left space-y-2">
                  <h4 className="text-xs font-bold text-[#0072CE] uppercase tracking-wider flex items-center gap-1.5">
                    <GraduationCap size={14} /> Reglas Gramaticales
                  </h4>
                  <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {lesson.contenido.teoria.reglas}
                  </div>
                </div>
              )}

              {/* ──────────────── PREVIEW DE TÖÖVIHIK (TAREA PARA EL CUADERNO) ──────────────── */}
              <div className="bg-white rounded-2xl p-5 border-2 border-[#D0E2FF] shadow-xs text-left space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#0072CE] uppercase tracking-wider">
                      <PenTool size={12} /> Töövihik · Práctica Escrita
                    </span>
                    <h4 className="text-sm font-black text-slate-900">
                      {tareaCuaderno?.titulo || 'Tarea Práctica para tu Cuaderno'}
                    </h4>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                    A Mano
                  </span>
                </div>

                {/* Guía de apoyo didáctico en Live Preview */}
                <div className="bg-[#F0F7FF] border border-[#D0E2FF] rounded-xl p-3 flex gap-2.5 items-start">
                  <Lightbulb size={15} className="text-[#0072CE] shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-left">
                    <p className="text-[11px] text-slate-800 font-medium leading-relaxed">
                      {tareaCuaderno?.guia_apoyo?.resumen_rapido || 'Escribe cada palabra pronunciando en voz alta en tu libreta.'}
                    </p>
                    {tareaCuaderno?.guia_apoyo?.consejo_estudio && (
                      <p className="text-[10px] text-[#0072CE] font-semibold">
                        💡 {tareaCuaderno.guia_apoyo.consejo_estudio}
                      </p>
                    )}
                  </div>
                </div>

                {/* Secciones de Trabajo */}
                {Array.isArray(tareaCuaderno?.secciones) && tareaCuaderno.secciones.length > 0 ? (
                  <div className="space-y-3 pt-1">
                    {tareaCuaderno.secciones.map((sec, sIdx) => (
                      <div key={sIdx} className="bg-slate-50 rounded-xl border border-slate-200/80 p-3.5 space-y-2">
                        <h5 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                          <span className="w-5 h-5 rounded-md bg-[#0072CE] text-white font-mono text-[10px] flex items-center justify-center font-bold">
                            {sIdx + 1}
                          </span>
                          <span>{sec.seccion || sec.titulo}</span>
                        </h5>
                        {(sec.instruccion || sec.descripcion) && (
                          <p className="text-[11px] text-slate-600 font-medium">
                            {sec.instruccion || sec.descripcion}
                          </p>
                        )}
                        {Array.isArray(sec.items || sec.ejercicios) && (
                          <ul className="space-y-1.5 pt-1">
                            {(sec.items || sec.ejercicios).map((item, iIdx) => (
                              <li key={iIdx} className="bg-white p-2 rounded-lg border border-slate-200 text-xs text-slate-800 font-medium flex items-start gap-2 shadow-2xs">
                                <span className="text-[#0072CE] font-bold">{iIdx + 1}.</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">No hay secciones cargadas en la plantilla.</p>
                )}
              </div>

              {/* Siguiente Ingrediente */}
              {ingredienteSig?.titulo && (
                <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 text-left space-y-1.5">
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
                    <Compass size={12} /> Siguiente Ingrediente
                  </span>
                  <h5 className="text-xs font-bold text-slate-900">{ingredienteSig.titulo}</h5>
                  <p className="text-xs text-slate-700 leading-relaxed">{ingredienteSig.puente || ingredienteSig.descripcion}</p>
                </div>
              )}

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminLessonEditor;
