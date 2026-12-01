import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useLanguageStore, useTranslation } from '../../stores/useLanguageStore';
import { useSavedVocabularyQuery, useSaveVocabularyMutation } from '../../queries/useLessonQueries';
import { useUIStore } from '../../stores/useUIStore';
import { FlagIcon } from '../ui/FlagIcon';
import { ESTONIAN_CASES } from '../../data/grammarData';
import { dictionary } from '../../data/dictionary';
import {
  LogOut,
  User,
  Search,
  Bell,
  ChevronDown,
  Settings,
  Check,
  CheckCircle2,
  BookOpen,
  X,
  Bookmark,
  ArrowUpRight,
  Compass,
  Layers,
  Code,
  Shield,
  Plus,
  LayoutGrid,
  Volume2,
  Sparkles,
  Coffee,
  Terminal,
  Award,
  FileText,
  ArrowLeftRight,
  Copy,
  CheckCheck,
  Flame,
  Clock,
  Trash2,
  Inbox
} from 'lucide-react';

const SEARCHABLE_SECTIONS = [
  { id: 'sec-casos', category: 'casos', title: 'Los 14 Casos del Estonio', sub: 'Morfología, terminaciones y sufijos (-s, -st, -le, etc.)', path: '/gramatica', badge: '14 Casos', icon: BookOpen },
  { id: 'sec-ruta', category: 'secciones', title: 'Mi Ruta de Aprendizaje', sub: 'Plan de estudios A1–C1 y simulacros HARNO', path: '/ruta', badge: 'Plan Oficial', icon: Compass },
  { id: 'sec-vocab', category: 'vocab', title: 'Vocabulario Sonoro SRS', sub: 'Repaso espaciado de palabras y tarjetas de memoria', path: '/vocabulario', badge: 'Mazo SRS', icon: Layers },
  { id: 'sec-situaciones', category: 'secciones', title: 'Cafeterías y Diálogos en Telliskivi', sub: 'Situaciones de la vida real en Tallin A1–A2', path: '/situaciones', badge: 'Diálogos', icon: Coffee },
  { id: 'sec-it', category: 'secciones', title: 'Jerga IT & Startups', sub: 'Standups, código y empresas en Estonia B1', path: '/it-estonio', badge: 'Tech B1', icon: Terminal },
  { id: 'sec-cuaderno', category: 'secciones', title: 'Cuaderno Töövihik', sub: 'Lectura bilingüe guiada con ejercicios prácticos', path: '/cuaderno', badge: 'Lecturas', icon: FileText },
  { id: 'sec-drops', category: 'secciones', title: 'Práctica Rápida Visual Drops', sub: 'Práctica interactiva de 5 minutos por sílabas', path: '/practica', badge: 'Práctica', icon: Layers },
  { id: 'sec-traductor', category: 'secciones', title: 'Traductor Morfológico', sub: 'Análisis de oraciones y vocabulario estonio', path: '/traductor', badge: 'Traductor', icon: ArrowLeftRight },
];

const ESSENTIAL_ESTONIAN_WORDS = [
  { word: 'tere', translation: 'hola / buenos días', type: 'saludo', level: 'A1' },
  { word: 'tere hommikust', translation: 'buenos días (mañana)', type: 'saludo', level: 'A1' },
  { word: 'tere päevast', translation: 'buenas tardes', type: 'saludo', level: 'A1' },
  { word: 'tere õhtust', translation: 'buenas noches / tardes', type: 'saludo', level: 'A1' },
  { word: 'head aega', translation: 'adiós / hasta luego', type: 'despedida', level: 'A1' },
  { word: 'nägemist', translation: 'hasta la vista / nos vemos', type: 'despedida', level: 'A1' },
  { word: 'aitäh', translation: 'gracias', type: 'cortesía', level: 'A1' },
  { word: 'palun', translation: 'por favor / de nada', type: 'cortesía', level: 'A1' },
  { word: 'tere tulemast', translation: 'bienvenido / bienvenida', type: 'saludo', level: 'A1' },
  { word: 'olema', translation: 'ser / estar (verbo esencial)', type: 'verbo', level: 'A1' },
  { word: 'minu nimi on', translation: 'mi nombre es', type: 'frase', level: 'A1' },
  { word: 'kuidas läheb', translation: '¿cómo te va? / ¿qué tal?', type: 'frase', level: 'A1' },
  { word: 'hästi', translation: 'bien / correctamente', type: 'adverbio', level: 'A1' },
  { word: 'vabandust', translation: 'disculpe / perdón', type: 'cortesía', level: 'A1' },
  { word: 'jah', translation: 'sí', type: 'afirmación', level: 'A1' },
  { word: 'ei', translation: 'no', type: 'negación', level: 'A1' },
  { word: 'kodu', translation: 'hogar / casa', type: 'sustantivo', level: 'A1' },
  { word: 'töö', translation: 'trabajo', type: 'sustantivo', level: 'A1' },
  { word: 'rääkima', translation: 'hablar', type: 'verbo', level: 'A1' },
  { word: 'õppima', translation: 'estudiar / aprender', type: 'verbo', level: 'A1' },
  { word: 'elama', translation: 'vivir / residir', type: 'verbo', level: 'A1' },
  { word: 'sööma', translation: 'comer', type: 'verbo', level: 'A1' },
  { word: 'jooma', translation: 'beber', type: 'verbo', level: 'A1' },
  { word: 'üks', translation: 'uno (1)', type: 'número', level: 'A1' },
  { word: 'kaks', translation: 'dos (2)', type: 'número', level: 'A1' },
  { word: 'kolm', translation: 'tres (3)', type: 'número', level: 'A1' },
  { word: 'neli', translation: 'cuatro (4)', type: 'número', level: 'A1' },
  { word: 'viis', translation: 'cinco (5)', type: 'número', level: 'A1' },
  { word: 'kuus', translation: 'seis (6)', type: 'número', level: 'A1' },
  { word: 'seitse', translation: 'siete (7)', type: 'número', level: 'A1' },
  { word: 'kaheksa', translation: 'ocho (8)', type: 'número', level: 'A1' },
  { word: 'üheksa', translation: 'nueve (9)', type: 'número', level: 'A1' },
  { word: 'kümme', translation: 'diez (10)', type: 'número', level: 'A1' },
  { word: 'kohv', translation: 'café', type: 'sustantivo', level: 'A1' },
  { word: 'tee', translation: 'té / camino', type: 'sustantivo', level: 'A1' },
  { word: 'vesi', translation: 'agua', type: 'sustantivo', level: 'A1' },
  { word: 'leib', translation: 'pan de centeno estonio', type: 'sustantivo', level: 'A1' },
];

const STUDY_BOARDS = [
  { id: 'fundamentos', title: 'A1 Fundamentos', sub: 'Alfabeto, números y saludos', path: '/ruta', icon: Compass, color: 'bg-[#0072CE] text-white', badge: 'A1' },
  { id: 'casos', title: 'Los 14 Casos', sub: 'Morfología y terminaciones', path: '/gramatica', icon: BookOpen, color: 'bg-[#111111] text-white', badge: 'A1–C1' },
  { id: 'vocabulario', title: 'Vocabulario Sonoro', sub: 'Repaso espaciado SRS', path: '/vocabulario', icon: Layers, color: 'bg-[#EBF5FB] text-[#0072CE]', badge: 'SRS' },
  { id: 'dialogos', title: 'Diálogos en Tallin', sub: 'Cafeterías y situaciones reales', path: '/situaciones', icon: Shield, color: 'bg-[#FDFBF7] text-slate-900 border border-slate-200', badge: 'A2' },
  { id: 'it', title: 'IT & Startups', sub: 'Standups, código y startups estonias', path: '/it-estonio', icon: Code, color: 'bg-[#111111] text-white', badge: 'B1' },
  { id: 'cuaderno', title: 'Cuaderno Töövihik', sub: 'Lectura bilingüe guiada', path: '/cuaderno', icon: BookOpen, color: 'bg-[#F5F2EB] text-[#111111]', badge: 'A1–B2' },
];

const renderNotifIcon = (type) => {
  switch (type) {
    case 'srs':
      return <Clock size={15} className="text-[#0072CE]" />;
    case 'achievement':
      return <Flame size={15} className="text-amber-500" />;
    case 'lesson':
      return <BookOpen size={15} className="text-emerald-600" />;
    case 'system':
    default:
      return <Sparkles size={15} className="text-indigo-600" />;
  }
};

