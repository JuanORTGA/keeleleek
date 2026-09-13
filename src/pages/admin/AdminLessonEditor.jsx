import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { ArrowLeft, Save, FileText, CheckCircle, Zap, RefreshCw, Eye, BookOpen, AlertCircle, Plus, Trash2, Image, MessageCircle } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export const AdminLessonEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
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
        // Asegurar estructura base si el contenido está vacío
        if (!data.contenido) data.contenido = {};
        if (!data.contenido.teoria) data.contenido.teoria = { introduccion: '', reglas: '', cultura: '' };
        if (!data.contenido.dialogo) data.contenido.dialogo = [];
        if (!data.contenido.imagenes) data.contenido.imagenes = [];
        if (!data.contenido.ejemplos) data.contenido.ejemplos = [];
        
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
          contenido: lesson.contenido
        })
        .eq('id', id);

      if (error) throw error;
      alert('Lección guardada correctamente');
    } catch (err) {
      console.error('Error saving lesson:', err);
      alert('Error al guardar la lección');
    } finally {
      setSaving(false);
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

    // Parseo de Imágenes
    const imagenesRaw = extractSection(rawText, '==IMAGENES==', tags);
    if (imagenesRaw) {
      const lineas = imagenesRaw.split('\n').filter(l => l.trim().length > 0);
      for (const linea of lineas) {
        const partes = linea.split('||').map(p => p.trim());
        newContent.imagenes.push({
          url: partes[0] || '',
          alt: partes[1] || 'Imagen de la lección'
        });
      }
    }

    // Parseo de Ejemplos
    const ejemplosRaw = extractSection(rawText, '==EJEMPLOS==', tags);
    if (ejemplosRaw) {
      const lineas = ejemplosRaw.split('\n').filter(l => l.trim().length > 0);
      for (const linea of lineas) {
        const partes = linea.split('||').map(p => p.trim());
        newContent.ejemplos.push({
          estonio: partes[0] || '',
          espanol: partes[1] || ''
        });
      }
    }

    setLesson({ ...lesson, contenido: newContent });
    setRawText('');
    alert('Texto parseado con éxito. Revisa la previsualización.');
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
      <div className="p-8 text-center text-slate-400">
        Lección no encontrada.
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto space-y-6 h-[calc(100vh-80px)] flex flex-col">
      
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-sm flex-shrink-0">
        <div>
          <div className="flex items-center gap-2 text-xs font-sans font-semibold mb-2">
            <Link to="/admin/lecciones" className="text-slate-500 hover:text-[#0072CE] transition-colors flex items-center gap-1">
              <ArrowLeft size={14} /> Lecciones
            </Link>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{lesson.titulo}</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setLesson({...lesson, publicada: !lesson.publicada})}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
              lesson.publicada 
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100 shadow-sm' 
                : 'bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100 hover:text-slate-700 shadow-sm'
            }`}
          >
            <CheckCircle size={16} />
            {lesson.publicada ? 'PUBLICADA' : 'BORRADOR'}
          </button>
          
          <button 
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-2.5 bg-[#0072CE] hover:bg-[#005ba4] text-white rounded-xl text-sm font-bold flex items-center gap-2 transition-all shadow-md hover:shadow-lg disabled:opacity-50"
          >
            <Save size={16} />
            {saving ? 'GUARDANDO...' : 'GUARDAR CAMBIOS'}
          </button>
        </div>
      </div>

      {/* Split Screen Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-hidden">
        
        {/* Left Column: Editor */}
        <div className="flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar pb-10">
          
          {/* Metadata */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex-shrink-0">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 mb-4">
              <FileText size={16} className="text-[#0072CE]" />
              Título de la Lección
            </h3>
            <input 
              type="text" 
              value={lesson.titulo}
              onChange={(e) => setLesson({...lesson, titulo: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm text-slate-800 font-medium focus:outline-none focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] transition-all shadow-inner"
            />
          </div>
          
          {/* Magic Parser */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative overflow-hidden flex-shrink-0">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#0072CE]"></div>
            <h3 className="font-extrabold text-[#0072CE] text-sm mb-2 flex items-center gap-2 mt-1">
              <Zap size={16} />
              Parseador Mágico IA
            </h3>
            <p className="text-[11px] text-slate-500 font-medium leading-relaxed mb-4">
              Pega el texto crudo de la IA aquí. Etiquetas soportadas:<br/>
              <span className="text-[#0072CE] bg-[#0072CE]/10 px-2 py-0.5 rounded-full font-sans font-bold text-[10px] mr-1 inline-block">==INTRODUCCION==</span>, <span className="text-[#0072CE] bg-[#0072CE]/10 px-2 py-0.5 rounded-full font-sans font-bold text-[10px] mr-1 inline-block">==REGLAS_GRAMATICALES==</span>, <span className="text-[#0072CE] bg-[#0072CE]/10 px-2 py-0.5 rounded-full font-sans font-bold text-[10px] mr-1 inline-block">==CULTURA==</span>, <span className="text-[#0072CE] bg-[#0072CE]/10 px-2 py-0.5 rounded-full font-sans font-bold text-[10px] mr-1 inline-block">==DIALOGO==</span>, <span className="text-[#0072CE] bg-[#0072CE]/10 px-2 py-0.5 rounded-full font-sans font-bold text-[10px] mr-1 inline-block">==IMAGENES==</span>, <span className="text-[#0072CE] bg-[#0072CE]/10 px-2 py-0.5 rounded-full font-sans font-bold text-[10px] mr-1 inline-block">==EJEMPLOS==</span>
            </p>
            <textarea
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="==INTRODUCCION==\nEl estonio es divertido...\n\n==EJEMPLOS==\nTere hommikust || Buenos días"
              className="w-full h-40 bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs font-sans text-slate-700 focus:outline-none focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] transition-all resize-none mb-4 shadow-inner"
            />
            <button 
              onClick={handleParseText}
              disabled={!rawText.trim()}
              className="w-full py-3 bg-[#0072CE]/10 hover:bg-[#0072CE]/20 text-[#0072CE] border border-[#0072CE]/20 rounded-xl text-xs font-bold uppercase tracking-widest transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 shadow-sm"
            >
              <RefreshCw size={14} />
              Procesar e Insertar
            </button>
          </div>

          {/* Multimedia y Ejemplos */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex-shrink-0 space-y-6">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <Image size={16} className="text-slate-400" /> Galería de Imágenes
            </h3>
            
            {lesson.contenido?.imagenes?.map((img, index) => (
              <div key={index} className="flex gap-2 items-start">
                <input 
                  type="text" 
                  placeholder="URL de la imagen" 
                  value={img.url}
                  onChange={(e) => updateImage(index, 'url', e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 text-sm text-slate-700"
                />
                <input 
                  type="text" 
                  placeholder="Texto Alternativo (Alt)" 
                  value={img.alt}
                  onChange={(e) => updateImage(index, 'alt', e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 text-sm text-slate-700"
                />
                <button onClick={() => removeImage(index)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            
            <Button variant="secondary" onClick={addImage} className="w-full justify-center text-xs">
              <Plus size={14} className="mr-1" /> Añadir Imagen
            </Button>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex-shrink-0 space-y-6">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <MessageCircle size={16} className="text-slate-400" /> Ejemplos Prácticos
            </h3>
            
            {lesson.contenido?.ejemplos?.map((ej, index) => (
              <div key={index} className="flex gap-2 items-start bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div className="flex-1 space-y-2">
                  <input 
                    type="text" 
                    placeholder="Oración en Estonio" 
                    value={ej.estonio}
                    onChange={(e) => updateEjemplo(index, 'estonio', e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg py-2 px-3 text-sm text-slate-700 font-bold"
                  />
                  <input 
                    type="text" 
                    placeholder="Traducción en Español" 
                    value={ej.espanol}
                    onChange={(e) => updateEjemplo(index, 'espanol', e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg py-2 px-3 text-sm text-slate-600 italic"
                  />
                </div>
                <button onClick={() => removeEjemplo(index)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors h-full flex items-center">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            
            <Button variant="secondary" onClick={addEjemplo} className="w-full justify-center text-xs">
              <Plus size={14} className="mr-1" /> Añadir Ejemplo
            </Button>
          </div>

          {/* Manual Content Editors */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex-shrink-0 space-y-6">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <FileText size={16} className="text-slate-400" /> Edición Manual de Teoría
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Introducción</label>
              <textarea
                value={lesson.contenido.teoria.introduccion}
                onChange={(e) => updateContent('teoria', 'introduccion', e.target.value)}
                className="w-full h-32 bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-sm text-slate-700 focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] resize-none"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Reglas Gramaticales</label>
              <textarea
                value={lesson.contenido.teoria.reglas}
                onChange={(e) => updateContent('teoria', 'reglas', e.target.value)}
                className="w-full h-32 bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-sm text-slate-700 focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Cultura / Notas</label>
              <textarea
                value={lesson.contenido.teoria.cultura}
                onChange={(e) => updateContent('teoria', 'cultura', e.target.value)}
                className="w-full h-32 bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-sm text-slate-700 focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] resize-none"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Live Preview */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl flex flex-col shadow-inner overflow-hidden">
          {/* Preview Header */}
          <div className="bg-white border-b border-slate-200 p-4 flex items-center justify-between flex-shrink-0 z-10 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <Eye size={16} className="text-[#0072CE]" /> Live Preview
            </h3>
            <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100">
              Vista Estudiante
            </span>
          </div>

          {/* Preview Content Area (simulating the app's Lesson view) */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-slate-50">
            <div className="max-w-2xl mx-auto space-y-8 pb-10">
              
              <div className="text-center mb-8">
                <span className="inline-block px-3 py-1 bg-[#0072CE]/10 text-[#0072CE] text-xs font-bold uppercase tracking-widest rounded-full mb-3">
                  LECCIÓN PREVIEW
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900">{lesson.titulo}</h2>
              </div>

              {/* Imágenes (Renderizadas al inicio como cabecera o galería) */}
              {lesson.contenido?.imagenes && lesson.contenido.imagenes.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {lesson.contenido.imagenes.map((img, idx) => (
                    img.url && (
                      <div key={idx} className="rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100 aspect-video relative group">
                        <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                        {img.alt && (
                          <div className="absolute bottom-0 left-0 w-full bg-slate-900/80 p-2 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            {img.alt}
                          </div>
                        )}
                      </div>
                    )
                  ))}
                </div>
              )}

              {/* Teoría: Introducción */}
              {lesson.contenido?.teoria?.introduccion && (
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                  <h3 className="text-[#0072CE] font-extrabold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0072CE]"></div> Introducción
                  </h3>
                  <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap font-medium">
                    {lesson.contenido.teoria.introduccion}
                  </div>
                </div>
              )}

              {/* Ejemplos Prácticos (Flashcards style) */}
              {lesson.contenido?.ejemplos && lesson.contenido.ejemplos.length > 0 && (
                <div className="bg-indigo-50/50 rounded-2xl p-6 shadow-sm border border-indigo-100">
                  <h3 className="text-indigo-600 font-extrabold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div> Ejemplos Prácticos
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {lesson.contenido.ejemplos.map((ej, idx) => (
                      <div key={idx} className="bg-white border border-indigo-100 p-4 rounded-xl shadow-sm text-center transform hover:-translate-y-1 transition-transform">
                        <p className="font-extrabold text-[#0072CE] text-lg mb-1">{ej.estonio}</p>
                        <p className="text-sm font-medium text-slate-500 italic">{ej.espanol}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reglas Gramaticales */}
              {lesson.contenido?.teoria?.reglas && (
                <div className="bg-blue-50/50 rounded-2xl p-6 shadow-sm border border-blue-100">
                  <h3 className="text-[#0072CE] font-extrabold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0072CE]"></div> Gramática
                  </h3>
                  <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap font-medium">
                    {lesson.contenido.teoria.reglas}
                  </div>
                </div>
              )}

              {/* Cultura */}
              {lesson.contenido?.teoria?.cultura && (
                <div className="bg-amber-50/30 rounded-2xl p-6 shadow-sm border border-amber-100">
                  <h3 className="text-amber-600 font-extrabold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div> Notas Culturales
                  </h3>
                  <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap font-medium">
                    {lesson.contenido.teoria.cultura}
                  </div>
                </div>
              )}

              {/* Diálogo */}
              {lesson.contenido?.dialogo && lesson.contenido.dialogo.length > 0 && (
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                  <h3 className="text-emerald-500 font-extrabold text-sm uppercase tracking-widest mb-6 flex items-center gap-2 border-b border-slate-50 pb-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Diálogo Práctico
                  </h3>
                  <div className="space-y-4">
                    {lesson.contenido.dialogo.map((line, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-extrabold text-slate-500 text-sm shadow-inner border border-slate-200">
                            {line.personaje.charAt(0).toUpperCase()}
                          </div>
                        </div>
                        <div className="flex-1 bg-slate-50 rounded-2xl rounded-tl-none p-4 border border-slate-100">
                          <div className="flex justify-between items-baseline mb-1.5">
                            <span className="font-bold text-slate-900 text-xs uppercase tracking-wider">{line.personaje}</span>
                          </div>
                          <p className="text-[15px] text-slate-800 font-bold mb-1.5">{line.estonio}</p>
                          <p className="text-sm text-slate-500 italic mb-2">{line.espanol}</p>
                          {line.nota && (
                            <div className="mt-3 text-[11px] font-bold text-amber-700 bg-amber-100/50 p-2.5 rounded-xl border border-amber-200/50 flex items-start gap-2">
                              <AlertCircle size={14} className="flex-shrink-0 text-amber-500" />
                              <span className="leading-snug">{line.nota}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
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
