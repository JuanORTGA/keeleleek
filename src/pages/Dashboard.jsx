import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Play,
  Volume2,
  Bookmark,
  ArrowUpRight,
  Flame,
  Check,
  Compass,
  BookmarkCheck,
  MoreHorizontal,
  Copy,
  Share2,
  ExternalLink
} from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import { useLesson } from '../hooks/useLesson';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useAuthContext } from '../context/AuthContext';
import { useSaveVocabularyMutation } from '../queries/useLessonQueries';
import { useUIStore } from '../stores/useUIStore';
import { useTranslation } from '../stores/useLanguageStore';

// Importación directa de activos para garantizar que Vite los empaquete y resuelva
import alfabetoEstonioImg from '../assets/images/level-intro-bg.jpeg';
import heroTallinnImg from '../assets/images/hero-tallinn.jpeg';
import lifestyleImg from '../assets/images/lifestyle-balance.jpeg';
import aboutDigitalImg from '../assets/images/about-digital.jpeg';
import culturaImg from '../assets/images/comunicacion-y-cultura.jpg';
import cotidianaImg from '../assets/images/la-vida-cotidiana.jpg';
import hogarImg from '../assets/images/el-hogar-y-la-ciudad.jpg';

const PINTEREST_CARDS_DATA = [
  {
    id: 'p1_tallinn',
    type: 'photo',
    image: heroTallinnImg,
    category: 'dialogos',
    categories: ['todo', 'dialogos', 'cultura'],
    tag: 'Vanalinn · Tallin',
    level: 'A1',
    estonio: 'Tere tulemast Eestisse!',
    fonetica: '[te-re tu-le-mast ees-tis-se]',
    espanol: '¡Bienvenido a Estonia!',
    contexto: 'Eesti adopta el caso ilativo (Eestisse) para indicar movimiento hacia el interior del país.',
    imageAspect: 'aspect-[4/3]',
    link: '/situaciones'
  },
  {
    id: 'p2_inesivo',
    type: 'editorial',
    category: 'casos',
    categories: ['todo', 'casos'],
    tag: 'Inesivo (-s)',
    level: 'A1',
    estonio: 'Tallinnas',
    fonetica: '[tal-lin-nas]',
    espanol: 'En Tallin (dentro de la ciudad)',
    contexto: 'Terminación -s para indicar ubicación interior ("dentro de"). Regla de gradación: Tallinna + s.',
    palette: 'bg-[#FDFBF7] text-slate-900 border border-[#EFE8DC]',
    accentColor: 'text-[#0072CE]',
    badgeBg: 'bg-[#0072CE]/10 text-[#0072CE]',
    link: '/gramatica'
  },
  {
    id: 'p3_tech',
    type: 'editorial',
    category: 'it',
    categories: ['todo', 'it'],
    tag: 'IT & Startups',
    level: 'B1',
    estonio: 'Lähtekood',
    fonetica: '[läh-te-kood]',
    espanol: 'Código fuente',
    contexto: 'Vocabulario tech usado a diario en unicornios estonios como Bolt, Wise y Veriff en Telliskivi.',
    palette: 'bg-[#111111] text-white',
    accentColor: 'text-blue-400',
    badgeBg: 'bg-white/15 text-white',
    link: '/it-estonio'
  },
  {
    id: 'p4_cafe',
    type: 'photo',
    image: lifestyleImg,
    category: 'dialogos',
    categories: ['todo', 'dialogos', 'vocabulario'],
    tag: 'Cafetería Telliskivi',
    level: 'A1',
    estonio: 'Üks kohv kaasa, palun!',
    fonetica: '[üks kohv kaa-sa, pa-lun]',
    espanol: '¡Un café para llevar, por favor!',
    contexto: 'Fórmula cotidiana estándar: kaasa (consigo / para llevar) + palun (por favor).',
    imageAspect: 'aspect-[16/10]',
    link: '/situaciones'
  },
  {
    id: 'p5_proverb',
    type: 'editorial',
    category: 'cultura',
    categories: ['todo', 'cultura'],
    tag: 'Cultura & Tradición',
    level: 'A1–B1',
    estonio: 'Tasa sõuad, kaugele jõuad',
    fonetica: '[ta-sa sõu-ad, kau-ge-le jõu-ad]',
    espanol: 'Remas despacio, llegas lejos',
    contexto: 'El proverbio nacional estonio sobre la perseverancia nórdica y el progreso sereno.',
    palette: 'bg-[#F5F2EB] text-[#111111] border border-[#E5E0D5]',
    accentColor: 'text-[#0072CE]',
    badgeBg: 'bg-[#E6E1D6] text-[#111111]',
    link: '/blog'
  },
  {
    id: 'p6_digital',
    type: 'photo',
    image: aboutDigitalImg,
    category: 'it',
    categories: ['todo', 'it'],
    tag: 'e-Estonia Tech',
    level: 'B1',
    estonio: 'Digiallkiri',
    fonetica: '[di-gi-all-ki-ri]',
    espanol: 'Firma digital criptográfica',
    contexto: 'El 99.8% de trámites en Estonia se firman con ID-kaart o Smart-ID desde el móvil.',
    imageAspect: 'aspect-[4/3]',
    link: '/it-estonio'
  },
  {
    id: 'p7_cortesia',
    type: 'editorial',
    category: 'fundamentos',
    categories: ['todo', 'fundamentos', 'vocabulario'],
    tag: 'Cortesía A1',
    level: 'A1',
    estonio: 'Palun vabandust!',
    fonetica: '[pa-lun va-ban-dust]',
    espanol: '¡Disculpe! / ¡Perdón!',
    contexto: 'Fórmula de cortesía formal imprescindible en transporte público o comercios.',
    palette: 'bg-[#EBF3F9] text-[#0D233A] border border-[#D5E4F0]',
    accentColor: 'text-[#0072CE]',
    badgeBg: 'bg-[#D4E6F4] text-[#0072CE]',
    link: '/vocabulario'
  },
  {
    id: 'p8_comitativo',
    type: 'editorial',
    category: 'casos',
    categories: ['todo', 'casos'],
    tag: 'Comitativo (-ga)',
    level: 'A1',
    estonio: 'Sõbraga kohvikus',
    fonetica: '[sõb-ra-ga koh-vi-kus]',
    espanol: 'En la cafetería con un amigo',
    contexto: 'Sõber (amigo) toma sufijo -ga para indicar compañía ("con"). Kohvik toma -us (inesivo).',
    palette: 'bg-[#1A2E29] text-[#F4F7F5]',
    accentColor: 'text-[#7CE0C3]',
    badgeBg: 'bg-white/15 text-white',
    link: '/gramatica'
  },
  {
    id: 'p9_unesco',
    type: 'photo',
    image: culturaImg,
    category: 'cultura',
    categories: ['todo', 'cultura'],
    tag: 'Patrimonio UNESCO',
    level: 'A2',
    estonio: 'Laulupidu',
    fonetica: '[lau-lu-pi-du]',
    espanol: 'Festival de la Canción Estonia',
    contexto: 'Celebrado en Tallin cada 5 años con más de 30,000 cantantes corales reunidos.',
    imageAspect: 'aspect-[16/10]',
    link: '/blog'
  },
  {
    id: 'p10_elativo',
    type: 'editorial',
    category: 'casos',
    categories: ['todo', 'casos'],
    tag: 'Elativo (-st)',
    level: 'A1',
    estonio: 'Ma räägin eesti keelest',
    fonetica: '[ma rää-gin ees-ti kee-lest]',
    espanol: 'Hablo del idioma estonio',
    contexto: 'El verbo rääkima (hablar) rige el caso elativo (-st) para indicar el tema del que se habla.',
    palette: 'bg-[#0072CE] text-white',
    accentColor: 'text-white',
    badgeBg: 'bg-white/20 text-white',
    link: '/gramatica'
  },
  {
    id: 'p11_cotidiana',
    type: 'photo',
    image: cotidianaImg,
    category: 'dialogos',
    categories: ['todo', 'dialogos', 'fundamentos'],
    tag: 'Vida Cotidiana',
    level: 'A1',
    estonio: 'Kus on peatus?',
    fonetica: '[kus on pea-tus]',
    espanol: '¿Dónde está la parada?',
    contexto: 'Peatus (parada de bus o tranvía). El transporte en Tallin es 100% verde y digital.',
    imageAspect: 'aspect-[4/3]',
    link: '/situaciones'
  },
  {
    id: 'p12_allativo',
    type: 'editorial',
    category: 'casos',
    categories: ['todo', 'casos'],
    tag: 'Alativo (-le)',
    level: 'A1',
    estonio: 'Saada mulle sõnum',
    fonetica: '[saa-da mul-le sõ-num]',
    espanol: 'Envíame un mensaje',
    contexto: 'Mulle es el alativo irregular de mina (yo): "a mí / para mí".',
    palette: 'bg-[#2E1A47] text-[#FAF5FF]',
    accentColor: 'text-purple-300',
    badgeBg: 'bg-white/15 text-white',
    link: '/gramatica'
  },
  {
    id: 'p13_techui',
    type: 'editorial',
    category: 'it',
    categories: ['it', 'todo'],
    tag: 'IT & Startups',
    level: 'B1',
    estonio: 'Kasutajaliides',
    fonetica: '[ka-su-ta-ja-lii-des]',
    espanol: 'Interfaz de usuario (UI)',
    contexto: 'Composición de kasutaja (usuario) y liides (interfaz o conector).',
    palette: 'bg-[#111111] text-white',
    accentColor: 'text-blue-300',
    badgeBg: 'bg-white/15 text-white',
    link: '/it-estonio'
  },
  {
    id: 'p14_sauna',
    type: 'photo',
    image: hogarImg,
    category: 'cultura',
    categories: ['todo', 'cultura'],
    tag: 'Tradición Estonia',
    level: 'A2',
    estonio: 'Saun ja viht',
    fonetica: '[saun ja viht]',
    espanol: 'Sauna y ramas de abedul',
    contexto: 'La sauna de humo estonia es Patrimonio Inmaterial UNESCO. La viht reactiva la circulación en invierno.',
    imageAspect: 'aspect-[16/10]',
    link: '/blog'
  },
  {
    id: 'p15_harno',
    type: 'editorial',
    category: 'tableros',
    categories: ['tableros', 'todo'],
    tag: 'Certificación HARNO',
    level: 'A1–C1',
    estonio: 'Harno Keeletase',
    fonetica: '[har-no kee-le-ta-se]',
    espanol: 'Marco Oficial de Niveles de Idioma',
    contexto: 'Estructura estándar de certificación estatal en la República de Estonia (Haridus- ja Noorteamet).',
    palette: 'bg-[#FDFBF7] text-slate-900 border border-[#EFE8DC]',
    accentColor: 'text-[#0072CE]',
    badgeBg: 'bg-[#0072CE]/10 text-[#0072CE]',
    link: '/ruta'
  }
];

