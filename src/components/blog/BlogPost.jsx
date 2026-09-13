import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useBlog } from '../../hooks/useBlog';
import ReactMarkdown from 'react-markdown';
import { 
  ArrowLeft, Calendar, User, Tag, Clock, Share2, 
  Check, Bookmark, Sparkles, BookOpen, Quote, ChevronRight,
  Camera, Info, ArrowUpRight, CheckCircle2, Shield,
  ChevronLeft, LayoutGrid, Type, SlidersHorizontal,
  Compass, Grid, Leaf, Trees
} from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';

const blogPostUI = {
  es: {
    backToArticles: 'Volver a artículos',
    prevArticle: 'Anterior artículo',
    nextArticle: 'Siguiente artículo',
    aboutArticle: 'Sobre este artículo',
    defaultAbout: 'Un recorrido por la cultura, tradiciones y tecnología contemporánea de Estonia, donde el respeto por la naturaleza y la innovación definen espacios con propósito.',
    save: 'Guardar',
    saved: 'Guardado',
    share: 'Compartir',
    copied: '¡Copiado!',
    readTime: 'min de lectura',
    pillars: [
      { name: 'Naturaleza', icon: Trees },
      { name: 'Funcionalidad', icon: Grid },
      { name: 'Sostenibilidad', icon: Leaf },
      { name: 'Estética nórdica', icon: Compass }
    ],
    defaultPullQuote: 'La cultura estonia no compite con la naturaleza. La deja hablar. Y construye en el silencio que queda.',
    defaultQuoteBanner: 'Menos, pero mejor. Esa es la filosofía que define nuestro diseño, nuestra tecnología y nuestra forma de vivir.',
    defaultAuthorQuote: 'Tõnu Kaljuste, arquitecto y pensador estonio'
  },
  en: {
    backToArticles: 'Back to articles',
    prevArticle: 'Previous article',
    nextArticle: 'Next article',
    aboutArticle: 'About this article',
    defaultAbout: 'An exploratory journey through contemporary Estonian culture, traditions, and innovation, where nature and purpose guide modern living.',
    save: 'Save',
    saved: 'Saved',
    share: 'Share',
    copied: 'Copied!',
    readTime: 'min read',
    pillars: [
      { name: 'Nature', icon: Trees },
      { name: 'Functionality', icon: Grid },
      { name: 'Sustainability', icon: Leaf },
      { name: 'Nordic Aesthetics', icon: Compass }
    ],
    defaultPullQuote: 'Estonian culture does not compete with nature. It lets it speak. And builds upon the quiet that remains.',
    defaultQuoteBanner: 'Less, but better. That is the philosophy shaping our design, technology, and way of living.',
    defaultAuthorQuote: 'Tõnu Kaljuste, Estonian architect & thinker'
  },
  et: {
    backToArticles: 'Tagasi artiklite juurde',
    prevArticle: 'Eelmine artikkel',
    nextArticle: 'Järgmine artikkel',
    aboutArticle: 'Sellest loost',
    defaultAbout: 'Rännak läbi kaasaegse Eesti kultuuri, traditsioonide ja digiinnovatsiooni, kus looduslähedus ja selgus loovad tähendusrikkaid ruume.',
    save: 'Salvesta',
    saved: 'Salvestatud',
    share: 'Jaga',
    copied: 'Kopeeritud!',
    readTime: 'min lugemist',
    pillars: [
      { name: 'Loodus', icon: Trees },
      { name: 'Funktsionaalsus', icon: Grid },
      { name: 'Kestlikkus', icon: Leaf },
      { name: 'Põhjamaine esteetika', icon: Compass }
    ],
    defaultPullQuote: 'Eesti arhitektuur ja kultuur ei võistle loodusega. Ta laseb loodusel kõnelda ja ehitab järelejäänud vaikusele.',
    defaultQuoteBanner: 'Vähem, aga paremini. See on filosoofia, mis määratleb meie disaini ja eluviisi.',
    defaultAuthorQuote: 'Tõnu Kaljuste, eesti arhitekt ja mõtleja'
  }
};

