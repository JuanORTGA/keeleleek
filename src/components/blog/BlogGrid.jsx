import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBlog } from '../../hooks/useBlog';
import {
  ArrowRight, Search, Sparkles, Calendar, BookOpen,
  ChevronDown, ArrowUpRight, Compass, Filter, ArrowUpLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mini Cultural Circular Seal Component
const CulturalSeal = () => (
  <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center select-none flex-shrink-0">
    <svg className="w-full h-full animate-[spin_25s_linear_infinite]" viewBox="0 0 100 100">
      <path
        id="circlePath"
        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
        fill="none"
      />
      <text className="text-[7.5px] font-mono font-bold tracking-[2.8px] fill-slate-400 uppercase">
        <textPath href="#circlePath" startOffset="0%">
          • KEELELEEK • EESTI KULTUUR • 2026
        </textPath>
      </text>
    </svg>
    <div className="absolute inset-0 m-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border border-[#CCE7EB] flex items-center justify-center shadow-xs overflow-hidden p-1.5 hover:scale-110 transition-transform cursor-pointer">
      <img
        src="/src/assets/images/estonia-map-seal.jpg"
        alt="Eesti Kaart"
        className="w-full h-full object-contain"
      />
    </div>
  </div>
);

const blogGridUI = {
  es: {
    magazineLabel: 'REVISTA CULTURAL',
    titleL1: 'Explora. Aprende.',
    titleL2: 'Conecta con Estonia.',
    subtitle: 'Artículos sobre lengua, tradiciones, diseño, naturaleza y sociedad para entender Estonia desde dentro.',
    searchPlaceholder: 'Buscar en la revista...',
    searchBtn: 'Buscar',
    allCategory: 'Todos',
    readArticle: 'Leer artículo',
    featuredBadge: 'DESTACADO',
    loadMore: 'Cargar más artículos',
    noResults: 'No se encontraron artículos para esta categoría o búsqueda.',
    categories: ['Todos', 'Idioma', 'Tradiciones', 'Diseño', 'Naturaleza', 'Sociedad', 'Historia']
  },
  en: {
    magazineLabel: 'CULTURAL MAGAZINE',
    titleL1: 'Explore. Learn.',
    titleL2: 'Connect with Estonia.',
    subtitle: 'Essays on language, traditions, design, wilderness and society to understand Estonia from within.',
    searchPlaceholder: 'Search magazine...',
    searchBtn: 'Search',
    allCategory: 'All',
    readArticle: 'Read article',
    featuredBadge: 'FEATURED',
    loadMore: 'Load more articles',
    noResults: 'No articles found for this category or search query.',
    categories: ['All', 'Language', 'Traditions', 'Design', 'Nature', 'Society', 'History']
  },
  et: {
    magazineLabel: 'KULTUURIAJAKIRI',
    titleL1: 'Avasta. Õpi.',
    titleL2: 'Koge Eestit.',
    subtitle: 'Lood keelest, traditsioonidest, disainist, loodusest ja ühiskonnast Eesti sügavamaks mõistmiseks.',
    searchPlaceholder: 'Otsi ajakirjast...',
    searchBtn: 'Otsi',
    allCategory: 'Kõik',
    readArticle: 'Loe artiklit',
    featuredBadge: 'ESILE TÕSTETUD',
    loadMore: 'Laadi rohkem artikleid',
    noResults: 'Selle kategooria või otsingu kohta artikleid ei leitud.',
    categories: ['Kõik', 'Keel', 'Traditsioonid', 'Disain', 'Loodus', 'Ühiskond', 'Ajalugu']
  }
};

// Fallback curated mock stories to complete the Bento Grid beautifully if DB has few posts
const defaultBentoFallback = [
  {
    id: 'mock-1',
    slug: 'tehnoloogia-eestis',
    category: 'DISEÑO',
    titulo_es: 'Arquitectura que respira silencio',
    titulo_en: 'Architecture that breathes silence',
    titulo_et: 'Arhitektuur, mis hingab vaikust',
    resumen_es: 'El diseño estonio entre naturaleza, función y belleza atemporal.',
    resumen_en: 'Estonian design balancing wilderness, function, and timeless beauty.',
    resumen_et: 'Eesti disain looduse, funktsionaalsuse ja ajatu ilu piiril.',
    imagen_destacada: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200',
    cardType: 'hero'
  },
  {
    id: 'mock-2',
    slug: 'eesti-keel',
    category: 'IDIOMA',
    titulo_es: '10 palabras intraducibles al español',
    titulo_en: '10 untranslatable Estonian words',
    titulo_et: '10 tõlkimatut eesti keele sõna',
    resumen_es: 'Términos que revelan la filosofía y alma del pueblo estonio.',
    resumen_en: 'Terms unveiling the philosophy and soul of the Estonian people.',
    resumen_et: 'Sõnad, mis avavad eestlaste hinge ja elufilosoofiat.',
    imagen_destacada: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800',
    cardType: 'tall-dark'
  },
  {
    id: 'mock-3',
    slug: 'rahvatantsu-ruhm',
    category: 'TRADICIONES',
    titulo_es: 'La canción que nos une',
    titulo_en: 'The song that unites us',
    titulo_et: 'Laul, mis meid ühendab',
    resumen_es: 'El fenómeno de Laulupidu y la identidad colectiva.',
    resumen_en: 'The phenomenon of Laulupidu and national collective identity.',
    resumen_et: 'Laulupeo fenomen ja rahvuslik ühtekuuluvustunne.',
    imagen_destacada: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
    cardType: 'tall-light'
  },
  {
    id: 'mock-4',
    slug: 'e-estonia-digitaalne-uhiskond',
    category: 'SOCIEDAD',
    titulo_es: 'Confianza digital: el secreto estonio',
    titulo_en: 'Digital trust: the Estonian secret',
    titulo_et: 'Digitaalne usaldus: Eesti saladus',
    resumen_es: 'Por qué la transparencia del estado digital funciona.',
    resumen_en: 'Why digital state transparency succeeds.',
    resumen_et: 'Miks digiriigi läbipaistvus ja usaldus toimivad.',
    imagen_destacada: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800',
    cardType: 'grid-navy'
  },
  {
    id: 'mock-5',
    slug: 'eesti-loodus',
    category: 'NATURALEZA',
    titulo_es: 'El mar Báltico, nuestro horizonte compartido',
    titulo_en: 'The Baltic Sea, our shared horizon',
    titulo_et: 'Läänemeri, meie ühine silmapiir',
    resumen_es: 'Costas salvajes, islas vírgenes y aire puro del norte.',
    resumen_en: 'Wild coastlines, pristine islands and crisp northern air.',
    resumen_et: 'Metsikud rannad, puutumata saared ja põhjamaa puhas õhk.',
    imagen_destacada: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
    cardType: 'grid-sand'
  },
  {
    id: 'mock-6',
    slug: 'minimalismo-eesti',
    category: 'DISEÑO',
    titulo_es: 'Minimalismo con propósito',
    titulo_en: 'Minimalism with purpose',
    titulo_et: 'Eesmärgipärane minimalism',
    resumen_es: 'Objetos y espacios pensados para durar generaciones.',
    resumen_en: 'Objects and spaces crafted to endure generations.',
    resumen_et: 'Esemed ja ruumid, mis on loodud kestma põlvkondi.',
    imagen_destacada: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800',
    cardType: 'grid-green'
  },
  {
    id: 'mock-7',
    slug: 'tallinna-vanalinn',
    category: 'HISTORIA',
    titulo_es: 'De Hanseáticos a e-Residency',
    titulo_en: 'From Hanseatic roots to e-Residency',
    titulo_et: 'Hansa liidust e-residentsuseni',
    resumen_es: 'La evolución de una capital entre el medievo y el futuro.',
    resumen_en: 'The evolution of a capital between medieval roots and future.',
    resumen_et: 'Pealinna areng keskajast tulevikutehnoloogiateni.',
    imagen_destacada: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=800',
    cardType: 'grid-blue'
  }
];

export const BlogGrid = () => {
  const navigate = useNavigate();
  const { posts, postsLoading, error, blogLang } = useBlog();
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [visibleCount, setVisibleCount] = useState(7);

  const currentLang = ['es', 'en', 'et'].includes(blogLang) ? blogLang : 'es';
  const t = blogGridUI[currentLang];

  // Helper to extract localized title and summary
  const getTitle = (p) => {
    if (!p) return '';
    if (currentLang === 'en') return p.titulo_en || p.titulo_es || p.titulo_et || '';
    if (currentLang === 'et') return p.titulo_et || p.titulo_en || p.titulo_es || '';
    return p.titulo_es || p.titulo_en || p.titulo_et || '';
  };

  const getSummary = (p) => {
    if (!p) return '';
    if (currentLang === 'en') return p.resumen_en || p.contenido_en?.substring(0, 140) || p.resumen_es || '';
    if (currentLang === 'et') return p.resumen_et || p.contenido_et?.substring(0, 140) || p.resumen_es || '';
    return p.resumen_es || p.contenido_es?.substring(0, 140) || '';
  };

  // Combine database posts with curated fallbacks ensuring full 7-slot bento grid
  const allArticles = useMemo(() => {
    if (posts && posts.length > 0) {
      // Map database posts into grid items
      const mappedDB = posts.map((p, idx) => ({
        ...p,
        category: (p.categoria || 'Kultuur').replace(' | Principal', '').toUpperCase(),
        cardType: idx === 0 ? 'hero' : idx === 1 ? 'tall-dark' : idx === 2 ? 'tall-light' : idx % 4 === 0 ? 'grid-navy' : idx % 4 === 1 ? 'grid-sand' : idx % 4 === 2 ? 'grid-green' : 'grid-blue'
      }));

      // If DB has fewer than 7 posts, merge with default Bento items to maintain the exact mockup layout
      if (mappedDB.length < 7) {
        const remaining = defaultBentoFallback.slice(mappedDB.length);
        return [...mappedDB, ...remaining];
      }
      return mappedDB;
    }
    return defaultBentoFallback;
  }, [posts]);

  // Filter articles based on Category and Search
  const filteredArticles = useMemo(() => {
    return allArticles.filter(item => {
      const itemTitle = getTitle(item).toLowerCase();
      const itemSummary = getSummary(item).toLowerCase();
      const itemCat = (item.category || '').toLowerCase();
      const query = searchQuery.toLowerCase().trim();

      const matchesSearch = !query || itemTitle.includes(query) || itemSummary.includes(query) || itemCat.includes(query);

      const isAll = selectedCategory === 'Todos' || selectedCategory === 'All' || selectedCategory === 'Kõik';
      const matchesCategory = isAll || itemCat.includes(selectedCategory.toLowerCase());

      return matchesSearch && matchesCategory;
    });
  }, [allArticles, selectedCategory, searchQuery, currentLang]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);

  // Bento Slots
  const heroPost = displayedArticles[0];
  const tallDarkPost = displayedArticles[1];
  const tallLightPost = displayedArticles[2];
  const gridCards = displayedArticles.slice(3, 7);
  const additionalCards = displayedArticles.slice(7);

  return (
    <div className="space-y-12 max-w-7xl mx-auto font-sans">

      {/* ========================================================= */}
      {/* 1. EDITORIAL HEADER WITH POLAROID COMPASS & CULTURAL SEAL */}
      {/* ========================================================= */}
      <header className="pt-2 pb-2 flex flex-col md:flex-row items-center justify-between gap-6 border-b border-[#CCE7EB]/60 pb-6 relative">
        
        {/* Left Column: Editorial Typography */}
        <div className="space-y-3.5 max-w-md z-10 w-full md:w-5/12 flex-shrink-0">
          <div className="flex items-center gap-2 text-[#0072CE] font-mono text-[10px] font-bold tracking-wider uppercase">
            <ArrowUpLeft size={13} className="rotate-45" />
            <span>{t.magazineLabel}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-serif text-[#002244] leading-[1.08] tracking-tight">
            {t.titleL1} <br />
            <span className="font-serif italic font-normal text-[#002244]/90">{t.titleL2}</span>
          </h1>

          <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed max-w-sm font-sans">
            {t.subtitle}
          </p>
        </div>

        {/* Right Column: Travel Artwork shifted left + Cultural Seal at Top-Right */}
        <div className="relative w-full md:w-7/12 flex items-center justify-center md:justify-end">
          
          {/* Main Travel Composition (Polaroids & Compass): slightly reduced & shifted left */}
          <div className="relative z-10 w-full max-w-md sm:max-w-lg lg:max-w-xl flex items-center justify-center md:justify-start md:-ml-6 lg:-ml-10">
            <img
              src="/images/blog-hero-travel.png"
              alt="Explora Estonia - Fotos Polaroid y Brújula"
              className="w-full h-auto max-h-[250px] sm:max-h-[290px] lg:max-h-[320px] object-contain select-none pointer-events-none drop-shadow-xs hover:scale-102 transition-transform duration-700"
            />
          </div>

          {/* Dedicated Rotating Cultural Seal in the Top-Right Corner */}
          <div className="absolute top-0 right-0 sm:right-2 z-20 hover:scale-105 transition-transform" title="Keeleleek Eesti Kultuur">
            <CulturalSeal />
          </div>

        </div>

      </header>

      {/* ========================================================= */}
      {/* 2. CATEGORY PILLS BAR + SEARCH (Mockup 1 Style)           */}
      {/* ========================================================= */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-1">
        <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
          {t.categories.map((cat, idx) => {
            const isSelected = selectedCategory === cat || (idx === 0 && (selectedCategory === 'Todos' || selectedCategory === 'All' || selectedCategory === 'Kõik'));
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(7);
                }}
                className={`px-5 py-2 rounded-full font-mono text-xs font-bold transition-all duration-200 cursor-pointer ${isSelected
                    ? 'bg-[#002244] text-white shadow-xs scale-100'
                    : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/90'
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search Toggle Pill */}
        <div className="flex items-center gap-2">
          {showSearchInput ? (
            <div className="flex items-center bg-white border border-[#0072CE] rounded-full px-3 py-1.5 shadow-2xs">
              <Search size={13} className="text-[#0072CE] mr-2 flex-shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent font-mono text-xs text-[#002244] focus:outline-none w-36 sm:w-48"
              />
              <button
                type="button"
                onClick={() => {
                  setShowSearchInput(false);
                  setSearchQuery('');
                }}
                className="text-slate-400 hover:text-black ml-1 text-xs"
              >
                ✕
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowSearchInput(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200/90 rounded-full font-mono text-xs font-bold text-slate-600 shadow-2xs transition-all cursor-pointer"
            >
              <span>{t.searchBtn}</span>
              <Search size={13} className="text-slate-400" />
            </button>
          )}
        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. BENTO GRID ARCHITECTURE (Mockup 1 Exact Layout)        */}
      {/* ========================================================= */}
      {displayedArticles.length === 0 ? (
        <div className="p-16 text-center bg-white border border-[#CCE7EB] rounded-[40px] space-y-3 shadow-xs">
          <BookOpen className="mx-auto text-slate-300" size={36} />
          <p className="font-mono text-sm text-slate-500 font-bold">{t.noResults}</p>
        </div>
      ) : (
        <div className="space-y-6">

          {/* TOP ROW: 3 Cards (Hero 2-Col + Tall Dark + Tall Light) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* 1. HERO FEATURED CARD (Spans 2 Columns) */}
            {heroPost && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => navigate(`/blog/${heroPost.slug}`)}
                className="lg:col-span-2 min-h-[380px] sm:min-h-[420px] rounded-[32px] overflow-hidden relative group cursor-pointer border border-[#CCE7EB] shadow-xs flex flex-col justify-between p-8 sm:p-10 bg-[#526D82] text-white"
              >
                {/* Background Image with Gradient Overlay */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={heroPost.imagen_destacada}
                    alt={getTitle(heroPost)}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out opacity-75"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#203A43]/95 via-[#2C5364]/80 to-transparent"></div>
                </div>

                {/* Card Content Top */}
                <div className="relative z-10 space-y-3 max-w-md">
                  <span className="font-mono text-[9px] font-black uppercase tracking-[2px] text-[#0072CE]">
                    {heroPost.category || 'DESTACADO'}
                  </span>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif leading-tight font-normal">
                    {getTitle(heroPost)}
                  </h2>
                  <p className="text-slate-200 text-xs sm:text-sm font-sans leading-relaxed line-clamp-3">
                    {getSummary(heroPost)}
                  </p>
                </div>

                {/* Card Link Bottom */}
                <div className="relative z-10 pt-6">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-white group-hover:translate-x-1 transition-transform">
                    {t.readArticle} →
                  </span>
                </div>
              </motion.div>
            )}

            {/* 2. TALL VERTICAL DARK PHOTO CARD */}
            {tallDarkPost && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                onClick={() => navigate(`/blog/${tallDarkPost.slug}`)}
                className="min-h-[380px] sm:min-h-[420px] rounded-[32px] overflow-hidden relative group cursor-pointer border border-[#CCE7EB] shadow-xs flex flex-col justify-end p-8 bg-slate-900 text-white"
              >
                <div className="absolute inset-0 z-0">
                  <img
                    src={tallDarkPost.imagen_destacada}
                    alt={getTitle(tallDarkPost)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-80"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
                </div>

                <div className="relative z-10 space-y-2.5">
                  <span className="font-mono text-[9px] font-black uppercase tracking-[2px] text-slate-300">
                    {tallDarkPost.category || 'IDIOMA'}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif leading-snug font-normal">
                    {getTitle(tallDarkPost)}
                  </h3>
                  <span className="inline-block text-[#0072CE] font-mono text-xs group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </motion.div>
            )}

            {/* 3. TALL VERTICAL LIGHT CARD (Cream/Sand #EFEBE4 style) */}
            {tallLightPost && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
                onClick={() => navigate(`/blog/${tallLightPost.slug}`)}
                className="min-h-[380px] sm:min-h-[420px] rounded-[32px] overflow-hidden relative group cursor-pointer border border-[#E0D8CC] shadow-xs flex flex-col justify-between p-8 bg-[#EFEBE4] text-[#2C241E]"
              >
                {/* Subtle textured photo on top half */}
                <div className="h-44 w-full rounded-2xl overflow-hidden relative mb-4 bg-stone-200">
                  <img
                    src={tallLightPost.imagen_destacada}
                    alt={getTitle(tallLightPost)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800';
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[9px] font-black uppercase tracking-[2px] text-stone-500">
                    {tallLightPost.category || 'TRADICIONES'}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif text-[#2C241E] leading-snug font-normal">
                    {getTitle(tallLightPost)}
                  </h3>
                </div>

                <div className="pt-2">
                  <span className="inline-block text-[#0072CE] font-mono text-xs group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </motion.div>
            )}

          </div>

          {/* BOTTOM ROW: 4 Distinctive Thematic Cards (Mockup 1 Lower Grid) */}
          {gridCards.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {gridCards.map((item, idx) => {
                // Color and atmosphere themes matching Mockup 1
                const bgThemes = [
                  'bg-[#2C3E50] text-white', // Navy
                  'bg-[#D8D2C2] text-[#2C241E]', // Sand / Coast
                  'bg-[#1E3A2F] text-white', // Deep Nordic Forest Green
                  'bg-[#8E979D] text-white'  // Muted Architecture Blue/Grey
                ];
                const currentTheme = bgThemes[idx % bgThemes.length];

                return (
                  <motion.div
                    key={item.id || item.slug}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16 + idx * 0.06 }}
                    onClick={() => navigate(`/blog/${item.slug}`)}
                    className={`min-h-[280px] sm:min-h-[320px] rounded-[32px] overflow-hidden relative group cursor-pointer border border-[#CCE7EB] shadow-xs flex flex-col justify-end p-7 ${currentTheme}`}
                  >
                    {/* Background photo */}
                    <div className="absolute inset-0 z-0">
                      <img
                        src={item.imagen_destacada}
                        alt={getTitle(item)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-80"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=600';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
                    </div>

                    <div className="relative z-10 space-y-2">
                      <span className="font-mono text-[9px] font-black uppercase tracking-[2px] text-slate-300">
                        {item.category}
                      </span>
                      <h4 className="text-lg sm:text-xl font-serif text-white leading-snug font-normal">
                        {getTitle(item)}
                      </h4>
                      <span className="inline-block text-[#0072CE] font-mono text-xs group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Additional Cards (If > 7) */}
          {additionalCards.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
              {additionalCards.map((item, idx) => (
                <div
                  key={item.id || item.slug}
                  onClick={() => navigate(`/blog/${item.slug}`)}
                  className="bg-white border border-[#CCE7EB] rounded-[32px] overflow-hidden shadow-xs hover:shadow-md transition-all group cursor-pointer p-6 space-y-4"
                >
                  <div className="h-44 w-full rounded-2xl overflow-hidden bg-slate-100">
                    <img
                      src={item.imagen_destacada}
                      alt={getTitle(item)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#0072CE]">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-lg font-bold text-[#002244] leading-snug group-hover:text-[#0072CE] transition-colors">
                      {getTitle(item)}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Load More Button */}
          {visibleCount < filteredArticles.length && (
            <div className="text-center pt-8">
              <button
                type="button"
                onClick={() => setVisibleCount(prev => prev + 6)}
                className="inline-flex items-center gap-2 px-8 py-3 bg-white hover:bg-slate-50 text-slate-700 font-mono text-xs font-bold rounded-full border border-slate-200/90 shadow-2xs hover:border-[#0072CE] transition-all cursor-pointer"
              >
                <span>{t.loadMore}</span>
                <ChevronDown size={14} />
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
};

export default BlogGrid;