const PINTEREST_CARD_TRANSLATIONS = {
  p1_tallinn: {
    en: { trans: 'Welcome to Estonia!', context: 'Eesti adopts the illative case (Eestisse) to indicate movement into the country.', tag: 'Old Town · Tallinn' },
    et: { trans: 'Tere tulemast Eestisse!', context: 'Sõna Eesti võtab sisseütleva käände (Eestisse), väljendades liikumist riigi sisse.', tag: 'Vanalinn · Tallinn' }
  },
  p2_inesivo: {
    en: { trans: 'In Tallinn (inside the city)', context: 'Ending -s indicates internal location ("inside"). Gradation rule: Tallinna + s.', tag: 'Inessive (-s)' },
    et: { trans: 'Tallinnas (linna sees)', context: 'Lõpp -s väljendab siseasukohta ("sees"). Astmevahelduse tüvi: Tallinna + s.', tag: 'Seesütlev (-s)' }
  },
  p3_tech: {
    en: { trans: 'Source code', context: 'Tech vocabulary used daily in Estonian unicorns like Bolt, Wise and Veriff in Telliskivi.', tag: 'IT & Startups' },
    et: { trans: 'Lähtekood', context: 'Igapäevane IT-sõnavara Eesti ükssarvikutes nagu Bolt, Wise ja Veriff Telliskivis.', tag: 'IT ja idufirmad' }
  },
  p4_cafe: {
    en: { trans: 'A takeaway coffee, please!', context: 'Standard everyday formula: kaasa (takeaway / along) + palun (please).', tag: 'Telliskivi Cafe' },
    et: { trans: 'Üks kohv kaasa, palun!', context: 'Igapäevane viisakas väljend kohvikus: kaasa + palun.', tag: 'Telliskivi kohvik' }
  },
  p5_proverb: {
    en: { trans: 'Row slowly, you go far', context: 'The national Estonian proverb about Nordic perseverance and steady progress.', tag: 'Culture & Tradition' },
    et: { trans: 'Tasa sõuad, kaugele jõuad', context: 'Eesti tuntuim vanasõna rahuliku ja järjekindla edasiliikumise kohta.', tag: 'Kultuur ja traditsioon' }
  },
  p6_digital: {
    en: { trans: 'Cryptographic digital signature', context: '99.8% of public services in Estonia are signed with ID-card or Smart-ID from mobile.', tag: 'e-Estonia Tech' },
    et: { trans: 'Krüptograafiline digiallkiri', context: '99,8% Eesti avalikest teenustest allkirjastatakse digitaalselt ID-kaardi või Smart-ID-ga.', tag: 'e-Eesti tehnoloogia' }
  },
  p7_cortesia: {
    en: { trans: 'Excuse me! / I am sorry!', context: 'Essential formal politeness phrase for public transit and shops.', tag: 'A1 Politeness' },
    et: { trans: 'Palun vabandust! / Vabandage!', context: 'Igapäevane viisakusväljend ühistranspordis ja teeninduses.', tag: 'Viisakus A1' }
  },
  p8_comitativo: {
    en: { trans: 'In the cafe with a friend', context: 'Sõber (friend) takes suffix -ga for companionship ("with"). Kohvik takes -us (inessive).', tag: 'Comitative (-ga)' },
    et: { trans: 'Kohvikus koos sõbraga', context: 'Kaasaütlev kääne (-ga) väljendab koosolemist ("kellega?"). Kohvikus on seesütlev.', tag: 'Kaasaütlev (-ga)' }
  },
  p9_unesco: {
    en: { trans: 'Estonian Song Celebration', context: 'Celebrated in Tallinn every 5 years with over 30,000 choir singers gathered.', tag: 'UNESCO Heritage' },
    et: { trans: 'Üldlaulupidu', context: 'UNESCO vaimne pärand: toimub Tallinnas iga 5 aasta tagant enam kui 30 000 lauljaga.', tag: 'UNESCO pärand' }
  },
  p10_elativo: {
    en: { trans: 'I speak about the Estonian language', context: 'The verb rääkima (to speak) governs the elative case (-st) for the topic discussed.', tag: 'Elative (-st)' },
    et: { trans: 'Räägin eesti keelest', context: 'Tegusõna rääkima nõuab seestütlevat käänet (-st), tähistades teemat.', tag: 'Seestütlev (-st)' }
  },
  p11_cotidiana: {
    en: { trans: 'Where is the bus stop?', context: 'Peatus (bus or tram stop). Public transport in Tallinn is 100% green and digital.', tag: 'Everyday Life' },
    et: { trans: 'Kus asub peatus?', context: 'Bussi- või trammipeatus. Tallinna ühistransport on elanikele tasuta ja digitaalne.', tag: 'Igapäevane elu' }
  },
  p12_allativo: {
    en: { trans: 'Send me a message', context: 'Mulle is the irregular allative of mina (I): "to me / for me".', tag: 'Allative (-le)' },
    et: { trans: 'Saada mulle sõnum', context: 'Mulle on asesõna mina alaleütlev vorm: "kellele?".', tag: 'Alaleütlev (-le)' }
  },
  p13_techui: {
    en: { trans: 'User interface (UI)', context: 'Compound of kasutaja (user) and liides (interface or connector).', tag: 'IT & Startups' },
    et: { trans: 'Kasutajaliides (UI)', context: 'Liitsõna: kasutaja + liides. Oluline mõiste igapäevases tarkvaraarenduses.', tag: 'IT ja idufirmad' }
  },
  p14_sauna: {
    en: { trans: 'Sauna and birch whisk', context: 'The Estonian smoke sauna is UNESCO Intangible Heritage. The viht boosts circulation in winter.', tag: 'Estonian Tradition' },
    et: { trans: 'Eesti saun ja kaseviht', context: 'Suitsusaun on UNESCO kultuuripärand. Kaseviht ergutab talvel vereringet.', tag: 'Eesti traditsioon' }
  },
  p15_harno: {
    en: { trans: 'Official Language Framework', context: 'Standard state certification framework in the Republic of Estonia (Haridus- ja Noorteamet).', tag: 'HARNO Certification' },
    et: { trans: 'Ametlikud keeletasemed', context: 'Eesti Vabariigi ametlik riiklik keeleoskustasemete süsteem (Haridus- ja Noorteamet).', tag: 'HARNO tasemeeksamid' }
  }
};