export const BlogPost = ({ post: propPost, postLoading: propLoading, error: propError, blogLang: propLang }) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState('normal'); // 'normal', 'large'
  
  // Reading scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Hook data
  const hookData = useBlog(propPost ? null : slug);
  const post = propPost !== undefined ? propPost : hookData.post;
  const posts = hookData.posts || [];
  const postLoading = propLoading !== undefined ? propLoading : hookData.postLoading;
  const error = propError !== undefined ? propError : hookData.error;
  const blogLang = propLang !== undefined ? propLang : hookData.blogLang;

  const currentLang = ['es', 'en', 'et'].includes(blogLang) ? blogLang : 'es';
  const t = blogPostUI[currentLang];

  if (postLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-28 gap-4 bg-white rounded-[40px] border border-[#CCE7EB] shadow-xs max-w-5xl mx-auto my-8">
        <div className="w-10 h-10 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin"></div>
        <span className="font-mono text-xs text-slate-500 font-bold tracking-wider">Kultuuriblogi...</span>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-4xl mx-auto my-12 p-8 rounded-[36px] bg-red-50/80 border border-red-200 text-red-700 font-sans text-sm text-center font-bold shadow-sm space-y-4">
        <p>Error: El artículo no existe o no pudo cargarse.</p>
        <button
          onClick={() => navigate('/blog')}
          className="px-6 py-2.5 bg-[#0072CE] text-white font-mono text-xs font-bold rounded-full hover:bg-[#005FA3] transition-all cursor-pointer"
        >
          {t.backToArticles}
        </button>
      </div>
    );
  }

  // Localized Fields
  const title = currentLang === 'en'
    ? (post.titulo_en || post.titulo_es || post.titulo_et || '')
    : currentLang === 'et'
      ? (post.titulo_et || post.titulo_en || post.titulo_es || '')
      : (post.titulo_es || post.titulo_en || post.titulo_et || '');

  const summary = currentLang === 'en'
    ? (post.resumen_en || post.resumen_es || t.defaultAbout)
    : currentLang === 'et'
      ? (post.resumen_et || post.resumen_es || t.defaultAbout)
      : (post.resumen_es || t.defaultAbout);

  const content = currentLang === 'en'
    ? (post.contenido_en || post.contenido_es || post.contenido_et || '')
    : currentLang === 'et'
      ? (post.contenido_et || post.contenido_en || post.contenido_es || '')
      : (post.contenido_es || post.contenido_en || post.contenido_et || '');

  const pullQuote = currentLang === 'en'
    ? (post.cita_destacada_en || post.cita_destacada_es || t.defaultPullQuote)
    : currentLang === 'et'
      ? (post.cita_destacada_et || post.cita_destacada_es || t.defaultPullQuote)
      : (post.cita_destacada_es || t.defaultPullQuote);

  const quoteBanner = currentLang === 'en'
    ? (post.cita_banner_en || post.cita_banner_es || t.defaultQuoteBanner)
    : currentLang === 'et'
      ? (post.cita_banner_et || post.cita_banner_es || t.defaultQuoteBanner)
      : (post.cita_banner_es || t.defaultQuoteBanner);

  const quoteAuthor = post.autor_cita || t.defaultAuthorQuote;

  // Reading time
  const wordCount = (content || '').split(/\s+/).length;
  const readTimeMinutes = post.tiempo_lectura || Math.max(3, Math.ceil(wordCount / 180));

  // Adjacent articles navigation
  const currentIndex = posts.findIndex(p => p.slug === post.slug);
  const prevPost = currentIndex > 0 ? posts[currentIndex - 1] : posts[posts.length - 1];
  const nextPost = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : posts[0];

  // Images
  const heroImage = post.imagen_destacada || 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1400';
  const bannerImage = post.imagen_secundaria || (post.imagenes_internas && post.imagenes_internas[0]) || 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=1200';

  const cleanCategory = (post.categoria || 'Diseño').replace(' | Principal', '').toUpperCase();

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative font-sans text-[#111111] max-w-6xl mx-auto pb-24 space-y-12">
      
      {/* Top Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-[#0072CE] z-50 origin-left"
        style={{ scaleX }}
      />

      {/* ========================================================= */}
      {/* 1. TOP NAVIGATION BAR (Mockup 2 Header)                   */}
      {/* ========================================================= */}
      <div className="flex items-center justify-between py-2 border-b border-slate-200/80 text-xs font-mono">
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="flex items-center gap-1.5 text-slate-700 hover:text-[#0072CE] font-bold transition-colors cursor-pointer"
        >
          <ChevronLeft size={14} />
          <span>{t.backToArticles}</span>
        </button>

        <div className="flex items-center gap-4 text-slate-500 font-bold">
          {prevPost && (
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                navigate(`/blog/${prevPost.slug}`);
              }}
              className="hover:text-[#0072CE] transition-colors cursor-pointer hidden sm:inline-flex items-center gap-1"
            >
              <ChevronLeft size={12} /> {t.prevArticle}
            </button>
          )}

          {nextPost && (
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                navigate(`/blog/${nextPost.slug}`);
              }}
              className="hover:text-[#0072CE] transition-colors cursor-pointer flex items-center gap-1 text-slate-800 hover:text-[#0072CE]"
            >
              {t.nextArticle} <ChevronRight size={12} />
            </button>
          )}
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. HERO SPLIT SECTION (2 Columns: Title Left, Photo Right)*/}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-2">
        
        {/* Left Column (5 Cols on lg) */}
        <div className="lg:col-span-5 space-y-6">
          <span className="font-mono text-[10px] font-black uppercase tracking-[2.5px] text-slate-500 block">
            {cleanCategory}
          </span>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-[#002244] leading-[1.15] tracking-tight font-normal">
            {title}
          </h1>

          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
            {summary}
          </p>

          {/* Meta Information Bar */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 pt-2 border-t border-slate-200/80">
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-[#0072CE]" /> {readTimeMinutes} {t.readTime}
            </span>
            <span className="text-slate-300">|</span>
            <span className="flex items-center gap-1.5">
              <Calendar size={13} /> {post.fecha_publicacion || '15 may 2024'}
            </span>
            <span className="text-slate-300">|</span>
            <button
              type="button"
              onClick={() => setSaved(!saved)}
              className={`flex items-center gap-1 font-bold transition-colors cursor-pointer ${
                saved ? 'text-[#0072CE]' : 'text-slate-600 hover:text-black'
              }`}
            >
              <Bookmark size={13} fill={saved ? '#0072CE' : 'none'} />
              <span>{saved ? t.saved : t.save}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Hero Photo (7 Cols on lg) */}
        <div className="lg:col-span-7">
          <div className="w-full h-64 sm:h-80 lg:h-96 rounded-[28px] overflow-hidden shadow-xs border border-[#CCE7EB] bg-slate-100 group relative">
            <img
              src={heroImage}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200';
              }}
            />
          </div>
        </div>

      </div>

      {/* ========================================================= */}
      {/* 3. "SOBRE ESTE ARTÍCULO" + 4 CONCEPT PILLARS IN #E3F5F7   */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-4">
        
        {/* Left Side: Sobre este artículo (4 Cols) */}
        <div className="lg:col-span-4 bg-white border border-[#CCE7EB] rounded-[28px] p-6 flex flex-col justify-center space-y-2 shadow-2xs">
          <h4 className="font-mono text-xs font-black uppercase tracking-wider text-[#002244]">
            {t.aboutArticle}
          </h4>
          <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed font-sans">
            {summary}
          </p>
        </div>

        {/* Right Side: 4 Pillars in signature #E3F5F7 ice-mint box (8 Cols) */}
        <div className="lg:col-span-8 bg-[#E3F5F7] border border-[#CCE7EB] rounded-[28px] p-5 sm:p-6 shadow-2xs flex items-center">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full text-center">
            {t.pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div key={i} className="flex flex-col items-center justify-center space-y-1.5 p-1">
                  <div className="w-9 h-9 rounded-full bg-white/90 border border-[#CCE7EB] shadow-2xs flex items-center justify-center text-[#0072CE]">
                    <Icon size={18} strokeWidth={1.75} />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-[#002244] leading-tight">
                    {pillar.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* ========================================================= */}
      {/* 4. 2-COLUMN EDITORIAL SPREAD (Pull Quote Left, Prose Right)*/}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-4 items-start relative">
        
        {/* Left Column: Large Stylish Pull Quote (5 Cols on lg) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
          <div className="text-3xl text-[#0072CE] font-serif leading-none select-none opacity-80">
            “
          </div>
          <blockquote className="text-xl sm:text-2xl font-serif text-[#002244] leading-[1.25] font-normal tracking-tight">
            {pullQuote}
          </blockquote>
        </div>

        {/* Right Column: Article Prose Text (7 Cols on lg) */}
        <div className="lg:col-span-7">
          <div className={`magazine-prose prose prose-slate max-w-none text-slate-800 leading-relaxed font-sans space-y-5 ${
            fontSize === 'large' ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'
          }`}>
            <ReactMarkdown
              components={{
                h2: ({ node, children, ...props }) => (
                  <div className="pt-4 pb-2 border-b border-[#CCE7EB] my-4">
                    <h2 className="text-lg sm:text-xl font-serif text-[#002244] font-normal m-0" {...props}>
                      {children}
                    </h2>
                  </div>
                ),
                h3: ({ node, children, ...props }) => (
                  <h3 className="text-base font-serif font-bold text-[#002244] pt-2 pb-1" {...props}>
                    {children}
                  </h3>
                ),
                p: ({ node, children, ...props }) => (
                  <p className="text-slate-700 leading-relaxed" {...props}>
                    {children}
                  </p>
                ),
                ul: ({ node, children, ...props }) => (
                  <ul className="space-y-1.5 my-3 pl-4 list-disc marker:text-[#0072CE]" {...props}>
                    {children}
                  </ul>
                ),
                ol: ({ node, children, ...props }) => (
                  <ol className="space-y-1.5 my-3 pl-4 list-decimal marker:text-[#0072CE] font-mono text-xs sm:text-sm" {...props}>
                    {children}
                  </ol>
                ),
                strong: ({ node, children, ...props }) => (
                  <strong className="font-extrabold text-[#002244]" {...props}>
                    {children}
                  </strong>
                ),
                blockquote: ({ node, children, ...props }) => (
                  <blockquote className="my-5 p-4 rounded-2xl bg-[#EAF7F8]/80 border-l-4 border-[#0072CE] text-[#002244] font-serif italic text-sm sm:text-base shadow-2xs" {...props}>
                    {children}
                  </blockquote>
                ),
                a: ({ node, href, children, ...props }) => (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#0072CE] font-bold underline underline-offset-4 decoration-[#CCE7EB] hover:decoration-[#0072CE] transition-all inline-flex items-center gap-1" {...props}>
                    <span>{children}</span>
                    <ArrowUpRight size={12} className="opacity-70" />
                  </a>
                ),
                table: ({ node, children, ...props }) => (
                  <div className="my-6 overflow-x-auto rounded-2xl border border-[#CCE7EB] shadow-xs">
                    <table className="w-full text-left font-sans text-xs sm:text-sm border-collapse" {...props}>
                      {children}
                    </table>
                  </div>
                ),
                thead: ({ node, children, ...props }) => (
                  <thead className="bg-[#EAF7F8] text-[#002244] font-mono font-bold text-xs uppercase tracking-wider border-b border-[#CCE7EB]" {...props}>
                    {children}
                  </thead>
                ),
                th: ({ node, children, ...props }) => (
                  <th className="p-3 sm:p-3.5 font-bold" {...props}>
                    {children}
                  </th>
                ),
                td: ({ node, children, ...props }) => (
                  <td className="p-3 sm:p-3.5 border-b border-slate-100 text-slate-700 font-sans" {...props}>
                    {children}
                  </td>
                ),
                hr: () => (
                  <div className="my-8 flex items-center justify-center gap-2 select-none">
                    <span className="h-px bg-[#CCE7EB] flex-1"></span>
                    <span className="w-2 h-2 rounded-full bg-[#0072CE]/30"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0072CE]"></span>
                    <span className="w-2 h-2 rounded-full bg-[#0072CE]/30"></span>
                    <span className="h-px bg-[#CCE7EB] flex-1"></span>
                  </div>
                ),
                code: ({ node, inline, children, ...props }) => (
                  <code className="px-2 py-0.5 rounded-md bg-[#EAF7F8] text-[#0072CE] font-mono text-xs font-bold border border-[#CCE7EB]/60" {...props}>
                    {children}
                  </code>
                ),
                img: ({ node, src, alt, ...props }) => (
                  <figure className="my-6 rounded-2xl overflow-hidden border border-[#CCE7EB] shadow-xs bg-slate-100">
                    <img src={src} alt={alt || 'Imagen de revista'} className="w-full h-auto max-h-[480px] object-cover" {...props} />
                    {alt && alt !== 'Imagen de revista' && alt !== 'Descripción de la imagen' && (
                      <figcaption className="p-2.5 text-[11px] font-mono text-slate-500 bg-white border-t border-slate-100 text-center">
                        {alt}
                      </figcaption>
                    )}
                  </figure>
                )
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        </div>

        {/* Floating Right Edge Tools Bar (Mockup 2 Right Sidebar) */}
        <div className="hidden 2xl:flex fixed right-8 top-1/3 flex-col bg-white border border-[#CCE7EB] shadow-md rounded-2xl p-2 space-y-3 text-slate-500 z-40">
          <button
            type="button"
            onClick={() => setFontSize(fontSize === 'normal' ? 'large' : 'normal')}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-700 transition-colors font-serif font-bold text-sm"
            title="Ajustar tamaño de letra"
          >
            Aa
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-700 transition-colors"
            title="Copiar enlace"
          >
            {copied ? <Check size={16} className="text-emerald-600" /> : <Share2 size={16} />}
          </button>
          <button
            type="button"
            onClick={() => setSaved(!saved)}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-700 transition-colors"
            title="Guardar artículo"
          >
            <Bookmark size={16} fill={saved ? '#0072CE' : 'none'} />
          </button>
        </div>

      </div>

      {/* ========================================================= */}
      {/* 5. BOTTOM HIGHLIGHT BANNER: QUOTE CARD + NATURE PHOTO     */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-8">
        
        {/* Left Dark Quote Card (6 Cols on lg) */}
        <div className="lg:col-span-6 bg-[#002244] text-white rounded-[32px] p-8 sm:p-10 flex flex-col justify-between space-y-6 shadow-xs border border-[#003366]">
          <div className="text-3xl text-cyan-300 font-serif leading-none select-none">
            “
          </div>
          <p className="text-lg sm:text-xl font-serif leading-relaxed text-slate-100 font-normal">
            {quoteBanner}
          </p>
          <span className="font-mono text-xs text-slate-400 font-bold block pt-2 border-t border-white/10">
            — {quoteAuthor}
          </span>
        </div>

        {/* Right Secondary Framed Photo (6 Cols on lg) */}
        <div className="lg:col-span-6 h-64 sm:h-80 lg:h-auto rounded-[32px] overflow-hidden border border-[#CCE7EB] bg-slate-100 shadow-xs group">
          <img
            src={bannerImage}
            alt="Detalle editorial secundario"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
          />
        </div>

      </div>

    </div>
  );
};

export default BlogPost;
