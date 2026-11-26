import React, { useState, useMemo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress';
import { useLesson } from '../hooks/useLesson';
import { useUIStore } from '../stores/useUIStore';
import { useTranslation } from '../stores/useLanguageStore';
import { getHarnoLevels } from '../data/harnoLevelsData';
import { courseModules } from '../data/modulesData';
import {
  Plus,
  Check,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Search,
  BookOpen,
  Layers,
  Award,
  Clock,
  Target,
  SlidersHorizontal,
  LayoutGrid,
  ListChecks,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  FileCheck2,
  Share2,
  Bookmark,
  X,
  Volume2,
  Play,
  CheckCircle2,
  FileText,
  Lightbulb,
  Headphones,
  Compass,
  Flag,
  Trophy,
  Lock,
  Navigation,
  Flame,
  Star,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Portadas fotográficas nórdicas de alta resolución para tarjetas de exploración curricular
const MODULE_COVERS = [
  'https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=1200&auto=format&fit=crop', // Tallin casco antiguo
  'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop', // Libros, estudio y café
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop', // Costa báltica estonia
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop', // Tecnología y digital
  'https://images.unsplash.com/photo-1511497584788-87676104235f?q=80&w=1200&auto=format&fit=crop', // Bosque de pinos y pantano (Raba)
  'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=1200&auto=format&fit=crop', // Notas y libreta de estudio
  'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200&auto=format&fit=crop', // Biblioteca europea
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200&auto=format&fit=crop', // Aurora boreal nórdica
  'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop', // Startups & Tech Tallin
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop'  // Paisaje nórdico invernal
];

// Portadas editoriales para niveles de certificación oficial HARNO
const HARNO_LEVEL_IMAGES = {
  A1: 'https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=900&auto=format&fit=crop', // Tallin casco antiguo medieval
  A2: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=900&auto=format&fit=crop', // Libros, estudio y café
  B1: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=900&auto=format&fit=crop', // Costa báltica estonia
  B2: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=900&auto=format&fit=crop', // Biblioteca europea e instituciones
  C1: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=900&auto=format&fit=crop', // Notas académicas y cultura
  PROG: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=900&auto=format&fit=crop'  // Startups & Tech Tallin
};

// Helper para obtener portada visual fotográfica nórdica para el módulo
const getModuleCover = (mod, index = 0) => {
  if (mod?.imagen_url && typeof mod.imagen_url === 'string' && !mod.imagen_url.includes('undefined')) {
    return mod.imagen_url;
  }
  if (mod?.bgImage && typeof mod.bgImage === 'string' && !mod.bgImage.includes('undefined') && !mod.bgImage.startsWith('/src')) {
    return mod.bgImage;
  }
  return MODULE_COVERS[Math.abs(index) % MODULE_COVERS.length];
};

// Diccionario de vocabulario interactivo con fonética nativa para cada temática de módulo
const getModuleVocab = (mod) => {
  const name = (mod?.nombre || '').toLowerCase();
  if (name.includes('saludo') || name.includes('present') || name.includes('nimi')) {
    return [
      { est: 'Tere hommikust!', ipa: 'te-re hom-mi-kust', esp: '¡Buenos días!' },
      { est: 'Tere päevast!', ipa: 'te-re päe-vast', esp: '¡Buenas tardes!' },
      { est: 'Kuidas läheb?', ipa: 'kui-das lä-heb', esp: '¿Cómo estás / qué tal?' },
      { est: 'Aitäh, hästi!', ipa: 'ai-täh häs-ti', esp: '¡Gracias, muy bien!' },
      { est: 'Minu nimi on...', ipa: 'mi-nu ni-mi on', esp: 'Mi nombre es...' },
      { est: 'Head aega!', ipa: 'head ae-ga', esp: '¡Hasta luego / adiós!' }
    ];
  }
  if (name.includes('alfabet') || name.includes('fonét') || name.includes('fundament') || name.includes('esencial')) {
    return [
      { est: 'Õhk ja õun', ipa: 'õhk ja õun', esp: 'Aire y manzana (sonido vocal Õ)' },
      { est: 'Jäääär', ipa: 'jää-äär', esp: 'Borde del hielo (4 vocales seguidas)' },
      { est: 'Aasta', ipa: 'aas-ta', esp: 'Año (vocal larga AA de 2° grado)' },
      { est: 'Palun', ipa: 'pa-lun', esp: 'Por favor / de nada' },
      { est: 'Vabandust!', ipa: 'va-ban-dust', esp: '¡Disculpe / perdón!' },
      { est: 'Jah ja ei', ipa: 'jah ja ei', esp: 'Sí y no' }
    ];
  }
  if (name.includes('caso') || name.includes('gramát') || name.includes('declin')) {
    return [
      { est: 'Auto / Auto / Autot', ipa: 'au-to', esp: 'Nominativ, Genitiv, Partitiv (los 3 casos base)' },
      { est: 'Mul on...', ipa: 'mul on', esp: 'Yo tengo... (caso Adessiv en posesión)' },
      { est: 'Tallinnas', ipa: 'tal-lin-nas', esp: 'En Tallin (caso Inessiv interior -s)' },
      { est: 'Tartust', ipa: 'tar-tust', esp: 'Desde Tartu (caso Elativ de origen -st)' },
      { est: 'Eestisse', ipa: 'ees-tis-se', esp: 'Hacia Estonia (caso Illativ de destino)' },
      { est: 'Sõbraga', ipa: 'sõb-ra-ga', esp: 'Con el amigo/a (caso Komitativ -ga)' }
    ];
  }
  if (name.includes('tech') || name.includes('it') || name.includes('program') || name.includes('trabaj')) {
    return [
      { est: 'Koodi ülevaatus', ipa: 'koo-di ü-le-vaa-tus', esp: 'Code review / revisión de código' },
      { est: 'Veateade', ipa: 'vea-tea-de', esp: 'Mensaje de error / bug' },
      { est: 'Arendaja', ipa: 'aren-da-ja', esp: 'Desarrollador / programador' },
      { est: 'Pilveteenus', ipa: 'pil-ve-tee-nus', esp: 'Servicio en la nube' },
      { est: 'Väljalase', ipa: 'väl-ja-la-se', esp: 'Lanzamiento / release' },
      { est: 'Andmebaas', ipa: 'and-me-baas', esp: 'Base de datos' }
    ];
  }
  return [
    { est: 'Tere tulemast!', ipa: 'te-re tu-le-mast', esp: '¡Bienvenido/a!' },
    { est: 'Kuidas käsi käib?', ipa: 'kui-das kä-si käib', esp: '¿Cómo va todo?' },
    { est: 'Aitäh abi eest!', ipa: 'ai-täh a-bi eest', esp: '¡Muchas gracias por la ayuda!' },
    { est: 'Meeldiv tutvuda!', ipa: 'meel-div tut-vu-da', esp: '¡Encantado/a de conocerte!' },
    { est: 'Nägemist!', ipa: 'nä-ge-mist', esp: '¡Nos vemos pronto!' },
    { est: 'Kõike head!', ipa: 'kõi-ke head', esp: '¡Que todo vaya excelente!' }
  ];
};

// Reproductor de pronunciación nativa estonia mediante síntesis de voz del navegador
const speakEstonian = (text) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'et-EE';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn('SpeechSynthesis error:', e);
  }
};

// Diccionario de traducciones curriculares oficiales para los 13 módulos
const MODULE_I18N = {
  en: {
    'mod-01-a1-primeros-pasos': {
      name: 'A1: Tere! First Steps',
      desc: 'Decode the Nordic alphabet, the famous vowel Õ, personal pronouns, and the essential verb OLEMA.'
    },
    'mod-02-a1-oracion-basica': {
      name: 'A1: The Basic Sentence',
      desc: 'Learn SVO word order, forming Estonian questions with Kas, and natural everyday answers.'
    },
    'mod-03-a1-trio-base': {
      name: 'A1: The Golden Trio (Nom, Gen, Part)',
      desc: 'Master the 3 pillar cases of Estonian to name, indicate possession, and express quantities.'
    },
    'mod-04-a1-ubicacion-posesion': {
      name: 'A1: Location & Possession',
      desc: 'Interior and exterior cases. Expressing "I have" using Estonian possession structures.'
    },
    'mod-05-a1-verbos-presente': {
      name: 'A1: Present Tense Verbs (-ma / -da)',
      desc: 'The vital difference between -ma and -da infinitives, present conjugations, and negation with "ei".'
    },
    'mod-06-a2-mundo-pasado': {
      name: 'A2: Past Tense World',
      desc: 'The simple past tense (Lihtminevik), time markers, and narrating daily personal experiences.'
    },
    'mod-07-a2-describiendo-mundo': {
      name: 'A2: Describing the World',
      desc: 'Adjectives, comparative & superlative degrees, colors, weather, and describing people and places.'
    },
    'mod-08-a2-casos-completos': {
      name: 'A2: The Complete 14 Cases',
      desc: 'Comprehensive guide to all 14 grammatical cases: translative, essive, abessive, comitative, and terminative.'
    },
    'mod-09-b1-modos-verbales': {
      name: 'B1: Verb Moods & Passive Voice',
      desc: 'Conditional mood (-ks), imperative, passive/impersonal voice, and compound perfect tenses.'
    },
    'mod-10-b1-estructuras-complejas': {
      name: 'B1: Complex Structures & Postpositions',
      desc: 'Mastering genitive postpositions (ees, taga, peal, all), subordinate clauses, and formal connectors.'
    },
    'mod-11-b1-lexico-avanzado': {
      name: 'B1: Advanced Lexicon & Word Building',
      desc: 'Lexical derivation, compound nouns, ordinal numbers, precise dates, and advanced thematic vocabulary.'
    },
    'mod-12-b1-preparacion-harno': {
      name: 'B1: Official HARNO Certification Prep',
      desc: 'Strategies for the official Estonian HARNO B1 exam: formal writing, listening comprehension, and speaking.'
    },
    'mod-13-prog-it-tech-startups': {
      name: 'IT Tech: Estonian for Startups',
      desc: 'Software engineering vocabulary, agile standups, code review, startup terminology, and cybersecurity.'
    }
  },
  et: {
    'mod-01-a1-primeros-pasos': {
      name: 'A1: Tere! Esimesed sammud',
      desc: 'Õpi eesti tähestikku, häälikut Õ, asesõnu enese tutvustamiseks ja tegusõna OLEMA.'
    },
    'mod-02-a1-oracion-basica': {
      name: 'A1: Lihtlause moodustamine',
      desc: 'Õpi SVO sõnajärge, küsimuste esitamist partikliga Kas ja loomulikke vastuseid.'
    },
    'mod-03-a1-trio-base': {
      name: 'A1: Kuldne kolmik (Nimetav, Omastav, Osastav)',
      desc: 'Valda kolme eesti keele aluskäänet: nimetamist, omandit ja osalisi koguseid.'
    },
    'mod-04-a1-ubicacion-posesion': {
      name: 'A1: Asukoht ja omamine',
      desc: 'Sise- ja väliskohakäänded. Omamiskonstruktsioon "mul on" ja kohamäärused.'
    },
    'mod-05-a1-verbos-presente': {
      name: 'A1: Oleviku tegusõnad (-ma / -da)',
      desc: 'Ma- ja da-tegevusnimede erinevus, oleviku pööramine ja eituse moodustamine.'
    },
    'mod-06-a2-mundo-pasado': {
      name: 'A2: Minevikuvormid',
      desc: 'Lihtminevik, ajamäärused ja igapäevaste kogemuste jutustamine.'
    },
    'mod-07-a2-describiendo-mundo': {
      name: 'A2: Maailma kirjeldamine',
      desc: 'Omadussõnad, võrdlusastmed (keskvõrre, ülivõrre), ilm ja ümbruse kirjeldamine.'
    },
    'mod-08-a2-casos-completos': {
      name: 'A2: Kõik 14 käänet',
      desc: 'Täielik ülevaade kõigist 14 käändest: saav, olev, ilmaütlev, kaasaütlev ja rajav kääne.'
    },
    'mod-09-b1-modos-verbales': {
      name: 'B1: Kõneviisid ja umbisikuline tegumood',
      desc: 'Tingiv kõneviis (-ks), käskiv kõneviis, umbisikuline tegumood ja täisminevik.'
    },
    'mod-10-b1-estructuras-complejas': {
      name: 'B1: Liitlause ja kaassõnad',
      desc: 'Tagasõnade meisterlik kasutamine omastavaga (ees, taga, peal, all) ja põimlause struktuurid.'
    },
    'mod-11-b1-lexico-avanzado': {
      name: 'B1: Sõnamoodustus ja täpne sõnavara',
      desc: 'Sõnamoodustus, liitsõnad, järgarvud, kuupäevad ja laiendatud teemasõnavara.'
    },
    'mod-12-b1-preparacion-harno': {
      name: 'B1: Ettevalmistus ametlikuks HARNO eksamiks',
      desc: 'Strateegiad ametlikuks HARNO B1 tasemeeksamiks: kirjutamine, kuulamine ja suuline vestlus.'
    },
    'mod-13-prog-it-tech-startups': {
      name: 'IT ja tehnoloogia: Eesti keel idufirmades',
      desc: 'Tarkvaraarenduse sõnavara, vilkad koosolekud (standup), koodiülevaatused ja idufirmade terminoloogia.'
    }
  }
};

