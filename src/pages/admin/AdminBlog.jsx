import React, { useState, useEffect } from 'react';
import { blogService } from '../../services/blogService';
import { supabase } from '../../lib/supabase';
import { 
  Layout, Plus, Edit2, Trash2, Save, X, AlertCircle, 
  Image as ImageIcon, Check, Bold, Italic, Link as LinkIcon, 
  Quote, Heading, List, Eye, Edit3, Calendar, Sparkles,
  Camera, Layers, ArrowRight, ExternalLink, HelpCircle,
  Bookmark, Clock, Compass, Grid, Leaf, Trees, Upload, ImagePlus, Copy,
  Table, ListOrdered, Minus, Lightbulb, FileText, Wand2, ArrowUpRight, Zap,
  CheckCircle2, FileEdit
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';

export const AdminBlog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Editor modes: 'write' or 'preview'
  const [editorMode, setEditorMode] = useState('write'); 
  const [isPrincipal, setIsPrincipal] = useState(false);

  // Form State
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState({
    id: null,
    slug: '',
    titulo_es: '',
    titulo_en: '',
    titulo_et: '',
    resumen_es: '',
    resumen_en: '',
    resumen_et: '',
    cita_destacada_es: '',
    cita_destacada_en: '',
    cita_destacada_et: '',
    cita_banner_es: '',
    cita_banner_en: '',
    cita_banner_et: '',
    autor_cita: '',
    tiempo_lectura: 8,
    contenido_es: '',
    contenido_en: '',
    contenido_et: '',
    imagen_destacada: '',
    imagen_secundaria: '',
    imagenes_internas: ['', ''],
    categoria: 'Diseño',
    fecha_publicacion: new Date().toISOString().split('T')[0],
    publicado: true
  });

  const [activeTab, setActiveTab] = useState('es'); // 'es', 'en', 'et'

  // Auto-calculate reading time based on word count
  const calculateReadingTime = (text) => {
    if (!text) return 1;
    const cleanText = text.replace(/!\[.*?\]\(.*?\)/g, '').replace(/[#*`_~>\-]/g, ' ');
    const wordCount = cleanText.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(wordCount / 180));
  };

  const getWordCount = (text) => {
    if (!text) return 0;
    const cleanText = text.replace(/!\[.*?\]\(.*?\)/g, '').replace(/[#*`_~>\-]/g, ' ');
    return cleanText.trim().split(/\s+/).filter(Boolean).length;
  };

  const generateSlug = () => {
    const title = currentPost[`titulo_${activeTab}`] || currentPost.titulo_es || '';
    if (!title) {
      alert('Ingresa primero un título para generar el slug.');
      return;
    }
    const cleanSlug = title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    setCurrentPost(prev => ({ ...prev, slug: cleanSlug }));
  };

  const applyTemplate = (templateType) => {
    if (currentPost[`contenido_${activeTab}`] && !window.confirm('¿Deseas insertar esta plantilla en el editor de contenido?')) {
      return;
    }

    let templateContent = '';
    let defaultTitle = '';
    let defaultSummary = '';
    let defaultQuote = '';

    if (templateType === 'cultural') {
      defaultTitle = 'El Alma de los Bosques Estonios: Naturaleza y Silencio';
      defaultSummary = 'Un recorrido íntimo por los paisajes protegidos de Estonia y cómo el bosque moldea la identidad y tranquilidad de su gente.';
      defaultQuote = 'En Estonia, el bosque no es un lugar que visitas: es un espacio al que perteneces.';
      templateContent = `## 1. El Vínculo Sagrado con la Tierra

Estonia es uno de los países más verdes de Europa, con más del 50% de su territorio cubierto por densos bosques de coníferas y turberas milenarias. Para los estonios, caminar en silencio entre los árboles es una forma ancestral de meditación y reconexión.

> 💡 **Nota Nórdica:** En Estonia existe el concepto de *Igaüheõigus* (el derecho de todos a la naturaleza), que permite a cualquier persona pasear libremente y recolectar bayas o setas en cualquier bosque del país.

---

## 2. Tradiciones Vivas y Bienestar

Desde la sauna de humo de Võromaa hasta la recolección de arándanos en otoño, las estaciones marcan el ritmo de la vida cotidiana.

| Tradición | Estación | Significado Cultural |
| :--- | :--- | :--- |
| *Marjakorjamine* | Verano / Otoño | Recolección comunitaria de frutos del bosque |
| *Suitsusaun* | Todo el año | Sauna de humo tradicional declarada por la UNESCO |
| *Kevadpühad* | Primavera | Celebración del renacer de la flora |

---

## 3. Conclusión: Aprendiendo a Escuchar el Silencio

Comprender el idioma estonio requiere también comprender su silencio. Muchas de sus palabras más hermosas nacieron para describir los matices de la naturaleza y la serenidad de sus paisajes.`;
    } else if (templateType === 'tech') {
      defaultTitle = 'e-Estonia: La Revolución del Gobierno Digital y las Startups';
      defaultSummary = 'Cómo una pequeña nación báltica construyó la sociedad digital más avanzada del planeta y se convirtió en la cuna de los unicornios tecnológicos.';
      defaultQuote = 'En Estonia, el 99% de los trámites públicos se realizan en línea en menos de tres minutos.';
      templateContent = `## 1. La Transformación Digital de un País

Desde la creación de la tarjeta de identidad digital hasta la residencia electrónica (*e-Residency*), Estonia ha demostrado cómo la tecnología puede simplificar la vida de los ciudadanos y eliminar la burocracia innecesaria.

> 💡 **Dato Clave:** Estonia cuenta con la mayor cantidad de empresas unicornio per cápita de toda Europa (Skype, Wise, Bolt, Pipedrive).

---

## 2. Pilares de la Infraestructura Digital

1. **X-Road:** El sistema seguro que conecta todas las bases de datos gubernamentales.
2. **Identidad Digital:** Firma electrónica legalmente vinculante para cualquier documento.
3. **i-Voting:** Votación electrónica segura desde cualquier rincón del mundo.

---

## 3. Vocabulario Tech en Estonio

| Término Estonio | Significado |
| :--- | :--- |
| *Idufirma* | Empresa Startup |
| *Digiallkiri* | Firma Digital |
| *E-residentsus* | Residencia Electrónica |`;
    }

    setCurrentPost(prev => ({
      ...prev,
      [`titulo_${activeTab}`]: prev[`titulo_${activeTab}`] || defaultTitle,
      [`resumen_${activeTab}`]: prev[`resumen_${activeTab}`] || defaultSummary,
      [`cita_destacada_${activeTab}`]: prev[`cita_destacada_${activeTab}`] || defaultQuote,
      [`contenido_${activeTab}`]: (prev[`contenido_${activeTab}`] ? prev[`contenido_${activeTab}`] + '\n\n' : '') + templateContent,
      tiempo_lectura: calculateReadingTime((prev[`contenido_${activeTab}`] ? prev[`contenido_${activeTab}`] + '\n\n' : '') + templateContent)
    }));
  };

  const handleFileUpload = (e, fieldName) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      alert('La imagen seleccionada supera los 8MB. Por favor selecciona una imagen más ligera.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Url = event.target?.result;
      if (base64Url) {
        setCurrentPost(prev => ({
          ...prev,
          [fieldName]: base64Url
        }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleInsertInlineImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      alert('La imagen seleccionada supera los 8MB. Por favor selecciona una imagen más ligera.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Url = event.target?.result;
      if (base64Url) {
        const field = `contenido_${activeTab}`;
        const textarea = document.getElementById('markdown-editor');
        const text = currentPost[field] || '';
        
        let start = text.length;
        let end = text.length;
        if (textarea) {
          start = textarea.selectionStart;
          end = textarea.selectionEnd;
        }

        const caption = prompt('Pie de foto opcional para la imagen:', 'Fotografía de revista') || '';
        const imageMarkdown = `\n\n![${caption}](${base64Url})\n\n`;
        const newContent = text.substring(0, start) + imageMarkdown + text.substring(end);
        
        setCurrentPost(prev => ({
          ...prev,
          [field]: newContent,
          tiempo_lectura: calculateReadingTime(newContent)
        }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleDuplicate = async (post) => {
    if (!confirm(`¿Deseas duplicar el artículo "${post.titulo_es}" como nuevo borrador?`)) return;
    try {
      setLoading(true);
      const timestamp = Date.now().toString().slice(-4);
      const duplicatedPost = {
        ...post,
        id: null,
        slug: `${post.slug || 'articulo'}-copia-${timestamp}`,
        titulo_es: `${post.titulo_es || 'Sin título'} (Copia)`,
        titulo_en: post.titulo_en ? `${post.titulo_en} (Copy)` : '',
        titulo_et: post.titulo_et ? `${post.titulo_et} (Koopia)` : '',
        publicado: false,
        fecha_publicacion: new Date().toISOString().split('T')[0]
      };
      await blogService.savePost(duplicatedPost);
      await fetchPosts();
    } catch (err) {
      console.error(err);
      alert('Error al duplicar el artículo: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = await blogService.getPosts(true);
      setPosts(data || []);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const cleanCategory = (cat) => cat ? cat.replace(' | Principal', '') : '';

  const handleEdit = (post) => {
    setCurrentPost({
      ...post,
      imagenes_internas: post.imagenes_internas || ['', '']
    });
    setIsPrincipal(post.categoria?.includes('Principal') || false);
    setIsEditing(true);
    setEditorMode('write');
  };

  const handleCreateNew = () => {
    setCurrentPost({
      id: null,
      slug: '',
      titulo_es: '',
      titulo_en: '',
      titulo_et: '',
      resumen_es: '',
      resumen_en: '',
      resumen_et: '',
      cita_destacada_es: '',
      cita_destacada_en: '',
      cita_destacada_et: '',
      cita_banner_es: '',
      cita_banner_en: '',
      cita_banner_et: '',
      autor_cita: '',
      tiempo_lectura: 8,
      contenido_es: '',
      contenido_en: '',
      contenido_et: '',
      imagen_destacada: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200',
      imagen_secundaria: '',
      imagenes_internas: ['', ''],
      categoria: 'Diseño',
      fecha_publicacion: new Date().toISOString().split('T')[0],
      publicado: true
    });
    setIsPrincipal(false);
    setIsEditing(true);
    setEditorMode('write');
  };

  const handleNew = handleCreateNew;

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      let finalCategory = currentPost.categoria;
      if (isPrincipal) {
        finalCategory += ' | Principal';
      }

      const cleanedInternas = (currentPost.imagenes_internas || [])
        .map(url => (url || '').trim())
        .filter(Boolean);

      const postToSave = {
        ...currentPost,
        categoria: finalCategory,
        imagenes_internas: cleanedInternas
      };

      await blogService.savePost(postToSave);
      await fetchPosts();
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      alert('Error guardando el artículo: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este artículo de revista?')) return;
    try {
      setLoading(true);
      await blogService.deletePost(id);
      await fetchPosts();
      if (currentPost.id === id) setIsEditing(false);
    } catch (err) {
      console.error(err);
      alert('Error eliminando: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const insertMarkdown = (syntax) => {
    const field = `contenido_${activeTab}`;
    const textarea = document.getElementById('markdown-editor');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = currentPost[field] || '';
    const selected = text.substring(start, end);

    let replacement = '';
    switch (syntax) {
      case 'bold':
        replacement = `**${selected || 'texto en negrita'}**`;
        break;
      case 'italic':
        replacement = `*${selected || 'texto en cursiva'}*`;
        break;
      case 'h2':
        replacement = `\n\n## ${selected || 'Título de Sección'}\n`;
        break;
      case 'h3':
        replacement = `\n\n### ${selected || 'Subtítulo'}\n`;
        break;
      case 'quote':
        replacement = `\n\n> "${selected || 'Cita destacada estilo revista...'}"\n`;
        break;
      case 'note':
        replacement = `\n\n> 💡 **Nota Nórdica:** ${selected || 'Dato cultural o lingüístico relevante sobre Estonia...'}\n`;
        break;
      case 'list':
        replacement = `\n- ${selected || 'Punto 1'}\n- Punto 2\n`;
        break;
      case 'ordered-list':
        replacement = `\n1. ${selected || 'Paso 1'}\n2. Paso 2\n`;
        break;
      case 'table':
        replacement = `\n\n| Término Estonio | Español | Uso / Contexto |\n| :--- | :--- | :--- |\n| *Saun* | Sauna tradicional | Espacio de purificación |\n| *Mets* | Bosque | Cubre más del 50% del país |\n\n`;
        break;
      case 'link':
        const linkUrl = prompt('Ingresa la URL del enlace web:', 'https://') || 'https://';
        replacement = `[${selected || 'Texto del enlace'}](${linkUrl})`;
        break;
      case 'hr':
        replacement = `\n\n---\n\n`;
        break;
      case 'code':
        replacement = `\`${selected || 'palabra'}\``;
        break;
      default:
        break;
    }

    const newContent = text.substring(0, start) + replacement + text.substring(end);
    setCurrentPost({
      ...currentPost,
      [field]: newContent,
      tiempo_lectura: calculateReadingTime(newContent)
    });
  };

  // Preview content based on active tab
  const previewTitle = currentPost[`titulo_${activeTab}`] || currentPost.titulo_es || 'Sin título';
  const previewSummary = currentPost[`resumen_${activeTab}`] || currentPost.resumen_es || 'Sin copete editorial';
  const previewContent = currentPost[`contenido_${activeTab}`] || currentPost.contenido_es || '*Sin contenido*';
  const previewPullQuote = currentPost[`cita_destacada_${activeTab}`] || currentPost.cita_destacada_es || 'La arquitectura estonia no compite con la naturaleza. La deja hablar.';
  const previewQuoteBanner = currentPost[`cita_banner_${activeTab}`] || currentPost.cita_banner_es || 'Menos, pero mejor. Esa es la filosofía que define nuestro diseño.';

  return (
    <div className="space-y-8 font-sans max-w-7xl mx-auto pb-20">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-[36px] border border-[#CCE7EB] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 rounded-full bg-[#0072CE]/10 text-[#0072CE] font-mono font-bold text-[10px] uppercase tracking-wider">
              Gestor Editorial
            </span>
            <span className="text-slate-400 text-xs">•</span>
            <span className="font-mono text-xs text-slate-500 font-bold">Keeleleek Magazine Architecture</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#002244] font-serif tracking-tight">
            Gestión Editorial de Artículos
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm">
            Administra publicaciones con la arquitectura visual exacta de revista nórdica y espacios para imágenes.
          </p>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={handleCreateNew}
            className="flex items-center gap-2 bg-[#0072CE] hover:bg-[#005FA3] text-white px-6 py-3 rounded-full font-mono text-xs font-bold transition-all shadow-md hover:scale-105 active:scale-95 self-start sm:self-auto cursor-pointer"
          >
            <Plus size={16} />
            <span>Nuevo Artículo de Revista</span>
          </button>
        )}
      </div>

      {/* Main Container */}
      {!isEditing ? (
        /* ========================================================= */
        /* LIST VIEW OF ALL MAGAZINE POSTS                          */
        /* ========================================================= */
        <div className="bg-white rounded-[36px] border border-[#CCE7EB] shadow-xs overflow-hidden p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="font-mono text-sm font-black text-[#002244] uppercase tracking-wider flex items-center gap-2">
              <Layers size={16} className="text-[#0072CE]" />
              <span>Publicaciones ({posts.length})</span>
            </h3>
            <span className="text-xs font-mono text-slate-400 font-bold">Keeleleek Kultuur</span>
          </div>

          {loading && posts.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-8 h-8 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin mx-auto"></div>
              <p className="font-mono text-xs text-slate-400">Cargando artículos...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16 space-y-3 text-slate-400 font-mono text-xs">
              <p>No hay artículos creados aún.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="border border-[#CCE7EB] rounded-[28px] overflow-hidden flex flex-col justify-between hover:shadow-md hover:border-[#0072CE]/50 transition-all group bg-[#F8FCFD]"
                >
                  <div className="space-y-3">
                    <div className="h-44 w-full bg-slate-100 relative overflow-hidden">
                      <img
                        src={post.imagen_destacada || 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600'}
                        alt={post.titulo_es}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=600';
                        }}
                      />
                      <div className="absolute top-3 left-3 bg-white/95 text-[#002244] text-[9px] font-mono font-black uppercase px-2.5 py-1 rounded-full shadow-2xs border border-[#CCE7EB]">
                        {cleanCategory(post.categoria)}
                      </div>
                      {post.publicado ? (
                        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-emerald-700 border border-emerald-200/80 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1.5 uppercase tracking-wider">
                          <CheckCircle2 size={11} className="text-emerald-600 shrink-0" />
                          <span>Publicado</span>
                        </div>
                      ) : (
                        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-amber-700 border border-amber-200/80 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1.5 uppercase tracking-wider">
                          <FileEdit size={11} className="text-amber-600 shrink-0" />
                          <span>Borrador</span>
                        </div>
                      )}
                    </div>

                    <div className="p-5 space-y-2">
                      <span className="text-[10px] font-mono text-slate-400 font-bold flex items-center gap-1">
                        <Calendar size={11} /> {post.fecha_publicacion}
                      </span>
                      <h4 className="font-serif font-bold text-base text-[#002244] line-clamp-2 leading-snug">
                        {post.titulo_es}
                      </h4>
                      <p className="text-slate-500 text-xs font-sans line-clamp-2">
                        {post.resumen_es || post.contenido_es?.replace(/[#*]/g, '').substring(0, 90)}...
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(post)}
                      className="flex-1 py-2 px-3 bg-[#0072CE]/10 hover:bg-[#0072CE] text-[#0072CE] hover:text-white rounded-xl font-mono text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Edit2 size={13} />
                      <span>Editar Revista</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDuplicate(post)}
                      className="p-2 text-slate-400 hover:text-[#0072CE] hover:bg-[#EAF7F8] rounded-xl transition-all cursor-pointer"
                      title="Duplicar como nuevo borrador"
                    >
                      <Copy size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                      title="Eliminar"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* ========================================================= */
        /* MAGAZINE EDITING & CREATION WORKSPACE                    */
        /* ========================================================= */
        <form onSubmit={handleSave} className="space-y-8">
          
          {/* Top Control Bar with Language Selector and Preview Toggle */}
          <div className="bg-white p-4 sm:p-6 rounded-[32px] border border-[#CCE7EB] shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-2 text-slate-600 hover:text-[#002244] hover:bg-slate-100 rounded-full transition-all"
              >
                <X size={18} />
              </button>
              <div>
                <h3 className="font-mono text-sm font-black text-[#002244] uppercase tracking-wider">
                  {currentPost.id ? 'Editando Artículo de Revista' : 'Nuevo Artículo de Revista'}
                </h3>
                <span className="text-[10.5px] font-mono text-slate-400">
                  Slug: {currentPost.slug || 'autogenerado'}
                </span>
              </div>
            </div>

            {/* Language Selector */}
            <div className="flex items-center gap-3">
              <div className="flex bg-slate-100 p-1 rounded-full font-mono text-xs font-bold border border-slate-200/80">
                <button
                  type="button"
                  onClick={() => setActiveTab('es')}
                  className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                    activeTab === 'es' ? 'bg-[#0072CE] text-white shadow-xs' : 'text-slate-600 hover:text-black'
                  }`}
                >
                  🇪🇸 ES
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('en')}
                  className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                    activeTab === 'en' ? 'bg-[#0072CE] text-white shadow-xs' : 'text-slate-600 hover:text-black'
                  }`}
                >
                  🇬🇧 EN
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('et')}
                  className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                    activeTab === 'et' ? 'bg-[#0072CE] text-white shadow-xs' : 'text-slate-600 hover:text-black'
                  }`}
                >
                  🇪🇪 ET
                </button>
              </div>

              {/* Mode Toggle: Write / Live Magazine Preview */}
              <div className="flex bg-slate-100 p-1 rounded-full font-mono text-xs font-bold border border-slate-200/80">
                <button
                  type="button"
                  onClick={() => setEditorMode('write')}
                  className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                    editorMode === 'write' ? 'bg-[#002244] text-white shadow-xs' : 'text-slate-600 hover:text-black'
                  }`}
                >
                  <Edit3 size={12} /> Redactar
                </button>
                <button
                  type="button"
                  onClick={() => setEditorMode('preview')}
                  className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                    editorMode === 'preview' ? 'bg-[#002244] text-white shadow-xs' : 'text-slate-600 hover:text-black'
                  }`}
                >
                  <Eye size={12} /> Vista Revista
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-[#0072CE] hover:bg-[#005FA3] text-white font-mono text-xs font-bold rounded-full transition-all shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Save size={14} />
                <span>{loading ? 'Guardando...' : 'Guardar y Publicar'}</span>
              </button>
            </div>
          </div>

          {editorMode === 'write' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Text, Headers, Quotes, Markdown (8 Cols) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* 1. Titular, Slug y Categoría */}
                <div className="bg-white p-6 sm:p-8 rounded-[36px] border border-[#CCE7EB] shadow-xs space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="font-mono text-xs font-black text-[#002244] uppercase tracking-wider">
                      1. Titular y Categoría ({activeTab.toUpperCase()})
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      Mockup 1 & 2
                    </span>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-mono font-bold text-slate-700">
                      Titular Principal de Revista:
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={`Ej: Arquitectura que respira silencio (${activeTab.toUpperCase()})`}
                      value={currentPost[`titulo_${activeTab}`] || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        const newPost = { ...currentPost, [`titulo_${activeTab}`]: val };
                        if (!currentPost.slug && activeTab === 'es') {
                          newPost.slug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                        }
                        setCurrentPost(newPost);
                      }}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-serif text-base text-[#002244] focus:outline-none focus:border-[#0072CE] focus:bg-white transition-all font-bold"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1 items-end">
                    {/* URL Slug */}
                    <div className="space-y-1.5 flex flex-col justify-end">
                      <div className="flex items-center justify-between h-5">
                        <label className="text-[11px] font-mono font-bold text-slate-600">
                          URL Slug:
                        </label>
                        <button
                          type="button"
                          onClick={generateSlug}
                          className="text-[10px] font-mono font-bold text-[#0072CE] hover:text-white hover:bg-[#0072CE] bg-[#0072CE]/10 px-2 py-0.5 rounded-md transition-all flex items-center gap-1 cursor-pointer"
                          title="Auto-generar slug limpio desde el título"
                        >
                          <Wand2 size={10} />
                          <span>Auto-slug</span>
                        </button>
                      </div>
                      <input
                        type="text"
                        required
                        placeholder="ej: arquitectura-silencio"
                        value={currentPost.slug || ''}
                        onChange={(e) => setCurrentPost({ ...currentPost, slug: e.target.value })}
                        className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-800 focus:outline-none focus:border-[#0072CE]"
                      />
                    </div>

                    {/* Categoría */}
                    <div className="space-y-1.5 flex flex-col justify-end">
                      <div className="flex items-center h-5">
                        <label className="text-[11px] font-mono font-bold text-slate-600">
                          Categoría:
                        </label>
                      </div>
                      <select
                        value={currentPost.categoria || 'Diseño'}
                        onChange={(e) => setCurrentPost({ ...currentPost, categoria: e.target.value })}
                        className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-800 focus:outline-none focus:border-[#0072CE]"
                      >
                        <option value="Diseño">Diseño</option>
                        <option value="Idioma">Idioma</option>
                        <option value="Tradiciones">Tradiciones</option>
                        <option value="Naturaleza">Naturaleza</option>
                        <option value="Sociedad">Sociedad</option>
                        <option value="Historia">Historia</option>
                      </select>
                    </div>

                    {/* Tiempo de Lectura */}
                    <div className="space-y-1.5 flex flex-col justify-end">
                      <div className="flex items-center justify-between h-5">
                        <label className="text-[11px] font-mono font-bold text-slate-600 whitespace-nowrap">
                          Lectura (min):
                        </label>
                        <span className="text-[10px] font-mono font-bold text-[#0072CE] bg-[#E3F5F7] px-2 py-0.5 rounded-md flex items-center gap-1 whitespace-nowrap">
                          <Zap size={11} className="fill-[#0072CE] text-[#0072CE]" />
                          <span>Auto: {calculateReadingTime(currentPost[`contenido_${activeTab}`])} min</span>
                        </span>
                      </div>
                      <input
                        type="number"
                        min="1"
                        max="60"
                        value={currentPost.tiempo_lectura || calculateReadingTime(currentPost[`contenido_${activeTab}`]) || 8}
                        onChange={(e) => setCurrentPost({ ...currentPost, tiempo_lectura: parseInt(e.target.value) || 8 })}
                        className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-800 focus:outline-none focus:border-[#0072CE]"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Copete Editorial & Citas de Revista */}
                <div className="bg-white p-6 sm:p-8 rounded-[36px] border border-[#CCE7EB] shadow-xs space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="font-mono text-xs font-black text-[#002244] uppercase tracking-wider">
                      2. Copete y Citas Editoriales ({activeTab.toUpperCase()})
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      Elementos distintivos de revista
                    </span>
                  </div>

                  {/* Resumen / Sobre este artículo */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono font-bold text-slate-700">
                      Copete Editorial (*Sobre este artículo*):
                    </label>
                    <textarea
                      rows={2}
                      placeholder={`Ej: El diseño estonio entre naturaleza, función y belleza atemporal (${activeTab.toUpperCase()})...`}
                      value={currentPost[`resumen_${activeTab}`] || ''}
                      onChange={(e) => setCurrentPost({ ...currentPost, [`resumen_${activeTab}`]: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-sans text-xs text-slate-800 leading-relaxed focus:outline-none focus:border-[#0072CE]"
                    />
                  </div>

                  {/* Cita Lateral Destacada */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono font-bold text-[#0072CE]">
                      Cita Lateral Destacada (*Pull Quote en columna izquierda*):
                    </label>
                    <input
                      type="text"
                      placeholder={`Ej: La arquitectura estonia no compite con la naturaleza. La deja hablar.`}
                      value={currentPost[`cita_destacada_${activeTab}`] || ''}
                      onChange={(e) => setCurrentPost({ ...currentPost, [`cita_destacada_${activeTab}`]: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-serif italic text-xs text-[#002244] focus:outline-none focus:border-[#0072CE]"
                    />
                  </div>

                  {/* Cita Banner Inferior y Autor */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-8 space-y-1.5">
                      <label className="block text-xs font-mono font-bold text-slate-700">
                        Cita del Banner Inferior (*Tarjeta oscura*):
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: Menos, pero mejor. Esa es la filosofía que define nuestro diseño..."
                        value={currentPost[`cita_banner_${activeTab}`] || ''}
                        onChange={(e) => setCurrentPost({ ...currentPost, [`cita_banner_${activeTab}`]: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-serif text-xs text-slate-800 focus:outline-none focus:border-[#0072CE]"
                      />
                    </div>
                    <div className="sm:col-span-4 space-y-1.5">
                      <label className="block text-xs font-mono font-bold text-slate-700">
                        Autor / Firma:
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: Tõnu Kaljuste, arquitecto"
                        value={currentPost.autor_cita || ''}
                        onChange={(e) => setCurrentPost({ ...currentPost, autor_cita: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-800 focus:outline-none focus:border-[#0072CE]"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Markdown Prose Editor */}
                <div className="bg-white p-6 sm:p-8 rounded-[36px] border border-[#CCE7EB] shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <span className="font-mono text-xs font-black text-[#002244] uppercase tracking-wider">
                      3. Cuerpo del Artículo ({activeTab.toUpperCase()})
                    </span>
                    
                    {/* Markdown Formatting Toolbar */}
                    <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/70">
                      <button
                        type="button"
                        onClick={() => insertMarkdown('bold')}
                        className="p-1.5 hover:bg-white rounded-lg text-slate-700 transition-colors"
                        title="Negrita (**texto**)"
                      >
                        <Bold size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdown('italic')}
                        className="p-1.5 hover:bg-white rounded-lg text-slate-700 transition-colors"
                        title="Cursiva (*texto*)"
                      >
                        <Italic size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdown('h2')}
                        className="px-2 py-1 hover:bg-white rounded-lg text-slate-700 transition-colors font-mono text-[11px] font-bold"
                        title="Título de Sección (##)"
                      >
                        H2
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdown('h3')}
                        className="px-2 py-1 hover:bg-white rounded-lg text-slate-700 transition-colors font-mono text-[11px] font-bold"
                        title="Subtítulo (###)"
                      >
                        H3
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdown('quote')}
                        className="p-1.5 hover:bg-white rounded-lg text-slate-700 transition-colors"
                        title="Cita Editorial (> cita)"
                      >
                        <Quote size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdown('note')}
                        className="p-1.5 hover:bg-white rounded-lg text-amber-600 transition-colors flex items-center gap-1"
                        title="Caja de Nota / Dato Nórdico (> 💡 Nota)"
                      >
                        <Lightbulb size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdown('list')}
                        className="p-1.5 hover:bg-white rounded-lg text-slate-700 transition-colors"
                        title="Lista con viñetas"
                      >
                        <List size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdown('ordered-list')}
                        className="p-1.5 hover:bg-white rounded-lg text-slate-700 transition-colors"
                        title="Lista numerada (1. 2.)"
                      >
                        <ListOrdered size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdown('table')}
                        className="p-1.5 hover:bg-white rounded-lg text-slate-700 transition-colors"
                        title="Tabla de Vocabulario / Datos"
                      >
                        <Table size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdown('link')}
                        className="p-1.5 hover:bg-white rounded-lg text-slate-700 transition-colors"
                        title="Enlace web [texto](url)"
                      >
                        <LinkIcon size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertMarkdown('hr')}
                        className="p-1.5 hover:bg-white rounded-lg text-slate-700 transition-colors"
                        title="Línea divisoria nórdica (---)"
                      >
                        <Minus size={13} />
                      </button>

                      <div className="h-4 w-px bg-slate-200 mx-0.5"></div>

                      <label
                        className="p-1.5 hover:bg-white rounded-lg text-[#0072CE] transition-all cursor-pointer flex items-center gap-1.5 border border-[#CCE7EB] bg-white/80 shadow-2xs hover:shadow-xs select-none"
                        title="Subir foto desde tu computadora e insertarla en el texto del artículo"
                      >
                        <ImagePlus size={13} className="text-[#0072CE]" />
                        <span className="text-[10px] font-mono font-bold">Subir Foto al Texto</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleInsertInlineImage}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Editorial Templates Bar */}
                  <div className="flex flex-wrap items-center gap-2 p-2.5 bg-[#EAF7F8]/60 border border-[#CCE7EB] rounded-2xl">
                    <span className="text-[11px] font-mono font-bold text-[#002244] flex items-center gap-1.5 pl-1">
                      <FileText size={13} className="text-[#0072CE]" />
                      <span>Plantillas Rápidas:</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => applyTemplate('cultural')}
                      className="px-2.5 py-1 bg-white hover:bg-[#0072CE] text-slate-700 hover:text-white rounded-lg font-mono text-[10.5px] font-bold border border-[#CCE7EB] transition-all shadow-2xs cursor-pointer flex items-center gap-1"
                    >
                      <Trees size={12} className="inline text-emerald-700" strokeWidth={1.5} />
                      <span>Naturaleza & Tradición</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => applyTemplate('tech')}
                      className="px-2.5 py-1 bg-white hover:bg-[#0072CE] text-slate-700 hover:text-white rounded-lg font-mono text-[10.5px] font-bold border border-[#CCE7EB] transition-all shadow-2xs cursor-pointer flex items-center gap-1"
                    >
                      <Zap size={12} className="inline text-[#0072CE]" strokeWidth={1.5} />
                      <span>e-Estonia & Startups</span>
                    </button>
                  </div>

                  <textarea
                    id="markdown-editor"
                    rows={16}
                    required
                    placeholder={`Escribe el contenido en formato Markdown para ${activeTab.toUpperCase()}...`}
                    value={currentPost[`contenido_${activeTab}`] || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCurrentPost({
                        ...currentPost,
                        [`contenido_${activeTab}`]: val,
                        tiempo_lectura: calculateReadingTime(val)
                      });
                    }}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-xs text-slate-800 leading-relaxed focus:outline-none focus:border-[#0072CE] focus:bg-white transition-all resize-y"
                  />

                  {/* Word count & Reading stats footer */}
                  <div className="flex items-center justify-between text-[10.5px] font-mono text-slate-400 pt-1 px-1">
                    <span>
                      {getWordCount(currentPost[`contenido_${activeTab}`])} palabras escritas
                    </span>
                    <span className="flex items-center gap-1 text-[#0072CE] font-bold">
                      <Clock size={11} /> ~{calculateReadingTime(currentPost[`contenido_${activeTab}`])} min de lectura estimada
                    </span>
                  </div>
                </div>

              </div>

              {/* Right Column: Photography Spaces matching Mockup 2 (4 Cols) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Visual Photography Slots Card */}
                <div className="bg-white p-6 sm:p-7 rounded-[36px] border border-[#CCE7EB] shadow-xs space-y-6">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Camera size={16} className="text-[#0072CE]" />
                    <h4 className="font-mono text-xs font-black text-[#002244] uppercase tracking-wider">
                      Espacios de Imágenes de Revista
                    </h4>
                  </div>

                  {/* SLOT 1: Portada Principal Hero */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-mono font-bold text-[#002244] flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-md bg-[#0072CE]/10 text-[#0072CE] text-[10px] font-mono font-bold flex items-center justify-center shrink-0">1</span>
                        <span>Foto Hero Portada (Columna Derecha):</span>
                      </label>
                      {currentPost.imagen_destacada && (
                        <button
                          type="button"
                          onClick={() => setCurrentPost({ ...currentPost, imagen_destacada: '' })}
                          className="text-[10.5px] font-mono font-bold text-rose-500 hover:text-rose-700 flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Trash2 size={11} /> Eliminar
                        </button>
                      )}
                    </div>

                    {currentPost.imagen_destacada ? (
                      <div className="relative group rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-2xs">
                        <img src={currentPost.imagen_destacada} alt="Preview Portada" className="w-full h-36 object-cover" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-xs">
                          <label className="px-3 py-1.5 bg-white text-[#002244] rounded-xl font-mono text-[11px] font-bold shadow-md cursor-pointer hover:bg-blue-50 flex items-center gap-1.5 transition-all">
                            <Upload size={12} className="text-[#0072CE]" />
                            <span>Cambiar</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFileUpload(e, 'imagen_destacada')}
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => setCurrentPost({ ...currentPost, imagen_destacada: '' })}
                            className="px-3 py-1.5 bg-rose-600 text-white rounded-xl font-mono text-[11px] font-bold shadow-md cursor-pointer hover:bg-rose-700 flex items-center gap-1.5 transition-all"
                          >
                            <Trash2 size={12} />
                            <span>Quitar</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center w-full h-32 px-4 border-2 border-dashed border-[#CCE7EB] hover:border-[#0072CE] rounded-2xl cursor-pointer bg-slate-50/80 hover:bg-[#EAF7F8]/50 transition-all group">
                        <div className="flex flex-col items-center justify-center space-y-1.5 text-center">
                          <div className="w-9 h-9 rounded-full bg-white border border-[#CCE7EB] flex items-center justify-center text-[#0072CE] group-hover:scale-110 shadow-2xs transition-transform">
                            <Upload size={16} />
                          </div>
                          <span className="text-xs font-mono font-bold text-[#002244]">
                            Subir foto desde tu computadora
                          </span>
                          <span className="text-[9.5px] font-sans text-slate-400">
                            JPG, PNG, WEBP (hasta 8MB)
                          </span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, 'imagen_destacada')}
                        />
                      </label>
                    )}

                    <div className="pt-0.5">
                      <input
                        type="url"
                        placeholder="O pegar URL web directa de imagen..."
                        value={currentPost.imagen_destacada || ''}
                        onChange={(e) => setCurrentPost({ ...currentPost, imagen_destacada: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[10px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0072CE] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  {/* SLOT 2: Foto Banner Inferior */}
                  <div className="space-y-2.5 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-mono font-bold text-[#002244] flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-md bg-[#0072CE]/10 text-[#0072CE] text-[10px] font-mono font-bold flex items-center justify-center shrink-0">2</span>
                        <span>Foto Banner Inferior (Junto a Cita):</span>
                      </label>
                      {currentPost.imagen_secundaria && (
                        <button
                          type="button"
                          onClick={() => setCurrentPost({ ...currentPost, imagen_secundaria: '' })}
                          className="text-[10.5px] font-mono font-bold text-rose-500 hover:text-rose-700 flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Trash2 size={11} /> Eliminar
                        </button>
                      )}
                    </div>

                    {currentPost.imagen_secundaria ? (
                      <div className="relative group rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-2xs">
                        <img src={currentPost.imagen_secundaria} alt="Preview Banner" className="w-full h-32 object-cover" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-xs">
                          <label className="px-3 py-1.5 bg-white text-[#002244] rounded-xl font-mono text-[11px] font-bold shadow-md cursor-pointer hover:bg-blue-50 flex items-center gap-1.5 transition-all">
                            <Upload size={12} className="text-[#0072CE]" />
                            <span>Cambiar</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleFileUpload(e, 'imagen_secundaria')}
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => setCurrentPost({ ...currentPost, imagen_secundaria: '' })}
                            className="px-3 py-1.5 bg-rose-600 text-white rounded-xl font-mono text-[11px] font-bold shadow-md cursor-pointer hover:bg-rose-700 flex items-center gap-1.5 transition-all"
                          >
                            <Trash2 size={12} />
                            <span>Quitar</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center w-full h-28 px-4 border-2 border-dashed border-[#CCE7EB] hover:border-[#0072CE] rounded-2xl cursor-pointer bg-slate-50/80 hover:bg-[#EAF7F8]/50 transition-all group">
                        <div className="flex flex-col items-center justify-center space-y-1.5 text-center">
                          <div className="w-8 h-8 rounded-full bg-white border border-[#CCE7EB] flex items-center justify-center text-[#0072CE] group-hover:scale-110 shadow-2xs transition-transform">
                            <Upload size={15} />
                          </div>
                          <span className="text-xs font-mono font-bold text-[#002244]">
                            Subir foto complementaria
                          </span>
                          <span className="text-[9.5px] font-sans text-slate-400">
                            JPG, PNG, WEBP
                          </span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, 'imagen_secundaria')}
                        />
                      </label>
                    )}

                    <div className="pt-0.5">
                      <input
                        type="url"
                        placeholder="O pegar URL de foto complementaria..."
                        value={currentPost.imagen_secundaria || ''}
                        onChange={(e) => setCurrentPost({ ...currentPost, imagen_secundaria: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[10px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0072CE] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  {/* SLOT 3: Fotos Adicionales / Internas */}
                  <div className="space-y-2.5 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-mono font-bold text-[#002244] flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">3</span>
                        <span>Fotos Dentro del Contenido:</span>
                      </label>
                    </div>

                    <label className="flex items-center justify-center gap-2 w-full py-2.5 px-3 border border-dashed border-[#CCE7EB] hover:border-[#0072CE] rounded-xl cursor-pointer bg-slate-50/60 hover:bg-[#EAF7F8]/40 transition-all text-[#0072CE] group">
                      <ImagePlus size={14} className="group-hover:scale-110 transition-transform" />
                      <span className="text-[11px] font-mono font-bold">Subir foto para el cuerpo del texto</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleInsertInlineImage}
                      />
                    </label>
                    <p className="text-[9.5px] font-sans text-slate-400 leading-snug">
                      Las fotos se insertan en la posición actual del cursor en el texto del artículo.
                    </p>
                  </div>

                  {/* Publication Settings */}
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-slate-700">Publicado para lectores:</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={currentPost.publicado}
                          onChange={(e) => setCurrentPost({ ...currentPost, publicado: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0072CE]"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-mono font-bold text-slate-700">Tarjeta Hero en Portada Bento:</span>
                      <input
                        type="checkbox"
                        checked={isPrincipal}
                        onChange={(e) => setIsPrincipal(e.target.checked)}
                        className="w-4 h-4 text-[#0072CE] rounded cursor-pointer"
                      />
                    </div>
                  </div>

                </div>

              </div>
            </div>
          ) : (
            /* ========================================================= */
            /* LIVE MAGAZINE PREVIEW (Matching Mockup 2 Exactly)        */
            /* ========================================================= */
            <div className="bg-[#F4F9FA] p-6 sm:p-10 rounded-[40px] border border-[#CCE7EB] space-y-8">
              <div className="flex items-center justify-between border-b border-[#CCE7EB] pb-3 font-mono text-xs font-bold text-[#002244]">
                <span>Vista Previa Revista Nórdica ({activeTab.toUpperCase()})</span>
                <span className="text-[#0072CE]">Arquitectura Mockup 2</span>
              </div>

              {/* Mockup 2 Split Hero Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-8 sm:p-12 rounded-[36px] border border-[#CCE7EB]">
                <div className="lg:col-span-5 space-y-4">
                  <span className="font-mono text-[10px] font-black uppercase tracking-[2px] text-slate-500">
                    {currentPost.categoria || 'DISEÑO'}
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-serif text-[#002244] leading-tight">
                    {previewTitle}
                  </h1>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {previewSummary}
                  </p>
                  <div className="text-xs font-mono text-slate-400 pt-2 border-t border-slate-100 flex items-center gap-3">
                    <span className="flex items-center gap-1.5"><Clock size={12} strokeWidth={1.5} /> {currentPost.tiempo_lectura || 8} min de lectura</span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5"><Calendar size={12} strokeWidth={1.5} /> {currentPost.fecha_publicacion}</span>
                  </div>
                </div>

                <div className="lg:col-span-7 h-72 sm:h-96 rounded-3xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img src={currentPost.imagen_destacada} alt="Preview Hero" className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Mockup 2 Concept Pillars Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white p-8 rounded-[36px] border border-[#CCE7EB]">
                <div className="lg:col-span-4 space-y-2">
                  <h4 className="font-mono text-xs font-bold uppercase text-[#002244]">Sobre este artículo</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{previewSummary}</p>
                </div>
                <div className="lg:col-span-8 bg-[#E3F5F7] p-6 rounded-2xl border border-[#CCE7EB] grid grid-cols-4 gap-2 text-center">
                  <div className="font-mono text-[10px] font-bold text-[#002244]">Naturaleza</div>
                  <div className="font-mono text-[10px] font-bold text-[#002244]">Funcionalidad</div>
                  <div className="font-mono text-[10px] font-bold text-[#002244]">Sostenibilidad</div>
                  <div className="font-mono text-[10px] font-bold text-[#002244]">Estética nórdica</div>
                </div>
              </div>

              {/* Mockup 2 Pull Quote + Prose Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white p-8 sm:p-12 rounded-[36px] border border-[#CCE7EB]">
                <div className="lg:col-span-5 space-y-2 border-r border-slate-150 pr-6">
                  <span className="text-3xl text-[#0072CE] font-serif">“</span>
                  <blockquote className="text-xl font-serif text-[#002244] leading-snug">
                    {previewPullQuote}
                  </blockquote>
                </div>
                <div className="lg:col-span-7 prose prose-slate text-sm leading-relaxed">
                  <ReactMarkdown>{previewContent}</ReactMarkdown>
                </div>
              </div>
            </div>
          )}

        </form>
      )}

    </div>
  );
};

export default AdminBlog;