const getCardTranslation = (card, lang) => {
  if (lang === 'en') {
    const item = PINTEREST_CARD_TRANSLATIONS[card.id]?.en;
    return {
      tag: item?.tag || card.tag,
      text: item?.trans || card.espanol,
      context: item?.context || card.contexto
    };
  }
  if (lang === 'et') {
    const item = PINTEREST_CARD_TRANSLATIONS[card.id]?.et;
    return {
      tag: item?.tag || card.tag,
      text: item?.trans || card.estonio,
      context: item?.context || card.contexto
    };
  }
  return {
    tag: card.tag,
    text: card.espanol,
    context: card.contexto
  };
};

export const Dashboard = () => {
  const navigate = useNavigate();
  const { profile, completedLessons = [] } = useProgress();
  const { modules = [] } = useLesson();
  const { speak } = useSpeechSynthesis();
  const { user } = useAuthContext();
  const { currentLang, t } = useTranslation();
  const saveVocabMutation = useSaveVocabularyMutation();
  const showToast = useUIStore((s) => s.showToast);

  const [activeTab, setActiveTab] = useState('todo');
  const [isSavedQuote, setIsSavedQuote] = useState(false);
  const [savedCardIds, setSavedCardIds] = useState(new Set());
  const [activeMenuId, setActiveMenuId] = useState(null);

  const safeModules = Array.isArray(modules) ? modules : [];
  const totalLessons = safeModules.reduce((acc, m) => acc + (m.lessons?.length || 0), 0);
  const completedCount = completedLessons.length;
  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const categories = [
    { id: 'todo', label: t('cat_todo') || (currentLang === 'en' ? 'All for you' : currentLang === 'et' ? 'Kõik sulle' : 'Todo para ti') },
    { id: 'fundamentos', label: t('cat_fundamentos') || (currentLang === 'en' ? 'A1 Fundamentals' : currentLang === 'et' ? 'A1 Põhialused' : 'A1 Fundamentos') },
    { id: 'casos', label: t('cat_casos') || (currentLang === 'en' ? 'The 14 Cases' : currentLang === 'et' ? '14 käänet' : 'Los 14 Casos') },
    { id: 'vocabulario', label: t('cat_vocabulario') || (currentLang === 'en' ? 'Audio Vocabulary' : currentLang === 'et' ? 'Heliline sõnavara' : 'Vocabulario Sonoro') },
    { id: 'dialogos', label: t('cat_dialogos') || (currentLang === 'en' ? 'Tallinn Dialogues' : currentLang === 'et' ? 'Tallinna dialoogid' : 'Diálogos en Tallin') },
    { id: 'it', label: t('cat_it') || (currentLang === 'en' ? 'IT & Startups' : currentLang === 'et' ? 'IT ja idufirmad' : 'IT & Startups') },
    { id: 'cultura', label: t('cat_cultura') || (currentLang === 'en' ? 'Estonian Culture' : currentLang === 'et' ? 'Eesti kultuur' : 'Cultura Estonia') },
    { id: 'tableros', label: t('cat_tableros') || (currentLang === 'en' ? 'Course Boards' : currentLang === 'et' ? 'Kursuse tahvlid' : 'Tableros de Curso') },
  ];

  const handlePlayAudio = (e, text) => {
    e.stopPropagation();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'et-EE';
        utterance.rate = 0.85;
        window.speechSynthesis.speak(utterance);
      } catch (err) {
        speak(text);
      }
    } else {
      speak(text);
    }
  };

  const handleToggleSaveCard = async (e, card) => {
    e.stopPropagation();
    const newSaved = new Set(savedCardIds);
    const isCurrentlySaved = newSaved.has(card.id);

    if (isCurrentlySaved) {
      newSaved.delete(card.id);
      setSavedCardIds(newSaved);
      showToast?.(`Pin "${card.estonio}" retirado de guardados`);
    } else {
      newSaved.add(card.id);
      setSavedCardIds(newSaved);
      if (user?.id) {
        try {
          await saveVocabMutation.mutateAsync({
            userId: user.id,
            palabra: card.estonio,
            traduccion: card.espanol,
            caso: card.tag,
            ejemplo: card.contexto
          });
        } catch {
          // silent fallback
        }
      }
      showToast?.(`"${card.estonio}" guardado en tu vocabulario SRS`);
    }
  };

  const handleCopyText = (e, text) => {
    e.stopPropagation();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      showToast?.(`"${text}" copiado al portapapeles`);
    }
    setActiveMenuId(null);
  };

  // Filtrado de tarjetas por categoría activa
  const filteredCards = PINTEREST_CARDS_DATA.filter((c) =>
    activeTab === 'todo' ? true : c.categories.includes(activeTab)
  );

  return (
    <div className="w-full font-sans text-left pb-24 select-none space-y-6 max-w-[1520px] mx-auto px-2 sm:px-6">
      {/* ─────────────────────────────────────────────────────────────
          1. FILTROS / PÍLDORAS HORIZONTALES (Exacto a Captura 3 y 4)
          ───────────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveTab(cat.id)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${activeTab === cat.id
                ? 'bg-[#111111] text-white shadow-xs'
                : 'bg-[#EFEFEF] hover:bg-[#E2E2E2] text-[#111111]'
              }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. FILA 1 RAC CON RAC: HERO BANNER (CHICA NÍTIDA) + FRASE DEL DÍA
          ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* CARD 1: HERO "EL ALFABETO ESTONIO" (Captura 3 y 4 con foto nítida de la niña) */}
        <div className="lg:col-span-8 rounded-[28px] bg-[#001D3D] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-xs min-h-[250px] sm:min-h-[270px]">
          {/* Imagen de fondo completa abarcando toda la tarjeta (level-intro-bg.jpeg) */}
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <img
              src={alfabetoEstonioImg}
              alt="El Alfabeto Estonio"
              onError={(e) => {
                e.currentTarget.src = '/images/level-intro-bg.jpeg';
              }}
              className="w-full h-full object-cover object-[68%_center] sm:object-[center_right]"
            />
          </div>

          {/* Gradiente translúcido sobre el lado izquierdo para resaltar el texto manteniendo visible la bandera completa de fondo */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#001D3D]/90 via-[#001D3D]/65 via-45% to-transparent pointer-events-none" />

          {/* Badge superior e indicador de completado */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-white/10 text-white font-sans text-[11px] font-bold backdrop-blur-xs flex items-center gap-1.5 border border-white/10">
              <Sparkles size={12} className="text-blue-300" />
              <span>{currentLang === 'en' ? 'Current level · A1' : currentLang === 'et' ? 'Praegune tase · A1' : 'Nivel actual · A1'}</span>
            </span>

            <span className="px-3 py-1 rounded-full bg-black/40 text-white font-mono text-[10px] font-bold backdrop-blur-xs">
              {progressPercent}% {currentLang === 'en' ? 'completed' : currentLang === 'et' ? 'lõpetatud' : 'completado'}
            </span>
          </div>

          {/* Título y descripción */}
          <div className="relative z-10 space-y-1.5 max-w-md my-4">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
              {currentLang === 'en' ? 'The Estonian Alphabet' : currentLang === 'et' ? 'Eesti tähestik' : 'El Alfabeto Estonio'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
              {currentLang === 'en'
                ? 'Learn the 27 letters of the Estonian alphabet and their unique pronunciation.'
                : currentLang === 'et'
                ? 'Õpi selgeks eesti tähestiku 27 tähte ja nende unikaalne hääldus.'
                : 'Aprende las 27 letras del alfabeto estonio y su pronunciación única.'}
            </p>
          </div>

          {/* Botones de acción y barra de progreso */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/leccion/L001')}
                className="px-5 py-2.5 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <Play size={12} fill="currentColor" />
                <span>{t('btnContinueLearning') || (currentLang === 'en' ? 'Continue learning' : currentLang === 'et' ? 'Jätka õppimist' : 'Continuar aprendiendo')}</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/ruta')}
                className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer backdrop-blur-xs"
              >
                {t('btnViewRoute') || (currentLang === 'en' ? 'View my route' : currentLang === 'et' ? 'Vaata minu rada' : 'Ver mi ruta')}
              </button>
            </div>

            <div className="w-32 sm:w-44 h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0072CE] rounded-full transition-all duration-500"
                style={{ width: `${Math.max(progressPercent, 6)}%` }}
              />
            </div>
          </div>
        </div>

        {/* CARD 2: PÄEVA PIN · FRASE DEL DÍA (Captura 3 y 4) */}
        <div className="lg:col-span-4 rounded-[28px] bg-[#FDFBF7] border border-[#EFE8DC] p-6 sm:p-7 flex flex-col justify-between shadow-xs text-left">
          {/* Header con botón Guardar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Volume2 size={14} className="text-[#0072CE]" />
              <span>{currentLang === 'en' ? 'Pin of the Day · Daily Phrase' : currentLang === 'et' ? 'Päeva pin · Päeva lause' : 'Päeva Pin · Frase del Día'}</span>
            </div>

            <button
              type="button"
              onClick={() => setIsSavedQuote(!isSavedQuote)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95 ${isSavedQuote
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#0072CE] hover:bg-[#0058A3] text-white'
                }`}
            >
              {isSavedQuote
                ? (currentLang === 'en' ? 'Saved' : currentLang === 'et' ? 'Salvestatud' : 'Guardado')
                : (currentLang === 'en' ? 'Save' : currentLang === 'et' ? 'Salvesta' : 'Guardar')}
            </button>
          </div>

          {/* Cuerpo principal de la Frase */}
          <div className="space-y-1.5 my-3">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
              “Üks samm korraga”
            </h3>
            <span className="text-xs font-bold text-[#0072CE] block">
              {currentLang === 'en'
                ? 'One step at a time · Step by step'
                : currentLang === 'et'
                ? 'Samm-sammult · Tasapisi edasi'
                : 'Un paso a la vez · Paso a paso'}
            </span>
            <p className="text-xs text-slate-600 leading-relaxed mt-1">
              {currentLang === 'en'
                ? 'In Estonian, kord (time) takes the comitative case (korraga) to express simultaneous or gradual action.'
                : currentLang === 'et'
                ? 'Eesti keeles võtab sõna kord kaasaütleva käände (korraga), väljendades samaaegsust või järkjärgulist tegevust.'
                : <>En estonio, <em>kord</em> (vez) adopta el caso comitativo (<em>korraga</em>) para indicar acción simultánea o gradual.</>}
            </p>
          </div>

          {/* Footer interactivo de pronunciación y caso gramatical */}
          <div className="flex items-center justify-between text-xs pt-3 border-t border-[#EFE8DC]">
            <button
              type="button"
              onClick={(e) => handlePlayAudio(e, 'Üks samm korraga')}
              className="flex items-center gap-1.5 font-bold text-slate-700 hover:text-[#0072CE] transition-colors cursor-pointer"
            >
              <Volume2 size={14} />
              <span>{currentLang === 'en' ? 'Listen pronunciation' : currentLang === 'et' ? 'Kuula hääldust' : 'Escuchar pronunciación'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/gramatica')}
              className="flex items-center gap-1 font-bold text-slate-700 hover:text-[#0072CE] transition-colors cursor-pointer"
            >
              <span>{currentLang === 'en' ? 'View case -ga' : currentLang === 'et' ? 'Vaata käänet -ga' : 'Ver caso -ga'}</span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. FILA 2 RAC CON RAC: 3 TARJETAS VISUALES CON PALETAS EXACTAS
          ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* CARD 3: SALUDO ESENCIAL (Azul Eléctrico Keeleleek) */}
        <div
          onClick={() => navigate('/vocabulario')}
          className="rounded-[28px] bg-[#0072CE] text-white p-6 sm:p-7 min-h-[170px] flex flex-col justify-between shadow-xs cursor-pointer hover:scale-[1.01] transition-transform text-left group"
        >
          <span className="px-3 py-1 rounded-full bg-white/20 text-white text-[11px] font-bold self-start backdrop-blur-xs">
            {currentLang === 'en' ? 'Essential Greeting · A1' : currentLang === 'et' ? 'Põhitervitus · A1' : 'Saludo Esencial · A1'}
          </span>

          <div className="my-2">
            <h4 className="text-2xl font-black text-white tracking-tight">
              Tere hommikust!
            </h4>
            <span className="text-xs font-mono text-blue-100 block mt-1">
              [te-re hom-mi-kust]
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-blue-100 pt-2 border-t border-white/10">
            <span>
              {currentLang === 'en'
                ? 'Good morning (casual / formal)'
                : currentLang === 'et'
                ? 'Tere hommikust (ametlik ja igapäevane)'
                : 'Buenos días (cotidiano / formal)'}
            </span>
            <button
              type="button"
              onClick={(e) => handlePlayAudio(e, 'Tere hommikust')}
              className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
              title="Escuchar"
            >
              <Volume2 size={15} />
            </button>
          </div>
        </div>

        {/* CARD 4: IT & INGENIERÍA (Negro Profundo Tech) */}
        <div
          onClick={() => navigate('/it-estonio')}
          className="rounded-[28px] bg-[#111111] text-white p-6 sm:p-7 min-h-[170px] flex flex-col justify-between shadow-xs cursor-pointer hover:scale-[1.01] transition-transform text-left group"
        >
          <span className="px-3 py-1 rounded-full bg-white/20 text-white text-[11px] font-bold self-start backdrop-blur-xs">
            {currentLang === 'en' ? 'IT & Engineering · B1 · Tech' : currentLang === 'et' ? 'IT ja inseneeria · B1 · Tehnoloogia' : 'IT & Ingeniería · B1 · Tech'}
          </span>

          <div className="my-2">
            <h4 className="text-2xl font-black text-white tracking-tight">
              Koodi ülevaatus
            </h4>
            <span className="text-xs font-mono text-neutral-400 block mt-1">
              [koo-di ü-le-vaa-tus]
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-neutral-400 pt-2 border-t border-white/10">
            <span>
              {currentLang === 'en'
                ? 'Code review / Pull request review'
                : currentLang === 'et'
                ? 'Koodi ülevaatus / Pull requesti kontroll'
                : 'Code review / Revisión de pull request'}
            </span>
            <button
              type="button"
              onClick={(e) => handlePlayAudio(e, 'Koodi ülevaatus')}
              className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
              title="Escuchar"
            >
              <Volume2 size={15} />
            </button>
          </div>
        </div>

        {/* CARD 5: CUADERNO PRÁCTICO (Crema Suave Editorial) */}
        <div
          onClick={() => navigate('/cuaderno')}
          className="rounded-[28px] bg-[#FDFBF7] border border-[#EFE8DC] text-slate-900 p-6 sm:p-7 min-h-[170px] flex flex-col justify-between shadow-xs cursor-pointer hover:scale-[1.01] transition-transform text-left group"
        >
          <span className="px-3 py-1 rounded-full bg-slate-200/80 text-slate-700 text-[11px] font-bold self-start">
            {currentLang === 'en' ? 'Practical Workbook · A1–A2' : currentLang === 'et' ? 'Praktiline töövihik · A1–A2' : 'Cuaderno Práctico · A1–A2'}
          </span>

          <div className="my-2">
            <h4 className="text-2xl font-black text-slate-900 tracking-tight">
              Mul on / Mul ei ole
            </h4>
            <span className="text-xs text-slate-500 block mt-1">
              {currentLang === 'en'
                ? 'Possession structure with Adessive case (-l)'
                : currentLang === 'et'
                ? 'Omamistarind alaleütleva käändega (-l)'
                : 'Estructura de posesión con caso Adessiv (-l)'}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-[#EFE8DC]">
            <span className="font-bold text-[#0072CE]">
              {currentLang === 'en' ? 'I have / I do not have' : currentLang === 'et' ? 'Mul on olemas / Mul ei ole' : 'Tengo / No tengo'}
            </span>
            <button
              type="button"
              onClick={(e) => handlePlayAudio(e, 'Mul on. Mul ei ole.')}
              className="p-1.5 rounded-full hover:bg-slate-200 transition-colors"
              title="Escuchar"
            >
              <Volume2 size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          4. MOSAICO AUTÉNTICO TIPO PINTEREST (Directo sin títulos y separado de arriba a abajo)
          ───────────────────────────────────────────────────────────── */}
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 sm:gap-7 pt-2">
        {filteredCards.map((card) => {
          const isSaved = savedCardIds.has(card.id);
          const isMenuOpen = activeMenuId === card.id;
          const cardTrans = getCardTranslation(card, currentLang);

          if (card.type === 'photo') {
            return (
              <div
                key={card.id}
                className="break-inside-avoid mb-6 sm:mb-8 group relative"
                onClick={() => navigate(card.link)}
              >
                  <div className="rounded-[28px] overflow-hidden bg-white border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col">
                    {/* Contenedor de la Imagen con badges y controles estilo Pinterest */}
                    <div className={`relative w-full ${card.imageAspect || 'aspect-[4/3]'} overflow-hidden bg-slate-100`}>
                      <img
                        src={card.image}
                        alt={card.estonio}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />

                      {/* Gradiente sutil superior e inferior para botones flotantes */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 opacity-70 group-hover:opacity-90 transition-opacity" />

                      {/* Badge superior izquierdo */}
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 text-white text-[11px] font-bold backdrop-blur-md border border-white/10">
                        {cardTrans.tag} · {card.level}
                      </span>

                      {/* Botón Guardar superior derecho estilo Pinterest */}
                      <button
                        type="button"
                        onClick={(e) => handleToggleSaveCard(e, card)}
                        className={`absolute top-3 right-3 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer backdrop-blur-xs ${isSaved
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#0072CE] hover:bg-[#0058A3] text-white'
                          }`}
                      >
                        {isSaved
                          ? (currentLang === 'en' ? 'Saved' : currentLang === 'et' ? 'Salvestatud' : 'Guardado')
                          : (currentLang === 'en' ? 'Save' : currentLang === 'et' ? 'Salvesta' : 'Guardar')}
                      </button>

                      {/* Botón de 3 puntos (...) en la esquina inferior derecha como en Pinterest */}
                      <div className="absolute bottom-3 right-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenuId(isMenuOpen ? null : card.id);
                          }}
                          className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center shadow-md backdrop-blur-xs transition-transform active:scale-90 cursor-pointer"
                          title="Más opciones"
                        >
                          <MoreHorizontal size={16} />
                        </button>

                        {/* Menú flotante de los 3 puntos */}
                        {isMenuOpen && (
                          <>
                            <div
                              className="fixed inset-0 z-40"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveMenuId(null);
                              }}
                            />
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 bottom-10 w-48 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 z-50 text-left text-xs font-bold text-slate-800 animate-in fade-in zoom-in-95"
                            >
                              <button
                                type="button"
                                onClick={(e) => handleCopyText(e, card.estonio)}
                                className="w-full px-3.5 py-2 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                              >
                                <Copy size={13} className="text-slate-500" />
                                <span>{currentLang === 'en' ? 'Copy Estonian' : currentLang === 'et' ? 'Kopeeri tekst' : 'Copiar estonio'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  handlePlayAudio(e, card.estonio);
                                  setActiveMenuId(null);
                                }}
                                className="w-full px-3.5 py-2 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                              >
                                <Volume2 size={13} className="text-[#0072CE]" />
                                <span>{currentLang === 'en' ? 'Pronunciation' : currentLang === 'et' ? 'Hääldus' : 'Pronunciación'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  handleToggleSaveCard(e, card);
                                  setActiveMenuId(null);
                                }}
                                className="w-full px-3.5 py-2 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                              >
                                <Bookmark size={13} className="text-amber-500" />
                                <span>
                                  {isSaved
                                    ? (currentLang === 'en' ? 'Remove from saved' : currentLang === 'et' ? 'Eemalda salvestustest' : 'Quitar guardado')
                                    : (currentLang === 'en' ? 'Save to SRS' : currentLang === 'et' ? 'Salvesta kordamisse' : 'Guardar en SRS')}
                                </span>
                              </button>
                              <div className="border-t border-slate-100 my-1" />
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveMenuId(null);
                                  navigate(card.link);
                                }}
                                className="w-full px-3.5 py-2 hover:bg-slate-50 flex items-center gap-2 text-[#0072CE] cursor-pointer"
                              >
                                <ExternalLink size={13} />
                                <span>{currentLang === 'en' ? 'Open lesson' : currentLang === 'et' ? 'Ava tund' : 'Abrir lección'}</span>
                              </button>
                            </div>
                          </>
                        )}
                      </div>

                      {/* Botón flotante de audio sobre la foto */}
                      <button
                        type="button"
                        onClick={(e) => handlePlayAudio(e, card.estonio)}
                        className="absolute bottom-3 left-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center shadow-md backdrop-blur-xs transition-transform active:scale-90 cursor-pointer"
                        title="Escuchar audio"
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>

                    {/* Texto descriptivo debajo de la foto */}
                    <div className="p-4 space-y-1 text-left">
                      <h4 className="text-base font-black text-slate-900 tracking-tight leading-snug">
                        {card.estonio}
                      </h4>
                      <span className="text-[11px] font-mono text-[#0072CE] font-bold block">
                        {card.fonetica}
                      </span>
                      <p className="text-xs font-bold text-slate-700 pt-0.5">
                        {cardTrans.text}
                      </p>
                      <p className="text-[11px] text-slate-500 leading-relaxed pt-0.5 line-clamp-2">
                        {cardTrans.context}
                      </p>
                    </div>
                  </div>
                </div>
              );
            }

            {/* PIN EDITORIAL TIPO TARJETA CROMÁTICA PINTEREST */}
            return (
              <div
                key={card.id}
                className="break-inside-avoid mb-6 sm:mb-8 group relative"
                onClick={() => navigate(card.link)}
              >
                <div
                  className={`rounded-[28px] ${card.palette} p-5 sm:p-6 min-h-[190px] flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer relative text-left`}
                >
                  {/* Header del Pin con Badge y Botón Guardar */}
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full ${card.badgeBg} text-[11px] font-bold backdrop-blur-xs`}>
                      {cardTrans.tag} · {card.level}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => handleToggleSaveCard(e, card)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95 ${isSaved
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#0072CE] hover:bg-[#0058A3] text-white'
                        }`}
                    >
                      {isSaved
                        ? (currentLang === 'en' ? 'Saved' : currentLang === 'et' ? 'Salvestatud' : 'Guardado')
                        : (currentLang === 'en' ? 'Save' : currentLang === 'et' ? 'Salvesta' : 'Guardar')}
                    </button>
                  </div>

                  {/* Contenido Lingüístico */}
                  <div className="my-3 space-y-1">
                    <h4 className="text-2xl font-black tracking-tight leading-snug">
                      {card.estonio}
                    </h4>
                    <span className={`text-xs font-mono block ${card.accentColor}`}>
                      {card.fonetica}
                    </span>
                    <p className="text-xs font-bold opacity-90 pt-1">
                      {cardTrans.text}
                    </p>
                    <p className="text-[11px] opacity-75 leading-relaxed pt-0.5 line-clamp-2">
                      {cardTrans.context}
                    </p>
                  </div>

                  {/* Footer Interactivo con Botón de Audio y 3 Puntos (...) */}
                  <div className="flex items-center justify-between text-xs pt-3 border-t border-current/10">
                    <button
                      type="button"
                      onClick={(e) => handlePlayAudio(e, card.estonio)}
                      className="flex items-center gap-1.5 font-bold hover:opacity-80 transition-opacity cursor-pointer"
                    >
                      <Volume2 size={14} />
                      <span>{currentLang === 'en' ? 'Pronunciation' : currentLang === 'et' ? 'Hääldus' : 'Pronunciación'}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {/* Botón 3 puntos (...) de Pinterest */}
                      <div className="relative">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenuId(isMenuOpen ? null : card.id);
                          }}
                          className="p-1 rounded-full hover:bg-current/10 transition-colors cursor-pointer"
                          title="Más opciones"
                        >
                          <MoreHorizontal size={15} />
                        </button>

                        {/* Menú flotante de los 3 puntos para tarjetas editoriales */}
                        {isMenuOpen && (
                          <>
                            <div
                              className="fixed inset-0 z-40"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveMenuId(null);
                              }}
                            />
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 bottom-8 w-48 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 z-50 text-left text-xs font-bold text-slate-800 animate-in fade-in zoom-in-95"
                            >
                              <button
                                type="button"
                                onClick={(e) => handleCopyText(e, card.estonio)}
                                className="w-full px-3.5 py-2 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                              >
                                <Copy size={13} className="text-slate-500" />
                                <span>{currentLang === 'en' ? 'Copy Estonian' : currentLang === 'et' ? 'Kopeeri tekst' : 'Copiar estonio'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  handlePlayAudio(e, card.estonio);
                                  setActiveMenuId(null);
                                }}
                                className="w-full px-3.5 py-2 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                              >
                                <Volume2 size={13} className="text-[#0072CE]" />
                                <span>{currentLang === 'en' ? 'Pronunciation' : currentLang === 'et' ? 'Hääldus' : 'Pronunciación'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  handleToggleSaveCard(e, card);
                                  setActiveMenuId(null);
                                }}
                                className="w-full px-3.5 py-2 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                              >
                                <Bookmark size={13} className="text-amber-500" />
                                <span>
                                  {isSaved
                                    ? (currentLang === 'en' ? 'Remove from saved' : currentLang === 'et' ? 'Eemalda salvestustest' : 'Quitar guardado')
                                    : (currentLang === 'en' ? 'Save to SRS' : currentLang === 'et' ? 'Salvesta kordamisse' : 'Guardar en SRS')}
                                </span>
                              </button>
                              <div className="border-t border-slate-100 my-1" />
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveMenuId(null);
                                  navigate(card.link);
                                }}
                                className="w-full px-3.5 py-2 hover:bg-slate-50 flex items-center gap-2 text-[#0072CE] cursor-pointer"
                              >
                                <ExternalLink size={13} />
                                <span>{currentLang === 'en' ? 'Open lesson' : currentLang === 'et' ? 'Ava tund' : 'Abrir lección'}</span>
                              </button>
                            </div>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-1 font-bold group-hover:translate-x-0.5 transition-transform">
                        <span>{currentLang === 'en' ? 'Study' : currentLang === 'et' ? 'Õpi' : 'Estudiar'}</span>
                        <ArrowUpRight size={13} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
    </div>
  );
};

export default Dashboard;