import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBlog } from '../../hooks/useBlog';
import { useLanguageStore } from '../../stores/useLanguageStore';
import { LearningCard } from '../ui/LearningCard';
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
  const { posts, blogLang } = useBlog();
  const { currentLang: globalLang } = useLanguageStore();
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);

  const currentLang = ['es', 'en', 'et'].includes(globalLang)
    ? globalLang
    : ['es', 'en', 'et'].includes(blogLang)
    ? blogLang
    : 'es';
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
      {/* 3. GALERÍA EDITORIAL DE ARTÍCULOS CULTURALES              */}
      {/* ========================================================= */}
      {displayedArticles.length === 0 ? (
        <div className="p-16 text-center bg-white border border-[#EFEFEF] rounded-[32px] space-y-3 shadow-2xs">
          <BookOpen className="mx-auto text-slate-300" size={36} />
          <p className="font-mono text-sm text-slate-500 font-bold">{t.noResults}</p>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
            {displayedArticles.map((item, idx) => {
              const titleText = getTitle(item);
              const summaryText = getSummary(item);
              const estonianTitle = item.titulo_et || titleText;
              const categoryText = item.category || 'KULTUUR';
              const heights = ['min-h-[340px]', 'min-h-[280px]', 'min-h-[310px]', 'min-h-[360px]'];

              return (
                <LearningCard
                  key={item.id || item.slug || idx}
                  id={`blog-card-${item.slug || idx}`}
                  category={categoryText}
                  level="Eesti Kultuur"
                  deck="Frases Cotidianas"
                  estonianWord={titleText}
                  phonetic={item.titulo_et && currentLang !== 'et' ? item.titulo_et : ''}
                  translation={summaryText}
                  title={titleText}
                  subtitle={summaryText}
                  image={item.imagen_destacada}
                  heightClass={heights[idx % heights.length]}
                  paletteIndex={idx}
                  audioText={estonianTitle}
                  ctaLabel={t.readArticle}
                  footerMeta={`Keeleleek · ${categoryText}`}
                  onClick={() => navigate(`/blog/${item.slug}`)}
                />
              );
            })}
          </div>

          {/* Load More Button */}
          {visibleCount < filteredArticles.length && (
            <div className="text-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount(prev => prev + 6)}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#EFEFEF] hover:bg-[#E2E2E2] text-[#111111] text-xs font-bold rounded-full transition-all cursor-pointer"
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