// Adaptador para traducir nombres y descripciones canónicas de módulos según el idioma seleccionado
const getLocalizedModuleInfo = (mod, currentLang, t) => {
  if (!mod) return { name: '', desc: '' };
  let name = mod.nombre || '';
  let desc = mod.descripcion || t('rutaModuleFallbackDesc');

  // Si hay traducción directa por ID en el diccionario
  if (currentLang && currentLang !== 'es' && MODULE_I18N[currentLang]?.[mod.id]) {
    const loc = MODULE_I18N[currentLang][mod.id];
    return { name: loc.name, desc: loc.desc };
  }

  // Traducción heurística por palabras clave
  if (currentLang === 'et') {
    if (name.toLowerCase().includes('saludos y presentaciones') || name.toLowerCase().includes('saludo')) {
      name = 'Tervitused ja tutvustamine';
      desc = 'Õpi tervitama, end tutvustama ja pidama lihtsaid vestlusi eesti keeles. Tähestik ja esimesed sõnad.';
    } else if (name.toLowerCase().includes('primeros pasos')) {
      name = 'A1: Tere! Esimesed sammud';
      desc = 'Õpi eesti tähestikku, häälikut Õ, asesõnu ja tegusõna OLEMA.';
    } else if (name.toLowerCase().includes('casos base') || name.toLowerCase().includes('3 casos') || name.toLowerCase().includes('trío de oro')) {
      name = 'A1: Kuldne kolmik (Nimetav, Omastav, Osastav)';
      desc = 'Eesti keele 3 kõige olulisemat käänet igapäevaseks lauseehituseks.';
    } else if (name.toLowerCase().includes('oración básica') || name.toLowerCase().includes('oracion basica')) {
      name = 'A1: Lihtlause moodustamine';
      desc = 'Õpi SVO sõnajärge ja küsimuste esitamist partikliga Kas.';
    } else if (name.toLowerCase().includes('ubicación') || name.toLowerCase().includes('posesión')) {
      name = 'A1: Asukoht ja omamine';
      desc = 'Sise- ja väliskohakäänded ning omamiskonstruktsioon "mul on".';
    } else if (name.toLowerCase().includes('verbos en presente')) {
      name = 'A1: Oleviku tegusõnad (-ma / -da)';
      desc = 'Ma- ja da-tegevusnimede erinevus ja oleviku pööramine.';
    } else if (name.toLowerCase().includes('pasado')) {
      name = 'A2: Minevikuvormid';
      desc = 'Lihtminevik ja igapäevaste kogemuste jutustamine.';
    } else if (name.toLowerCase().includes('describiendo')) {
      name = 'A2: Maailma kirjeldamine';
      desc = 'Omadussõnad, võrdlusastmed ja ümbruse kirjeldamine.';
    } else if (name.toLowerCase().includes('14 casos')) {
      name = 'A2: Kõik 14 käänet';
      desc = 'Täielik ülevaade kõigist 14 käändest eesti keeles.';
    } else if (name.toLowerCase().includes('modos verbales') || name.toLowerCase().includes('pasiva')) {
      name = 'B1: Kõneviisid ja umbisikuline tegumood';
      desc = 'Tingiv ja käskiv kõneviis ning umbisikuline tegumood.';
    } else if (name.toLowerCase().includes('estructuras complejas') || name.toLowerCase().includes('posposiciones')) {
      name = 'B1: Liitlause ja kaassõnad';
      desc = 'Tagasõnade meisterlik kasutamine ja liitlaused.';
    } else if (name.toLowerCase().includes('léxico') || name.toLowerCase().includes('palabras y números')) {
      name = 'B1: Sõnamoodustus ja täpne sõnavara';
      desc = 'Sõnamoodustus, liitsõnad ja laiendatud sõnavara.';
    } else if (name.toLowerCase().includes('harno')) {
      name = 'B1: Ettevalmistus ametlikuks HARNO eksamiks';
      desc = 'Strateegiad ja harjutused riiklikuks B1 tasemeeksamiks.';
    } else if (name.toLowerCase().includes('it') || name.toLowerCase().includes('tech') || name.toLowerCase().includes('startups')) {
      name = 'IT ja tehnoloogia: Eesti keel idufirmades';
      desc = 'Tarkvaraarenduse sõnavara ja tehnoloogiaettevõtete suhtlus.';
    }
  } else if (currentLang === 'en') {
    if (name.toLowerCase().includes('saludos y presentaciones') || name.toLowerCase().includes('saludo')) {
      name = 'Greetings & Introductions';
      desc = 'Learn to greet, introduce yourself, and hold basic conversations in Estonian. Alphabet and first words.';
    } else if (name.toLowerCase().includes('primeros pasos')) {
      name = 'A1: ¡Tere! First Steps';
      desc: 'Master the Nordic alphabet, the letter Õ, personal pronouns, and the verb OLEMA.';
    } else if (name.toLowerCase().includes('casos base') || name.toLowerCase().includes('3 casos') || name.toLowerCase().includes('trío de oro')) {
      name = 'A1: The Golden Trio (Nom, Gen, Part)';
      desc = 'The 3 most crucial Estonian grammatical cases for everyday sentences.';
    } else if (name.toLowerCase().includes('oración básica') || name.toLowerCase().includes('oracion basica')) {
      name = 'A1: The Basic Sentence';
      desc = 'Learn SVO word order and forming questions with Kas.';
    } else if (name.toLowerCase().includes('ubicación') || name.toLowerCase().includes('posesión')) {
      name = 'A1: Location & Possession';
      desc = 'Interior and exterior cases and expressing "I have".';
    } else if (name.toLowerCase().includes('verbos en presente')) {
      name = 'A1: Present Tense Verbs (-ma / -da)';
      desc = 'Difference between -ma and -da infinitives and present conjugation.';
    } else if (name.toLowerCase().includes('pasado')) {
      name = 'A2: Past Tense World';
      desc = 'Simple past tense and narrating daily experiences.';
    } else if (name.toLowerCase().includes('describiendo')) {
      name = 'A2: Describing the World';
      desc = 'Adjectives, comparative degrees, and describing surroundings.';
    } else if (name.toLowerCase().includes('14 casos')) {
      name = 'A2: The Complete 14 Cases';
      desc = 'Complete overview of all 14 grammatical cases.';
    } else if (name.toLowerCase().includes('modos verbales') || name.toLowerCase().includes('pasiva')) {
      name = 'B1: Verb Moods & Passive Voice';
      desc = 'Conditional mood, imperative, and passive/impersonal voice.';
    } else if (name.toLowerCase().includes('estructuras complejas') || name.toLowerCase().includes('posposiciones')) {
      name = 'B1: Complex Structures & Postpositions';
      desc = 'Mastering postpositions and subordinate clauses.';
    } else if (name.toLowerCase().includes('léxico') || name.toLowerCase().includes('palabras y números')) {
      name = 'B1: Advanced Lexicon & Word Building';
      desc = 'Word derivation, compound words, and expanded vocabulary.';
    } else if (name.toLowerCase().includes('harno')) {
      name = 'B1: Official HARNO Certification Prep';
      desc = 'Strategies and practice for the official B1 state exam.';
    } else if (name.toLowerCase().includes('it') || name.toLowerCase().includes('tech') || name.toLowerCase().includes('startups')) {
      name = 'IT Tech: Estonian for Startups';
      desc = 'Software engineering vocabulary and tech startup communication.';
    }
  }
  return { name, desc };
};