const renderNotifBadgeColor = (type) => {
  switch (type) {
    case 'srs':
      return 'bg-blue-50 border-blue-100 text-[#0072CE]';
    case 'achievement':
      return 'bg-amber-50 border-amber-100 text-amber-700';
    case 'lesson':
      return 'bg-emerald-50 border-emerald-100 text-emerald-700';
    case 'system':
    default:
      return 'bg-indigo-50 border-indigo-100 text-indigo-700';
  }
};

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile, user, logout } = useAuth();
  const { currentLang, setLanguage, t } = useTranslation();
  const { data: savedVocab = [] } = useSavedVocabularyQuery(user?.id);
  const saveVocabMutation = useSaveVocabularyMutation();
  const { showToast, toastMessage } = useUIStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState([
    'Seesütlev (-s)',
    'Tere tulemast',
    'Verbo olema',
    'Números en estonio'
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  // Control de panel Pinterest unificado y sus pestañas
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [pinterestPanelTab, setPinterestPanelTab] = useState('nuevoPin'); // 'nuevoPin' | 'tableros' | 'guardados'
  const [destinationBoard, setDestinationBoard] = useState('Vocabulario Esencial');

  // Form para crear palabra o pin rápido
  const [newEstonianWord, setNewEstonianWord] = useState('');
  const [newSpanishWord, setNewSpanishWord] = useState('');
  const [newCategoryWord, setNewCategoryWord] = useState('Vocabulario A1');

  // Guardados locales para reflejo instantáneo
  const [localSavedPins, setLocalSavedPins] = useState(() => {
    try {
      const raw = localStorage.getItem('keeleleek_custom_pins');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Lista combinada de vocabulario guardado (local + Supabase)
  const combinedSavedList = useMemo(() => {
    const list = [...localSavedPins, ...(Array.isArray(savedVocab) ? savedVocab : [])];
    const map = new Map();
    list.forEach((item) => {
      if (item?.palabra && !map.has(item.palabra)) {
        map.set(item.palabra, item);
      }
    });
    return Array.from(map.values());
  }, [localSavedPins, savedVocab]);

  const savedCount = combinedSavedList.length > 0 ? combinedSavedList.length : 3;

  // --- MOTOR DE NOTIFICACIONES REALES (100% dinámico según progreso y mazo del usuario) ---
  const [readNotifIds, setReadNotifIds] = useState(() => {
    try {
      const raw = localStorage.getItem('keeleleek_read_notifs');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [dismissedNotifIds, setDismissedNotifIds] = useState(() => {
    try {
      const raw = localStorage.getItem('keeleleek_dismissed_notifs');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [notifFilter, setNotifFilter] = useState('todas'); // 'todas' | 'no_leidas' | 'srs'

  const allRealNotifications = useMemo(() => {
    const items = [];

    // 1. Mazo SRS con tarjetas reales
    if (combinedSavedList.length > 0) {
      items.push({
        id: 'real-srs-deck',
        type: 'srs',
        tag: 'SRS',
        time: currentLang === 'en' ? 'Active' : currentLang === 'et' ? 'Aktiivne' : 'Activo',
        title: currentLang === 'en'
          ? `${combinedSavedList.length} ${combinedSavedList.length === 1 ? 'saved word' : 'saved words'}`
          : currentLang === 'et'
          ? `${combinedSavedList.length} salvestatud sõna`
          : `${combinedSavedList.length} ${combinedSavedList.length === 1 ? 'palabra guardada' : 'palabras guardadas'}`,
        description: currentLang === 'en'
          ? `You have ${combinedSavedList.length} active cards in your spaced repetition deck.`
          : currentLang === 'et'
          ? `Sinu kordamispakis on ${combinedSavedList.length} aktiivset mälukaarti.`
          : `Tienes ${combinedSavedList.length} ${combinedSavedList.length === 1 ? 'tarjeta activa' : 'tarjetas activas'} en tu mazo de repaso espaciado.`,
        actionText: currentLang === 'en' ? 'Practice now' : currentLang === 'et' ? 'Harjuta kohe' : 'Practicar ahora',
        actionPath: '/vocabulario'
      });
    }

    // 2. Última palabra agregada a tarjetas
    if (combinedSavedList.length > 0 && combinedSavedList[0]) {
      const last = combinedSavedList[0];
      items.push({
        id: `real-card-${last.palabra || 'item'}`,
        type: 'lesson',
        tag: currentLang === 'en' ? 'VOCABULARY' : currentLang === 'et' ? 'SÕNAVARA' : 'VOCABULARIO',
        time: currentLang === 'en' ? 'Recent' : currentLang === 'et' ? 'Hiljutine' : 'Reciente',
        title: `"${last.palabra}"`,
        description: last.traduccion
          ? (currentLang === 'en' ? `Meaning: ${last.traduccion}. Ready to practice.` : currentLang === 'et' ? `Tähendus: ${last.traduccion}. Valmis õppimiseks.` : `Significado: ${last.traduccion}. Lista para memorizar.`)
          : (currentLang === 'en' ? 'Saved in your study deck.' : currentLang === 'et' ? 'Salvestatud sinu õpipakki.' : 'Guardada en tu mazo de estudio.'),
        actionText: currentLang === 'en' ? 'View saved' : currentLang === 'et' ? 'Vaata salvestatuid' : 'Ver en guardados',
        actionTab: 'guardados'
      });
    }

    // 3. Racha de estudio real desde Supabase
    if (profile?.racha_dias && profile.racha_dias > 0) {
      items.push({
        id: 'real-streak',
        type: 'achievement',
        tag: currentLang === 'en' ? 'STREAK' : currentLang === 'et' ? 'RÜTM' : 'RACHA',
        time: currentLang === 'en' ? 'Today' : currentLang === 'et' ? 'Täna' : 'Hoy',
        title: currentLang === 'en'
          ? `${profile.racha_dias} day streak!`
          : currentLang === 'et'
          ? `${profile.racha_dias}-päevane õppehooaeg!`
          : `¡${profile.racha_dias} ${profile.racha_dias === 1 ? 'día de racha' : 'días seguidos'}!`,
        description: currentLang === 'en'
          ? 'Keep practicing today to maintain your Estonian study streak.'
          : currentLang === 'et'
          ? 'Jätka täna harjutamist, et säilitada oma igapäevane rütm.'
          : 'Continúa practicando hoy para mantener tu constancia en estonio.',
        actionText: currentLang === 'en' ? 'View progress' : currentLang === 'et' ? 'Vaata arengut' : 'Ver progreso',
        actionPath: '/dashboard'
      });
    }

    // 4. Cuenta y sesión real
    if (user?.email) {
      items.push({
        id: 'real-account',
        type: 'system',
        tag: currentLang === 'en' ? 'ACCOUNT' : currentLang === 'et' ? 'KONTO' : 'CUENTA',
        time: currentLang === 'en' ? 'Online' : currentLang === 'et' ? 'Võrgus' : 'En línea',
        title: profile?.nombre ? `${profile.nombre}` : (currentLang === 'en' ? 'Active session' : currentLang === 'et' ? 'Aktiivne seanss' : 'Sesión activa'),
        description: currentLang === 'en'
          ? `Logged in as ${user.email}. Progress synced with cloud.`
          : currentLang === 'et'
          ? `Sisse logitud: ${user.email}. Edenemine pilvega sünkroonitud.`
          : `Conectado como ${user.email}. Tu progreso se sincroniza con la nube.`,
        actionText: currentLang === 'en' ? 'My Profile' : currentLang === 'et' ? 'Minu profiil' : 'Mi Perfil',
        actionPath: '/perfil'
      });
    }

    // 5. Estado de bienvenida si no hay tarjetas
    if (items.length === 0) {
      items.push({
        id: 'real-welcome',
        type: 'system',
        tag: currentLang === 'en' ? 'START' : currentLang === 'et' ? 'ALGUS' : 'INICIO',
        time: 'Keeleleek',
        title: currentLang === 'en' ? 'Welcome to Keeleleek!' : currentLang === 'et' ? 'Tere tulemast Keeleleeki!' : '¡Bienvenido a Keeleleek!',
        description: currentLang === 'en'
          ? 'Explore the study path or translator to add your first words to the SRS deck.'
          : currentLang === 'et'
          ? 'Uuri õpiteed või tõlkijat, et lisada oma esimesed sõnad SRS pakki.'
          : 'Usa el traductor o explora la ruta para agregar tus primeras palabras al mazo SRS.',
        actionText: currentLang === 'en' ? 'Explore route' : currentLang === 'et' ? 'Uuri õpiteed' : 'Explorar ruta',
        actionPath: '/ruta'
      });
    }

    return items;
  }, [combinedSavedList, profile, user, currentLang]);

  const activeNotifications = useMemo(() => {
    return allRealNotifications
      .filter((n) => !dismissedNotifIds.includes(n.id))
      .map((n) => ({
        ...n,
        read: readNotifIds.includes(n.id)
      }));
  }, [allRealNotifications, dismissedNotifIds, readNotifIds]);

  const unreadCount = useMemo(() => {
    return activeNotifications.filter((n) => !n.read).length;
  }, [activeNotifications]);

  const filteredNotifications = useMemo(() => {
    if (notifFilter === 'no_leidas') return activeNotifications.filter((n) => !n.read);
    if (notifFilter === 'srs') return activeNotifications.filter((n) => n.type === 'srs');
    return activeNotifications;
  }, [activeNotifications, notifFilter]);

  const handleMarkAllAsRead = () => {
    const allIds = Array.from(new Set([...readNotifIds, ...activeNotifications.map((n) => n.id)]));
    setReadNotifIds(allIds);
    try {
      localStorage.setItem('keeleleek_read_notifs', JSON.stringify(allIds));
    } catch {
      // silent
    }
    showToast?.('Todas las notificaciones marcadas como leídas');
  };

  const handleMarkAsRead = (id) => {
    if (readNotifIds.includes(id)) return;
    const updated = [...readNotifIds, id];
    setReadNotifIds(updated);
    try {
      localStorage.setItem('keeleleek_read_notifs', JSON.stringify(updated));
    } catch {
      // silent
    }
  };

  const handleDismissNotification = (e, id) => {
    e.stopPropagation();
    const updated = Array.from(new Set([...dismissedNotifIds, id]));
    setDismissedNotifIds(updated);
    try {
      localStorage.setItem('keeleleek_dismissed_notifs', JSON.stringify(updated));
    } catch {
      // silent
    }
  };

  const handleClearAllNotifications = () => {
    const allCurrentIds = activeNotifications.map((n) => n.id);
    const updated = Array.from(new Set([...dismissedNotifIds, ...allCurrentIds]));
    setDismissedNotifIds(updated);
    try {
      localStorage.setItem('keeleleek_dismissed_notifs', JSON.stringify(updated));
    } catch {
      // silent
    }
    showToast?.('Bandeja de notificaciones vaciada');
  };

  // Estados del Traductor Integrado (ES ⇄ ET ⇄ EN)
  const [transInputText, setTransInputText] = useState('');
  const [transOutputText, setTransOutputText] = useState('');
  const [transFromLang, setTransFromLang] = useState('es');
  const [transToLang, setTransToLang] = useState('et');
  const [transLoading, setTransLoading] = useState(false);
  const [transCopied, setTransCopied] = useState(false);
  const [transSaved, setTransSaved] = useState(false);

  const languages = [
    { code: 'es', label: 'ES', sub: 'Español', native: 'Español' },
    { code: 'en', label: 'EN', sub: 'English', native: 'English' },
    { code: 'et', label: 'ET', sub: 'Eesti keel', native: 'Eesti keel' }
  ];

  const currentLanguageObj = languages.find((l) => l.code === currentLang) || languages[0];
  const studentName =
    profile?.nombre_usuario ||
    user?.user_metadata?.nombre ||
    user?.email?.split('@')[0] ||
    'Estudiante';
  const initial = studentName.charAt(0).toUpperCase();

  const isRutaActive = location.pathname.startsWith('/ruta');
  const isInicioActive = location.pathname === '/dashboard' || location.pathname === '/';

  const handleLogout = async () => {
    setShowUserMenu(false);
    await logout();
    navigate('/login');
  };

  const [searchFilterTab, setSearchFilterTab] = useState('todos'); // 'todos' | 'casos' | 'vocab' | 'guardados' | 'secciones'

  // --- MOTOR DE BÚSQUEDA DINÁMICO TIPO PINTEREST PARA KEELELEEK ---
  const searchResults = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return [];

    const results = [];

    // 1. Coincidencias en Los 14 Casos del Estonio
    (ESTONIAN_CASES || []).forEach((c) => {
      const nomEst = (c.nombre_estonio || '').toLowerCase();
      const nomEsp = (c.nombre_espanol || '').toLowerCase();
      const term = (c.terminacion || '').toLowerCase();
      const preg = (c.pregunta || '').toLowerCase();
      const slug = (c.slug || '').toLowerCase();

      if (
        nomEst.includes(q) ||
        nomEsp.includes(q) ||
        term.includes(q) ||
        preg.includes(q) ||
        slug.includes(q) ||
        ('caso ' + nomEst).includes(q) ||
        ('los 14 casos').includes(q)
      ) {
        results.push({
          id: `case-${c.id || c.slug}`,
          category: 'casos',
          typeLabel: `Gramática • ${c.nivel || 'A1-C1'}`,
          title: `${c.nombre_estonio} (${c.terminacion})`,
          subtitle: `${c.nombre_espanol} • ${c.pregunta}`,
          badge: c.nivel || 'A1',
          badgeColor: 'bg-blue-50 text-[#0072CE] border border-blue-100',
          path: '/gramatica',
          iconType: 'caso'
        });
      }
    });

    // 2. Coincidencias en Tus Palabras Guardadas (SRS propio)
    (combinedSavedList || []).forEach((item, idx) => {
      const pal = (item.palabra || '').toLowerCase();
      const trad = (item.traduccion || '').toLowerCase();
      const caso = (item.caso || '').toLowerCase();

      if (pal.includes(q) || trad.includes(q) || caso.includes(q)) {
        results.push({
          id: `saved-${item.id || idx}`,
          category: 'guardados',
          typeLabel: 'Tus Tarjetas SRS',
          title: item.palabra,
          subtitle: item.traduccion ? `Significado: ${item.traduccion}` : (item.caso || 'Guardado personal'),
          badge: '★ Guardado',
          badgeColor: 'bg-amber-50 text-amber-700 border border-amber-100',
          path: '/vocabulario',
          actionTab: 'guardados',
          iconType: 'guardado'
        });
      }
    });

    // 3. Coincidencias en Diccionario & Vocabulario Esencial
    const dictEntries = Object.values(dictionary || {});
    const combinedDict = [...ESSENTIAL_ESTONIAN_WORDS, ...dictEntries];
    const seenWords = new Set();

    combinedDict.forEach((entry, idx) => {
      const word = (entry.word || '').toLowerCase();
      const trans = (entry.translation || '').toLowerCase();
      if (!word || seenWords.has(word)) return;

      if (word.includes(q) || trans.includes(q)) {
        seenWords.add(word);
        results.push({
          id: `dict-${word}-${idx}`,
          category: 'vocab',
          typeLabel: entry.type ? `${entry.type.charAt(0).toUpperCase() + entry.type.slice(1)}` : 'Vocabulario',
          title: entry.word,
          subtitle: entry.translation,
          badge: entry.level || 'A1',
          badgeColor: 'bg-slate-100 text-slate-700 border border-slate-200',
          path: `/vocabulario?search=${encodeURIComponent(entry.word)}`,
          iconType: 'vocab'
        });
      }
    });

    // 4. Coincidencias en Secciones y Rutas de la App
    SEARCHABLE_SECTIONS.forEach((sec) => {
      const title = (sec.title || '').toLowerCase();
      const sub = (sec.sub || '').toLowerCase();
      const badge = (sec.badge || '').toLowerCase();

      if (title.includes(q) || sub.includes(q) || badge.includes(q)) {
        results.push({
          id: sec.id,
          category: 'secciones',
          typeLabel: 'Sección de la App',
          title: sec.title,
          subtitle: sec.sub,
          badge: sec.badge,
          badgeColor: 'bg-[#EBF5FB] text-[#0072CE] border border-blue-100',
          path: sec.path,
          iconType: 'seccion'
        });
      }
    });

    return results;
  }, [searchTerm, combinedSavedList]);

  const searchCategoryCounts = useMemo(() => {
    return {
      todos: searchResults.length,
      casos: searchResults.filter((r) => r.category === 'casos').length,
      vocab: searchResults.filter((r) => r.category === 'vocab').length,
      guardados: searchResults.filter((r) => r.category === 'guardados').length,
      secciones: searchResults.filter((r) => r.category === 'secciones').length
    };
  }, [searchResults]);

  const filteredSearchResults = useMemo(() => {
    if (searchFilterTab === 'todos') return searchResults;
    return searchResults.filter((r) => r.category === searchFilterTab);
  }, [searchResults, searchFilterTab]);

  const handleSelectSearchResult = (result) => {
    if (result.actionTab) {
      setShowCreateModal(true);
      setPinterestPanelTab(result.actionTab);
    } else if (result.path) {
      navigate(result.path);
    }
    const cleanWord = result.title.replace(/\s*\(.*\)/, '').trim();
    if (cleanWord && !recentSearches.includes(cleanWord)) {
      setRecentSearches((prev) => [cleanWord, ...prev.filter((x) => x !== cleanWord).slice(0, 5)]);
    }
    setSearchFocused(false);
  };

  const handleInsertEstonianChar = (char) => {
    setSearchTerm((prev) => prev + char);
    setSearchFocused(true);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) return;

    if (!recentSearches.includes(q)) {
      setRecentSearches((prev) => [q, ...prev.filter((x) => x !== q).slice(0, 5)]);
    }
    setSearchFocused(false);

    // Si coincide con un caso gramatical, va directo a gramática
    const isCase = (ESTONIAN_CASES || []).some(
      (c) =>
        c.slug.toLowerCase() === q.toLowerCase() ||
        c.nombre_estonio.toLowerCase() === q.toLowerCase() ||
        c.nombre_espanol.toLowerCase() === q.toLowerCase()
    );

    if (isCase) {
      navigate('/gramatica');
    } else {
      navigate(`/vocabulario?search=${encodeURIComponent(q)}`);
    }
  };

  const handleRemoveRecentSearch = (e, item) => {
    e.stopPropagation();
    setRecentSearches((prev) => prev.filter((x) => x !== item));
  };

  const handleSaveQuickWord = async (e) => {
    e?.preventDefault?.();
    const estWord = newEstonianWord.trim();
    const espWord = newSpanishWord.trim();
    if (!estWord && !espWord) return;

    const finalEst = estWord || espWord;
    const finalEsp = espWord || 'Nota personal';

    const newPin = {
      palabra: finalEst,
      traduccion: finalEsp,
      caso: destinationBoard,
      ejemplo: `Tablero: ${destinationBoard}`,
      id: Date.now()
    };

    setLocalSavedPins((prev) => {
      const updated = [newPin, ...prev.filter((p) => p.palabra !== finalEst)];
      try {
        localStorage.setItem('keeleleek_custom_pins', JSON.stringify(updated));
      } catch {
        // silent
      }
      return updated;
    });

    try {
      if (user?.id) {
        await saveVocabMutation.mutateAsync({
          userId: user.id,
          word: finalEst,
          palabra: finalEst,
          traduccion: finalEsp,
          caso: destinationBoard,
          ejemplo: `Tablero: ${destinationBoard}`
        });
      }
    } catch {
      // guardado local asegurado
    }

    showToast?.(`¡"${finalEst}" guardada en "${destinationBoard}"!`);
    setNewSpanishWord('');
    setNewEstonianWord('');
    // Cambiar automáticamente a la pestaña de Guardados para que el usuario la vea de inmediato
    setPinterestPanelTab('guardados');
  };

  const handlePlayAudio = (e, text) => {
    e.stopPropagation();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'et-EE';
        utterance.rate = 0.85;
        window.speechSynthesis.speak(utterance);
      } catch {
        // silent
      }
    }
  };

  // Funciones y lógica del traductor en tiempo real (ES ⇄ ET ⇄ EN)
  const handleTranslateText = useCallback(async (text, from = transFromLang, to = transToLang) => {
    const clean = (text || '').trim();
    if (!clean) {
      setTransOutputText('');
      setTransLoading(false);
      return;
    }
    if (from === to) {
      setTransOutputText(clean);
      setTransLoading(false);
      return;
    }

    setTransLoading(true);
    try {
      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(clean)}`
      );
      if (!res.ok) throw new Error('Error de red');
      const data = await res.json();
      if (data && data[0]) {
        const translated = data[0].map((item) => item[0]).filter(Boolean).join('');
        setTransOutputText(translated);
      }
    } catch {
      setTransOutputText('Sin conexión para traducir en tiempo real');
    } finally {
      setTransLoading(false);
    }
  }, [transFromLang, transToLang]);

  useEffect(() => {
    if (pinterestPanelTab !== 'traductor' || !showCreateModal) return;
    const timer = setTimeout(() => {
      if (transInputText.trim()) {
        handleTranslateText(transInputText, transFromLang, transToLang);
      } else {
        setTransOutputText('');
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [transInputText, transFromLang, transToLang, pinterestPanelTab, showCreateModal, handleTranslateText]);

  const handleSwapTransLanguages = () => {
    const prevFrom = transFromLang;
    const prevTo = transToLang;
    setTransFromLang(prevTo);
    setTransToLang(prevFrom);
    if (transOutputText) {
      const oldQuery = transInputText;
      setTransInputText(transOutputText);
      setTransOutputText(oldQuery);
    }
  };

  const handleSpeakTrans = (text, lang) => {
    if (!text) return;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang === 'et' ? 'et-EE' : lang === 'en' ? 'en-US' : 'es-ES';
        u.rate = 0.85;
        window.speechSynthesis.speak(u);
      } catch {
        // silent
      }
    }
  };

  const handleCopyTrans = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setTransCopied(true);
    setTimeout(() => setTransCopied(false), 2000);
  };

  const handleSaveTransToVocab = async () => {
    if (!transInputText.trim() || !transOutputText.trim()) return;
    const etWord = transFromLang === 'et' ? transInputText.trim() : transOutputText.trim();
    const esWord = transFromLang === 'es' ? transInputText.trim() : (transToLang === 'es' ? transOutputText.trim() : transInputText.trim());

    const newPin = {
      palabra: etWord,
      traduccion: esWord,
      caso: destinationBoard,
      ejemplo: `${transInputText} → ${transOutputText}`,
      id: Date.now()
    };

    setLocalSavedPins((prev) => {
      const updated = [newPin, ...prev.filter((p) => p.palabra !== etWord)];
      try {
        localStorage.setItem('keeleleek_custom_pins', JSON.stringify(updated));
      } catch {
        // silent
      }
      return updated;
    });

    try {
      if (user?.id) {
        await saveVocabMutation.mutateAsync({
          userId: user.id,
          word: etWord,
          palabra: etWord,
          traduccion: esWord,
          caso: destinationBoard,
          ejemplo: `${transInputText} → ${transOutputText}`
        });
      }
      showToast?.(`¡"${etWord}" guardada en "${destinationBoard}"!`);
      setTransSaved(true);
      setTimeout(() => setTransSaved(false), 3000);
    } catch {
      showToast?.(`¡"${etWord}" guardada en tus tarjetas!`);
      setTransSaved(true);
      setTimeout(() => setTransSaved(false), 3000);
    }
  };


  return (
    <>
      <header className="h-[68px] bg-white px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-30 select-none text-[#111111] border-b border-slate-100">
        {/* Lado Izquierdo: Navegación principal y accesos rápidos de estudio */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 relative">
          {/* Botón Inicio */}
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className={`transition-all cursor-pointer font-bold text-sm rounded-lg ${
              isInicioActive && !isRutaActive
                ? 'px-3.5 py-2 bg-[#111111] text-white'
                : 'px-3 py-2 text-[#002848] hover:text-[#0072CE] hover:bg-[#F0F7FD]'
            }`}
          >
            {t('headerInicio') || 'Inicio'}
          </button>

          {/* Botón Mi ruta */}
          <button
            type="button"
            onClick={() => navigate('/ruta')}
            className={`transition-all cursor-pointer font-bold text-sm rounded-lg ${
              isRutaActive
                ? 'px-3.5 py-2 bg-[#0072CE] text-white'
                : 'px-3 py-2 text-[#002848] hover:text-[#0072CE] hover:bg-[#F0F7FD]'
            }`}
          >
            {t('headerRuta') || 'Mi ruta'}
          </button>

          <div className="hidden sm:block w-px h-5 bg-slate-200 mx-1" />

          {/* ICONO 1: [ ⊞ ] Mazos de Estudio */}
          <button
            type="button"
            onClick={() => {
              if (showCreateModal && pinterestPanelTab === 'tableros') {
                setShowCreateModal(false);
              } else {
                setPinterestPanelTab('tableros');
                setShowCreateModal(true);
              }
            }}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer border ${
              showCreateModal && pinterestPanelTab === 'tableros'
                ? 'bg-[#EBF3F9] border-[#0072CE]/40 text-[#0072CE]'
                : 'border-transparent text-[#002848] hover:bg-[#F0F7FD] hover:text-[#0072CE]'
            }`}
            title="Mis Mazos de Estudio"
          >
            <LayoutGrid size={20} strokeWidth={2.2} />
          </button>

          {/* ICONO 2: [ + ] Nueva Ficha SRS / Acciones Rápidas */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                if (showCreateModal && pinterestPanelTab === 'nuevoPin') {
                  setShowCreateModal(false);
                } else {
                  setPinterestPanelTab('nuevoPin');
                  setShowCreateModal(true);
                }
              }}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer border ${
                showCreateModal && pinterestPanelTab === 'nuevoPin'
                  ? 'bg-[#EBF3F9] border-[#0072CE]/40 text-[#0072CE]'
                  : 'border-transparent text-[#002848] hover:bg-[#F0F7FD] hover:text-[#0072CE]'
              }`}
              title="Nueva Ficha SRS / Acciones Rápidas"
            >
              <Plus size={22} strokeWidth={2.3} />
            </button>

            {/* PANEL LATERAL DE ESTUDIO KEELELEEK */}
            {showCreateModal && (
              <>
                <div
                  className="fixed inset-0 z-40 bg-transparent"
                  onClick={() => setShowCreateModal(false)}
                />

                <div className="fixed left-0 md:left-[72px] top-[68px] bottom-0 h-[calc(100vh-68px)] w-[320px] sm:w-[368px] bg-white shadow-xl border-r border-slate-200 z-50 text-left flex flex-col">
                  {/* Encabezado institucional de Keeleleek */}
                  <div className="shrink-0 flex items-center justify-between px-4 pt-4 pb-3 border-b border-slate-200/80 bg-slate-50/60">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#0072CE] text-white flex items-center justify-center shrink-0">
                        <BookOpen size={16} strokeWidth={2.3} />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-[#111111] tracking-tight leading-tight">
                          {t('drawerTitle') || 'Vocabulario y Práctica'}
                        </h3>
                        <p className="text-[10.5px] text-slate-500 font-medium">
                          {t('drawerSubtitle') || 'Keeleleek · Estudio Personalizado'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowCreateModal(false)}
                      className="w-7 h-7 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      title={t('inspectorClosePanel') || 'Cerrar panel'}
                    >
                      <X size={15} />
                    </button>
                  </div>

                  {/* Barra de pestañas técnicas con indicador inferior Azul Báltico */}
                  <div className="shrink-0 flex items-center border-b border-slate-200 px-3 bg-white overflow-x-auto no-scrollbar">
                    <button
                      type="button"
                      onClick={() => setPinterestPanelTab('tableros')}
                      className={`px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer shrink-0 border-b-2 -mb-px ${
                        pinterestPanelTab === 'tableros'
                          ? 'border-[#0072CE] text-[#0072CE]'
                          : 'border-transparent text-slate-600 hover:text-[#111111]'
                      }`}
                    >
                      {t('drawerTabBoards') || 'Mazos'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPinterestPanelTab('guardados')}
                      className={`px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer shrink-0 border-b-2 -mb-px flex items-center gap-1.5 ${
                        pinterestPanelTab === 'guardados'
                          ? 'border-[#0072CE] text-[#0072CE]'
                          : 'border-transparent text-slate-600 hover:text-[#111111]'
                      }`}
                    >
                      <span>{t('drawerTabSaved') || 'SRS'}</span>
                      <span className="px-1.5 py-0.5 rounded-sm bg-[#EBF3F9] text-[#0072CE] text-[10px] font-mono font-bold">
                        {savedCount}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPinterestPanelTab('nuevoPin')}
                      className={`px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer shrink-0 border-b-2 -mb-px ${
                        pinterestPanelTab === 'nuevoPin'
                          ? 'border-[#0072CE] text-[#0072CE]'
                          : 'border-transparent text-slate-600 hover:text-[#111111]'
                      }`}
                    >
                      {t('drawerTabNewCard') || '+ Nueva Ficha'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPinterestPanelTab('traductor')}
                      className={`px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer shrink-0 border-b-2 -mb-px ${
                        pinterestPanelTab === 'traductor'
                          ? 'border-[#0072CE] text-[#0072CE]'
                          : 'border-transparent text-slate-600 hover:text-[#111111]'
                      }`}
                    >
                      {t('drawerTabTranslator') || 'Traductor'}
                    </button>
                  </div>

                  {/* PESTAÑA 1: NUEVA TARJETA & FORMULARIO */}
                  {pinterestPanelTab === 'nuevoPin' && (
                    <div className="flex-1 flex flex-col justify-between min-h-0 overflow-y-auto pl-4 pr-1.5 pb-4 space-y-3.5 pt-1 custom-scrollbar-blue">
                      {/* Formulario contenedor con bordes derechos puntiagudos */}
                      <form
                        onSubmit={handleSaveQuickWord}
                        className="bg-[#F8F9FA] rounded-l-xl rounded-r-none p-3.5 border border-slate-200/80 space-y-3"
                      >
                        {/* Campo 1: Palabra o Frase en Estonio con botones de letras especiales */}
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                              <span>🇪🇪 {t('drawerWordEst') || 'Palabra o frase en Estonio'}</span>
                            </label>
                            <div className="flex items-center gap-0.5">
                              {['õ', 'ä', 'ö', 'ü', 'š', 'ž'].map((char) => (
                                <button
                                  key={char}
                                  type="button"
                                  onClick={() => setNewEstonianWord((prev) => prev + char)}
                                  className="w-5 h-5 rounded bg-white hover:bg-[#0072CE] text-[#0072CE] hover:text-white border border-slate-200 text-[10px] font-bold flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                                  title={`Insertar letra ${char}`}
                                >
                                  {char}
                                </button>
                              ))}
                            </div>
                          </div>
                          <input
                            type="text"
                            value={newEstonianWord}
                            onChange={(e) => setNewEstonianWord(e.target.value)}
                            placeholder="Ej: Tere hommikust / Palun"
                            className="w-full px-3 py-2 rounded-l-lg rounded-r-none border border-slate-200 bg-white text-xs font-medium text-slate-900 outline-none focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] transition-all placeholder:text-slate-400"
                            autoFocus
                          />
                        </div>

                        {/* Campo 2: Significado o nota */}
                        <div>
                          <label className="text-xs font-bold text-slate-800 block mb-1">
                            {t('drawerWordMeaning') || 'Significado o nota en tu idioma'}
                          </label>
                          <input
                            type="text"
                            value={newSpanishWord}
                            onChange={(e) => setNewSpanishWord(e.target.value)}
                            placeholder="Ej: Buenos días / Good morning"
                            className="w-full px-3 py-2 rounded-l-lg rounded-r-none border border-slate-200 bg-white text-xs font-medium text-slate-900 outline-none focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] transition-all placeholder:text-slate-400"
                          />
                        </div>

                        {/* Campo 3: Módulo o Tablero de destino */}
                        <div>
                          <label className="text-xs font-bold text-slate-700 block mb-1">
                            {t('drawerBoardTarget') || 'Módulo o Tablero de destino'}
                          </label>
                          <div className="relative">
                            <select
                              value={destinationBoard}
                              onChange={(e) => setDestinationBoard(e.target.value)}
                              className="w-full px-3 py-2 rounded-l-lg rounded-r-none border border-slate-200 bg-white text-xs font-semibold text-slate-800 outline-none focus:border-[#0072CE] focus:ring-1 focus:ring-[#0072CE] transition-all cursor-pointer appearance-none pr-9"
                            >
                              <option value="Vocabulario Esencial">Vocabulario Esencial</option>
                              <option value="Gramática & Casos">Gramática & 14 Casos</option>
                              <option value="Situaciones Reales">Diálogos y Situaciones</option>
                              <option value="Estonia para IT">Estonia para IT</option>
                              <option value="Mi Ruta A1">Mi Ruta A1</option>
                            </select>
                            <ChevronDown
                              size={16}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={!newEstonianWord.trim() && !newSpanishWord.trim()}
                          className="w-full py-2.5 rounded-l-xl rounded-r-none bg-[#0072CE] hover:bg-[#005bb0] active:scale-[0.99] text-white font-bold text-xs tracking-wide shadow-2xs transition-all cursor-pointer mt-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
                        >
                          <Plus size={14} strokeWidth={2.5} />
                          <span>{t('drawerSaveSRS') || 'Guardar en mi Vocabulario SRS'}</span>
                        </button>
                      </form>

                      {/* Sección: ACCIONES DIRECTAS */}
                      <div className="pt-0.5">
                        <h5 className="text-[10px] font-extrabold tracking-wider text-slate-500 uppercase mb-2 px-1">
                          {t('drawerDirectActions') || 'ACCIONES DIRECTAS'}
                        </h5>

                        <div className="space-y-2">
                          {/* Acción 1: Lanzar Sesión Visual Drops */}
                          <div
                            onClick={() => {
                              setShowCreateModal(false);
                              navigate('/practica');
                            }}
                            className="p-3 rounded-l-xl rounded-r-none border border-slate-200/90 bg-white hover:bg-slate-50 transition-all text-left flex items-center justify-between group cursor-pointer shadow-2xs"
                          >
                            <div>
                              <h6 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#0072CE] transition-colors">
                                {t('drawerActionDrops') || 'Lanzar Sesión Visual Drops'}
                              </h6>
                              <p className="text-[11px] text-slate-500 mt-0.5">
                                {t('drawerActionDropsSub') || 'Práctica de 5 minutos con sílabas y audio'}
                              </p>
                            </div>
                            <ArrowUpRight
                              size={16}
                              className="text-[#0072CE] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </div>

                          {/* Acción 2: Abrir Traductor Morfológico */}
                          <div
                            onClick={() => {
                              setShowCreateModal(false);
                              navigate('/traductor');
                            }}
                            className="p-3 rounded-l-xl rounded-r-none border border-slate-200/90 bg-white hover:bg-slate-50 transition-all text-left flex items-center justify-between group cursor-pointer shadow-2xs"
                          >
                            <div>
                              <h6 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#0072CE] transition-colors">
                                {t('drawerActionTranslator') || 'Abrir Traductor Morfológico'}
                              </h6>
                              <p className="text-[11px] text-slate-500 mt-0.5">
                                {t('drawerActionTranslatorSub') || 'Analiza cualquier oración estonia al instante'}
                              </p>
                            </div>
                            <ArrowUpRight
                              size={16}
                              className="text-[#0072CE] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </div>

                          {/* Acción 3: Continuar Hoja de Ruta */}
                          <div
                            onClick={() => {
                              setShowCreateModal(false);
                              navigate('/ruta');
                            }}
                            className="p-3 rounded-l-xl rounded-r-none border border-slate-200/90 bg-white hover:bg-slate-50 transition-all text-left flex items-center justify-between group cursor-pointer shadow-2xs"
                          >
                            <div>
                              <h6 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#0072CE] transition-colors">
                                {t('drawerActionRuta') || 'Continuar Hoja de Ruta'}
                              </h6>
                              <p className="text-[11px] text-slate-500 mt-0.5">
                                {t('drawerActionRutaSub') || 'Ir directamente a tu siguiente lección'}
                              </p>
                            </div>
                            <ArrowUpRight
                              size={16}
                              className="text-[#0072CE] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* PESTAÑA 2: TABLEROS */}
                  {pinterestPanelTab === 'tableros' && (
                    <div className="flex-1 min-h-0 overflow-y-auto pl-4 pr-1.5 pb-4 space-y-1.5 pt-1 custom-scrollbar-blue">
                      {STUDY_BOARDS.map((board) => {
                        const Icon = board.icon;
                        return (
                          <div
                            key={board.id}
                            onClick={() => {
                              setShowCreateModal(false);
                              navigate(board.path);
                            }}
                            className="flex items-center justify-between p-2.5 rounded-l-xl rounded-r-none hover:bg-slate-50 border border-slate-100 hover:border-slate-200 cursor-pointer transition-all group"
                          >
                            <div className="flex items-center gap-2.5">
                              <div className={`w-8 h-8 rounded-lg ${board.color} flex items-center justify-center shrink-0 shadow-2xs`}>
                                <Icon size={16} />
                              </div>
                              <div>
                                <span className="text-xs font-bold text-slate-900 group-hover:text-[#0072CE] transition-colors block">
                                  {board.title}
                                </span>
                                <span className="text-[10px] text-slate-500 line-clamp-1">
                                  {board.sub}
                                </span>
                              </div>
                            </div>
                            <span className="px-2 py-0.5 rounded-sm bg-[#EBF3F9] border border-[#D4E6F4] text-[10px] font-mono font-bold text-[#0072CE]">
                              {board.badge}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* PESTAÑA 3: GUARDADOS (SRS) */}
                  {pinterestPanelTab === 'guardados' && (
                    <div className="flex-1 flex flex-col justify-between min-h-0 overflow-y-auto pl-4 pr-1.5 pb-4 pt-1 custom-scrollbar-blue">
                      <div className="space-y-2">
                        {(combinedSavedList.length > 0 ? combinedSavedList.slice(0, 12) : [
                          { palabra: 'Üks samm korraga', traduccion: 'Un paso a la vez', caso: 'Comitativo (-ga)' },
                          { palabra: 'Tere hommikust!', traduccion: 'Buenos días', caso: 'Saludo A1' },
                          { palabra: 'Koodi ülevaatus', traduccion: 'Revisión de código', caso: 'Tech IT' }
                        ]).map((item, idx) => (
                          <div
                            key={item.id || idx}
                            className="p-2.5 rounded-l-xl rounded-r-none bg-slate-50 border border-slate-100 flex items-center justify-between hover:bg-slate-100/80 transition-colors group"
                          >
                            <div className="space-y-0.5 pr-2">
                              <h5 className="text-xs font-bold text-slate-900 leading-snug">{item.palabra}</h5>
                              <p className="text-[11px] text-slate-600 leading-snug">{item.traduccion}</p>
                              <span className="inline-block text-[9px] font-mono text-[#0072CE] font-bold bg-blue-50/80 px-1.5 py-0.5 rounded">
                                {item.caso || 'Vocabulario Esencial'}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={(e) => handlePlayAudio(e, item.palabra)}
                                className="p-1.5 rounded-md hover:bg-white border border-transparent hover:border-slate-200 text-slate-600 hover:text-[#0072CE] transition-colors cursor-pointer"
                                title="Escuchar pronunciación"
                              >
                                <Volume2 size={15} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setShowCreateModal(false);
                          navigate('/vocabulario');
                        }}
                        className="w-full mt-3 py-2 rounded-l-lg rounded-r-none border border-dashed border-[#0072CE]/40 text-[#0072CE] text-xs font-bold hover:bg-blue-50/50 transition-colors cursor-pointer shrink-0"
                      >
                        {t('drawerSavedViewAll') || 'Ver todo mi vocabulario SRS →'}
                      </button>
                    </div>
                  )}

                  {/* PESTAÑA 4: TRADUCTOR MULTIDIRECCIONAL (ES ⇄ ET ⇄ EN) */}
                  {pinterestPanelTab === 'traductor' && (
                    <div className="flex-1 flex flex-col justify-between min-h-0 overflow-y-auto pl-4 pr-1.5 pb-4 pt-1 custom-scrollbar-blue">
                      <div className="space-y-3">
                        {/* Barra selectora de idiomas con botón de intercambio */}
                        <div className="flex items-center justify-between gap-1.5 p-1.5 rounded-l-xl rounded-r-none bg-[#F8F9FA] border border-slate-200/80">
                          {/* Idioma Origen */}
                          <div className="relative flex-1">
                            <select
                              value={transFromLang}
                              onChange={(e) => {
                                const val = e.target.value;
                                if (val === transToLang) {
                                  setTransToLang(transFromLang);
                                }
                                setTransFromLang(val);
                              }}
                              className="w-full py-1.5 pl-2 pr-6 rounded-md bg-white border border-slate-200 text-xs font-bold text-slate-800 outline-none focus:border-[#0072CE] cursor-pointer appearance-none"
                            >
                              <option value="es">🇪🇸 Español</option>
                              <option value="et">🇪🇪 Estonio</option>
                              <option value="en">🇬🇧 Inglés</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                          </div>

                          {/* Botón de Intercambio */}
                          <button
                            type="button"
                            onClick={handleSwapTransLanguages}
                            className="w-7 h-7 rounded-full bg-white border border-slate-200 hover:border-[#0072CE] text-slate-600 hover:text-[#0072CE] flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-2xs hover:rotate-180 duration-200"
                            title="Intercambiar idiomas"
                          >
                            <ArrowLeftRight size={13} />
                          </button>

                          {/* Idioma Destino */}
                          <div className="relative flex-1">
                            <select
                              value={transToLang}
                              onChange={(e) => {
                                const val = e.target.value;
                                if (val === transFromLang) {
                                  setTransFromLang(transToLang);
                                }
                                setTransToLang(val);
                              }}
                              className="w-full py-1.5 pl-2 pr-6 rounded-md bg-white border border-slate-200 text-xs font-bold text-slate-800 outline-none focus:border-[#0072CE] cursor-pointer appearance-none"
                            >
                              <option value="et">🇪🇪 Estonio</option>
                              <option value="es">🇪🇸 Español</option>
                              <option value="en">🇬🇧 Inglés</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                          </div>
                        </div>

                        {/* Botonera de Letras Especiales de Estonia (õ, ä, ö, ü, š, ž) */}
                        <div className="flex items-center justify-between gap-1 px-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            {t('drawerInsertLetter') || 'Letras estonias:'}
                          </span>
                          <div className="flex items-center gap-1">
                            {['õ', 'ä', 'ö', 'ü', 'š', 'ž'].map((char) => (
                              <button
                                key={char}
                                type="button"
                                onClick={() => setTransInputText((prev) => prev + char)}
                                className="w-6 h-6 rounded-md bg-[#F0F7FD] hover:bg-[#0072CE] text-[#0072CE] hover:text-white border border-[#BFDBFE]/60 font-bold text-xs flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                                title={`Insertar letra ${char}`}
                              >
                                {char}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Área de Entrada de Texto */}
                        <div className="relative bg-white rounded-l-xl rounded-r-none border border-slate-200/90 p-2.5 space-y-1.5 focus-within:border-[#0072CE] focus-within:ring-1 focus-within:ring-[#0072CE]/20 transition-all">
                          <textarea
                            value={transInputText}
                            onChange={(e) => setTransInputText(e.target.value)}
                            placeholder={
                              transFromLang === 'es'
                                ? 'Escribe en español (ej: buenos días, ¿cómo estás?)...'
                                : transFromLang === 'et'
                                ? 'Kirjuta eesti keeles (nt: tere tulemast, aitäh)...'
                                : 'Write in English (e.g. good morning, thank you)...'
                            }
                            rows={4}
                            className="w-full text-xs text-slate-900 placeholder:text-slate-400 resize-none outline-none leading-relaxed"
                            autoFocus
                          />

                          {/* Barra inferior del texto de entrada */}
                          <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                            <div className="flex items-center gap-1">
                              {transInputText && (
                                <button
                                  type="button"
                                  onClick={() => handleSpeakTrans(transInputText, transFromLang)}
                                  className="p-1 rounded-md text-slate-400 hover:text-[#0072CE] hover:bg-slate-100 transition-colors cursor-pointer"
                                  title="Escuchar pronunciación original"
                                >
                                  <Volume2 size={13} />
                                </button>
                              )}
                              {transInputText && (
                                <button
                                  type="button"
                                  onClick={() => setTransInputText('')}
                                  className="p-1 rounded-md text-slate-400 hover:text-red-500 hover:bg-slate-100 transition-colors cursor-pointer"
                                  title="Borrar texto"
                                >
                                  <X size={13} />
                                </button>
                              )}
                            </div>
                            <span className="text-[10px] font-mono text-slate-400">
                              {transInputText.length} car.
                            </span>
                          </div>
                        </div>

                        {/* Área de Resultado de Traducción */}
                        <div className="bg-[#F0F7FD] rounded-l-xl rounded-r-none border border-[#BFDBFE]/80 p-3 space-y-2 relative">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#0072CE]">
                              {transLoading ? t('drawerTranslating') || 'Traduciendo...' : (currentLang === 'en' ? 'Translation' : currentLang === 'et' ? 'Tõlge' : 'Traducción')}
                            </span>
                            {transOutputText && (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleSpeakTrans(transOutputText, transToLang)}
                                  className="p-1 rounded-md text-slate-500 hover:text-[#0072CE] hover:bg-white transition-colors cursor-pointer"
                                  title="Escuchar traducción"
                                >
                                  <Volume2 size={13} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleCopyTrans(transOutputText)}
                                  className="p-1 rounded-md text-slate-500 hover:text-[#0072CE] hover:bg-white transition-colors cursor-pointer"
                                  title="Copiar traducción"
                                >
                                  {transCopied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                                </button>
                              </div>
                            )}
                          </div>

                          <div className="text-xs sm:text-sm font-bold text-slate-900 leading-snug min-h-[46px] break-words">
                            {transOutputText ? (
                              <span>{transOutputText}</span>
                            ) : (
                              <span className="text-slate-400 font-normal italic text-xs">
                                {transInputText.trim()
                                  ? (transLoading ? (t('drawerTranslating') || 'Traduciendo...') : 'Sin traducción')
                                  : (t('drawerTranslatePrompt') || 'La traducción aparecerá aquí automáticamente...')}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* SECCIÓN BIEN IMPLEMENTADA: GUARDAR EN TABLERO / VOCABULARIO SRS */}
                        <div className="bg-[#F8F9FA] rounded-l-xl rounded-r-none border border-slate-200/90 p-3 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-slate-800">
                              <Bookmark size={13} className="text-[#0072CE]" />
                              <span className="text-[11px] font-bold">{t('drawerSaveAsCard') || 'Guardar como tarjeta SRS'}</span>
                            </div>
                            <span className="text-[10px] text-slate-500 font-medium">{t('drawerDailyReview') || 'Repaso diario'}</span>
                          </div>

                          {/* Selector de Tablero de Destino */}
                          <div className="relative">
                            <select
                              value={destinationBoard}
                              onChange={(e) => setDestinationBoard(e.target.value)}
                              className="w-full py-1.5 pl-2.5 pr-8 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800 outline-none focus:border-[#0072CE] transition-all cursor-pointer appearance-none"
                            >
                              <option value="Vocabulario Esencial">📁 Vocabulario Esencial</option>
                              <option value="Gramática & Casos">📁 Gramática & 14 Casos</option>
                              <option value="Situaciones Reales">📁 Diálogos y Situaciones</option>
                              <option value="Estonia para IT">📁 Estonia para IT</option>
                              <option value="Mi Ruta A1">📁 Mi Ruta A1</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                          </div>

                          {/* Botón de Guardado con estado activo / éxito / acceso a Guardados */}
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={handleSaveTransToVocab}
                              disabled={!transOutputText.trim() || transLoading}
                              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-2xs ${
                                transSaved
                                  ? 'bg-emerald-600 text-white'
                                  : transOutputText.trim() && !transLoading
                                  ? 'bg-[#0072CE] hover:bg-[#005bb0] active:scale-[0.99] text-white cursor-pointer'
                                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                              }`}
                            >
                              {transSaved ? (
                                <>
                                  <Check size={14} />
                                  <span>{t('drawerSaveSuccess') || '¡Guardada en tus tarjetas!'}</span>
                                </>
                              ) : (
                                <>
                                  <Plus size={14} strokeWidth={2.5} />
                                  <span>{t('drawerSaveSRS') || 'Guardar traducción en SRS'}</span>
                                </>
                              )}
                            </button>

                            {transSaved && (
                              <button
                                type="button"
                                onClick={() => setPinterestPanelTab('guardados')}
                                className="px-2.5 py-2 rounded-lg bg-white border border-[#0072CE] text-[#0072CE] hover:bg-blue-50 text-[11px] font-bold transition-all cursor-pointer shadow-2xs shrink-0"
                                title="Ir a la pestaña de Guardados"
                              >
                                Ver →
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Acceso directo al traductor morfológico avanzado fijado en el fondo */}
                      <div className="mt-auto pt-2 pb-1">
                        <button
                          type="button"
                          onClick={() => {
                            setShowCreateModal(false);
                            navigate('/traductor');
                          }}
                          className="w-full py-2.5 rounded-l-xl rounded-r-none bg-slate-50 hover:bg-blue-50 text-[#0072CE] hover:text-[#0058A3] border border-slate-200/80 hover:border-[#0072CE]/30 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                        >
                          <span>{t('drawerOpenMorphTranslator') || 'Abrir traductor morfológico completo'}</span>
                          <ArrowUpRight size={13} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* ICONO 3: Marcador de Vocabulario SRS */}
          <button
            type="button"
            onClick={() => {
              if (showCreateModal && pinterestPanelTab === 'guardados') {
                setShowCreateModal(false);
              } else {
                setPinterestPanelTab('guardados');
                setShowCreateModal(true);
              }
            }}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer relative border ${
              showCreateModal && pinterestPanelTab === 'guardados'
                ? 'bg-[#EBF3F9] border-[#0072CE]/40 text-[#0072CE]'
                : 'border-transparent text-[#002848] hover:bg-[#F0F7FD] hover:text-[#0072CE]'
            }`}
            title="Vocabulario SRS Guardado"
          >
            <Bookmark size={20} strokeWidth={2.2} />
            <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-sm bg-[#0072CE] text-white text-[10px] font-mono font-bold flex items-center justify-center">
              {savedCount}
            </span>
          </button>
        </div>

        {/* BARRA DE BÚSQUEDA ACADÉMICA KEELELEEK */}
        <div className="flex-1 max-w-3xl mx-2 relative">
          <form onSubmit={handleSearchSubmit} className="w-full">
            <div
              className={`relative flex items-center w-full h-10 px-3.5 rounded-xl transition-all duration-200 ${
                searchFocused
                  ? 'bg-white shadow-sm ring-2 ring-[#0072CE]/20 border border-[#0072CE]'
                  : 'bg-[#F8FAFC] hover:bg-slate-100/80 border border-slate-200/90'
              }`}
            >
              <Search
                size={17}
                className={`shrink-0 transition-colors mr-2.5 ${
                  searchFocused ? 'text-[#0072CE]' : 'text-slate-500'
                }`}
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setSearchFocused(false);
                }}
                placeholder={
                  t('searchPlaceholderLong') ||
                  (currentLang === 'en'
                    ? 'Search words in Estonian, 14 cases, phrases, modules A1–C1...'
                    : currentLang === 'et'
                    ? 'Otsi eesti sõnu, 14 käänet, väljendeid, mooduleid A1–C1...'
                    : 'Buscar palabras en estonio, los 14 casos, frases, módulos A1–C1...')
                }
                className="w-full bg-transparent border-none outline-none text-xs sm:text-sm font-medium text-[#111111] placeholder:text-slate-400 font-sans"
              />
              {searchTerm ? (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="p-1 rounded-md hover:bg-slate-200 text-slate-400 hover:text-[#111111] cursor-pointer mr-1"
                  title="Borrar texto"
                >
                  <X size={14} />
                </button>
              ) : (
                searchFocused && (
                  <span className="hidden sm:inline-block text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-sm border border-slate-200">
                    Esc
                  </span>
                )
              )}
            </div>
          </form>

          {/* Panel de Resultados Académicos en Vivo */}
          {searchFocused && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setSearchFocused(false)}
              />

              <div className="absolute left-0 right-0 top-12 bg-white rounded-xl shadow-xl border border-slate-200 z-50 text-left overflow-hidden flex flex-col max-h-[460px] animate-in fade-in duration-150">
                {searchTerm.trim().length > 0 ? (
                  <>
                    {/* Pestañas de filtro por categoría */}
                    <div className="px-3 bg-slate-50/70 border-b border-slate-200 flex items-center gap-1 overflow-x-auto no-scrollbar shrink-0">
                      {[
                        { key: 'todos', label: `${t('searchTabAll') || 'Todos'} (${searchCategoryCounts.todos})` },
                        { key: 'casos', label: `${t('searchTabCases') || '14 Casos'} (${searchCategoryCounts.casos})` },
                        { key: 'vocab', label: `${t('searchTabVocab') || 'Vocabulario'} (${searchCategoryCounts.vocab})` },
                        { key: 'guardados', label: `${t('searchTabSaved') || 'SRS'} (${searchCategoryCounts.guardados})` },
                        { key: 'secciones', label: `${t('searchTabSections') || 'Secciones'} (${searchCategoryCounts.secciones})` }
                      ]
                        .filter((tab) => tab.key === 'todos' || searchCategoryCounts[tab.key] > 0)
                        .map((tab) => (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => setSearchFilterTab(tab.key)}
                            className={`px-2.5 py-2 text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer border-b-2 -mb-px ${
                              searchFilterTab === tab.key
                                ? 'border-[#0072CE] text-[#0072CE]'
                                : 'border-transparent text-slate-600 hover:text-[#111111]'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                    </div>

                    {/* Barra de inserción de letras estonias */}
                    <div className="px-3 py-1.5 bg-white border-b border-slate-100 flex items-center justify-between text-[11px] shrink-0">
                      <span className="text-slate-500 font-semibold text-[10.5px]">{t('searchInsertLetter') || 'Insertar letra estonia:'}</span>
                      <div className="flex items-center gap-1">
                        {['õ', 'ä', 'ö', 'ü', 'š', 'ž'].map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => handleInsertEstonianChar(c)}
                            className="w-6 h-6 rounded-sm bg-[#EBF3F9] hover:bg-[#0072CE] hover:text-white text-[#0072CE] border border-[#D4E6F4] font-bold text-xs flex items-center justify-center transition-colors cursor-pointer"
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Lista de resultados en vivo */}
                    <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar-blue">
                      {filteredSearchResults.length === 0 ? (
                        <div className="py-7 text-center px-4 space-y-2">
                          <p className="text-xs font-bold text-slate-700">{t('searchNoResults') || 'Sin coincidencias directas para'} "{searchTerm}"</p>
                          <p className="text-[11px] text-slate-500">{t('searchNoResultsSub') || 'Puedes buscar en el vocabulario completo o pulsar Enter.'}</p>
                          <button
                            type="button"
                            onClick={() => {
                              navigate(`/vocabulario?search=${encodeURIComponent(searchTerm)}`);
                              setSearchFocused(false);
                            }}
                            className="px-3.5 py-1.5 rounded-lg bg-[#0072CE] text-white text-xs font-bold hover:bg-[#005bb0] cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <span>{t('searchSearchInVocab') || 'Buscar en Vocabulario'}</span>
                            <ArrowUpRight size={13} />
                          </button>
                        </div>
                      ) : (
                        filteredSearchResults.slice(0, 10).map((r) => (
                          <div
                            key={r.id}
                            onClick={() => handleSelectSearchResult(r)}
                            className="p-2.5 rounded-lg hover:bg-[#F0F7FD] border border-transparent hover:border-[#0072CE]/25 flex items-center justify-between transition-all cursor-pointer group"
                          >
                            <div className="flex items-center gap-3 min-w-0 pr-3">
                              <div className="w-8 h-8 rounded-md bg-slate-100 group-hover:bg-white flex items-center justify-center shrink-0 border border-slate-200/80 transition-colors">
                                {r.iconType === 'caso' ? (
                                  <BookOpen size={15} className="text-[#0072CE]" />
                                ) : r.iconType === 'guardado' ? (
                                  <Bookmark size={15} className="text-[#002848]" />
                                ) : r.iconType === 'vocab' ? (
                                  <Layers size={15} className="text-slate-600" />
                                ) : (
                                  <Compass size={15} className="text-[#0072CE]" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                  <h4 className="text-xs font-bold text-[#111111] group-hover:text-[#0072CE] truncate transition-colors">
                                    {r.title}
                                  </h4>
                                  <span className={`px-1.5 py-0.5 rounded-sm text-[9.5px] font-bold font-mono uppercase tracking-wider ${r.badgeColor}`}>
                                    {r.badge}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500 truncate font-medium">
                                  {r.subtitle}
                                </p>
                              </div>
                            </div>
                            <ArrowUpRight
                              size={14}
                              className="text-slate-300 group-hover:text-[#0072CE] group-hover:translate-x-0.5 transition-transform shrink-0"
                            />
                          </div>
                        ))
                      )}
                    </div>

                    {/* Pie de búsqueda */}
                    <div className="py-2 px-3 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500 shrink-0">
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="font-bold text-[#0072CE] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>{t('searchSearchInAll') || 'Buscar en vocabulario completo'}</span>
                        <ArrowUpRight size={12} />
                      </button>
                      <span className="text-[10px] text-slate-400 font-mono">{t('searchPressEnter') || '↵ Enter para buscar'}</span>
                    </div>
                  </>
                ) : (
                  /* Vista inicial de accesos académicos rápidos */
                  <div className="p-4 space-y-3.5">
                    {/* Accesos temáticos estructurados */}
                    <div>
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className="w-1 h-3 bg-[#0072CE] rounded-xs" />
                        <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#002848]">
                          {t('searchQuickExplore') || 'Accesos rápidos de estudio'}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { label: 'Los 14 Casos', query: 'caso' },
                          { label: 'Tere tulemast', query: 'tere tulemast' },
                          { label: 'Verbo olema', query: 'olema' },
                          { label: 'Telliskivi A1', query: 'telliskivi' },
                          { label: 'Jerga IT Tallinn', query: 'it' },
                          { label: 'Números 1–10', query: 'üks' },
                          { label: 'Töövihik', query: 'cuaderno' }
                        ].map((chip) => (
                          <button
                            key={chip.label}
                            type="button"
                            onClick={() => {
                              setSearchTerm(chip.query);
                              setSearchFocused(true);
                            }}
                            className="px-2.5 py-1 rounded-md bg-white hover:bg-[#EBF3F9] hover:text-[#0072CE] text-xs font-semibold text-[#002848] transition-colors cursor-pointer border border-slate-200 hover:border-[#0072CE]/40"
                          >
                            {chip.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Letras estonias especiales */}
                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] text-slate-600 font-semibold">{t('searchEstonianKeys') || 'Caracteres estonios:'}</span>
                      <div className="flex items-center gap-1">
                        {['õ', 'ä', 'ö', 'ü', 'š', 'ž'].map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => handleInsertEstonianChar(c)}
                            className="w-7 h-7 rounded-md bg-[#EBF3F9] hover:bg-[#0072CE] hover:text-white text-[#0072CE] border border-[#D4E6F4] font-bold text-xs flex items-center justify-center transition-colors cursor-pointer"
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Búsquedas recientes */}
                    {recentSearches.length > 0 && (
                      <div className="pt-2.5 border-t border-slate-100">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                            {t('searchRecent') || 'Búsquedas recientes'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setRecentSearches([])}
                            className="text-[10.5px] text-slate-400 hover:text-red-600 font-semibold cursor-pointer"
                          >
                            {t('searchClearHistory') || 'Borrar historial'}
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {recentSearches.map((item) => (
                            <div
                              key={item}
                              onClick={() => {
                                setSearchTerm(item);
                                setSearchFocused(true);
                              }}
                              className="px-2.5 py-1 rounded-md bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 flex items-center gap-1.5 cursor-pointer transition-colors"
                            >
                              <span>{item}</span>
                              <button
                                type="button"
                                onClick={(e) => handleRemoveRecentSearch(e, item)}
                                className="text-slate-400 hover:text-[#111111]"
                              >
                                <X size={11} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* LADO DERECHO: Notificaciones, Selector de Idioma y Avatar */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* NOTIFICACIONES */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNotifications(!showNotifications)}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors relative cursor-pointer border ${
                showNotifications
                  ? 'bg-[#EBF3F9] border-[#0072CE]/40 text-[#0072CE]'
                  : 'border-transparent hover:bg-slate-100 text-[#002848]'
              }`}
              title="Centro de Notificaciones"
            >
              <Bell size={18} strokeWidth={2} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-sm bg-[#0072CE] text-white text-[10px] font-mono font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowNotifications(false)}
                />
                <div className="absolute right-0 top-11 w-[305px] sm:w-[335px] bg-white rounded-2xl shadow-xl border border-slate-200/90 z-50 text-left overflow-hidden flex flex-col max-h-[385px]">
                  {/* CABECERA COMPACTA CON ACCIONES Y CONTADOR */}
                  <div className="p-3 pb-2 border-b border-slate-100 shrink-0 bg-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[13px] font-black text-slate-900 tracking-tight">
                          {t('notifications') || 'Notificaciones'}
                        </span>
                        {unreadCount > 0 ? (
                          <span className="px-1.5 py-0.2 rounded-full bg-blue-50 text-[#0072CE] text-[9.5px] font-bold font-mono border border-blue-100">
                            {unreadCount} {t('newNotificationsBadge') || 'nuevas'}
                          </span>
                        ) : (
                          <span className="px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-500 text-[9.5px] font-bold">
                            {t('upToDate') || 'Al día'}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        {unreadCount > 0 && (
                          <button
                            type="button"
                            onClick={handleMarkAllAsRead}
                            className="px-1.5 py-0.5 rounded-md hover:bg-slate-100 text-slate-600 hover:text-[#0072CE] text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                            title="Marcar todas como leídas"
                          >
                            <CheckCheck size={12} />
                            <span>{t('readAll') || 'Leer todas'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setShowNotifications(false)}
                          className="w-6 h-6 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
                          title="Cerrar"
                        >
                          <X size={13} />
                        </button>
                      </div>
                    </div>

                    {/* FILTROS / PÍLDORAS */}
                    <div className="flex items-center gap-1.5 mt-2">
                      {[
                        { key: 'todas', label: `${t('tabAll') || 'Todas'} (${activeNotifications.length})` },
                        { key: 'no_leidas', label: `${currentLang === 'en' ? 'Unread' : currentLang === 'et' ? 'Lugemata' : 'No leídas'} (${unreadCount})` },
                        { key: 'srs', label: 'SRS' }
                      ].map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setNotifFilter(tab.key)}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                            notifFilter === tab.key
                              ? 'bg-[#111111] text-white shadow-2xs'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* LISTA COMPACTA DE NOTIFICACIONES */}
                  <div className="flex-1 overflow-y-auto p-2 space-y-1.5 custom-scrollbar-blue max-h-[225px]">
                    {filteredNotifications.length === 0 ? (
                      <div className="py-7 text-center flex flex-col items-center justify-center space-y-1.5">
                        <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
                          <Inbox size={18} />
                        </div>
                        <p className="text-[11px] font-bold text-slate-700">
                          {t('noPendingNotifs') || 'Sin notificaciones pendientes'}
                        </p>
                        <p className="text-[10px] text-slate-400 max-w-[200px] leading-tight">
                          {notifFilter === 'no_leidas'
                            ? (currentLang === 'en' ? 'You have read all notifications.' : currentLang === 'et' ? 'Kõik teated on loetud.' : 'Has leído todas tus notificaciones.')
                            : (currentLang === 'en' ? 'Your inbox is fully up to date.' : currentLang === 'et' ? 'Sinu postkast on ajakohane.' : 'Tu bandeja está completamente al día.')}
                        </p>
                      </div>
                    ) : (
                      filteredNotifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => handleMarkAsRead(n.id)}
                          className={`p-2.5 rounded-xl border transition-all relative group cursor-pointer ${
                            n.read
                              ? 'bg-white border-slate-200/70 hover:border-slate-300'
                              : 'bg-[#F0F7FD]/80 border-[#BFDBFE]/80 shadow-2xs hover:bg-[#EBF5FB]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            {/* Icono con badge temático */}
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border mt-0.5 ${renderNotifBadgeColor(
                                n.type
                              )}`}
                            >
                              {renderNotifIcon(n.type)}
                            </div>

                            <div className="flex-1 min-w-0 pr-5">
                              <div className="flex items-center gap-1.5 mb-0.5">
                                <span className="text-[9px] font-extrabold font-mono tracking-wider uppercase text-slate-500">
                                  {n.tag}
                                </span>
                                <span className="text-slate-300">•</span>
                                <span className="text-[9.5px] text-slate-400 font-medium">
                                  {n.time}
                                </span>
                                {!n.read && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#0072CE] shrink-0 inline-block ml-auto" />
                                )}
                              </div>

                              <h4
                                className={`text-[11.5px] font-bold leading-tight mb-0.5 ${
                                  n.read ? 'text-slate-800' : 'text-slate-900 font-black'
                                }`}
                              >
                                {n.title}
                              </h4>

                              <p className="text-[10.5px] text-slate-600 leading-snug line-clamp-2 mb-1.5">
                                {n.description}
                              </p>

                              {n.actionText && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleMarkAsRead(n.id);
                                    setShowNotifications(false);
                                    if (n.actionTab) {
                                      setShowCreateModal(true);
                                      setPinterestPanelTab(n.actionTab);
                                    } else if (n.actionPath) {
                                      navigate(n.actionPath);
                                    }
                                  }}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0072CE] hover:bg-[#005bb0] text-white text-[10px] font-bold shadow-2xs transition-all active:scale-95 cursor-pointer"
                                >
                                  <span>{n.actionText}</span>
                                  <ArrowUpRight size={11} />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Botón para descartar notificación en hover */}
                          <button
                            type="button"
                            onClick={(e) => handleDismissNotification(e, n.id)}
                            className="absolute top-2 right-2 w-5 h-5 rounded-full hover:bg-slate-200/80 text-slate-400 hover:text-slate-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            title="Descartar notificación"
                          >
                            <X size={11} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {/* PIE DE PÁGINA COMPACTO */}
                  <div className="py-2 px-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setShowNotifications(false);
                        navigate('/ruta');
                      }}
                      className="text-[10.5px] font-bold text-[#0072CE] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Compass size={12} />
                      <span>{t('goToPlan') || (currentLang === 'en' ? 'Go to study plan' : currentLang === 'et' ? 'Mine õpiteele' : 'Ir a mi plan')}</span>
                    </button>

                    {activeNotifications.length > 0 && (
                      <button
                        type="button"
                        onClick={handleClearAllNotifications}
                        className="text-[10px] font-semibold text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1 cursor-pointer"
                        title={t('clearAll') || 'Borrar todas las notificaciones'}
                      >
                        <Trash2 size={11} />
                        <span>{t('clearAll') || (currentLang === 'en' ? 'Clear all' : currentLang === 'et' ? 'Puhasta kõik' : 'Limpiar todo')}</span>
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* SELECTOR DE IDIOMA: 🇪🇸 ES ⌵ */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1.5 px-2 py-1.5 rounded-full hover:bg-slate-100 text-xs font-bold text-slate-800 transition-colors cursor-pointer"
            >
              <FlagIcon lang={currentLang === 'et' ? 'et' : currentLang} size={16} />
              <span className="font-sans font-bold">{currentLanguageObj.label}</span>
              <ChevronDown size={14} className="text-slate-400" />
            </button>

            {showLangMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowLangMenu(false)}
                />
                <div className="absolute right-0 top-11 w-44 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-50 text-left">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLanguage(l.code);
                        setShowLangMenu(false);
                      }}
                      className="w-full px-3.5 py-2 hover:bg-slate-50 flex items-center justify-between text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <FlagIcon lang={l.code === 'et' ? 'et' : l.code} size={14} />
                        <span>{l.native}</span>
                      </div>
                      {currentLang === l.code && (
                        <Check size={14} className="text-[#0072CE]" />
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* AVATAR: Círculo Azul con J blanca y Chevron ⌵ */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-1.5 pl-1 pr-1 py-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-[#0072CE] text-white font-bold text-sm flex items-center justify-center shadow-xs">
                {initial}
              </div>
              <ChevronDown size={14} className="text-slate-400" />
            </button>

            {showUserMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowUserMenu(false)}
                />
                <div className="absolute right-0 top-12 w-60 bg-white rounded-3xl shadow-xl border border-slate-200 p-3 z-50 text-left space-y-2">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <span className="text-[11px] font-bold text-slate-400 block font-mono uppercase tracking-wider">
                      {t('active') || (currentLang === 'en' ? 'Active session' : currentLang === 'et' ? 'Aktiivne seanss' : 'Sesión activa')}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 truncate">
                      {studentName}
                    </h4>
                    <span className="text-[11px] text-slate-500 truncate block">
                      {user?.email}
                    </span>
                  </div>

                  <div className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setShowUserMenu(false);
                        navigate('/profile');
                      }}
                      className="w-full px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 text-left flex items-center gap-2 cursor-pointer"
                    >
                      <User size={14} />
                      <span>{t('myProfile') || 'Mi Perfil y Progreso'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowUserMenu(false);
                        navigate('/vocabulario');
                      }}
                      className="w-full px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 text-left flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <Bookmark size={14} />
                        <span>{t('nav_vocabulario') || 'Vocabulario'} SRS</span>
                      </div>
                      <span className="font-mono text-[10px] text-[#0072CE] font-bold">
                        {savedVocab.length}
                      </span>
                    </button>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full px-3 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 text-left flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut size={14} />
                      <span>{t('logout') || 'Cerrar Sesión'}</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* TOAST FLOTANTE GLOBAL */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
};

export default Header;