export const RutaView = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { profile, completedLessons = [], isModuleApproved, isModuleUnlocked } = useProgress();
  const { modules = [], lessonLoading } = useLesson();
  const { currentLang, t } = useTranslation();
  const showToast = useUIStore((s) => s.showToast);
  const [savedModules, setSavedModules] = useState(() => {
    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem('keeleleek_saved_modules');
        return raw ? JSON.parse(raw) : [];
      }
    } catch {
      return [];
    }
    return [];
  });
  const isModuleSaved = (id) => savedModules.includes(id);
  const toggleSaveModule = ({ id, title }) => {
    setSavedModules((prev) => {
      const exists = prev.includes(id);
      const updated = exists ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
          localStorage.setItem('keeleleek_saved_modules', JSON.stringify(updated));
        }
      } catch { }
      showToast(exists ? `Eliminado de favoritos: ${title}` : `Guardado en favoritos: ${title}`);
      return updated;
    });
  };

  const [activeFilter, setActiveFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL' | 'PENDING' | 'COMPLETED'
  const [selectedRouteType, setSelectedRouteType] = useState('principal'); // 'principal' | 'harno' | 'tech'
  const [selectedContentType, setSelectedContentType] = useState('ALL'); // 'ALL' | 'vocab' | 'grammar' | 'dialog'
  const [activeJourneyId, setActiveJourneyId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'syllabus' | 'harno'
  const [selectedModuleForDetails, setSelectedModuleForDetails] = useState(null);
  const [selectedHarnoLevel, setSelectedHarnoLevel] = useState(null);
  const [detailActiveTab, setDetailActiveTab] = useState('syllabus'); // 'syllabus' | 'mcer' | 'vocab' | 'exam'
  const [showPlanner, setShowPlanner] = useState(false);
  const [sidebarTab, setSidebarTab] = useState('view');
  const cardsScrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkCardsScroll = () => {
    if (cardsScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = cardsScrollRef.current;
      setCanScrollLeft(scrollLeft > 15);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 15);
    }
  };

  const handleScrollCards = (direction) => {
    if (cardsScrollRef.current) {
      const cardStep = 370;
      cardsScrollRef.current.scrollBy({
        left: direction === 'left' ? -cardStep : cardStep,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      checkCardsScroll();
    }, 120);
    const handleResize = () => checkCardsScroll();
    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [viewMode, activeFilter, statusFilter, searchQuery]);
  const [harnoLevels, setHarnoLevels] = useState(() => {
    try {
      return getHarnoLevels();
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const syncHarno = () => {
      try {
        setHarnoLevels(getHarnoLevels());
      } catch { }
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', syncHarno);
      window.addEventListener('focus', syncHarno);
      return () => {
        window.removeEventListener('storage', syncHarno);
        window.removeEventListener('focus', syncHarno);
      };
    }
  }, []);

  // Configuración persistente del Planificador de Meta Diaria
  const [dailyMinutes, setDailyMinutes] = useState(() => {
    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        return Number(localStorage.getItem('keeleleek_route_daily_min')) || 30;
      }
    } catch {
      return 30;
    }
    return 30;
  });
  const [targetGoalLevel, setTargetGoalLevel] = useState(() => {
    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        return localStorage.getItem('keeleleek_route_target_level') || 'B1';
      }
    } catch {
      return 'B1';
    }
    return 'B1';
  });

  const handleSavePlan = (mins, goal) => {
    setDailyMinutes(mins);
    setTargetGoalLevel(goal);
    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem('keeleleek_route_daily_min', String(mins));
        localStorage.setItem('keeleleek_route_target_level', goal);
      }
    } catch { }
  };

  const handleNavigateToLevelModules = (level) => {
    if (level === 'PROG') {
      navigate('/it-estonio');
      return;
    }
    setActiveFilter(level);
    setViewMode('grid');
    showToast?.(`Mostrando módulos curriculares de Nivel ${level}`);
    setTimeout(() => {
      const el = document.getElementById('modulos-ruta-grid');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 380, behavior: 'smooth' });
      }
    }, 100);
  };

  const getRelatedSectionForLevel = (level) => {
    switch (level) {
      case 'A1':
        return (
          <button
            type="button"
            onClick={() => navigate('/practica')}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0072CE] hover:underline transition-all cursor-pointer group/link"
            title={currentLang === 'en' ? 'A1 pronunciation and syllables practice' : currentLang === 'et' ? 'A1 häälduse ja silpide harjutused' : 'Práctica de pronunciación y sílabas A1'}
          >
            <span>{currentLang === 'en' ? 'A1 Drops Practice' : currentLang === 'et' ? 'A1 Drops harjutused' : 'Práctica Drops A1'}</span>
            <ArrowUpRight size={13} className="shrink-0 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </button>
        );
      case 'A2':
        return (
          <button
            type="button"
            onClick={() => navigate('/situaciones')}
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline transition-all cursor-pointer group/link"
            title={currentLang === 'en' ? 'Real dialogues in Tallinn cafes and daily life' : currentLang === 'et' ? 'Tallinna kohvikute ja igapäevaelu dialoogid' : 'Diálogos reales de cafeterías y vida cotidiana en Tallin'}
          >
            <span>{currentLang === 'en' ? 'A2 Telliskivi Dialogues' : currentLang === 'et' ? 'A2 Telliskivi dialoogid' : 'Diálogos Telliskivi A2'}</span>
            <ArrowUpRight size={13} className="shrink-0 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </button>
        );
      case 'B1':
        return (
          <button
            type="button"
            onClick={() => navigate('/gramatica')}
            className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:underline transition-all cursor-pointer group/link"
            title={currentLang === 'en' ? 'The 14 cases required for B1 exam and citizenship' : currentLang === 'et' ? '14 käänet B1 eksamiks ja kodakondsuseks' : 'Los 14 casos requeridos para el examen B1 y ciudadanía'}
          >
            <span>{currentLang === 'en' ? 'The 14 Cases B1' : currentLang === 'et' ? 'B1 14 käänet' : 'Los 14 Casos B1'}</span>
            <ArrowUpRight size={13} className="shrink-0 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </button>
        );
      case 'B2':
        return (
          <button
            type="button"
            onClick={() => navigate('/cuaderno')}
            className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:underline transition-all cursor-pointer group/link"
            title={currentLang === 'en' ? 'Töövihik workbook with intermediate and business readings' : currentLang === 'et' ? 'Töövihik kesktaseme ja äriartiklitega' : 'Cuaderno Töövihik con lecturas intermedias y corporativas'}
          >
            <span>{currentLang === 'en' ? 'B2 Töövihik Workbook' : currentLang === 'et' ? 'B2 Töövihik' : 'Cuaderno Töövihik B2'}</span>
            <ArrowUpRight size={13} className="shrink-0 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </button>
        );
      case 'C1':
        return (
          <button
            type="button"
            onClick={() => navigate('/cuaderno')}
            className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:underline transition-all cursor-pointer group/link"
            title={currentLang === 'en' ? 'Advanced readings from Estonian press and essays' : currentLang === 'et' ? 'Eesti ajakirjanduse ja esseede edasijõudnud lugemised' : 'Lecturas avanzadas de prensa y ensayos estonios'}
          >
            <span>{currentLang === 'en' ? 'C1 Advanced Readings' : currentLang === 'et' ? 'C1 edasijõudnute tekstid' : 'Lecturas Avanzadas C1'}</span>
            <ArrowUpRight size={13} className="shrink-0 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </button>
        );
      case 'PROG':
      default:
        return (
          <button
            type="button"
            onClick={() => navigate('/it-estonio')}
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-[#0072CE] hover:underline transition-all cursor-pointer group/link"
            title={currentLang === 'en' ? 'Standups, code and tech startup ecosystem in Estonia' : currentLang === 'et' ? 'Püstijalakoosolekud, kood ja Eesti idufirmade ökosüsteem' : 'Standups, código y ecosistema startup en Estonia'}
          >
            <span>{currentLang === 'en' ? 'Tallinn IT Portal' : currentLang === 'et' ? 'Tallinna IT-portaal' : 'Portal IT Tallin'}</span>
            <ArrowUpRight size={13} className="shrink-0 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </button>
        );
    }
  };

  const safeModules = useMemo(() => {
    const dbMods = Array.isArray(modules) ? modules : [];
    if (!courseModules || courseModules.length === 0) return dbMods;
    if (dbMods.length === 0) return courseModules;

    const usedDbIds = new Set();
    const mergedCanonical = courseModules.map((cMod, cIdx) => {
      const dbMatch = dbMods.find((dm) => {
        if (dm.id === cMod.id) return true;
        if (dm.nivel === cMod.nivel && Number(dm.orden) === Number(cMod.orden)) return true;
        if (cIdx === 0 && (dm.orden === 1 || dm.nombre?.toLowerCase().includes('saludo') || dm.nombre?.toLowerCase().includes('primeros pasos'))) return true;
        return false;
      });
      if (dbMatch) {
        usedDbIds.add(dbMatch.id);
        return {
          ...cMod,
          ...dbMatch,
          lessons: Array.isArray(dbMatch.lessons) && dbMatch.lessons.length > 0 ? dbMatch.lessons : cMod.lessons,
          nombre: dbMatch.nombre || cMod.nombre,
          descripcion: dbMatch.descripcion || cMod.descripcion,
          nivel: dbMatch.nivel || cMod.nivel,
          orden: dbMatch.orden || cMod.orden
        };
      }
      return cMod;
    });

    const extraDb = dbMods.filter((dm) => !usedDbIds.has(dm.id));
    return [...mergedCanonical, ...extraDb];
  }, [modules]);

  // Módulos visibles en el mapa de camino (Journey) de la plantilla
  const journeyModules = useMemo(() => {
    let list = safeModules;
    if (activeFilter !== 'ALL') {
      list = safeModules.filter((m) => {
        const n = (m.nivel || 'A1').toUpperCase();
        return activeFilter === 'A1' ? n === 'A1' || n === 'INTRO' : n === activeFilter;
      });
    }
    if (selectedRouteType === 'tech') {
      const techList = safeModules.filter(
        (m) =>
          (m.nivel || '').toUpperCase() === 'PROG' ||
          (m.nombre || '').toLowerCase().includes('tech') ||
          (m.nombre || '').toLowerCase().includes('it')
      );
      if (techList.length > 0) list = techList;
    }
    if (selectedContentType === 'vocab') {
      const vocabList = list.filter(
        (m) =>
          (m.nombre || '').toLowerCase().includes('vocabulario') ||
          (m.nombre || '').toLowerCase().includes('palabra') ||
          (m.nombre || '').toLowerCase().includes('saludo')
      );
      if (vocabList.length > 0) list = vocabList;
    } else if (selectedContentType === 'grammar') {
      const gramList = list.filter(
        (m) =>
          (m.nombre || '').toLowerCase().includes('caso') ||
          (m.nombre || '').toLowerCase().includes('gram') ||
          (m.nombre || '').toLowerCase().includes('declin')
      );
      if (gramList.length > 0) list = gramList;
    } else if (selectedContentType === 'dialog') {
      const dialList = list.filter(
        (m) =>
          (m.nombre || '').toLowerCase().includes('diálogo') ||
          (m.nombre || '').toLowerCase().includes('convers')
      );
      if (dialList.length > 0) list = dialList;
    }
    if (!list || list.length === 0) list = safeModules;
    return list.slice(0, 5);
  }, [safeModules, activeFilter, selectedRouteType, selectedContentType]);

  // Unidad activa seleccionada para el widget lateral
  const activeJourneyModule = useMemo(() => {
    if (activeJourneyId) {
      const found = journeyModules.find((m) => m.id === activeJourneyId);
      if (found) return found;
    }
    // Buscar la primera lección o unidad pendiente
    const inProg = journeyModules.find((m) => {
      const lessons = m.lessons || [];
      const done = lessons.filter((l) => completedLessons.includes(l.id)).length;
      return done < lessons.length;
    });
    return inProg || journeyModules[0] || null;
  }, [journeyModules, activeJourneyId, completedLessons]);

  const activeJourneyIndex = useMemo(() => {
    if (!activeJourneyModule) return 0;
    const idx = journeyModules.findIndex((m) => m.id === activeJourneyModule.id);
    return idx >= 0 ? idx : 0;
  }, [journeyModules, activeJourneyModule]);

  const activeJourneyLessons = activeJourneyModule?.lessons || [];
  const activeJourneyDoneLessons = activeJourneyLessons.filter((l) => completedLessons.includes(l.id)).length;
  const activeJourneyPercent = activeJourneyLessons.length > 0
    ? Math.round((activeJourneyDoneLessons / activeJourneyLessons.length) * 100)
    : 0;
  const activeJourneyNextLesson = activeJourneyLessons.find((l) => !completedLessons.includes(l.id)) || activeJourneyLessons[0];
  const activeJourneyRemaining = Math.max(0, activeJourneyLessons.length - activeJourneyDoneLessons);

  // Selección automática de módulo mediante query parameter ?modulo=...
  const moduloQueryParam = searchParams.get('modulo');
  useEffect(() => {
    if (moduloQueryParam && safeModules.length > 0) {
      const matched = safeModules.find(
        (m, idx) => m.id === moduloQueryParam || String(idx + 1) === moduloQueryParam || m.nombre?.toLowerCase().includes(moduloQueryParam.toLowerCase())
      );
      if (matched) {
        setSelectedModuleForDetails(matched);
      }
    }
  }, [moduloQueryParam, safeModules]);

  // Paleta armónica editorial para las tarjetas de módulos
  const CARD_PALETTES = [
    { bg: '#262D35', text: '#FFFFFF', pillBg: '#FFFFFF', pillText: '#0F172A', secondary: '#94A3B8' },
    { bg: '#FFFFFF', text: '#0F172A', pillBg: '#002244', pillText: '#FFFFFF', secondary: '#64748B' },
    { bg: '#3B71CA', text: '#FFFFFF', pillBg: '#FFFFFF', pillText: '#1E3A8A', secondary: '#BAE6FD' },
    { bg: '#F1F5F9', text: '#0F172A', pillBg: '#0F172A', pillText: '#FFFFFF', secondary: '#64748B' },
    { bg: '#C5D3E8', text: '#0F172A', pillBg: '#002244', pillText: '#FFFFFF', secondary: '#475569' },
    { bg: '#D9E3D8', text: '#14532D', pillBg: '#1E293B', pillText: '#FFFFFF', secondary: '#3F6212' },
    { bg: '#A3B899', text: '#0F172A', pillBg: '#1E293B', pillText: '#FFFFFF', secondary: '#2D3748' },
    { bg: '#E07A5F', text: '#FFFFFF', pillBg: '#FFFFFF', pillText: '#7C2D12', secondary: '#FED7AA' },
    { bg: '#F6BD60', text: '#0F172A', pillBg: '#1E293B', pillText: '#FFFFFF', secondary: '#78350F' },
    { bg: '#BEE1E6', text: '#002848', pillBg: '#002848', pillText: '#FFFFFF', secondary: '#0369A1' }
  ];

  // Métricas globales de la ruta curricular
  const routeStats = useMemo(() => {
    let totalLessonsCount = 0;
    let totalCompletedLessons = 0;
    let approvedModulesCount = 0;
    let nextLessonObj = null;

    safeModules.forEach((mod) => {
      const lessons = mod.lessons || [];
      totalLessonsCount += lessons.length;
      const doneInMod = lessons.filter((l) => completedLessons.includes(l.id)).length;
      totalCompletedLessons += doneInMod;

      if (isModuleApproved(mod.id) || (lessons.length > 0 && doneInMod === lessons.length)) {
        approvedModulesCount += 1;
      }

      if (!nextLessonObj && lessons.length > 0) {
        const firstPending = lessons.find((l) => !completedLessons.includes(l.id));
        if (firstPending) {
          nextLessonObj = { lesson: firstPending, module: mod };
        }
      }
    });

    if (!nextLessonObj && safeModules[0]?.lessons?.[0]) {
      nextLessonObj = { lesson: safeModules[0].lessons[0], module: safeModules[0] };
    }

    const globalPercent = totalLessonsCount > 0 ? Math.round((totalCompletedLessons / totalLessonsCount) * 100) : 0;
    const remainingLessons = Math.max(0, totalLessonsCount - totalCompletedLessons);
    // Estimación: ~20 minutos por lección completa + práctica
    const estimatedWeeks = Math.max(1, Math.ceil((remainingLessons * 20) / (dailyMinutes * 7)));

    return {
      totalLessonsCount,
      totalCompletedLessons,
      approvedModulesCount,
      globalPercent,
      nextLessonObj,
      remainingLessons,
      estimatedWeeks
    };
  }, [safeModules, completedLessons, isModuleApproved, dailyMinutes]);

  // Resumen por nivel (A1, A2, B1, PROG) basado en los 13 módulos canónicos
  const levelBreakdown = useMemo(() => {
    const candidateLevels = ['A1', 'A2', 'B1', 'PROG'];
    return candidateLevels.map((lvl) => {
      const mods = safeModules.filter((m) => {
        const n = (m.nivel || 'A1').toUpperCase();
        return lvl === 'A1' ? n === 'A1' || n === 'INTRO' : n === lvl;
      });
      const totalL = mods.reduce((acc, m) => acc + (m.lessons?.length || 0), 0);
      const doneL = mods.reduce(
        (acc, m) => acc + (m.lessons || []).filter((l) => completedLessons.includes(l.id)).length,
        0
      );
      const pct = totalL > 0 ? Math.round((doneL / totalL) * 100) : 0;
      return { level: lvl, modulesCount: mods.length, totalLessons: totalL, doneLessons: doneL, percent: pct };
    });
  }, [safeModules, completedLessons]);

  // Filtro combinado de módulos (Nivel + Estado + Búsqueda)
  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return safeModules.filter((m) => {
      const modNivel = (m.nivel || 'A1').toUpperCase();
      const matchesLevel =
        activeFilter === 'ALL'
          ? true
          : activeFilter === 'A1'
            ? modNivel === 'A1' || modNivel === 'INTRO'
            : modNivel === activeFilter;

      if (!matchesLevel) return false;

      const lessons = m.lessons || [];
      const doneCount = lessons.filter((l) => completedLessons.includes(l.id)).length;
      const isModDone = lessons.length > 0 && doneCount === lessons.length;

      if (statusFilter === 'COMPLETED' && !isModDone) return false;
      if (statusFilter === 'PENDING' && isModDone) return false;

      if (!q) return true;
      const matchTitle = (m.nombre || '').toLowerCase().includes(q);
      const matchDesc = (m.descripcion || '').toLowerCase().includes(q);
      const matchLesson = lessons.some(
        (l) => (l.title || '').toLowerCase().includes(q) || (l.description || '').toLowerCase().includes(q)
      );
      return matchTitle || matchDesc || matchLesson;
    });
  }, [safeModules, activeFilter, statusFilter, searchQuery, completedLessons]);

  if (lessonLoading && safeModules.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-3">
        <div className="w-8 h-8 rounded-full border-3 border-[#002244]/20 border-t-[#002244] animate-spin" />
        <span className="font-mono text-xs text-slate-500 font-bold">Cargando hoja de ruta curricular...</span>
      </div>
    );
  }

  if (!lessonLoading && safeModules.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-md mx-auto space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
          <BookOpen size={24} strokeWidth={1.5} />
        </div>
        <h3 className="text-base font-bold text-[#002244]">Hoja de ruta en preparación</h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          Actualmente las lecciones se encuentran en fase editorial como borradores. Tan pronto como el administrador publique los temas desde el Panel de Administración, aparecerán en este mapa de progreso.
        </p>
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          className="px-4 py-2 rounded-xl bg-[#002244] text-white text-xs font-bold hover:bg-[#003366] transition-colors cursor-pointer"
        >
          Volver al Inicio
        </button>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // VISTA DEDICADA IN-APP: APARTADO OFICIAL Y GUÍA CURRICULAR DEL NIVEL HARNO
  // ─────────────────────────────────────────────────────────────
  if (selectedHarnoLevel) {
    const info = selectedHarnoLevel;
    const levelLabel = info.level === 'PROG' ? 'IT' : info.level;
    const coverImg = HARNO_LEVEL_IMAGES[info.level] || MODULE_COVERS[0];

    const levelModules = safeModules.filter((m) => {
      const n = (m.nivel || 'A1').toUpperCase();
      return info.level === 'A1' ? (n === 'A1' || n === 'INTRO') : n === info.level;
    });

    const handleBackToRoute = () => {
      setSelectedHarnoLevel(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleGoToModules = () => {
      setSelectedHarnoLevel(null);
      handleNavigateToLevelModules(info.level);
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full font-sans text-left pb-16 select-none space-y-6"
      >
        {/* BARRA SUPERIOR DE NAVEGACIÓN Y BREADCRUMB */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleBackToRoute}
              className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs active:scale-95"
            >
              <ArrowLeft size={14} />
              <span>Volver a la Hoja de Ruta</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-semibold">
              <span>Ruta</span>
              <span>/</span>
              <span>Certificaciones Oficiales HARNO</span>
              <span>/</span>
              <span className="text-[#0072CE] font-bold">Nivel {levelLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {info.level === 'PROG' ? (
              <button
                type="button"
                onClick={() => navigate('/it-estonio')}
                className="px-4 py-2 rounded-full bg-[#111111] hover:bg-[#0072CE] text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
              >
                <span>Ir al Portal IT & Startups</span>
                <ArrowRight size={14} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGoToModules}
                className="px-4 py-2 rounded-full bg-[#0072CE] hover:bg-[#005bb0] text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
              >
                <span>Ver Módulos de {levelLabel}</span>
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>

        {/* HERO EDITORIAL DEL NIVEL */}
        <div className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs">
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
            <img
              src={coverImg}
              alt={info.title}
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white font-mono font-bold text-xs uppercase tracking-wider">
                  Nivel Oficial {levelLabel}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#0072CE] text-white text-xs font-bold font-mono">
                  Estándar HARNO
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {info.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 font-medium">
                {info.estName} · Haridus- ja Noorteamet (República de Estonia)
              </p>
            </div>
          </div>

          {/* CUERPO CON INFORMACIÓN DETALLADA */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* 1. Propósito y utilidad legal/social */}
            <div className="space-y-2">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                Propósito del Nivel y Validez Oficial
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                {info.purpose}
              </p>
            </div>

            {/* 2. Estructura del Examen HARNO */}
            <div className="p-5 rounded-2xl bg-[#F0F7FD] border border-[#BFDBFE]/80 space-y-3">
              <div className="flex items-center gap-2 text-[#0072CE]">
                <Award size={18} />
                <h4 className="text-xs font-bold uppercase tracking-wider font-mono">
                  Estructura y Evaluación del Examen Oficial
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {info.examInfo}
              </p>
            </div>

            {/* 3. Competencias Evaluadas */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                Competencias Requeridas por el Marco Oficial
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {info.skills.map((sk, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200/90 bg-white flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#EBF5FB] text-[#0072CE] flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={14} strokeWidth={2.5} />
                    </div>
                    <span className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                      {sk}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Módulos curriculares disponibles en Keeleleek */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    Módulos Curriculares de Nivel {levelLabel} en Keeleleek
                  </h3>
                  <p className="text-xs text-slate-500">
                    {levelModules.length > 0
                      ? `${levelModules.length} módulos disponibles para estudiar y practicar.`
                      : 'Contenido disponible mediante las secciones especializadas vinculadas.'}
                  </p>
                </div>
              </div>

              {levelModules.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {levelModules.map((mod, idx) => {
                    const lessons = mod.lessons || [];
                    return (
                      <div
                        key={mod.id || idx}
                        onClick={() => {
                          setSelectedHarnoLevel(null);
                          setSelectedModuleForDetails(mod);
                          setDetailActiveTab('syllabus');
                        }}
                        className="p-4 rounded-2xl border border-slate-200/90 hover:border-[#0072CE] bg-white hover:bg-[#F8FBFE] transition-all cursor-pointer group shadow-2xs flex flex-col justify-between"
                      >
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-mono font-bold uppercase text-[#0072CE] bg-blue-50 px-2 py-0.5 rounded-md">
                            Módulo {mod.orden || idx + 1}
                          </span>
                          <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#0072CE] transition-colors">
                            {mod.nombre}
                          </h4>
                          <p className="text-xs text-slate-500 line-clamp-2">
                            {mod.descripcion}
                          </p>
                        </div>
                        <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                          <span>{lessons.length} temas</span>
                          <span className="text-[#0072CE] font-bold group-hover:translate-x-0.5 transition-transform">
                            Abrir módulo →
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* 5. Secciones y Enlaces Relacionados al Nivel */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                  Apartado Especializado Relacionado
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Prácticas, vocabulario sonoro y situaciones contextuales asociadas a este nivel.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {getRelatedSectionForLevel(info.level)}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // VISTA DEDICADA IN-APP: PLAN DE ESTUDIO Y RUTA DE APRENDIZAJE
  // Apartado integrado dentro de la app (no ventana emergente)
  // ─────────────────────────────────────────────────────────────
  if (selectedModuleForDetails) {
    const mod = selectedModuleForDetails;
    const lessons = mod.lessons || [];
    const modIndex = safeModules.findIndex((m) => m.id === mod.id);
    const coverImg = getModuleCover(mod, modIndex >= 0 ? modIndex : 0);
    const completedCount = lessons.filter((l) => completedLessons.includes(l.id)).length;
    const isApproved = isModuleApproved(mod.id);
    const percent = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;
    const firstPendingLesson = lessons.find((l) => !completedLessons.includes(l.id)) || lessons[0];
    const vocabItems = getModuleVocab(mod);
    const moduleIdStr = `modulo-ruta-${mod.id || modIndex}`;
    const saved = isModuleSaved(moduleIdStr);
    const locMod = getLocalizedModuleInfo(mod, currentLang, t);

    const handleBackToRoute = () => {
      setSelectedModuleForDetails(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full font-sans text-left pb-16 select-none space-y-6"
      >
        {/* BARRA SUPERIOR DE NAVEGACIÓN Y BREADCRUMB */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleBackToRoute}
              className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs active:scale-95"
            >
              <ArrowLeft size={14} />
              <span>{currentLang === 'en' ? 'Back to Journey' : currentLang === 'et' ? 'Tagasi õpirajale' : 'Volver a la Hoja de Ruta'}</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-semibold">
              <span>/</span>
              <span className="text-[#0072CE] font-bold">Nivel {mod.nivel || 'A1'}</span>
              <span>/</span>
              <span className="text-slate-800 font-bold truncate max-w-xs">{locMod.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                toggleSaveModule({
                  id: moduleIdStr,
                  title: locMod.name,
                  subtitle: locMod.desc || `Módulo ${modIndex + 1} · Nivel ${mod.nivel}`,
                  estonianAudio: mod.nombre,
                  level: mod.nivel || 'A1',
                  path: '/ruta'
                });
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs ${saved
                ? 'bg-[#111111] text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
            >
              <Bookmark size={13} className={saved ? 'fill-current' : ''} />
              <span>{saved ? (currentLang === 'en' ? 'Saved' : currentLang === 'et' ? 'Salvestatud' : 'Guardado') : (currentLang === 'en' ? 'Save Module' : currentLang === 'et' ? 'Salvesta moodul' : 'Guardar Módulo')}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href);
                }
                showToast(`Enlace copiado: "${locMod.name}"`);
              }}
              className="px-3.5 py-1.5 rounded-full bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Share2 size={13} />
              <span className="hidden sm:inline">{currentLang === 'en' ? 'Share' : currentLang === 'et' ? 'Jaga' : 'Compartir'}</span>
            </button>
          </div>
        </div>

        {/* 1. PORTADA EDITORIAL CON INFORMACIÓN DEL PLAN (HERO IN-APP) */}
        <div className="relative w-full rounded-[32px] overflow-hidden bg-slate-900 border border-slate-200 shadow-md">
          <div className="relative h-64 sm:h-76 w-full overflow-hidden">
            <img
              src={coverImg}
              alt={locMod.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#0B1528]/80" />

            <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-white z-10 space-y-2.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-[#0072CE] text-white text-xs font-black">
                  Nivel {mod.nivel || 'A1'}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-bold">
                  Módulo {modIndex >= 0 ? modIndex + 1 : 1}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-sky-200 text-[11px] font-semibold">
                  {lessons.length} {currentLang === 'en' ? 'topics' : currentLang === 'et' ? 'teemat' : 'temas a seguir'}
                </span>
                {isApproved && (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-black flex items-center gap-1 shadow-xs">
                    <Check size={12} strokeWidth={3} /> {currentLang === 'en' ? 'Module Passed' : currentLang === 'et' ? 'Moodul läbitud' : 'Módulo Aprobado'}
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight drop-shadow-sm">
                {locMod.name}
              </h2>

              {locMod.desc && (
                <p className="text-xs sm:text-sm text-slate-200/95 max-w-2xl leading-relaxed">
                  {locMod.desc}
                </p>
              )}

              {/* Fila de Métricas Rápidas */}
              <div className="pt-2 flex items-center gap-5 text-xs font-semibold text-slate-200/90 border-t border-white/15 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <Clock size={14} className="text-sky-300" />
                  <span>~{Math.max(15, lessons.length * 15)} {currentLang === 'en' ? 'min of study' : currentLang === 'et' ? 'min õpet' : 'min de estudio'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award size={14} className="text-amber-300" />
                  <span>{currentLang === 'en' ? 'Passing grade 75%+' : currentLang === 'et' ? 'Läbimislävend 75%+' : 'Aprobación con 75%+'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Target size={14} className="text-emerald-300" />
                  <span>{percent}% {currentLang === 'en' ? 'completed' : currentLang === 'et' ? 'läbitud' : 'completado'} ({completedCount}/{lessons.length} {currentLang === 'en' ? 'topics' : currentLang === 'et' ? 'teemat' : 'temas'})</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. BARRA DE NAVEGACIÓN DE PESTAÑAS DEL PLAN DE ESTUDIO */}
        <div
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          className="bg-white rounded-2xl border border-slate-200/90 p-1.5 flex items-center gap-1.5 overflow-x-auto shadow-2xs no-scrollbar [&::-webkit-scrollbar]:hidden"
        >
          {[
            { id: 'syllabus', label: currentLang === 'en' ? 'Topic Roadmap' : currentLang === 'et' ? 'Teemade rada' : 'Ruta de Temas', icon: Layers, count: lessons.length },
            { id: 'mcer', label: currentLang === 'en' ? 'CEFR Objectives' : currentLang === 'et' ? 'CEFR eesmärgid' : 'Objetivos MCER', icon: Target },
            { id: 'vocab', label: currentLang === 'en' ? 'Audio Vocabulary' : currentLang === 'et' ? 'Helisõnavara' : 'Vocabulario Sonoro', icon: Volume2, count: vocabItems.length },
            { id: 'exam', label: currentLang === 'en' ? 'Official Exam' : currentLang === 'et' ? 'Ametlik eksam' : 'Examen Oficial', icon: FileCheck2 }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = detailActiveTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDetailActiveTab(tab.id)}
                className={`py-2 px-4 rounded-xl text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${isActive
                  ? 'bg-[#0072CE] text-white shadow-xs font-extrabold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10.5px] font-bold ${isActive ? 'bg-white/25 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 3. CONTENIDO PRINCIPAL IN-APP */}
        <div className="bg-white rounded-[28px] border border-slate-200/90 p-6 md:p-8 shadow-xs space-y-6">
          {/* PESTAÑA 1: RUTA DE TEMAS A SEGUIR (TIMELINE SECUENCIAL) */}
          {detailActiveTab === 'syllabus' && (
            <div className="space-y-4">
              <div className="bg-[#F0F7FF] rounded-2xl p-4 sm:p-5 border border-[#0072CE]/20 flex items-start gap-3.5">
                <Compass size={20} className="text-[#0072CE] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-extrabold text-[#0072CE] uppercase tracking-wider">
                    Ruta Pedagógica Secuencial
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Avanza tema por tema en el orden recomendado para consolidar la pronunciación, la comprensión auditiva y la aplicación práctica de los casos sin lagunas.
                  </p>
                </div>
              </div>

              {/* Línea de Tiempo de Temas */}
              <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 space-y-4 my-2 ml-3 sm:ml-4">
                {lessons.map((lesson, lIdx) => {
                  const isDone = completedLessons.includes(lesson.id);
                  const isNext = firstPendingLesson && firstPendingLesson.id === lesson.id;

                  return (
                    <div key={lesson.id || lIdx} className="relative group">
                      {/* Nodo Circular en el Timeline */}
                      <div
                        className={`absolute -left-[31px] sm:-left-[39px] top-4 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-transform group-hover:scale-110 shadow-xs ${isDone
                          ? 'bg-emerald-500 text-white'
                          : isNext
                            ? 'bg-[#0072CE] text-white ring-4 ring-[#0072CE]/20'
                            : 'bg-white border-2 border-slate-300 text-slate-600'
                          }`}
                      >
                        {isDone ? (
                          <Check size={13} strokeWidth={3} />
                        ) : (
                          <span>{lIdx + 1}</span>
                        )}
                      </div>

                      {/* Tarjeta del Tema */}
                      <div
                        onClick={() => navigate(`/leccion/${lesson.id}`)}
                        className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${isNext
                          ? 'bg-[#F9FBFF] border-[#0072CE] shadow-xs'
                          : isDone
                            ? 'bg-emerald-50/20 border-emerald-200 hover:border-emerald-300'
                            : 'bg-white border-slate-200 hover:border-[#0072CE] hover:shadow-xs'
                          }`}
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10.5px] font-extrabold uppercase font-mono tracking-wider text-[#0072CE]">
                              Tema {String(lIdx + 1).padStart(2, '0')}
                            </span>
                            {isDone && (
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10.5px] font-extrabold">
                                Completado ✓
                              </span>
                            )}
                            {isNext && (
                              <span className="px-2.5 py-0.5 rounded-full bg-[#0072CE] text-white text-[10.5px] font-extrabold">
                                Siguiente a Estudiar
                              </span>
                            )}
                          </div>

                          <h4 className="text-base sm:text-lg font-extrabold text-[#111111] group-hover:text-[#0072CE] transition-colors">
                            {lesson.title}
                          </h4>

                          <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed">
                            {lesson.description ||
                              'Teoría interactiva con fonética nativa, ejemplos reales y ejercicios de práctica.'}
                          </p>

                          <div className="flex items-center gap-3 pt-1 text-xs font-semibold text-slate-400">
                            <span className="flex items-center gap-1">
                              <Clock size={12} /> ~15 min
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Volume2 size={12} /> Audio nativo
                            </span>
                            <span>•</span>
                            <span>Ejercicios interactivos</span>
                          </div>
                        </div>

                        <div className="self-end sm:self-center shrink-0">
                          <button
                            type="button"
                            className={`px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${isNext
                              ? 'bg-[#0072CE] text-white shadow-xs hover:bg-[#0058A3]'
                              : isDone
                                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                : 'bg-white border border-slate-200 text-[#111111] group-hover:bg-[#0072CE] group-hover:text-white group-hover:border-[#0072CE]'
                              }`}
                          >
                            <span>{isDone ? 'Repasar tema' : 'Comenzar tema'}</span>
                            <ArrowRight size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* PESTAÑA 2: OBJETIVOS MCER Y COMPETENCIAS */}
          {detailActiveTab === 'mcer' && (
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200">
                <span className="text-[10.5px] font-black uppercase tracking-wider text-[#0072CE]">
                  Estándar Europeo MCER · Nivel {mod.nivel || 'A1'}
                </span>
                <h4 className="text-base sm:text-lg font-black text-[#111111] mt-0.5">
                  Competencias que Dominarás en este Módulo
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Al completar los {lessons.length} temas de este módulo, serás capaz de comunicarte con fluidez en las siguientes situaciones prácticas:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#0072CE] flex items-center justify-center font-bold">
                    <Volume2 size={18} />
                  </div>
                  <h5 className="text-xs font-extrabold text-[#111111] uppercase tracking-wide">
                    1. Expresión Oral y Fonética
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Articulación precisa de la vocal <strong>Õ</strong>, distinción de los 3 grados de longitud en vocales y consonantes, y entonación melódica natural en frases cotidianas.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    <Headphones size={18} />
                  </div>
                  <h5 className="text-xs font-extrabold text-[#111111] uppercase tracking-wide">
                    2. Comprensión Auditiva
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Reconocimiento de preguntas directas, fórmulas de saludo formal e informal, y respuestas cotidianas en situaciones reales en Tallin o Tartu.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    <BookOpen size={18} />
                  </div>
                  <h5 className="text-xs font-extrabold text-[#111111] uppercase tracking-wide">
                    3. Morfología y Estructuras
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Asimilación intuitiva de los casos clave (Nominativ, Genitiv, Partitiv) sin memorización mecánica, comprendiendo cuándo cambia la raíz de la palabra.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center font-bold">
                    <Compass size={18} />
                  </div>
                  <h5 className="text-xs font-extrabold text-[#111111] uppercase tracking-wide">
                    4. Pragmática y Cultura Estonia
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Normas de cortesía social nórdica, cuándo tutear (<em>sina</em>) vs tratar con respeto (<em>Teie</em>), y modismos esenciales para integrarte en la comunidad local.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* PESTAÑA 3: VOCABULARIO SONORO CLAVE (CON AUDIO NATIVO INTERACTIVO) */}
          {detailActiveTab === 'vocab' && (
            <div className="space-y-4">
              <div className="bg-[#F0F7FF] rounded-2xl p-4 sm:p-5 border border-[#0072CE]/20 flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-black text-[#0072CE] uppercase tracking-wider flex items-center gap-1.5">
                    <Volume2 size={15} /> Tarjetas de Vocabulario Sonoro con Audio Nativo
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Haz clic en el icono de altavoz de cualquier tarjeta para escuchar la pronunciación auténtica en estonio en tiempo real.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {vocabItems.map((v, vIdx) => (
                  <div
                    key={vIdx}
                    className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#0072CE] hover:shadow-xs transition-all flex items-start justify-between gap-3 group"
                  >
                    <div className="space-y-1">
                      <h5 className="text-base font-extrabold text-[#111111] group-hover:text-[#0072CE] transition-colors">
                        {v.est}
                      </h5>
                      <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 font-mono text-[11px] text-slate-600">
                        [{v.ipa}]
                      </span>
                      <p className="text-xs font-medium text-slate-500">
                        {v.esp}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => speakEstonian(v.est)}
                      className="w-10 h-10 rounded-full bg-[#F0F7FF] group-hover:bg-[#0072CE] text-[#0072CE] group-hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-2xs shrink-0 active:scale-90"
                      title={`Escuchar "${v.est}" en estonio nativo`}
                    >
                      <Volume2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PESTAÑA 4: EXAMEN Y EVALUACIÓN DEL MÓDULO */}
          {detailActiveTab === 'exam' && (
            <div className="space-y-4">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#002244] border border-slate-800 text-white space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#0072CE] text-white text-xs font-black">
                    Evaluación Curricular Oficial
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold">
                    Módulo {modIndex >= 0 ? modIndex + 1 : 1}
                  </span>
                </div>

                <h4 className="text-xl sm:text-2xl font-black">
                  Examen de Certificación del Módulo
                </h4>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  Pon a prueba tu dominio de este módulo con preguntas de comprensión auditiva, discriminación fonética, declinación y vocabulario. Obtén un puntaje igual o superior al <strong>75%</strong> para desbloquear la insignia oficial de aprobación.
                </p>

                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/15 text-center max-w-lg">
                  <div className="bg-white/10 rounded-xl p-3">
                    <span className="text-[10px] uppercase font-bold text-slate-300 block">Preguntas</span>
                    <span className="text-base sm:text-lg font-black text-white">10 - 15</span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3">
                    <span className="text-[10px] uppercase font-bold text-slate-300 block">Aprobación</span>
                    <span className="text-base sm:text-lg font-black text-emerald-400">75%</span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3">
                    <span className="text-[10px] uppercase font-bold text-slate-300 block">Certificado</span>
                    <span className="text-base sm:text-lg font-black text-sky-300">HARNO MCER</span>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/examen/${mod.id}`)}
                    className="py-3 px-6 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white text-sm font-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-95"
                  >
                    <FileCheck2 size={16} />
                    <span>Presentar Examen del Módulo Ahora</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ECOSISTEMA INTERCONECTADO DEL MÓDULO (TODO CONECTADO) */}
        <div className="bg-[#FAF8F5] rounded-[28px] border border-[#E8E2D7] p-6 sm:p-7 space-y-4 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8E2D7] pb-3">
            <div>
              <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                Ecosistema Curricular • Nivel {mod.nivel || 'A1'}
              </span>
              <h4 className="text-base font-black text-[#111111]">
                Herramientas conectadas a este módulo para dominarlo al 100%
              </h4>
            </div>
            <span className="text-xs text-slate-500 font-medium">Navegación nativa integrada</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => navigate(`/cuaderno?nivel=${mod.nivel || 'A1'}`)}
              className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#0072CE] group-hover:bg-[#0072CE] group-hover:text-white flex items-center justify-center transition-colors">
                <BookOpen size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Cuaderno Töövihik</span>
                <span className="text-[10.5px] text-slate-500">Ejercicios de escritura {mod.nivel || 'A1'}</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate(`/gramatica?nivel=${mod.nivel || 'A1'}`)}
              className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center transition-colors">
                <Layers size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">14 Casos del Nivel</span>
                <span className="text-[10.5px] text-slate-500">Reglas morfológicas</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('/practica')}
              className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-colors">
                <Target size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Minijuegos Drops</span>
                <span className="text-[10.5px] text-slate-500">Entrenamiento rápido</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('/situaciones')}
              className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition-colors">
                <Compass size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Diálogos en Tallin</span>
                <span className="text-[10.5px] text-slate-500">Conversación real</span>
              </div>
            </button>
          </div>
        </div>

        {/* 4. PIE DE ACCIONES PRINCIPALES IN-APP */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBackToRoute}
            className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <ArrowLeft size={14} />
            <span>{currentLang === 'en' ? 'Back to Journey' : currentLang === 'et' ? 'Tagasi õpirajale' : 'Volver a la Hoja de Ruta'}</span>
          </button>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={() => navigate(`/examen/${mod.id}`)}
              className="px-5 py-2.5 rounded-full bg-[#EBF3F9] hover:bg-[#D5E8F5] text-[#0072CE] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <FileCheck2 size={15} />
              <span>{currentLang === 'en' ? 'Take Exam' : currentLang === 'et' ? 'Soorita eksam' : 'Presentar Examen'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (firstPendingLesson) {
                  navigate(`/leccion/${firstPendingLesson.id}`);
                }
              }}
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95"
            >
              <span>{percent > 0 ? (currentLang === 'en' ? 'Continue Lesson' : currentLang === 'et' ? 'Jätka tundi' : 'Continuar Lección') : (currentLang === 'en' ? 'Start Topic Path' : currentLang === 'et' ? 'Alusta teemasid' : 'Comenzar Ruta de Temas')}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full font-sans text-left pb-14 select-none space-y-6">
      {/* ─────────────────────────────────────────────────────────────
          1. HEADER NÓRDICO EDITORIAL: MI RUTA DE APRENDIZAJE + FILTROS
          Inspirado en la arquitectura visual limpia con degradados y sombras suaves
          ───────────────────────────────────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#E8F3FC] text-[#0072CE] flex items-center justify-center shrink-0 shadow-2xs">
              <Compass size={26} strokeWidth={2.2} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0F172A]">
                {t('rutaTitle')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                {t('rutaSubtitle')}
              </p>
            </div>
          </div>

          {/* 4 Filtros desplegables limpios */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* 1. Nivel */}
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{t('rutaLevel')}</span>
              <div className="relative">
                <select
                  value={activeFilter}
                  onChange={(e) => setActiveFilter(e.target.value)}
                  className="appearance-none bg-white border border-slate-200/90 hover:border-slate-300 rounded-xl px-3 py-2 pr-8 text-xs font-bold text-slate-800 shadow-2xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0072CE]/20"
                >
                  <option value="ALL">{t('rutaAllLevels')}</option>
                  <option value="A1">{t('rutaLevelA1')}</option>
                  <option value="A2">{t('rutaLevelA2')}</option>
                  <option value="B1">{t('rutaLevelB1')}</option>
                  <option value="B2">{t('rutaLevelB2')}</option>
                  <option value="C1">{t('rutaLevelC1')}</option>
                  <option value="PROG">{t('rutaLevelIT')}</option>
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* 2. Ruta */}
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{t('rutaRoute')}</span>
              <div className="relative">
                <select
                  value={selectedRouteType}
                  onChange={(e) => {
                    setSelectedRouteType(e.target.value);
                    if (e.target.value === 'harno') setViewMode('harno');
                    else if (viewMode === 'harno') setViewMode('grid');
                  }}
                  className="appearance-none bg-white border border-slate-200/90 hover:border-slate-300 rounded-xl px-3 py-2 pr-8 text-xs font-bold text-slate-800 shadow-2xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0072CE]/20"
                >
                  <option value="principal">{t('rutaMainRoute')}</option>
                  <option value="harno">{t('rutaHarnoGuide')}</option>
                  <option value="tech">{t('rutaTechSpecialty')}</option>
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* 3. Tipo */}
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{t('rutaType')}</span>
              <div className="relative">
                <select
                  value={selectedContentType}
                  onChange={(e) => setSelectedContentType(e.target.value)}
                  className="appearance-none bg-white border border-slate-200/90 hover:border-slate-300 rounded-xl px-3 py-2 pr-8 text-xs font-bold text-slate-800 shadow-2xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0072CE]/20"
                >
                  <option value="ALL">{t('rutaAllTypes')}</option>
                  <option value="vocab">{t('rutaTypeVocab')}</option>
                  <option value="grammar">{t('rutaTypeGrammar')}</option>
                  <option value="dialog">{t('rutaTypeDialog')}</option>
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* 4. Estado */}
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{t('rutaStatus')}</span>
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="appearance-none bg-white border border-slate-200/90 hover:border-slate-300 rounded-xl px-3 py-2 pr-8 text-xs font-bold text-slate-800 shadow-2xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0072CE]/20"
                >
                  <option value="ALL">{t('rutaStatusAll')}</option>
                  <option value="PENDING">{t('rutaStatusPending')}</option>
                  <option value="COMPLETED">{t('rutaStatusCompleted')}</option>
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. MAPA DE RUTA INTERACTIVO (JOURNEY CANVAS + WIDGET UNIDAD)
          Columna izquierda (8 cols): Camino sinuoso SVG + 5 Unidades + Barra global
          Columna derecha (4 cols): Widget "Unidad actual" + Anillo de progreso + Racha/XP
          ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* COLUMNA IZQUIERDA: CAMINO SINUOSO Y TARJETAS DE UNIDADES */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-7 shadow-2xs space-y-6">
          {/* Marcadores de Inicio y Objetivo */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0072CE] flex items-center justify-center">
                <Flag size={16} className="fill-[#0072CE]/20" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">{t('rutaStart')}</span>
                <span className="text-xs font-bold text-slate-700 block">{t('rutaLetsGo')}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-right">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">{t('rutaGoal')}</span>
                <span className="text-xs font-bold text-slate-700 block">{t('rutaGoalConfidence')}</span>
              </div>
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Trophy size={16} className="fill-amber-500/20" />
              </div>
            </div>
          </div>

          {/* Sinuous SVG Roadmap Canvas & Step Nodes */}
          <div className="relative pt-2 pb-1">
            {/* SVG Sinuous Road Line */}
            <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-12 pointer-events-none -z-0">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 800 60">
                <path
                  d="M 0 30 Q 100 5, 200 30 T 400 30 T 600 30 T 800 30"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d={`M 0 30 Q 100 5, 200 30 T ${Math.min(800, (activeJourneyIndex + 1) * 200)} 30`}
                  fill="none"
                  stroke="#0072CE"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Fila de Nodos interactivos superiores (5 columnas alineadas a las tarjetas) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 relative z-10">
              {journeyModules.map((mod, idx) => {
                const lessons = mod.lessons || [];
                const doneCount = lessons.filter((l) => completedLessons.includes(l.id)).length;
                const isApproved = isModuleApproved(mod.id);
                const isModDone = isApproved || (lessons.length > 0 && doneCount === lessons.length);
                const prevMod = idx > 0 ? journeyModules[idx - 1] : null;
                const isUnlocked = idx === 0 || isModuleUnlocked(idx, journeyModules) || (prevMod && (isModuleApproved(prevMod.id) || (prevMod.lessons || []).every((l) => completedLessons.includes(l.id))));
                const isSelected = activeJourneyModule?.id === mod.id;

                let nodeContent = null;
                if (isModDone) {
                  nodeContent = (
                    <div className="w-11 h-11 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm shadow-emerald-500/30 ring-4 ring-emerald-50">
                      <Check size={20} strokeWidth={3} />
                    </div>
                  );
                } else if (isSelected || (!isModDone && isUnlocked && idx === activeJourneyIndex)) {
                  nodeContent = (
                    <div className="relative">
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#0072CE] ring-2 ring-white" />
                      <div className="w-12 h-12 rounded-full bg-[#0072CE] text-white flex items-center justify-center shadow-md shadow-blue-500/30 ring-4 ring-blue-100 animate-pulse">
                        <Navigation size={22} className="rotate-45 fill-white" />
                      </div>
                    </div>
                  );
                } else if (isUnlocked) {
                  nodeContent = (
                    <div className="w-10 h-10 rounded-full bg-white border-2 border-slate-300 text-slate-600 flex items-center justify-center shadow-2xs font-bold text-xs">
                      {idx + 1}
                    </div>
                  );
                } else {
                  nodeContent = (
                    <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 border border-slate-200 flex items-center justify-center">
                      <Lock size={15} />
                    </div>
                  );
                }

                return (
                  <div key={mod.id || idx} className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => setActiveJourneyId(mod.id)}
                      className="cursor-pointer transition-transform hover:scale-110 active:scale-95"
                    >
                      {nodeContent}
                    </button>
                    {/* Línea punteada vertical que desciende hacia la tarjeta */}
                    <div className="hidden lg:block w-[1.5px] h-6 border-l-2 border-dashed border-slate-300 mt-2" />
                  </div>
                );
              })}
            </div>

            {/* Fila de Tarjetas de Unidades Curriculares */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-2">
              {journeyModules.map((mod, idx) => {
                const lessons = mod.lessons || [];
                const doneCount = lessons.filter((l) => completedLessons.includes(l.id)).length;
                const isApproved = isModuleApproved(mod.id);
                const isModDone = isApproved || (lessons.length > 0 && doneCount === lessons.length);
                const prevMod = idx > 0 ? journeyModules[idx - 1] : null;
                const isUnlocked = idx === 0 || isModuleUnlocked(idx, journeyModules) || (prevMod && (isModuleApproved(prevMod.id) || (prevMod.lessons || []).every((l) => completedLessons.includes(l.id))));
                const isSelected = activeJourneyModule?.id === mod.id;

                const locMod = getLocalizedModuleInfo(mod, currentLang, t);

                return (
                  <div
                    key={mod.id || idx}
                    onClick={() => setActiveJourneyId(mod.id)}
                    onDoubleClick={() => setSelectedModuleForDetails(mod)}
                    className={`rounded-2xl p-3.5 transition-all cursor-pointer flex flex-col justify-between text-left select-none ${isSelected
                      ? 'bg-[#F8FAFF] border-2 border-[#0072CE] shadow-sm ring-2 ring-blue-50'
                      : isUnlocked
                        ? 'bg-white hover:bg-slate-50 border border-slate-200/90 shadow-2xs hover:border-slate-300'
                        : 'bg-slate-50/70 border border-slate-200/60 opacity-75'
                      }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-black uppercase tracking-wider ${isSelected ? 'text-[#0072CE]' : 'text-slate-400'}`}>
                          {t('rutaUnit')} {idx + 1}
                        </span>
                        {isModDone && (
                          <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">
                            ✓
                          </span>
                        )}
                      </div>

                      <h4 className="text-xs font-black text-[#0F172A] leading-snug line-clamp-2">
                        {locMod.name}
                      </h4>

                      <p className="text-[10.5px] text-slate-500 line-clamp-2 leading-relaxed">
                        {locMod.desc}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                      {isModDone ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                          <Check size={11} strokeWidth={3} />
                          <span>{t('rutaCompleted')}</span>
                        </span>
                      ) : isSelected || (!isModDone && isUnlocked) ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0072CE]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0072CE] animate-pulse" />
                          <span>{t('rutaStatusPending')}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                          <Lock size={10} />
                          <span>{t('rutaLocked')}</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Barra de progreso general al pie de la sección */}
          <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs font-bold text-slate-700">{t('rutaOverallProgress')}</span>
            <div className="w-full sm:flex-1 h-2 bg-slate-100 rounded-full overflow-hidden mx-0 sm:mx-4">
              <div
                className="h-full bg-[#0072CE] rounded-full transition-all duration-500"
                style={{ width: `${Math.max(routeStats.globalPercent, 4)}%` }}
              />
            </div>
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">
              {t('rutaCompletedPercent').replace('{percent}', routeStats.globalPercent)}
            </span>
          </div>
        </div>

        {/* COLUMNA DERECHA: WIDGET UNIDAD ACTUAL (STICKY) */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-5 lg:sticky lg:top-4">
          {/* Header del widget */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{t('rutaCurrentUnit')}</span>
            <button
              type="button"
              onClick={() => {
                if (activeJourneyModule) {
                  const pId = `modulo-ruta-${activeJourneyModule.id}`;
                  const isSaved = isModuleSaved(pId);
                  toggleSaveModule({
                    id: pId,
                    title: activeJourneyModule.nombre,
                    category: 'Ruta Curricular',
                    tag: `Nivel ${activeJourneyModule.nivel || 'A1'}`
                  });
                  showToast(isSaved ? t('rutaRemovedFromSaved') : t('rutaUnitSaved'));
                }
              }}
              className="text-slate-400 hover:text-[#0072CE] transition-colors p-1 rounded-lg hover:bg-slate-50 cursor-pointer"
              title={t('rutaSaveUnit')}
            >
              <Bookmark
                size={18}
                className={activeJourneyModule && isModuleSaved(`modulo-ruta-${activeJourneyModule.id}`) ? 'fill-[#0072CE] text-[#0072CE]' : ''}
              />
            </button>
          </div>

          {/* Título de la unidad activa */}
          {(() => {
            const locActiveMod = getLocalizedModuleInfo(activeJourneyModule, currentLang, t);
            return (
              <div className="space-y-1 text-left">
                <span className="text-xs font-black text-[#0072CE]">
                  {t('rutaUnit')} {activeJourneyIndex + 1}
                </span>
                <h3 className="text-lg font-black text-[#0F172A] leading-snug">
                  {locActiveMod.name || t('rutaWelcomeRoute')}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {locActiveMod.desc || t('rutaCompleteLessonsAdvance')}
                </p>
              </div>
            );
          })()}

          {/* Anillo de progreso circular SVG */}
          <div className="flex flex-col items-center justify-center py-2">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#E2E8F0"
                  strokeWidth="9"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#0072CE"
                  strokeWidth="9"
                  strokeDasharray={251.2}
                  strokeDashoffset={251.2 - (251.2 * activeJourneyPercent) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-black text-[#0F172A]">{activeJourneyPercent}%</span>
                <span className="text-[10px] font-semibold text-slate-400">{t('rutaCompletedLabel')}</span>
              </div>
            </div>
            <span className="text-xs font-bold text-slate-500 mt-2">
              {t('rutaLessonsCount').replace('{done}', activeJourneyDoneLessons).replace('{total}', activeJourneyLessons.length)}
            </span>
          </div>

          {/* Métricas de Racha y XP */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                <Flame size={17} className="fill-amber-500" />
              </div>
              <div className="min-w-0">
                <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 block truncate">{t('rutaCurrentStreak')}</span>
                <span className="text-xs font-black text-[#0F172A] block">{t('rutaDaysCount').replace('{days}', profile?.racha_dias || 3)}</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0072CE] flex items-center justify-center shrink-0">
                <Award size={17} />
              </div>
              <div className="min-w-0">
                <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 block truncate">{t('rutaTotalXp')}</span>
                <span className="text-xs font-black text-[#0F172A] block">{profile?.puntos_totales || 216} XP</span>
              </div>
            </div>
          </div>

          {/* Próximo logro */}
          <div className="p-3.5 rounded-2xl bg-[#F0F7FF] border border-[#BAE6FD] flex items-start gap-2.5 text-left">
            <div className="w-7 h-7 rounded-lg bg-[#0072CE]/10 text-[#0072CE] flex items-center justify-center shrink-0 mt-0.5">
              <Trophy size={15} />
            </div>
            <div>
              <span className="text-xs font-black text-[#0072CE] block">{t('rutaNextAchievement')}</span>
              <span className="text-[11px] text-slate-600 font-medium leading-relaxed block">
                {activeJourneyRemaining > 0
                  ? (activeJourneyRemaining === 1
                    ? t('rutaNextAchievementOne')
                    : t('rutaNextAchievementPending').replace('{remaining}', activeJourneyRemaining))
                  : t('rutaNextAchievementDone')}
              </span>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={() => {
                if (activeJourneyNextLesson?.id) {
                  navigate(`/leccion/${activeJourneyNextLesson.id}`);
                }
              }}
              className="w-full py-3 px-4 rounded-xl bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-98"
            >
              <span>{t('rutaContinue')}</span>
              <ArrowRight size={15} />
            </button>

            <button
              type="button"
              onClick={() => {
                if (activeJourneyModule) {
                  setSelectedModuleForDetails(activeJourneyModule);
                }
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#0F172A] text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <span>{t('rutaViewLesson')}</span>
              <BookOpen size={14} className="text-slate-500" />
            </button>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. LOGROS RECIENTES (RIBBON EDITORIAL)
          ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F0F7FF] text-[#0072CE] flex items-center justify-center">
              <Trophy size={18} />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0F172A]">{t('rutaRecentAchievements')}</h3>
              <span className="text-xs text-slate-500 font-medium">{t('rutaAchievementsDesc')}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="text-xs font-black text-[#0072CE] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>{t('rutaViewAll')}</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Card 1: ¡Buen comienzo! */}
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#0072CE]/40 transition-all flex items-center gap-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Check size={20} strokeWidth={3} />
            </div>
            <div>
              <span className="text-xs font-black text-[#0F172A] block">{t('rutaAchieve1Title')}</span>
              <span className="text-[11px] text-slate-500 font-medium block">{t('rutaAchieve1Desc')}</span>
            </div>
          </div>

          {/* Card 2: Constante */}
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#0072CE]/40 transition-all flex items-center gap-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-[#0072CE] text-white flex items-center justify-center shrink-0 font-black text-sm shadow-xs">
              7
            </div>
            <div>
              <span className="text-xs font-black text-[#0F172A] block">{t('rutaAchieve2Title')}</span>
              <span className="text-[11px] text-slate-500 font-medium block">{t('rutaAchieve2Desc')}</span>
            </div>
          </div>

          {/* Card 3: Vocabulario inicial */}
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#0072CE]/40 transition-all flex items-center gap-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <BookOpen size={18} />
            </div>
            <div>
              <span className="text-xs font-black text-[#0F172A] block">{t('rutaAchieve3Title')}</span>
              <span className="text-[11px] text-slate-500 font-medium block">{t('rutaAchieve3Desc')}</span>
            </div>
          </div>

          {/* Card 4: Primer diálogo */}
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#0072CE]/40 transition-all flex items-center gap-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Users size={18} />
            </div>
            <div>
              <span className="text-xs font-black text-[#0F172A] block">{t('rutaAchieve4Title')}</span>
              <span className="text-[11px] text-slate-500 font-medium block">{t('rutaAchieve4Desc')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          BOTÓN FLOTANTE: HERRAMIENTAS (SIDEBAR CURRICULAR)
          ───────────────────────────────────────────────────────────── */}
      <div className="fixed bottom-7 right-7 z-40 select-none">
        <motion.button
          type="button"
          onClick={() => setShowPlanner(!showPlanner)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white text-slate-800 border border-slate-200 shadow-md hover:shadow-lg hover:border-slate-300 transition-all cursor-pointer font-medium text-xs select-none"
          title={showPlanner ? t('rutaCloseSidebarTitle') : t('rutaOpenSidebarTitle')}
        >
          <div className="w-6 h-6 rounded-full bg-[#EBF5FB] text-[#0072CE] flex items-center justify-center">
            <SlidersHorizontal size={13} strokeWidth={2.4} />
          </div>
          <span className="font-semibold text-slate-800 text-xs">
            {showPlanner ? t('rutaCloseBtn') : t('rutaToolsBtn')}
          </span>
        </motion.button>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SIDEBAR DE HERRAMIENTAS CURRICULARES (DISEÑO EXACTO A CAPTURA 2)
          Portal directo a body, cubre desde el píxel 0 superior, sin fondo opaco
          ───────────────────────────────────────────────────────────── */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {showPlanner && (
            <div className="fixed inset-0 z-[99999] pointer-events-none flex justify-end">
              {/* Clic exterior transparente (SIN FONDO OPACO / PÁGINA 100% VISIBLE) */}
              <div
                className="fixed inset-0 bg-transparent pointer-events-auto cursor-pointer"
                onClick={() => setShowPlanner(false)}
              />

              {/* Cajón Deslizable con el Diseño Exacto de la Segunda Captura */}
              <motion.aside
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="pointer-events-auto fixed right-0 top-0 h-screen w-[360px] sm:w-[410px] bg-white border-l border-[#EFEFEF] shadow-2xl z-50 flex flex-col select-none text-left overflow-hidden"
              >
                {/* Cabecera del Desplegable (Idéntica a la app) */}
                <div className="p-5 border-b border-[#EFEFEF] flex items-center justify-between shrink-0 bg-white">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0072CE] block">
                      {sidebarTab === 'view'
                        ? t('rutaSidebarViewTitle')
                        : sidebarTab === 'levels'
                          ? t('rutaSidebarFiltersTitle')
                          : t('rutaSidebarPlanTitle')}
                    </span>
                    <h3 className="text-lg font-extrabold text-[#111111] tracking-tight">
                      {t('rutaToolsTitle')}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowPlanner(false)}
                    className="w-9 h-9 rounded-full hover:bg-[#F0F0F0] flex items-center justify-center text-[#5F5F5F] hover:text-[#111111] transition-colors cursor-pointer"
                    title={t('rutaCloseSidebarTitle')}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Píldoras de cambio rápido en la parte superior (Idénticas a la captura 2) */}
                <div className="px-5 pt-3 pb-2 flex items-center gap-1.5 border-b border-[#F5F5F5] shrink-0 bg-white">
                  {[
                    { id: 'view', label: t('rutaTabVisualization') },
                    { id: 'levels', label: t('rutaTabMcerLevels') },
                    { id: 'goal', label: t('rutaTabGoalPace') }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSidebarTab(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${sidebarTab === tab.id
                        ? 'bg-[#111111] text-white shadow-xs'
                        : 'bg-[#EFEFEF] text-[#111111] hover:bg-[#E2E2E2]'
                        }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* CONTENIDO DEL CAJÓN SEGÚN PESTAÑA (Estructura de la captura 2) */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">

                  {/* ─────────────────────────────────────────────────── */}
                  {/* PESTAÑA 1: VISUALIZACIÓN                            */}
                  {/* ─────────────────────────────────────────────────── */}
                  {sidebarTab === 'view' && (
                    <div className="space-y-4">
                      {/* Formulario / Tarjeta Principal (Formato idéntico a captura 2) */}
                      <div className="p-4 rounded-2xl bg-[#F9F9F9] border border-[#EFEFEF] space-y-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#5F5F5F] mb-1">
                            {t('rutaVisualFormat')}
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setViewMode('grid')}
                              className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${viewMode === 'grid'
                                ? 'bg-[#0072CE] text-white border-[#0072CE] shadow-2xs'
                                : 'bg-white hover:bg-slate-50 border-[#E0E0E0] text-[#111111]'
                                }`}
                            >
                              <LayoutGrid size={15} />
                              <span>{t('rutaCurricularCards')}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setViewMode('syllabus')}
                              className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${viewMode === 'syllabus'
                                ? 'bg-[#0072CE] text-white border-[#0072CE] shadow-2xs'
                                : 'bg-white hover:bg-slate-50 border-[#E0E0E0] text-[#111111]'
                                }`}
                            >
                              <ListChecks size={15} />
                              <span>{t('rutaSyllabusSequential')}</span>
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#5F5F5F] mb-1">
                            {t('rutaSearchSyllabus')}
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder={t('rutaSearchPlaceholder')}
                              className="w-full px-3.5 py-2.5 pr-8 rounded-xl bg-white border border-[#E0E0E0] text-xs font-semibold text-[#111111] placeholder-[#8E8E8E] focus:outline-none focus:border-[#0072CE]"
                            />
                            {searchQuery && (
                              <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                              >
                                <X size={12} />
                              </button>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#5F5F5F] mb-1">
                            {t('rutaModuleStatus')}
                          </label>
                          <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E0E0E0] text-xs font-semibold text-[#111111] focus:outline-none focus:border-[#0072CE] cursor-pointer"
                          >
                            <option value="ALL">{t('rutaAllStatusesCount').replace('{count}', filteredModules.length)}</option>
                            <option value="PENDING">{t('rutaPendingStatus')}</option>
                            <option value="COMPLETED">{t('rutaCompletedStatus')}</option>
                          </select>
                        </div>

                        <button
                          type="button"
                          onClick={() => setShowPlanner(false)}
                          className="w-full py-2.5 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-bold shadow-sm transition-all cursor-pointer active:scale-98"
                        >
                          {t('rutaApplyViewFilters').replace('{count}', filteredModules.length)}
                        </button>
                      </div>

                      {/* ACCIONES DIRECTAS (Formato idéntico a la captura 2) */}
                      <div className="space-y-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F5F5F] px-1 block">
                          {t('rutaDirectActions')}
                        </span>

                        <button
                          type="button"
                          onClick={() => {
                            setViewMode('grid');
                            setShowPlanner(false);
                          }}
                          className="w-full p-3.5 rounded-2xl bg-white hover:bg-[#F9F9F9] border border-[#EFEFEF] flex items-center justify-between text-left transition-all group cursor-pointer"
                        >
                          <div>
                            <h5 className="text-sm font-bold text-[#111111] group-hover:text-[#0072CE] transition-colors">
                              {t('rutaActionCardsTitle')}
                            </h5>
                            <p className="text-xs text-[#5F5F5F] mt-0.5">
                              {t('rutaActionCardsDesc')}
                            </p>
                          </div>
                          <ArrowUpRight size={17} className="text-[#0072CE] shrink-0" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setViewMode('syllabus');
                            setShowPlanner(false);
                          }}
                          className="w-full p-3.5 rounded-2xl bg-white hover:bg-[#F9F9F9] border border-[#EFEFEF] flex items-center justify-between text-left transition-all group cursor-pointer"
                        >
                          <div>
                            <h5 className="text-sm font-bold text-[#111111] group-hover:text-[#0072CE] transition-colors">
                              {t('rutaActionSyllabusTitle')}
                            </h5>
                            <p className="text-xs text-[#5F5F5F] mt-0.5">
                              {t('rutaActionSyllabusDesc')}
                            </p>
                          </div>
                          <ArrowUpRight size={17} className="text-[#0072CE] shrink-0" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowPlanner(false);
                            window.scrollTo({ top: 900, behavior: 'smooth' });
                          }}
                          className="w-full p-3.5 rounded-2xl bg-white hover:bg-[#F9F9F9] border border-[#EFEFEF] flex items-center justify-between text-left transition-all group cursor-pointer"
                        >
                          <div>
                            <h5 className="text-sm font-bold text-[#111111] group-hover:text-[#0072CE] transition-colors">
                              {t('rutaActionHarnoTitle')}
                            </h5>
                            <p className="text-xs text-[#5F5F5F] mt-0.5">
                              {t('rutaActionHarnoDesc')}
                            </p>
                          </div>
                          <ArrowUpRight size={17} className="text-[#0072CE] shrink-0" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ─────────────────────────────────────────────────── */}
                  {/* PESTAÑA 2: NIVELES MCER                             */}
                  {/* ─────────────────────────────────────────────────── */}
                  {sidebarTab === 'levels' && (
                    <div className="space-y-4">
                      {/* Formulario / Tarjeta Principal (Formato idéntico a captura 2) */}
                      <div className="p-4 rounded-2xl bg-[#F9F9F9] border border-[#EFEFEF] space-y-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#5F5F5F] mb-1">
                            {t('rutaActiveLevelMcer')}
                          </label>
                          <select
                            value={activeFilter}
                            onChange={(e) => setActiveFilter(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E0E0E0] text-xs font-semibold text-[#111111] focus:outline-none focus:border-[#0072CE] cursor-pointer mb-2.5"
                          >
                            <option value="ALL">{t('rutaLevelOptionAll')}</option>
                            <option value="A1">{t('rutaLevelOptionA1')}</option>
                            <option value="A2">{t('rutaLevelOptionA2')}</option>
                            <option value="B1">{t('rutaLevelOptionB1')}</option>
                            <option value="B2">{t('rutaLevelOptionB2')}</option>
                            <option value="C1">{t('rutaLevelOptionC1')}</option>
                            <option value="PROG">{t('rutaLevelOptionIT')}</option>
                          </select>

                          {/* Píldoras de selección directa */}
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {[
                              { id: 'ALL', label: t('rutaPillAll') },
                              { id: 'A1', label: 'A1' },
                              { id: 'A2', label: 'A2' },
                              { id: 'B1', label: 'B1' },
                              { id: 'B2', label: 'B2' },
                              { id: 'C1', label: 'C1' },
                              { id: 'PROG', label: 'IT Tech' }
                            ].map((pill) => (
                              <button
                                key={pill.id}
                                type="button"
                                onClick={() => setActiveFilter(pill.id)}
                                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${activeFilter === pill.id
                                  ? 'bg-[#111111] text-white shadow-2xs'
                                  : 'bg-white hover:bg-[#EFEFEF] text-[#111111] border border-[#E0E0E0]'
                                  }`}
                              >
                                {pill.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setShowPlanner(false)}
                          className="w-full py-2.5 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-bold shadow-sm transition-all cursor-pointer active:scale-98"
                        >
                          {t('rutaViewFilteredModules').replace('{count}', filteredModules.length)}
                        </button>
                      </div>

                      {/* ACCIONES DIRECTAS / NIVELES & PROGRESO (Formato idéntico a captura 2) */}
                      <div className="space-y-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F5F5F] px-1 block">
                          {t('rutaDirectActions')}
                        </span>

                        {levelBreakdown.map((item) => {
                          const isSel = activeFilter === item.level;
                          const title = item.level === 'PROG' ? t('rutaLevelIT') : t('rutaOfficialLevel').replace('{level}', item.level);
                          return (
                            <button
                              key={item.level}
                              type="button"
                              onClick={() => {
                                setActiveFilter(isSel ? 'ALL' : item.level);
                                setShowPlanner(false);
                              }}
                              className={`w-full p-3.5 rounded-2xl bg-white hover:bg-[#F9F9F9] border flex items-center justify-between text-left transition-all group cursor-pointer ${isSel ? 'border-[#0072CE] ring-2 ring-[#0072CE]/20' : 'border-[#EFEFEF]'
                                }`}
                            >
                              <div>
                                <h5 className="text-sm font-bold text-[#111111] group-hover:text-[#0072CE] transition-colors">
                                  {title} ({item.percent}%)
                                </h5>
                                <p className="text-xs text-[#5F5F5F] mt-0.5">
                                  {t('rutaLessonsCompletedCount').replace('{done}', item.doneLessons).replace('{total}', item.totalLessons)}
                                </p>
                              </div>
                              <ArrowUpRight size={17} className="text-[#0072CE] shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* ─────────────────────────────────────────────────── */}
                  {/* PESTAÑA 3: META & RITMO                             */}
                  {/* ─────────────────────────────────────────────────── */}
                  {sidebarTab === 'goal' && (
                    <div className="space-y-4">
                      {/* Formulario / Tarjeta Principal (Formato idéntico a captura 2) */}
                      <div className="p-4 rounded-2xl bg-[#F9F9F9] border border-[#EFEFEF] space-y-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#5F5F5F] mb-1">
                            {t('rutaDailyDedication')}
                          </label>
                          <select
                            value={dailyMinutes}
                            onChange={(e) => handleSavePlan(Number(e.target.value), targetGoalLevel)}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E0E0E0] text-xs font-semibold text-[#111111] focus:outline-none focus:border-[#0072CE] cursor-pointer mb-2"
                          >
                            <option value={15}>{t('rutaPace15')}</option>
                            <option value={30}>{t('rutaPace30')}</option>
                            <option value={45}>{t('rutaPace45')}</option>
                            <option value={60}>{t('rutaPace60')}</option>
                          </select>

                          {/* Píldoras de minutos */}
                          <div className="grid grid-cols-4 gap-1.5">
                            {[15, 30, 45, 60].map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => handleSavePlan(m, targetGoalLevel)}
                                className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${dailyMinutes === m
                                  ? 'bg-[#0072CE] text-white shadow-2xs'
                                  : 'bg-white hover:bg-[#EFEFEF] text-[#111111] border border-[#E0E0E0]'
                                  }`}
                              >
                                {m} {t('rutaMinUnit')}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#5F5F5F] mb-1">
                            {t('rutaTargetGoalLevel')}
                          </label>
                          <select
                            value={targetGoalLevel}
                            onChange={(e) => handleSavePlan(dailyMinutes, e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E0E0E0] text-xs font-semibold text-[#111111] focus:outline-none focus:border-[#0072CE] cursor-pointer"
                          >
                            <option value="A1">{t('rutaLevelOptionA1')}</option>
                            <option value="A2">{t('rutaLevelOptionA2')}</option>
                            <option value="B1">{t('rutaLevelOptionB1')}</option>
                            <option value="B2">{t('rutaLevelOptionB2')}</option>
                            <option value="C1">{t('rutaLevelOptionC1')}</option>
                            <option value="IT">{t('rutaLevelOptionIT')}</option>
                          </select>
                        </div>

                        {/* Estimación calculada */}
                        <div className="p-3 rounded-xl bg-white border border-[#E0E0E0] flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Clock size={14} className="text-[#0072CE]" />
                            <span className="text-[#5F5F5F]">{t('rutaEstimatedCalc')}</span>
                          </div>
                          <strong className="text-[#111111] font-bold">
                            {t('rutaSteadyWeeks').replace('{weeks}', routeStats.estimatedWeeks)}
                          </strong>
                        </div>

                        <button
                          type="button"
                          onClick={() => setShowPlanner(false)}
                          className="w-full py-2.5 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-bold shadow-sm transition-all cursor-pointer active:scale-98"
                        >
                          {t('rutaSyncGoalClose')}
                        </button>
                      </div>

                      {/* ACCIONES DIRECTAS (Exactas a captura 2) */}
                      <div className="space-y-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F5F5F] px-1 block">
                          {t('rutaDirectActions')}
                        </span>

                        <button
                          type="button"
                          onClick={() => {
                            setShowPlanner(false);
                            navigate('/practica');
                          }}
                          className="w-full p-3.5 rounded-2xl bg-white hover:bg-[#F9F9F9] border border-[#EFEFEF] flex items-center justify-between text-left transition-all group cursor-pointer"
                        >
                          <div>
                            <h5 className="text-sm font-bold text-[#111111] group-hover:text-[#0072CE] transition-colors">
                              {t('rutaActionDropsTitle')}
                            </h5>
                            <p className="text-xs text-[#5F5F5F] mt-0.5">
                              {t('rutaActionDropsDesc')}
                            </p>
                          </div>
                          <ArrowUpRight size={17} className="text-[#0072CE] shrink-0" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowPlanner(false);
                            navigate('/traductor');
                          }}
                          className="w-full p-3.5 rounded-2xl bg-white hover:bg-[#F9F9F9] border border-[#EFEFEF] flex items-center justify-between text-left transition-all group cursor-pointer"
                        >
                          <div>
                            <h5 className="text-sm font-bold text-[#111111] group-hover:text-[#0072CE] transition-colors">
                              {t('rutaActionTranslatorTitle')}
                            </h5>
                            <p className="text-xs text-[#5F5F5F] mt-0.5">
                              {t('rutaActionTranslatorDesc')}
                            </p>
                          </div>
                          <ArrowUpRight size={17} className="text-[#0072CE] shrink-0" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setShowPlanner(false);
                            navigate('/ruta');
                          }}
                          className="w-full p-3.5 rounded-2xl bg-white hover:bg-[#F9F9F9] border border-[#EFEFEF] flex items-center justify-between text-left transition-all group cursor-pointer"
                        >
                          <div>
                            <h5 className="text-sm font-bold text-[#111111] group-hover:text-[#0072CE] transition-colors">
                              {t('rutaActionResumeTitle')}
                            </h5>
                            <p className="text-xs text-[#5F5F5F] mt-0.5">
                              {t('rutaActionResumeDesc')}
                            </p>
                          </div>
                          <ArrowUpRight size={17} className="text-[#0072CE] shrink-0" />
                        </button>
                      </div>
                    </div>
                  )}

                </div>

                {/* Pie del Cajón con Botón Restablecer */}
                <div className="p-3.5 px-5 border-t border-[#EFEFEF] bg-white flex items-center justify-between gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFilter('ALL');
                      setSearchQuery('');
                      setStatusFilter('ALL');
                    }}
                    className="text-xs font-bold text-[#5F5F5F] hover:text-[#111111] transition-colors cursor-pointer"
                  >
                    {t('rutaResetAll')}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowPlanner(false)}
                    className="px-5 py-2 rounded-full bg-[#111111] hover:bg-black text-white text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-98"
                  >
                    {t('rutaCloseCount').replace('{count}', filteredModules.length)}
                  </button>
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* ─────────────────────────────────────────────────────────────
          4A. VISTA 1: TARJETAS DE EXPLORACIÓN CURRICULAR (CARRUSEL VERTICAL CON FLECHAS)
          ───────────────────────────────────────────────────────────── */}
      {viewMode === 'grid' && (
        <div id="modulos-ruta-grid" className="space-y-4 scroll-mt-28">
          {/* Header de navegación con flechas y contador de módulos */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0072CE] border border-blue-100 flex items-center justify-center font-bold">
                <LayoutGrid size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800 leading-tight">
                  {t('rutaCarouselExploreTitle').replace('{count}', filteredModules.length)}
                </h4>
                <p className="text-xs text-slate-500">
                  {t('rutaCarouselExploreHint')}
                </p>
              </div>
            </div>

            {/* Controles de flechas izquierda / derecha */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => handleScrollCards('left')}
                disabled={!canScrollLeft}
                className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${canScrollLeft
                    ? 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 hover:scale-105 active:scale-95 shadow-2xs'
                    : 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed opacity-50'
                  }`}
                title={t('rutaPrevModules')}
                aria-label={t('rutaPrevModules')}
              >
                <ChevronLeft size={18} strokeWidth={2.5} />
              </button>

              <span className="font-mono text-xs font-bold text-slate-600 px-3 py-1 bg-slate-100 rounded-lg">
                1 – {filteredModules.length}
              </span>

              <button
                type="button"
                onClick={() => handleScrollCards('right')}
                disabled={!canScrollRight}
                className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${canScrollRight
                    ? 'bg-[#0072CE] hover:bg-[#005bb5] text-white border-[#0072CE] hover:scale-105 active:scale-95 shadow-md shadow-[#0072CE]/20'
                    : 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed opacity-50'
                  }`}
                title={t('rutaNextModules')}
                aria-label={t('rutaNextModules')}
              >
                <ChevronRight size={18} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* Carrusel deslizable con snap horizontal y flechas flotantes */}
          <div className="relative group/carousel">
            {/* Flecha flotante izquierda */}
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => handleScrollCards('left')}
                className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#002244] border border-slate-200 shadow-xl items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md"
                title={t('rutaPrevModules')}
                aria-label={t('rutaPrevModules')}
              >
                <ChevronLeft size={22} strokeWidth={2.5} />
              </button>
            )}

            {/* Contenedor del carrusel con scroll horizontal suave (sin barra de desplazamiento visible) */}
            <div
              ref={cardsScrollRef}
              onScroll={checkCardsScroll}
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}
              className="flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth no-scrollbar [&::-webkit-scrollbar]:hidden [&::-webkit-scrollbar]:w-0 [&::-webkit-scrollbar]:h-0"
            >
              {filteredModules.map((mod, idx) => {
                const lessons = mod.lessons || [];
                const completedCount = lessons.filter((l) => completedLessons.includes(l.id)).length;
                const isApproved = isModuleApproved(mod.id);
                const percent = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;
                const remaining = Math.max(0, lessons.length - completedCount);
                const isCompleted = isApproved || (lessons.length > 0 && completedCount === lessons.length);
                const moduleIdStr = `modulo-ruta-${mod.id || idx}`;
                const saved = isModuleSaved(moduleIdStr);
                const coverImage = getModuleCover(mod, idx);
                const locMod = getLocalizedModuleInfo(mod, currentLang, t);

                return (
                  <motion.div
                    key={mod.id || idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.02 }}
                    onClick={() => {
                      setSelectedModuleForDetails(mod);
                      setDetailActiveTab('syllabus');
                    }}
                    className="group/card relative w-[310px] sm:w-[350px] md:w-[380px] h-[410px] sm:h-[440px] shrink-0 snap-start rounded-[28px] overflow-hidden cursor-pointer shadow-xs hover:shadow-xl border border-slate-200/80 transition-all duration-300 flex flex-col justify-between text-left select-none"
                  >
                    {/* Imagen de Portada Full-Bleed con Zoom Suave en Hover */}
                    <img
                      src={coverImage}
                      alt={locMod.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
                      loading="lazy"
                    />

                    {/* Capa Oscura Editorial para Legibilidad */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/40 group-hover/card:via-black/70 transition-colors duration-300" />

                    {/* Encabezado Superior: Badges y Acciones Rápidas */}
                    <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-3 py-1 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-bold transition-colors">
                          {t('rutaLevelBadge').replace('{level}', mod.nivel || 'A1')}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-slate-200 text-[11px] font-semibold">
                          {t('rutaTopicsCount').replace('{count}', lessons.length).replace('{word}', lessons.length === 1 ? t('rutaTopicSingular') : t('rutaTopicPlural'))}
                        </span>
                        {isCompleted && (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/90 text-white text-[11px] font-extrabold flex items-center gap-1 shadow-xs">
                            <Check size={11} strokeWidth={3} /> {t('rutaApprovedBadge')}
                          </span>
                        )}
                      </div>

                      {/* Botón de Guardar Módulo */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSaveModule({
                            id: moduleIdStr,
                            title: locMod.name,
                            subtitle: locMod.desc || `Módulo ${idx + 1} · Nivel ${mod.nivel}`,
                            estonianAudio: mod.nombre,
                            level: mod.nivel || 'A1',
                            path: '/ruta'
                          });
                        }}
                        className={`p-2 rounded-full backdrop-blur-md transition-all active:scale-95 cursor-pointer shadow-md ${saved
                          ? 'bg-white text-[#111111]'
                          : 'bg-black/40 hover:bg-white hover:text-[#111111] text-white'
                          }`}
                        title={t('rutaSaveModuleTitle')}
                      >
                        <Bookmark size={14} className={saved ? 'fill-current' : ''} />
                      </button>
                    </div>

                    {/* Contenido Inferior: Subtítulo, Título Potente y Detonador del Plan */}
                    <div className="relative z-10 p-5 sm:p-6 space-y-3">
                      <div className="space-y-1">
                        <span className="text-[11px] uppercase tracking-wider text-sky-300 font-bold block">
                          {t('rutaModuleSubtitle').replace('{num}', idx + 1)}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-black text-white leading-tight drop-shadow-xs group-hover/card:text-sky-200 transition-colors line-clamp-2">
                          {locMod.name}
                        </h3>
                      </div>

                      {locMod.desc && (
                        <p className="text-xs text-slate-200/90 line-clamp-2 leading-relaxed">
                          {locMod.desc}
                        </p>
                      )}

                      {/* Barra de Progreso y Detalle (Progreso realizado + lo que falta) */}
                      <div className="pt-2.5 space-y-2 border-t border-white/15">
                        <div className="flex items-center justify-between text-xs text-white/90">
                          <span className="font-semibold text-[11px] text-slate-300">
                            {t('rutaTopicsProgressDone').replace('{done}', completedCount).replace('{total}', lessons.length)}
                          </span>
                          <span className="font-bold text-[11px] text-sky-300">
                            {percent}%
                          </span>
                        </div>

                        {/* Barra visual de progreso */}
                        <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${isCompleted ? 'bg-emerald-400' : 'bg-[#0072CE]'
                              }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>

                        {/* Fila con lo que falta y botón "Ver plan de estudio" */}
                        <div className="pt-1 flex items-center justify-between gap-2">
                          <div className="text-[11px]">
                            {isCompleted ? (
                              <span className="text-emerald-300 font-bold flex items-center gap-1">
                                <Check size={12} strokeWidth={3} /> {t('rutaAllTopicsCompleted')}
                              </span>
                            ) : (
                              <span className="text-slate-300 font-medium">
                                {t('rutaRemainingTopics')
                                  .replace('{count}', remaining)
                                  .replace('{word}', remaining === 1 ? t('rutaTopicSingular') : t('rutaTopicPlural'))}
                              </span>
                            )}
                          </div>

                          <div className="px-3 py-1.5 rounded-full bg-white text-[#111111] group-hover/card:bg-[#0072CE] group-hover/card:text-white text-xs font-black shadow-md transition-all flex items-center gap-1.5 shrink-0">
                            <span>{t('rutaViewStudyPlan')}</span>
                            <ArrowRight size={13} className="transition-transform group-hover/card:translate-x-0.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Flecha flotante derecha */}
            {canScrollRight && (
              <button
                type="button"
                onClick={() => handleScrollCards('right')}
                className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0072CE] hover:bg-[#005bb5] text-white border border-[#0072CE] shadow-xl items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md shadow-[#0072CE]/30"
                title={t('rutaNextModules')}
                aria-label={t('rutaNextModules')}
              >
                <ChevronRight size={22} strokeWidth={2.5} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          4B. VISTA 2: TEMARIO SECUENCIAL PASO A PASO (SYLLABUS COMPLETO)
          ───────────────────────────────────────────────────────────── */}
      {viewMode === 'syllabus' && (
        <div className="space-y-4">
          {filteredModules.map((mod, idx) => {
            const lessons = mod.lessons || [];
            const doneCount = lessons.filter((l) => completedLessons.includes(l.id)).length;
            const pct = lessons.length > 0 ? Math.round((doneCount / lessons.length) * 100) : 0;
            const locMod = getLocalizedModuleInfo(mod, currentLang, t);

            return (
              <div
                key={mod.id || idx}
                className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#002244] text-white font-mono text-[10px] font-bold uppercase">
                        {t('rutaLevelBadge').replace('{level}', mod.nivel || 'A1')} · {t('rutaModuleSubtitle').replace('{num}', idx + 1)}
                      </span>
                      <span className="text-xs font-mono text-slate-500">
                        {t('rutaLessonsCompletedCount').replace('{done}', doneCount).replace('{total}', lessons.length)} ({pct}%)
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-[#002244]">{locMod.name}</h3>
                    <p className="text-xs text-slate-500">{locMod.desc}</p>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <button
                      type="button"
                      onClick={() => navigate(`/examen/${mod.id}`)}
                      className="px-4 py-2 rounded-full bg-[#E3F5F7] hover:bg-[#CCE7EB] text-[#002244] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <FileCheck2 size={14} className="text-[#0072CE]" />
                      <span>{t('rutaModuleExamBtn')}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {lessons.map((lesson, lIdx) => {
                    const isDone = completedLessons.includes(lesson.id);
                    return (
                      <div
                        key={lesson.id || lIdx}
                        onClick={() => navigate(`/leccion/${lesson.id}`)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 group ${isDone
                          ? 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-400'
                          : 'bg-slate-50/70 border-slate-200/80 hover:border-[#0072CE] hover:bg-white'
                          }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-full font-mono text-xs font-bold flex items-center justify-center shrink-0 ${isDone ? 'bg-emerald-600 text-white' : 'bg-[#002244] text-white'
                              }`}
                          >
                            {isDone ? '✓' : lIdx + 1}
                          </span>
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-[#002244] group-hover:text-[#0072CE] truncate">
                              {lesson.title}
                            </h4>
                            <span className="text-[10.5px] text-slate-400 font-mono block truncate">
                              {lesson.description || 'Teoría, audio nativo y práctica'}
                            </span>
                          </div>
                        </div>
                        <ArrowRight size={14} className="text-slate-400 group-hover:text-[#0072CE] shrink-0" />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          4C. GUÍA OFICIAL DE CERTIFICACIÓN DE ESTONIA (ESTÁNDAR HARNO - SIEMPRE VISIBLE)
          Inspirada en el diseño editorial de lista con indicador de nivel, fotografía y detalles
          ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-8 text-left mt-8">
        {/* Cabecera Editorial Limpia */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
              {currentLang === 'en' ? 'STATE STANDARD • HARIDUS- JA NOORTEAAMET' : currentLang === 'et' ? 'RIIKLIK STANDARD • HARIDUS- JA NOORTEAAMET' : 'ESTÁNDAR ESTATAL • HARIDUS- JA NOORTEAAMET'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {currentLang === 'en' ? 'Official Estonian Language Exams (Tasemeeksamid)' : currentLang === 'et' ? 'Ametlikud eesti keele tasemeeksamid' : 'Exámenes Oficiales de Idioma Estonio (Tasemeeksamid)'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-3xl">
              {currentLang === 'en'
                ? <>Keeleleek curriculum is aligned with the official competencies required by the Republic of Estonia for residency, citizenship, higher education, and tech employment.</>
                : currentLang === 'et'
                  ? <>Keeleleeki õppekava vastab Eesti Vabariigi ametlikele keelenõuetele elamisloa, kodakondsuse, kõrghariduse ja IT-töö jaoks.</>
                  : <>El currículo de <strong>Keeleleek</strong> está alineado con las competencias oficiales exigidas por la República de Estonia para residencia temporal, ciudadanía, educación superior y empleo en el sector tecnológico.</>}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <span className="text-xs font-mono font-bold text-slate-400 block">
              {harnoLevels.length} {currentLang === 'en' ? 'Official Levels' : currentLang === 'et' ? 'Ametlikku taset' : 'Niveles Oficiales'}
            </span>
          </div>
        </div>

        {/* Lista de Certificaciones en Filas Editoriales (Estilo Eventos / Fichas Nórdicas) */}
        <div className="divide-y divide-slate-200">
          {harnoLevels.map((info, idx) => {
            const coverImg = HARNO_LEVEL_IMAGES[info.level] || MODULE_COVERS[idx % MODULE_COVERS.length];
            const levelLabel = info.level === 'PROG' ? 'IT' : info.level;
            const harnoLevelTitle = t(`harno_title_${info.level}`) !== `harno_title_${info.level}` ? t(`harno_title_${info.level}`) : info.title;
            const harnoLevelPurpose = t(`harno_purpose_${info.level}`) !== `harno_purpose_${info.level}` ? t(`harno_purpose_${info.level}`) : info.purpose;

            return (
              <div
                key={info.level}
                className="py-8 first:pt-2 last:pb-2 flex flex-col md:flex-row items-start gap-6 lg:gap-8 group"
              >
                {/* Columna 1: Indicador de Nivel / Código (Izquierda) */}
                <div className="w-16 sm:w-20 shrink-0 text-left pt-1">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                    {t('harnoLevelLabel')}
                  </span>
                  <div className="w-5 h-[1.5px] bg-slate-300 my-1.5" />
                  <span className="text-3xl font-extrabold text-slate-900 tracking-tight block">
                    {levelLabel}
                  </span>
                </div>

                {/* Columna 2: Portada Fotográfica */}
                <div className="w-full md:w-64 lg:w-72 h-44 shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs relative bg-slate-100">
                  <img
                    src={coverImg}
                    alt={harnoLevelTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Columna 3: Información, Competencias y Acción (Derecha) */}
                <div className="flex-1 space-y-3 min-w-0">
                  <div>
                    <h3
                      onClick={() => {
                        setSelectedHarnoLevel(info);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-lg sm:text-xl font-bold text-slate-900 leading-snug hover:text-[#0072CE] transition-colors cursor-pointer inline-flex items-center gap-2 group/title"
                      title={t('harnoOverviewTooltip')}
                    >
                      <span>{harnoLevelTitle}</span>
                      <ArrowUpRight size={17} className="text-slate-400 group-hover/title:text-[#0072CE] group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 mt-1">
                      {info.estName} · HARNO (Haridus- ja Noorteamet)
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {harnoLevelPurpose}
                  </p>

                  {/* Estructura de Evaluación */}
                  <div className="text-xs text-slate-600 pt-0.5">
                    <span className="font-semibold text-slate-800">{t('harnoEvalStructure')} </span>
                    <span>{info.examInfo}</span>
                  </div>

                  {/* Competencias Clave */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-400 block">
                      {t('harnoSkillsEvaluated')}
                    </span>
                    <div className="grid grid-cols-1 gap-1.5">
                      {info.skills.map((sk, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2 text-xs text-slate-600">
                          <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                          <span>{sk}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Enlace de Acción Directa y Sitios Relacionados */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    {info.level === 'PROG' ? (
                      <button
                        type="button"
                        onClick={() => navigate('/it-estonio')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#111111] hover:bg-[#0072CE] text-white text-xs font-bold transition-all shadow-xs cursor-pointer group/btn"
                      >
                        <span>{t('harnoGoToIt')}</span>
                        <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleNavigateToLevelModules(info.level)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#0072CE] transition-all cursor-pointer group/btn"
                      >
                        <span>{t('harnoViewLevelModules').replace('{level}', info.level)}</span>
                        <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    )}

                    {/* Botón con sitio o sección especializada relacionada */}
                    {getRelatedSectionForLevel(info.level)}

                    {/* Botón para abrir el apartado con toda la información */}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedHarnoLevel(info);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-[#0072CE] hover:underline transition-colors cursor-pointer"
                      title={t('harnoOverviewTooltip')}
                    >
                      <BookOpen size={12} />
                      <span>{t('harnoOverviewBtn')}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RutaView;
