import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { grammarService } from '../services/grammarService';
import { LearningCard } from '../components/ui/LearningCard';
import { useTranslation } from '../stores/useLanguageStore';
import {
  BookOpen, Layers, Info, CheckCircle2, ChevronRight,
  HelpCircle, ArrowUpRight, Search, Volume2,
  Table, Check, X, ArrowRight, Lightbulb, Compass, Award,
  Box, MapPin, ArrowDownRight, ArrowUpLeft, Navigation, ShieldCheck,
  Zap, Clock, Play, AlertTriangle, UserCheck, Users, Key, Target, CheckCircle,
  Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Portadas fotográficas nórdicas de alta resolución
const MODULE_COVERS = [
  'https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=1200&auto=format&fit=crop', // Tallin casco antiguo
  'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop', // Libros, estudio y café
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop', // Costa báltica estonia
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop', // Tecnología y digital
  'https://images.unsplash.com/photo-1511497584788-87676104235f?q=80&w=1200&auto=format&fit=crop', // Bosque de pinos
  'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=1200&auto=format&fit=crop', // Notas y libreta
  'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200&auto=format&fit=crop', // Biblioteca europea
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200&auto=format&fit=crop', // Aurora boreal nórdica
  'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop', // Startups & Tech Tallin
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop'  // Paisaje nórdico invernal
];

// Portadas dedicadas para cada uno de los 14 casos gramaticales
const CASE_COVERS = {
  1: 'https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=900&auto=format&fit=crop', // Nimetav: Raekoja plats Tallinn
  2: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=900&auto=format&fit=crop', // Omastav: Libros y café
  3: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=900&auto=format&fit=crop', // Osastav: Panadería y alimentos
  4: 'https://images.unsplash.com/photo-1511497584788-87676104235f?q=80&w=900&auto=format&fit=crop', // Sisseütlev: Entrando al bosque
  5: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=900&auto=format&fit=crop', // Seesütlev: En la biblioteca
  6: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=900&auto=format&fit=crop', // Seestütlev: Saliendo del tren
  7: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=900&auto=format&fit=crop', // Alaleütlev: Hacia la playa
  8: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=900&auto=format&fit=crop', // Alalütlev: En el trabajo
  9: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=900&auto=format&fit=crop', // Alaltütlev: De la superficie
  10: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=900&auto=format&fit=crop', // Saav: Universidad y transformación
  11: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?q=80&w=900&auto=format&fit=crop', // Rajav: Reloj y plazo
  12: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=900&auto=format&fit=crop', // Olev: Como maestro/profesor
  13: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=900&auto=format&fit=crop', // Ilmaütlev: Invierno sereno sin nada
  14: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=900&auto=format&fit=crop', // Kaasaütlev: Con amigos
};

// Simulacro Diagnóstico de Gramática HARNO (EKK) por Niveles
const HARNO_GRAMMAR_TESTS = {
  A1: {
    titulo: 'Simulacro Diagnóstico HARNO (EKK) · Nivel A1 (Algaja)',
    descripcion: 'Evaluación oficial de estructuras elementales: flexión de casos básicos, presencia de Kas y posesión.',
    preguntas: [
      {
        id: 'h-a1-1',
        pregunta: 'Completa con el caso Inesivo (-s, ¿dónde?): «Minu vend elab praegu ________ (Tallinn).»',
        opciones: ['Tallinnas', 'Tallinna', 'Tallinnasse', 'Tallinnast'],
        correcta: 0,
        explicacion: 'Tallinn hace su genitivo en Tallinna y añade -s para expresar ubicación interior (Tallinnas).'
      },
      {
        id: 'h-a1-2',
        pregunta: '¿Cuál es la forma correcta con la pregunta «Kas»?: «¿Tienes tú coche?»',
        opciones: ['Kas sul on auto?', 'Kas sul autot on?', 'Sul on auto kas?', 'Kas sa on auto?'],
        correcta: 0,
        explicacion: 'Kas inicia la pregunta de confirmación: Kas sul on auto?'
      },
      {
        id: 'h-a1-3',
        pregunta: 'Al negar la posesión: «Mul ________ (no tengo) täna vaba aega.»',
        opciones: ['ei ole', 'ei on', 'pole ei', 'ei olema'],
        correcta: 0,
        explicacion: 'La negación del verbo olema en presente es "ei ole" (o su variante coloquial pole).'
      },
      {
        id: 'h-a1-4',
        pregunta: 'El sustantivo tras el verbo «jooma» (beber) en presente: «Ma joon igal hommikul kuuma ________ (kohv).»',
        opciones: ['kohvi', 'kohv', 'kohvis', 'kohvile'],
        correcta: 0,
        explicacion: 'Los alimentos y bebidas no contables funcionan como objeto parcial en Partitivo (kohvi).'
      },
      {
        id: 'h-a1-5',
        pregunta: 'Dirección hacia el interior (¿Adónde? Kuhu?): «Lapsed lähevad hommikul ________ (kool).»',
        opciones: ['kooli', 'koolis', 'koolist', 'koolile'],
        correcta: 0,
        explicacion: 'Kool tiene forma corta de Illativo en grado fuerte alargando la vocal: kooli (a la escuela).'
      }
    ]
  },
  A2: {
    titulo: 'Simulacro Diagnóstico HARNO (EKK) · Nivel A2 (Esmane)',
    descripcion: 'Evaluación de tiempos verbales (pasado -sin), regla numérica con partitivo, V2 y los 2 infinitivos.',
    preguntas: [
      {
        id: 'h-a2-1',
        pregunta: 'Regla V2: Si la oración empieza con «Eile» (ayer), ¿cuál es el orden correcto del verbo «vaatama» (yo vi) y «ma»?',
        opciones: ['Eile vaatasin ma filmi', 'Eile ma vaatasin filmi', 'Vaatasin eile ma filmi', 'Eile filmi ma vaatasin'],
        correcta: 0,
        explicacion: 'Regla V2: El elemento temporal "Eile" es 1, el verbo conjugado "vaatasin" es 2, y el sujeto "ma" pasa al 3.'
      },
      {
        id: 'h-a2-2',
        pregunta: 'Regla de numerales cardinales ≥ 2: «Laual on neli ________ (raamat).»',
        opciones: ['raamatut', 'raamatu', 'raamatud', 'raamat'],
        correcta: 0,
        explicacion: 'A partir de 2, el sustantivo va en Partitivo Singular (raamatut), nunca en plural ni nominativo.'
      },
      {
        id: 'h-a2-3',
        pregunta: 'Con el verbo modal «tahtma» (querer), ¿qué infinitivo se utiliza obligatoriamente?: «Ma tahan täna puhata ja muusikat ________ (kuulama).»',
        opciones: ['kuulata (-da infinitivo)', 'kuulama (-ma infinitivo)', 'kuulab (presente)', 'kuulates (gerundio)'],
        correcta: 0,
        explicacion: 'Los verbos modales de deseo y capacidad (tahtma, saama, võima) exigen obligatoriamente el -da infinitivo (kuulata).'
      },
      {
        id: 'h-a2-4',
        pregunta: 'Grados de adjetivos: «See uus korter on palju ________ (suur, más grande) kui vana.»',
        opciones: ['suurem', 'suurim', 'kõige suurem', 'suure'],
        correcta: 0,
        explicacion: 'El comparativo de superioridad añade "-m" a la raíz genitiva (suure + m = suurem).'
      },
      {
        id: 'h-a2-5',
        pregunta: 'Pretérito simple del verbo «minema» (ir): «Meie pere ________ (minema, 1ª persona plural) eelmisel suvel Saaremaale.»',
        opciones: ['läksime', 'läksin', 'lähevad', 'oleme läinud'],
        correcta: 0,
        explicacion: 'El pasado simple de minema en 1ª persona plural (meie) es "läksime".'
      }
    ]
  },
  B1: {
    titulo: 'Simulacro Diagnóstico HARNO (EKK) · Nivel B1 (Iseseisev)',
    descripcion: 'Evaluación de objeto total vs parcial, verbos con partícula (ühendverbid), pasiva impersonal y marco verbal.',
    preguntas: [
      {
        id: 'h-b1-1',
        pregunta: 'Objeto en oración negativa: «Ma ei leidnud eile oma ________ (uus telefon).»',
        opciones: ['uut telefoni', 'uus telefon', 'uue telefoni', 'uude telefoni'],
        correcta: 0,
        explicacion: 'En cualquier oración negativa, el objeto va 100% obligatoriamente en Partitivo (uut telefoni).'
      },
      {
        id: 'h-b1-2',
        pregunta: 'Verbo compuesto perfectivo (ühendverb): «Palun söö oma supp kiiresti ________ (ära / välja / üles), me peame minema!»',
        opciones: ['ära', 'välja', 'üles', 'läbi'],
        correcta: 0,
        explicacion: 'La partícula "ära" con verbos de consumo o acción física indica completitud total (ära sööma = comerse todo).'
      },
      {
        id: 'h-b1-3',
        pregunta: 'Voz impersonal presente: «Eestis ________ (rääkima) riigikeelena eesti keelt.»',
        opciones: ['räägitakse', 'räägitaksegi', 'rääkivad', 'on räägitud'],
        correcta: 0,
        explicacion: 'El presente impersonal (umbisikuline olevik) toma el sufijo -takse (räägitakse).'
      },
      {
        id: 'h-b1-4',
        pregunta: 'Conjunción adversativa correctiva tras negación: «See ei ole minu auto, ________ (sino) naabri oma.»',
        opciones: ['vaid', 'aga', 'kuid', 'sest'],
        correcta: 0,
        explicacion: 'Tras una negación ("ei ole"), para corregir afirmando la verdad se usa exclusivamente "vaid" (sino).'
      },
      {
        id: 'h-b1-5',
        pregunta: 'Marco verbal (Verbiraam): ¿Dónde se coloca el infinitivo en «Ma pean...»?',
        opciones: ['Al final absoluto de la cláusula: «Ma pean selle pika aruande täna ära saatma.»', 'Inmediatamente después de pean: «Ma pean ära saatma selle pika...»', 'Al principio: «Ära saatma ma pean selle...»', 'Es indiferente'],
        correcta: 0,
        explicacion: 'El marco verbal estonio desplaza el infinitivo o participio no conjugado al cierre final de la cláusula.'
      }
    ]
  },
  B2: {
    titulo: 'Simulacro Diagnóstico HARNO (EKK) · Nivel B2 (Edasijõudnu)',
    descripcion: 'Evaluación de modo oblicuo (-vat), participios compuestos, régimen estricto y precisión estilística.',
    preguntas: [
      {
        id: 'h-b2-1',
        pregunta: 'Modo Citativo Indirecto (Kaudne kõneviis): «Ajakirjanduse teatel ________ (viibima) peaminister praegu visiidil Brüsselis.»',
        opciones: ['viibivat', 'viibib', 'oleks viibinud', 'viibitavat'],
        correcta: 0,
        explicacion: 'El sufijo "-vat" expresa discurso referido o información no presenciada por el hablante (kaudne kõneviis).'
      },
      {
        id: 'h-b2-2',
        pregunta: 'Regla ROIK (Casos 11-14): ¿Cuál es la forma correcta para «con el nuevo colega»?',
        opciones: ['uue kolleegiga (adjetivo en genitivo)', 'uuega kolleegiga', 'uuega kolleegiga', 'uues kolleegiga'],
        correcta: 0,
        explicacion: 'En los 4 casos ROIK, el adjetivo no se declina y permanece congelado en Genitivo singular (uue kolleegiga).'
      },
      {
        id: 'h-b2-3',
        pregunta: 'Régimen preposicional de «hoolimata» (a pesar de):',
        opciones: ['Rige caso Elativo (-st): «hoolimata halvast ilmast»', 'Rige caso Inesivo (-s): «hoolimata halvas ilmas»', 'Rige Nominativo: «hoolimata halb ilm»', 'Rige Comitativo: «hoolimata halva ilmaga»'],
        correcta: 0,
        explicacion: '"Hoolimata" rige obligatoriamente el caso Elativo (-st).'
      },
      {
        id: 'h-b2-4',
        pregunta: 'Participio de acción pasiva en función adjetival: «Koosolekul ________ (arutama) küsimused olid väga tähtsad.»',
        opciones: ['arutatud (discutidas)', 'arutav', 'arutatav', 'arutanud'],
        correcta: 0,
        explicacion: 'El participio pasado pasivo en "-tud" (arutatud küsimused = las cuestiones debatidas).'
      },
      {
        id: 'h-b2-5',
        pregunta: 'Condicional pasado perfecto (Ennetingiv kõneviis): «Kui sa oleksid mulle helistanud, ________ (tulema) ma kindlasti varem kohale.»',
        opciones: ['oleksin tulnud', 'tulin', 'oleks tulnud', 'tuleksin'],
        correcta: 0,
        explicacion: 'En la apódosis hipotética del pasado se utiliza "oleksin" + el participio en "-nud" (oleksin tulnud).'
      }
    ]
  }
};

export const GramaticaView = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t, currentLang } = useTranslation();
  const [cases, setCases] = useState([]);
  const [declensionPatterns, setDeclensionPatterns] = useState([]);
  const [localCasesData, setLocalCasesData] = useState(null);
  const [localClassified, setLocalClassified] = useState([]);
  const [selectedLocalFamily, setSelectedLocalFamily] = useState('todos');
  const [verbData, setVerbData] = useState(null);
  const [verbClassified, setVerbClassified] = useState([]);
  const [selectedVerbFamily, setSelectedVerbFamily] = useState('todos');
  const [pronounsData, setPronounsData] = useState(null);
  const [pronounsClassified, setPronounsClassified] = useState([]);
  const [selectedPronounFamily, setSelectedPronounFamily] = useState('todos');
  const [objectRulesData, setObjectRulesData] = useState(null);
  const [objectClassified, setObjectClassified] = useState([]);
  const [selectedObjectFamily, setSelectedObjectFamily] = useState('todos');
  const [declensionClassified, setDeclensionClassified] = useState([]);
  const [selectedDeclensionFamily, setSelectedDeclensionFamily] = useState('todos');
  const [syntaxClassified, setSyntaxClassified] = useState([]);
  const [selectedSyntaxFamily, setSelectedSyntaxFamily] = useState('todos');
  const [loading, setLoading] = useState(true);

  // Modos de Vista: 'interactive' | 'local_cases' | 'verbs' | 'pronouns' | 'object' | 'panoramic'
  const [viewMode, setViewMode] = useState('interactive');

  // Estado para Ficha Interactiva (Fase 7)
  const [selectedFamily, setSelectedFamily] = useState('todos');
  const [selectedCase, setSelectedCase] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [activeWordModel, setActiveWordModel] = useState('maja');
  const [speakingText, setSpeakingText] = useState(null);

  // Estado para Trilogía de Casos Locales (Fase 8)
  const [activeLocalCaseTab, setActiveLocalCaseTab] = useState('matrix'); // 'matrix' | 'criteria' | 'short_illative' | 'models' | 'scenarios'
  const [selectedSpatialDir, setSelectedSpatialDir] = useState('kus'); // 'kuhu' | 'kus' | 'kust'
  const [selectedSpatialWord, setSelectedSpatialWord] = useState(null);
  const [selectedModelCategory, setSelectedModelCategory] = useState('todos');
  const [scenarioAnswers, setScenarioAnswers] = useState({});

  // Estado para Sistema Verbal (Fase 9)
  const [activeVerbTab, setActiveVerbTab] = useState('infinitives'); // 'infinitives' | 'conjugator' | 'negation' | 'challenges'
  const [selectedVerbModel, setSelectedVerbModel] = useState(null);
  const [verbChallengeAnswers, setVerbChallengeAnswers] = useState({});

  // Estado para Pronombres y Posesivos (Fase 10)
  const [activePronounTab, setActivePronounTab] = useState('personal'); // 'personal' | 'oma_rule' | 'demonstratives' | 'challenges'
  const [selectedPronounIdx, setSelectedPronounIdx] = useState(0);
  const [pronounChallengeAnswers, setPronounChallengeAnswers] = useState({});

  // Estado para Objeto Total vs Parcial (Fase 11)
  const [activeObjectTab, setActiveObjectTab] = useState('decision_tree'); // 'decision_tree' | 'cases_overview' | 'aspect_pairs' | 'challenges'
  const [treeCurrentStep, setTreeCurrentStep] = useState(1);
  const [treeResult, setTreeResult] = useState(null);
  const [objectChallengeAnswers, setObjectChallengeAnswers] = useState({});

  // Estado para Simulacro Diagnóstico HARNO (EKK)
  const [showHarnoModal, setShowHarnoModal] = useState(false);
  const [harnoLevel, setHarnoLevel] = useState('A1');
  const [harnoAnswers, setHarnoAnswers] = useState({});
  const [harnoSubmitted, setHarnoSubmitted] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [
          casesData,
          declData,
          localData,
          localClassifiedData,
          vData,
          verbClassifiedData,
          pData,
          pronounsClassifiedData,
          oData,
          objectClassifiedData,
          declensionClassifiedData,
          syntaxClassifiedData
        ] = await Promise.all([
          grammarService.getAllCases(),
          grammarService.getDeclensionPatterns(),
          grammarService.getLocalCasesData(),
          grammarService.getLocalCasesClassified(),
          grammarService.getVerbSystemData(),
          grammarService.getVerbSystemClassified(),
          grammarService.getPronounsData(),
          grammarService.getPronounsClassified(),
          grammarService.getObjectRulesData(),
          grammarService.getObjectClassified(),
          grammarService.getDeclensionClassified(),
          grammarService.getSyntaxClassified()
        ]);
        setCases(casesData || []);
        setDeclensionPatterns(declData || []);
        setLocalCasesData(localData);
        setLocalClassified(localClassifiedData || []);
        setVerbData(vData);
        setVerbClassified(verbClassifiedData || []);
        setPronounsData(pData);
        setPronounsClassified(pronounsClassifiedData || []);
        setObjectRulesData(oData);
        setObjectClassified(objectClassifiedData || []);
        setDeclensionClassified(declensionClassifiedData || []);
        setSyntaxClassified(syntaxClassifiedData || []);

        if (localData?.modelWords?.length > 0) {
          setSelectedSpatialWord(localData.modelWords[0]);
        }

        if (vData?.modelVerbs?.length > 0) {
          setSelectedVerbModel(vData.modelVerbs[0]);
        }

        const initialTab = searchParams.get('tab');
        if (initialTab) {
          setViewMode(initialTab);
        }

        const initialSlug = searchParams.get('case');
        if (initialSlug && casesData) {
          const match = casesData.find(c => c.slug === initialSlug);
          if (match) {
            setSelectedCase(match);
            setLoading(false);
            return;
          }
        }

        if (casesData && casesData.length > 0) {
          setSelectedCase(casesData[0]);
        }
      } catch (err) {
        console.error('Error cargando casos gramaticales:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();

    window.addEventListener('storage', loadData);
    window.addEventListener('focus', loadData);
    return () => {
      window.removeEventListener('storage', loadData);
      window.removeEventListener('focus', loadData);
    };
  }, [searchParams]);

  // Pronunciación de voz nativa estonia
  const playSpeech = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setSpeakingText(text);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'et-EE';
    utterance.rate = 0.9;
    utterance.onend = () => setSpeakingText(null);
    utterance.onerror = () => setSpeakingText(null);
    window.speechSynthesis.speak(utterance);
  };

  const families = [
    { id: 'todos', label: t('grammarFamilyAll') || 'Todos los 14 Casos', desc: t('grammarFamilyAllDesc') || 'Panorama completo de la flexión estonia' },
    { id: 'gramatical', label: t('grammarFamilyGrammatical') || '1-3 Básicos Gramaticales', desc: t('grammarFamilyGrammaticalDesc') || 'Nominativo, Genitivo y Partitivo' },
    { id: 'interior', label: t('grammarFamilyInterior') || '4-6 Locativos Interiores', desc: t('grammarFamilyInteriorDesc') || 'Sisseütlev (-sse), Seesütlev (-s), Seestütlev (-st)' },
    { id: 'exterior', label: t('grammarFamilyExterior') || '7-9 Locativos Exteriores', desc: t('grammarFamilyExteriorDesc') || 'Alaleütlev (-le), Alalütlev (-l), Alaltütlev (-lt)' },
    { id: 'funcional', label: t('grammarFamilyFunctional') || '10-14 Funcionales y de Estado', desc: t('grammarFamilyFunctionalDesc') || 'Saav (-ks), Rajav (-ni), Olev (-na), Ilmaütlev (-ta), Kaasaütlev (-ga)' }
  ];

  const filteredCases = cases.filter(c => {
    const matchFamily = selectedFamily === 'todos' || c.categoria === selectedFamily;
    const matchSearch = searchTerm === '' ||
      c.nombre_estonio.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.nombre_espanol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.terminacion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.pregunta.toLowerCase().includes(searchTerm.toLowerCase());
    return matchFamily && matchSearch;
  });

  const localFamilies = [
    { id: 'todos', label: 'Todos los Casos Locales y Posposiciones (10)' },
    { id: 'interior', label: '1-3 Trilogía Interior (-sse, -s, -st)' },
    { id: 'exterior', label: '4-6 Trilogía Exterior (-le, -l, -lt)' },
    { id: 'especiales', label: '7-10 Illativo Corto, Posposiciones y Lógica Espacial' }
  ];

  const filteredLocalCases = (localClassified || []).filter(c => {
    const matchFamily = selectedLocalFamily === 'todos' || c.categoria === selectedLocalFamily;
    const matchSearch = searchTerm === '' ||
      c.nombre_estonio.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.nombre_espanol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.terminacion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.pregunta.toLowerCase().includes(searchTerm.toLowerCase());
    return matchFamily && matchSearch;
  });

  const verbFamilies = [
    { id: 'todos', label: 'Toda la Arquitectura Verbal (13)' },
    { id: 'infinitivos', label: 'Infinitivos, Ühendverbid y -mas/-mast/-mata' },
    { id: 'tiempos', label: 'Tiempos (Presente, 3 Pasados y Futuro/Aspecto)' },
    { id: 'modos_voces', label: 'Voces, Modos y Participios (-ks, -ge, -takse, -vat, -v/-tav/-nud/-tud)' }
  ];

  const filteredVerbCases = (verbClassified || []).filter(c => {
    const matchFamily = selectedVerbFamily === 'todos' || c.categoria === selectedVerbFamily;
    const matchSearch = searchTerm === '' ||
      c.nombre_estonio.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.nombre_espanol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.terminacion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.pregunta.toLowerCase().includes(searchTerm.toLowerCase());
    return matchFamily && matchSearch;
  });

  const pronounFamilies = [
    { id: 'todos', label: 'Todos los Pronombres (7)' },
    { id: 'personales', label: 'Personales (Larga vs Corta)' },
    { id: 'posesivos_oma', label: 'Posesivos, Regla de OMA y Reflexivos/Recíprocos' },
    { id: 'demostrativos', label: 'Demostrativos e Interrogativos' },
    { id: 'indefinidos', label: 'Indefinidos y Negativos' }
  ];

  const filteredPronounCases = (pronounsClassified || []).filter(c => {
    const matchFamily = selectedPronounFamily === 'todos' || c.categoria === selectedPronounFamily;
    const matchSearch = searchTerm === '' ||
      (c.nombre_estonio || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.nombre_espanol || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.terminacion || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.pregunta || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchFamily && matchSearch;
  });

  const objectFamilies = [
    { id: 'todos', label: 'Todo el Sistema del Objeto (7)' },
    { id: 'parcial', label: '1-3 Objeto Parcial (Osasihitis: Proceso, Negación y Verbos)' },
    { id: 'total', label: '4-5 Objeto Total (Täissihitis: Genitivo y Nominativo)' },
    { id: 'algoritmo_aspecto', label: '6-7 Aspecto Perfectivo y Árbol de Decisión' }
  ];

  const filteredObjectCases = (objectClassified || []).filter(c => {
    const matchFamily = selectedObjectFamily === 'todos' || c.categoria === selectedObjectFamily;
    const matchSearch = searchTerm === '' ||
      (c.nombre_estonio || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.nombre_espanol || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.terminacion || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.pregunta || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchFamily && matchSearch;
  });

  const declensionFamilies = [
    { id: 'todos', label: 'Todos los Patrones de Declinación (9)' },
    { id: 'regular', label: '1-2 Raíz Regular (maja / linn)' },
    { id: 'cambio_raiz', label: '3 y 8 Sufijo -ne → -se (inimene) y Mutación -si (vesi)' },
    { id: 'gradacion', label: '4, 7 y 9 Gradación Consonántica (kott / tuba / mõte)' },
    { id: 'tecnico_it', label: '5-6 Préstamos IT y Abstractos en -us (server / küsimus)' }
  ];

  const filteredDeclensionCases = (declensionClassified || []).filter(c => {
    const matchFamily = selectedDeclensionFamily === 'todos' || c.categoria === selectedDeclensionFamily;
    const matchSearch = searchTerm === '' ||
      (c.nombre_estonio || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.nombre_espanol || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.terminacion || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.pregunta || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchFamily && matchSearch;
  });

  const syntaxFamilies = [
    { id: 'todos', label: 'Toda la Estructura y Sintaxis (7)' },
    { id: 'orden_oracional', label: '1, 4 y 6 Orden SVO, Regla V2 y Marco Verbal' },
    { id: 'posesion_numeros', label: '2-3 Verbo «Tener» (Mul on) y Números + Partitivo' },
    { id: 'adjetivos_comparacion', label: '5 Adjetivos, Concordancia y Comparación (-m / -im)' },
    { id: 'conectores_subordinadas', label: '7 Conectores y Regla de la Coma (et, sest, aga vs vaid)' }
  ];

  const filteredSyntaxCases = (syntaxClassified || []).filter(c => {
    const matchFamily = selectedSyntaxFamily === 'todos' || c.categoria === selectedSyntaxFamily;
    const matchSearch = searchTerm === '' ||
      (c.nombre_estonio || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.nombre_espanol || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.terminacion || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.pregunta || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchFamily && matchSearch;
  });

  const handleSelectCase = (c) => {
    setSelectedCase(c);
  };

  return (
    <div className="w-full mx-auto py-2 select-none font-sans text-[#111111] space-y-6">
      {/* BARRA DE NAVEGACIÓN GRAMATICAL */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md py-2.5 border-b border-[#EFEFEF] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { id: 'interactive', label: t('grammarTab14Cases') || 'Los 14 Casos (Tarjetas)' },
            { id: 'local_cases', label: t('grammarTabLocalCases') || 'Casos Locales (Kuhu / Kus / Kust)' },
            { id: 'verbs', label: t('grammarTabVerbs') || 'Sistema Verbal (-ma / -da)' },
            { id: 'pronouns', label: t('grammarTabPronouns') || 'Pronombres y Oma' },
            { id: 'object', label: t('grammarTabObject') || 'Objeto Total vs Parcial' },
            { id: 'panoramic', label: t('grammarTabDeclension') || 'Tabla de Declinación' },
            { id: 'syntax', label: 'Estructura, Posesión y Sintaxis' }
          ].map((tab) => {
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewMode(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${active
                    ? 'bg-[#111111] text-white shadow-2xs'
                    : 'bg-[#EFEFEF] hover:bg-[#E2E2E2] text-[#111111]'
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Acciones de Cabecera: Simulacro Oficial HARNO y Buscador */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => {
              setShowHarnoModal(true);
              setHarnoSubmitted(false);
              setHarnoAnswers({});
            }}
            className="px-4 py-2 rounded-full text-xs font-bold bg-[#0072CE] hover:bg-[#005bb5] text-white transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer shrink-0"
            title="Diagnóstico oficial de gramática por nivel según el estándar HARNO / EKK de Estonia"
          >
            <Award size={14} />
            <span>Simulacro HARNO (EKK)</span>
          </button>

          {/* Buscador rápido universal para las 7 secciones de Gramática */}
          <div className="relative w-full sm:w-60">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5F5F5F]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
              viewMode === 'local_cases'
                ? 'Filtrar caso local (-sse, -s, Saaremaa)...'
                : viewMode === 'verbs'
                ? 'Filtrar verbo o tiempo (-ma, -da, -nud)...'
                : viewMode === 'pronouns'
                ? 'Filtrar pronombre (mina, oma, see, kumb)...'
                : viewMode === 'object'
                ? 'Filtrar regla del objeto (partitivo, genitivo)...'
                : viewMode === 'panoramic'
                ? 'Filtrar patrón o declinación (maja, kott, vesi)...'
                : viewMode === 'syntax'
                ? 'Filtrar estructura, mul on, V2, números, adjetivos...'
                : (t('grammarFilterPlaceholder') || 'Filtrar caso o sufijo (-s, -sse, -ga)...')
            }
            className="w-full pl-9 pr-4 py-2 rounded-full bg-[#E9E9E9] focus:bg-white border border-transparent focus:border-[#0072CE] text-xs font-medium text-[#111111] placeholder-[#5F5F5F] focus:outline-none"
          />
        </div>
      </div>
    </div>

      {/* ─────────────────────────────────────────────────────────────
          EXPLORADOR DE LOS 14 CASOS (DISEÑO EDITORIAL IDÉNTICO A MI RUTA)
          ───────────────────────────────────────────────────────────── */}
      {viewMode === 'interactive' && (
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-8 text-left mt-4">
          {/* Cabecera Editorial Limpia */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                ARQUITECTURA MORFOLÓGICA • 14 KÄÄNDED
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Los 14 Casos del Idioma Estonio
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-3xl">
                La lógica del estonio se fundamenta en su sistema de 14 casos. Cada uno responde a una pregunta rectora y cumple una función gramatical, espacial o circunstancial con terminaciones exactas y ejemplos reales.
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-xs font-mono font-bold text-slate-400 block">
                {filteredCases.length} {filteredCases.length === 1 ? 'Caso Gramatical' : 'Casos Gramaticales'}
              </span>
            </div>
          </div>

          {/* Sub-barra de filtros por familia */}
          <div className="flex flex-wrap items-center gap-2">
            {families.map((fam) => {
              const isActive = selectedFamily === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setSelectedFamily(fam.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0072CE] text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {fam.label}
                </button>
              );
            })}
          </div>

          {/* Lista de Casos en Filas Editoriales (Estilo Exámenes Oficiales de Mi Ruta) */}
          <div className="divide-y divide-slate-200">
            {filteredCases.map((c, idx) => {
              const coverImg = CASE_COVERS[c.numero] || MODULE_COVERS[idx % MODULE_COVERS.length];
              const cleanEnding = c.terminacion?.split('(')[0]?.trim();
              const firstExampleEt = c.ejemplo_singular?.estonio || c.ejemplos?.[0]?.oracion || c.ejemplo || `See on ${c.nombre_estonio.toLowerCase()}.`;
              const firstExampleEs = c.ejemplo_singular?.espanol || c.ejemplos?.[0]?.traduccion || c.descripcion;
              const pluralExampleEt = c.ejemplo_plural?.estonio;
              const pluralExampleEs = c.ejemplo_plural?.espanol;

              return (
                <div
                  key={c.id || c.slug || idx}
                  className="py-8 first:pt-4 last:pb-2 flex flex-col md:flex-row items-start gap-6 lg:gap-8 group"
                >
                  {/* Columna 1: Indicador de Nivel / Código (Izquierda) */}
                  <div className="w-16 sm:w-20 shrink-0 text-left pt-1">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                      CASO
                    </span>
                    <div className="w-5 h-[1.5px] bg-slate-300 my-1.5" />
                    <span className="text-3xl font-extrabold text-slate-900 tracking-tight block">
                      #{c.numero}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#0072CE] uppercase block mt-1">
                      {c.nivel || 'A1'}
                    </span>
                  </div>

                  {/* Columna 2: Portada Fotográfica */}
                  <div className="w-full md:w-64 lg:w-72 h-44 shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs relative bg-slate-100">
                    <img
                      src={coverImg}
                      alt={c.nombre_estonio}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    {cleanEnding && (
                      <div className="absolute bottom-2.5 left-2.5 bg-black/75 backdrop-blur-md text-white px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border border-white/20">
                        {cleanEnding}
                      </div>
                    )}
                  </div>

                  {/* Columna 3: Información, Competencias y Acción (Derecha) */}
                  <div className="flex-1 space-y-3 min-w-0">
                    <div>
                      <h3
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="text-lg sm:text-xl font-bold text-slate-900 leading-snug hover:text-[#0072CE] transition-colors cursor-pointer inline-flex items-center gap-2 group/title"
                      >
                        <span>{c.nombre_estonio} — {c.nombre_espanol}</span>
                        <ArrowUpRight size={17} className="text-slate-400 group-hover/title:text-[#0072CE] group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mt-1">
                        Pregunta: <span className="text-[#0072CE] font-bold">{c.pregunta}</span> · Sufijo: <span className="font-mono text-slate-700 font-bold">{c.terminacion}</span>
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {c.descripcion}
                    </p>

                    {/* Estructura / Regla de Formación */}
                    {c.regla && (
                      <div className="text-xs text-slate-600 pt-0.5">
                        <span className="font-semibold text-slate-800">Regla de formación: </span>
                        <span>{c.regla}</span>
                      </div>
                    )}

                    {/* Competencias Evaluadas / Ejemplos en Contexto */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-400 block">
                        COMPETENCIAS Y EJEMPLOS EN CONTEXTO:
                      </span>
                      <div className="grid grid-cols-1 gap-1.5">
                        {firstExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{firstExampleEt}</strong> {firstExampleEs ? `(${firstExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(firstExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {pluralExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{pluralExampleEt}</strong> {pluralExampleEs ? `(${pluralExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(pluralExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {c.errores_frecuentes && (
                          <div className="flex items-start gap-2 text-xs text-amber-800 bg-amber-50/80 p-2 rounded-xl border border-amber-200/80 mt-1">
                            <span className="font-bold text-amber-900 shrink-0">Precaución gramatical:</span>
                            <span>{c.errores_frecuentes}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Enlaces de Acción Directa */}
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#0072CE] transition-all cursor-pointer group/btn"
                      >
                        <span>Estudiar Caso #{c.numero} ({c.nombre_estonio})</span>
                        <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate(`/cuaderno?caso=${c.slug || c.numero}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0072CE] hover:underline transition-all cursor-pointer"
                      >
                        <span>Práctica en Cuaderno ↗</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {loading ? (
        <div className="py-24 flex flex-col items-center justify-center text-slate-400 font-mono text-xs gap-3">
          <div className="w-8 h-8 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin"></div>
          <span>Cargando gramática pedagógica...</span>
        </div>
      ) : viewMode === 'local_cases' ? (
        /* ─────────────────────────────────────────────────────────────
           MÓDULO 2: CASOS LOCALES (KOHAKÄÄNDED - KUHU / KUS / KUST)
           Diseño Editorial de 3 Columnas idéntico a Los 14 Casos
           ───────────────────────────────────────────────────────────── */
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-8 text-left mt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                ARQUITECTURA ESPACIAL • KOHAKÄÄNDED
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Casos Locales del Idioma Estonio (Kuhu / Kus / Kust)
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-3xl">
                El sistema espacial estonio prescinde de preposiciones como «en», «hacia» o «desde». Toda la orientación física se expresa declinando el sustantivo mediante una matriz exacta de <strong>3 Direcciones</strong> multiplicadas por <strong>2 Series Ontológicas</strong>: la Trilogía Interior (volúmenes cerrados) y la Trilogía Exterior (superficies, eventos e islas).
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-xs font-mono font-bold text-slate-400 block">
                {filteredLocalCases.length} {filteredLocalCases.length === 1 ? 'Elemento Clasificado' : 'Elementos Clasificados'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {localFamilies.map((fam) => {
              const isActive = selectedLocalFamily === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setSelectedLocalFamily(fam.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0072CE] text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {fam.label}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-slate-200">
            {filteredLocalCases.map((c, idx) => {
              const coverImg = c.imagen || CASE_COVERS[c.numero] || MODULE_COVERS[(idx + 3) % MODULE_COVERS.length];
              const cleanEnding = c.terminacion?.split('(')[0]?.trim();
              const firstExampleEt = c.ejemplo_singular?.estonio || c.ejemplos?.[0]?.oracion || `See on ${c.nombre_estonio.toLowerCase()}.`;
              const firstExampleEs = c.ejemplo_singular?.espanol || c.ejemplos?.[0]?.traduccion || c.descripcion;
              const pluralExampleEt = c.ejemplo_plural?.estonio;
              const pluralExampleEs = c.ejemplo_plural?.espanol;
              const profExampleEt = c.ejemplo_profesional?.estonio;
              const profExampleEs = c.ejemplo_profesional?.espanol;

              return (
                <div
                  key={c.id || c.slug || idx}
                  className="py-8 first:pt-4 last:pb-2 flex flex-col md:flex-row items-start gap-6 lg:gap-8 group"
                >
                  <div className="w-16 sm:w-20 shrink-0 text-left pt-1">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                      {c.codigo_display ? c.codigo_display.split('#')[0] : 'LOC.'}
                    </span>
                    <div className="w-5 h-[1.5px] bg-slate-300 my-1.5" />
                    <span className="text-3xl font-extrabold text-slate-900 tracking-tight block">
                      #{c.codigo_display?.includes('#') ? c.codigo_display.split('#')[1] : idx + 1}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#0072CE] uppercase block mt-1">
                      {c.nivel || 'A1'}
                    </span>
                  </div>

                  <div className="w-full md:w-64 lg:w-72 h-44 shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs relative bg-slate-100">
                    <img
                      src={coverImg}
                      alt={c.nombre_estonio}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    {cleanEnding && (
                      <div className="absolute bottom-2.5 left-2.5 bg-black/75 backdrop-blur-md text-white px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border border-white/20">
                        {cleanEnding}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-3 min-w-0">
                    <div>
                      <h3
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="text-lg sm:text-xl font-bold text-slate-900 leading-snug hover:text-[#0072CE] transition-colors cursor-pointer inline-flex items-center gap-2 group/title"
                      >
                        <span>{c.nombre_estonio} — {c.nombre_espanol}</span>
                        <ArrowUpRight size={17} className="text-slate-400 group-hover/title:text-[#0072CE] group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mt-1">
                        Pregunta: <span className="text-[#0072CE] font-bold">{c.pregunta}</span> · Sufijo: <span className="font-mono text-slate-700 font-bold">{c.terminacion}</span>
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {c.descripcion}
                    </p>

                    {c.regla && (
                      <div className="text-xs text-slate-600 pt-0.5">
                        <span className="font-semibold text-slate-800">Regla de formación: </span>
                        <span>{c.regla}</span>
                      </div>
                    )}

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-400 block">
                        COMPETENCIAS Y EJEMPLOS EN CONTEXTO:
                      </span>
                      <div className="grid grid-cols-1 gap-1.5">
                        {firstExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{firstExampleEt}</strong> {firstExampleEs ? `(${firstExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(firstExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {pluralExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{pluralExampleEt}</strong> {pluralExampleEs ? `(${pluralExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(pluralExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {profExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{profExampleEt}</strong> {profExampleEs ? `(${profExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(profExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {c.errores_frecuentes && (
                          <div className="flex items-start gap-2 text-xs text-amber-800 bg-amber-50/80 p-2 rounded-xl border border-amber-200/80 mt-1">
                            <span className="font-bold text-amber-900 shrink-0">Precaución gramatical:</span>
                            <span>{c.errores_frecuentes}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#0072CE] transition-all cursor-pointer group/btn"
                      >
                        <span>Estudiar {c.nombre_estonio}</span>
                        <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate(`/cuaderno?caso=${c.slug || c.numero}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0072CE] hover:underline transition-all cursor-pointer"
                      >
                        <span>Práctica en Cuaderno ↗</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : viewMode === 'verbs' ? (
        /* ─────────────────────────────────────────────────────────────
           MÓDULO 3: SISTEMA VERBAL ESTONIO (-MA vs -DA)
           Diseño Editorial de 3 Columnas idéntico a Los 14 Casos
           ───────────────────────────────────────────────────────────── */
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-8 text-left mt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                ARQUITECTURA VERBAL • TEGUSÕNADE SÜSTEEM
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Sistema Verbal, Tiempos, Infinitivos y Modos del Estonio
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-3xl">
                El estonio estructura su acción a través de la dualidad de infinitivos (<strong>-ma / -da</strong>), las 4 formas fundamentales del verbo (<em>neli põhivormi</em>), sus tiempos de presente y pasado, la expresión aspectual del futuro con objeto total, y la omnipresente voz impersonal (<em>umbisikuline</em>).
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-xs font-mono font-bold text-slate-400 block">
                {filteredVerbCases.length} {filteredVerbCases.length === 1 ? 'Elemento Clasificado' : 'Elementos Clasificados'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {verbFamilies.map((fam) => {
              const isActive = selectedVerbFamily === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setSelectedVerbFamily(fam.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0072CE] text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {fam.label}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-slate-200">
            {filteredVerbCases.map((c, idx) => {
              const coverImg = c.imagen || MODULE_COVERS[(idx + 4) % MODULE_COVERS.length];
              const cleanEnding = c.terminacion?.split('|')[0]?.trim();
              const singularExampleEt = c.ejemplo_singular?.estonio;
              const singularExampleEs = c.ejemplo_singular?.espanol;
              const pluralExampleEt = c.ejemplo_plural?.estonio;
              const pluralExampleEs = c.ejemplo_plural?.espanol;
              const profExampleEt = c.ejemplo_profesional?.estonio;
              const profExampleEs = c.ejemplo_profesional?.espanol;

              return (
                <div
                  key={c.slug || c.id || idx}
                  className="py-8 first:pt-4 last:pb-2 flex flex-col md:flex-row items-start gap-6 lg:gap-8 group"
                >
                  <div className="w-16 sm:w-20 shrink-0 text-left pt-1">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                      {c.codigo_display ? c.codigo_display.split('#')[0] : 'VERBO'}
                    </span>
                    <div className="w-5 h-[1.5px] bg-slate-300 my-1.5" />
                    <span className="text-3xl font-extrabold text-slate-900 tracking-tight block">
                      #{c.codigo_display?.includes('#') ? c.codigo_display.split('#')[1] : idx + 1}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#0072CE] uppercase block mt-1">
                      {c.nivel || 'A1'}
                    </span>
                  </div>

                  <div className="w-full md:w-64 lg:w-72 h-44 shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs relative bg-slate-100">
                    <img
                      src={coverImg}
                      alt={c.nombre_estonio}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    {cleanEnding && (
                      <div className="absolute bottom-2.5 left-2.5 bg-black/75 backdrop-blur-md text-white px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border border-white/20">
                        {cleanEnding}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-3 min-w-0">
                    <div>
                      <h3
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="text-lg sm:text-xl font-bold text-slate-900 leading-snug hover:text-[#0072CE] transition-colors cursor-pointer inline-flex items-center gap-2 group/title"
                      >
                        <span>{c.nombre_estonio} — {c.nombre_espanol}</span>
                        <ArrowUpRight size={17} className="text-slate-400 group-hover/title:text-[#0072CE] group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mt-1">
                        Pregunta/Función: <span className="text-[#0072CE] font-bold">{c.pregunta}</span> · Fórmula: <span className="font-mono text-slate-700 font-bold">{c.terminacion}</span>
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {c.descripcion}
                    </p>

                    {c.regla && (
                      <div className="text-xs text-slate-600 pt-0.5">
                        <span className="font-semibold text-slate-800">Regla de formación: </span>
                        <span>{c.regla}</span>
                      </div>
                    )}

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-400 block">
                        COMPETENCIAS Y EJEMPLOS EN CONTEXTO:
                      </span>
                      <div className="grid grid-cols-1 gap-1.5">
                        {singularExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{singularExampleEt}</strong> {singularExampleEs ? `(${singularExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(singularExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {pluralExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{pluralExampleEt}</strong> {pluralExampleEs ? `(${pluralExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(pluralExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {profExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{profExampleEt}</strong> {profExampleEs ? `(${profExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(profExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {c.errores_frecuentes && (
                          <div className="flex items-start gap-2 text-xs text-amber-800 bg-amber-50/80 p-2 rounded-xl border border-amber-200/80 mt-1">
                            <span className="font-bold text-amber-900 shrink-0">Precaución gramatical:</span>
                            <span>{c.errores_frecuentes}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#0072CE] transition-all cursor-pointer group/btn"
                      >
                        <span>Estudiar {c.nombre_estonio}</span>
                        <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate('/cuaderno?wb=verbos-infinitivos-tiempos-a1')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0072CE] hover:underline transition-all cursor-pointer"
                      >
                        <span>Práctica en Cuaderno ↗</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : viewMode === 'pronouns' ? (
        /* ─────────────────────────────────────────────────────────────
           MÓDULO 4: PRONOMBRES Y POSESIVOS (ASESÕNAD JA OMA)
           Diseño Editorial de 3 Columnas idéntico a Los 14 Casos
           ───────────────────────────────────────────────────────────── */
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-8 text-left mt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                ARQUITECTURA PRONOMINAL • ASESÕNAD JA OMA
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Pronombres y el Sistema de Posesión del Estonio
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-3xl">
                El estonio estructura sus referencias personales mediante la dualidad de formas largas vs cortas (<strong>ma/mina, sa/sina, ta/tema</strong>), la regla de oro del reflexivo posesivo <strong>OMA</strong>, los posesivos independientes (<em>minu oma</em>) y los demostrativos e interrogativos concordantes (<em>see / need, kes / mis / kumb</em>).
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-xs font-mono font-bold text-slate-400 block">
                {filteredPronounCases.length} {filteredPronounCases.length === 1 ? 'Elemento Clasificado' : 'Elementos Clasificados'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {pronounFamilies.map((fam) => {
              const isActive = selectedPronounFamily === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setSelectedPronounFamily(fam.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0072CE] text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {fam.label}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-slate-200">
            {filteredPronounCases.map((c, idx) => {
              const coverImg = c.imagen || MODULE_COVERS[(idx + 5) % MODULE_COVERS.length];
              const cleanEnding = c.terminacion?.split('|')[0]?.trim();
              const singularExampleEt = c.ejemplo_singular?.estonio;
              const singularExampleEs = c.ejemplo_singular?.espanol;
              const pluralExampleEt = c.ejemplo_plural?.estonio;
              const pluralExampleEs = c.ejemplo_plural?.espanol;
              const profExampleEt = c.ejemplo_profesional?.estonio;
              const profExampleEs = c.ejemplo_profesional?.espanol;

              return (
                <div
                  key={c.slug || c.id || idx}
                  className="py-8 first:pt-4 last:pb-2 flex flex-col md:flex-row items-start gap-6 lg:gap-8 group"
                >
                  <div className="w-16 sm:w-20 shrink-0 text-left pt-1">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                      {c.codigo_display ? c.codigo_display.split('#')[0] : 'PRON.'}
                    </span>
                    <div className="w-5 h-[1.5px] bg-slate-300 my-1.5" />
                    <span className="text-3xl font-extrabold text-slate-900 tracking-tight block">
                      #{c.codigo_display?.includes('#') ? c.codigo_display.split('#')[1] : idx + 1}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#0072CE] uppercase block mt-1">
                      {c.nivel || 'A1'}
                    </span>
                  </div>

                  <div className="w-full md:w-64 lg:w-72 h-44 shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs relative bg-slate-100">
                    <img
                      src={coverImg}
                      alt={c.nombre_estonio}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    {cleanEnding && (
                      <div className="absolute bottom-2.5 left-2.5 bg-black/75 backdrop-blur-md text-white px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border border-white/20">
                        {cleanEnding}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-3 min-w-0">
                    <div>
                      <h3
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="text-lg sm:text-xl font-bold text-slate-900 leading-snug hover:text-[#0072CE] transition-colors cursor-pointer inline-flex items-center gap-2 group/title"
                      >
                        <span>{c.nombre_estonio} — {c.nombre_espanol}</span>
                        <ArrowUpRight size={17} className="text-slate-400 group-hover/title:text-[#0072CE] group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mt-1">
                        Pregunta/Función: <span className="text-[#0072CE] font-bold">{c.pregunta}</span> · Formas: <span className="font-mono text-slate-700 font-bold">{c.terminacion}</span>
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {c.descripcion}
                    </p>

                    {c.regla && (
                      <div className="text-xs text-slate-600 pt-0.5">
                        <span className="font-semibold text-slate-800">Regla de formación: </span>
                        <span>{c.regla}</span>
                      </div>
                    )}

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-400 block">
                        COMPETENCIAS Y EJEMPLOS EN CONTEXTO:
                      </span>
                      <div className="grid grid-cols-1 gap-1.5">
                        {singularExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{singularExampleEt}</strong> {singularExampleEs ? `(${singularExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(singularExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {pluralExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{pluralExampleEt}</strong> {pluralExampleEs ? `(${pluralExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(pluralExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {profExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{profExampleEt}</strong> {profExampleEs ? `(${profExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(profExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {c.errores_frecuentes && (
                          <div className="flex items-start gap-2 text-xs text-amber-800 bg-amber-50/80 p-2 rounded-xl border border-amber-200/80 mt-1">
                            <span className="font-bold text-amber-900 shrink-0">Precaución gramatical:</span>
                            <span>{c.errores_frecuentes}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#0072CE] transition-all cursor-pointer group/btn"
                      >
                        <span>Estudiar {c.nombre_estonio}</span>
                        <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate('/cuaderno?wb=pronombres-posesivo-oma-a1')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0072CE] hover:underline transition-all cursor-pointer"
                      >
                        <span>Práctica en Cuaderno ↗</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : viewMode === 'object' ? (
        /* ─────────────────────────────────────────────────────────────
           MÓDULO 5: OBJETO TOTAL VS PARCIAL (SIHITISE SÜSTEEM)
           Diseño Editorial de 3 Columnas idéntico a Los 14 Casos
           ───────────────────────────────────────────────────────────── */
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-8 text-left mt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                ARQUITECTURA SINTÁCTICA • SIHITISE SÜSTEEM
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                El Objeto Directo en Estonio: Total vs Parcial (Sihitis)
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-3xl">
                El estonio carece de caso acusativo. En su lugar, el objeto directo adopta con precisión matemática uno de tres casos: <strong>Partitivo</strong> (acción en proceso, negación o verbos de emoción), <strong>Genitivo Singular</strong> (acción total concluida) o <strong>Nominativo</strong> (objeto total en plural, imperativo o voz impersonal).
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-xs font-mono font-bold text-slate-400 block">
                {filteredObjectCases.length} {filteredObjectCases.length === 1 ? 'Elemento Clasificado' : 'Elementos Clasificados'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {objectFamilies.map((fam) => {
              const isActive = selectedObjectFamily === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setSelectedObjectFamily(fam.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0072CE] text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {fam.label}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-slate-200">
            {filteredObjectCases.map((c, idx) => {
              const coverImg = c.imagen || MODULE_COVERS[(idx + 2) % MODULE_COVERS.length];
              const cleanEnding = c.terminacion?.split('|')[0]?.trim();
              const singularExampleEt = c.ejemplo_singular?.estonio;
              const singularExampleEs = c.ejemplo_singular?.espanol;
              const pluralExampleEt = c.ejemplo_plural?.estonio;
              const pluralExampleEs = c.ejemplo_plural?.espanol;
              const profExampleEt = c.ejemplo_profesional?.estonio;
              const profExampleEs = c.ejemplo_profesional?.espanol;

              return (
                <div
                  key={c.slug || c.id || idx}
                  className="py-8 first:pt-4 last:pb-2 flex flex-col md:flex-row items-start gap-6 lg:gap-8 group"
                >
                  <div className="w-16 sm:w-20 shrink-0 text-left pt-1">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                      {c.codigo_display ? c.codigo_display.split('#')[0] : 'OBJ.'}
                    </span>
                    <div className="w-5 h-[1.5px] bg-slate-300 my-1.5" />
                    <span className="text-3xl font-extrabold text-slate-900 tracking-tight block">
                      #{c.codigo_display?.includes('#') ? c.codigo_display.split('#')[1] : idx + 1}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#0072CE] uppercase block mt-1">
                      {c.nivel || 'A1'}
                    </span>
                  </div>

                  <div className="w-full md:w-64 lg:w-72 h-44 shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs relative bg-slate-100">
                    <img
                      src={coverImg}
                      alt={c.nombre_estonio}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    {cleanEnding && (
                      <div className="absolute bottom-2.5 left-2.5 bg-black/75 backdrop-blur-md text-white px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border border-white/20">
                        {cleanEnding}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-3 min-w-0">
                    <div>
                      <h3
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="text-lg sm:text-xl font-bold text-slate-900 leading-snug hover:text-[#0072CE] transition-colors cursor-pointer inline-flex items-center gap-2 group/title"
                      >
                        <span>{c.nombre_estonio} — {c.nombre_espanol}</span>
                        <ArrowUpRight size={17} className="text-slate-400 group-hover/title:text-[#0072CE] group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mt-1">
                        Pregunta/Función: <span className="text-[#0072CE] font-bold">{c.pregunta}</span> · Caso: <span className="font-mono text-slate-700 font-bold">{c.terminacion}</span>
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {c.descripcion}
                    </p>

                    {c.regla && (
                      <div className="text-xs text-slate-600 pt-0.5">
                        <span className="font-semibold text-slate-800">Regla sintáctica: </span>
                        <span>{c.regla}</span>
                      </div>
                    )}

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-400 block">
                        COMPETENCIAS Y EJEMPLOS EN CONTEXTO:
                      </span>
                      <div className="grid grid-cols-1 gap-1.5">
                        {singularExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{singularExampleEt}</strong> {singularExampleEs ? `(${singularExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(singularExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {pluralExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{pluralExampleEt}</strong> {pluralExampleEs ? `(${pluralExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(pluralExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {profExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{profExampleEt}</strong> {profExampleEs ? `(${profExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(profExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {c.errores_frecuentes && (
                          <div className="flex items-start gap-2 text-xs text-amber-800 bg-amber-50/80 p-2 rounded-xl border border-amber-200/80 mt-1">
                            <span className="font-bold text-amber-900 shrink-0">Precaución gramatical:</span>
                            <span>{c.errores_frecuentes}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#0072CE] transition-all cursor-pointer group/btn"
                      >
                        <span>Estudiar {c.nombre_estonio}</span>
                        <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate('/cuaderno?wb=objeto-total-parcial-a2')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0072CE] hover:underline transition-all cursor-pointer"
                      >
                        <span>Práctica en Cuaderno ↗</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : viewMode === 'panoramic' ? (
        /* ─────────────────────────────────────────────────────────────
           MÓDULO 6: PATRONES Y TABLAS DE DECLINACIÓN (KÄÄNDKONNAD JA TÜÜPSÕNAD)
           Diseño Editorial de 3 Columnas idéntico a Los 14 Casos (La tabla vive dentro de cada tarjeta)
           ───────────────────────────────────────────────────────────── */
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-8 text-left mt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                ARQUITECTURA DE FLEXIÓN • KÄÄNDKONNAD JA TÜÜPSÕNAD
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Patrones de Declinación y Gradación Consonántica (Astmevaheldus)
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-3xl">
                Para declinar cualquier sustantivo o adjetivo estonio a través de los 14 casos sin memorizar miles de formas aisladas, el idioma se organiza en <strong>Palabras Modelo (<em>Tüüpsõnad</em>)</strong>: desde raíces vocálicas regulares hasta la gradación debilitante, cualitativa, fortalecedora y términos tecnológicos IT.
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-xs font-mono font-bold text-slate-400 block">
                {filteredDeclensionCases.length} {filteredDeclensionCases.length === 1 ? 'Patrón Clasificado' : 'Patrones Clasificados'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {declensionFamilies.map((fam) => {
              const isActive = selectedDeclensionFamily === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setSelectedDeclensionFamily(fam.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0072CE] text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {fam.label}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-slate-200">
            {filteredDeclensionCases.map((c, idx) => {
              const coverImg = c.imagen || MODULE_COVERS[(idx + 1) % MODULE_COVERS.length];
              const cleanEnding = c.terminacion?.split('|')[0]?.trim();
              const singularExampleEt = c.ejemplo_singular?.estonio;
              const singularExampleEs = c.ejemplo_singular?.espanol;
              const pluralExampleEt = c.ejemplo_plural?.estonio;
              const pluralExampleEs = c.ejemplo_plural?.espanol;
              const profExampleEt = c.ejemplo_profesional?.estonio;
              const profExampleEs = c.ejemplo_profesional?.espanol;

              return (
                <div
                  key={c.slug || c.id || idx}
                  className="py-8 first:pt-4 last:pb-2 flex flex-col md:flex-row items-start gap-6 lg:gap-8 group"
                >
                  <div className="w-16 sm:w-20 shrink-0 text-left pt-1">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                      {c.codigo_display ? c.codigo_display.split('#')[0] : 'DECL.'}
                    </span>
                    <div className="w-5 h-[1.5px] bg-slate-300 my-1.5" />
                    <span className="text-3xl font-extrabold text-slate-900 tracking-tight block">
                      #{c.codigo_display?.includes('#') ? c.codigo_display.split('#')[1] : idx + 1}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#0072CE] uppercase block mt-1">
                      {c.nivel || 'A1'}
                    </span>
                  </div>

                  <div className="w-full md:w-64 lg:w-72 h-44 shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs relative bg-slate-100">
                    <img
                      src={coverImg}
                      alt={c.nombre_estonio}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    {cleanEnding && (
                      <div className="absolute bottom-2.5 left-2.5 bg-black/75 backdrop-blur-md text-white px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border border-white/20">
                        {cleanEnding}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-3 min-w-0">
                    <div>
                      <h3
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="text-lg sm:text-xl font-bold text-slate-900 leading-snug hover:text-[#0072CE] transition-colors cursor-pointer inline-flex items-center gap-2 group/title"
                      >
                        <span>{c.nombre_estonio} — {c.nombre_espanol}</span>
                        <ArrowUpRight size={17} className="text-slate-400 group-hover/title:text-[#0072CE] group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mt-1">
                        Formas Base: <span className="text-[#0072CE] font-bold">{c.pregunta}</span> · Patrón: <span className="font-mono text-slate-700 font-bold">{c.terminacion}</span>
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {c.descripcion}
                    </p>

                    {c.regla && (
                      <div className="text-xs text-slate-600 pt-0.5">
                        <span className="font-semibold text-slate-800">Regla de declinación: </span>
                        <span>{c.regla}</span>
                      </div>
                    )}

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-400 block">
                        COMPETENCIAS Y EJEMPLOS EN CONTEXTO:
                      </span>
                      <div className="grid grid-cols-1 gap-1.5">
                        {singularExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{singularExampleEt}</strong> {singularExampleEs ? `(${singularExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(singularExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {pluralExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{pluralExampleEt}</strong> {pluralExampleEs ? `(${pluralExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(pluralExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {profExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{profExampleEt}</strong> {profExampleEs ? `(${profExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(profExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {c.errores_frecuentes && (
                          <div className="flex items-start gap-2 text-xs text-amber-800 bg-amber-50/80 p-2 rounded-xl border border-amber-200/80 mt-1">
                            <span className="font-bold text-amber-900 shrink-0">Precaución gramatical:</span>
                            <span>{c.errores_frecuentes}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#0072CE] transition-all cursor-pointer group/btn"
                      >
                        <span>Estudiar {c.nombre_estonio}</span>
                        <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate('/cuaderno?wb=patrones-declinacion-gradacion-a2')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0072CE] hover:underline transition-all cursor-pointer"
                      >
                        <span>Práctica en Cuaderno ↗</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : viewMode === 'syntax' ? (
        /* ─────────────────────────────────────────────────────────────
           7. ESTRUCTURA ORACIONAL, POSESIÓN, ADJETIVOS Y NÚMEROS (A1 → B2)
           ───────────────────────────────────────────────────────────── */
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-8 text-left mt-4">
          {/* Cabecera Editorial Limpia */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                ARQUITECTURA ORACIONAL • LAUSEEHITUS, OMAMINE JA SÕNALIIGID
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Estructura de la Oración, Posesión, Adjetivos y Números
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-3xl">
                Progresión pedagógica desde el nivel A1 hasta B2: cómo armar oraciones estonias (SVO, preguntas con Kas, inversión V2 y el Marco Verbal), cómo expresar el verbo «tener» (Mul on / Mul ei ole), la regla de los números con Partitivo Singular, los grados del adjetivo y la puntuación de subordinadas.
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="text-xs font-mono font-bold text-slate-400 block">
                {filteredSyntaxCases.length} {filteredSyntaxCases.length === 1 ? 'Unidad Sintáctica' : 'Unidades Sintácticas'}
              </span>
            </div>
          </div>

          {/* Sub-barra de filtros por familia */}
          <div className="flex flex-wrap items-center gap-2">
            {syntaxFamilies.map((fam) => {
              const isActive = selectedSyntaxFamily === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setSelectedSyntaxFamily(fam.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0072CE] text-white shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {fam.label}
                </button>
              );
            })}
          </div>

          {/* Lista de 7 Unidades Sintácticas en Filas Editoriales */}
          <div className="divide-y divide-slate-200">
            {filteredSyntaxCases.map((c, idx) => {
              const coverImg = c.imagen || MODULE_COVERS[idx % MODULE_COVERS.length];
              const singularExampleEt = c.ejemplo_singular?.estonio;
              const singularExampleEs = c.ejemplo_singular?.espanol;
              const pluralExampleEt = c.ejemplo_plural?.estonio;
              const pluralExampleEs = c.ejemplo_plural?.espanol;
              const profExampleEt = c.ejemplo_profesional?.estonio;
              const profExampleEs = c.ejemplo_profesional?.espanol;

              return (
                <div
                  key={c.id || c.slug || idx}
                  className="py-8 first:pt-4 last:pb-2 flex flex-col md:flex-row items-start gap-6 lg:gap-8 group"
                >
                  {/* Columna 1: Indicador de Nivel / Código */}
                  <div className="w-16 sm:w-20 shrink-0 text-left pt-1">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-slate-400 block">
                      {c.codigo_display ? c.codigo_display.split(' ')[0] : 'SINT.'}
                    </span>
                    <div className="w-5 h-[1.5px] bg-slate-300 my-1.5" />
                    <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight block">
                      {c.codigo_display && c.codigo_display.includes('#') ? `#${c.codigo_display.split('#')[1]}` : `#${idx + 1}`}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#0072CE] uppercase block mt-1">
                      {c.nivel || 'A1'}
                    </span>
                  </div>

                  {/* Columna 2: Portada Fotográfica */}
                  <div className="w-full md:w-64 lg:w-72 h-44 shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs relative bg-slate-100">
                    <img
                      src={coverImg}
                      alt={c.nombre_estonio}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-white">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-sky-300 font-bold block">
                          {c.pregunta?.split('(')[0]?.trim()}
                        </span>
                        <span className="text-base font-extrabold tracking-tight">
                          {c.nombre_estonio}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-white/20 backdrop-blur-md text-white font-mono text-xs font-bold border border-white/25">
                        {c.codigo_display || `SINT. #${idx + 1}`}
                      </span>
                    </div>
                  </div>

                  {/* Columna 3: Contenido Pedagógico */}
                  <div className="flex-1 space-y-3 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                        {c.categoria === 'orden_oracional'
                          ? 'ORDEN DE LAS PALABRAS Y MARCO VERBAL'
                          : c.categoria === 'posesion_numeros'
                          ? 'POSESIÓN («TENER») Y NÚMEROS'
                          : c.categoria === 'adjetivos_comparacion'
                          ? 'ADJETIVOS Y GRADOS DE COMPARACIÓN'
                          : 'CONECTORES, SUBORDINADAS Y COMA'}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-[11px] font-mono text-slate-500 font-semibold">
                        Fórmula: <strong className="text-slate-800">{c.terminacion}</strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-snug">
                        {c.nombre_estonio} — {c.nombre_espanol}
                      </h3>
                      <button
                        type="button"
                        onClick={() => playSpeech(c.nombre_estonio)}
                        className="p-1.5 rounded-full bg-slate-100 hover:bg-sky-50 text-slate-600 hover:text-[#0072CE] transition-colors shrink-0 cursor-pointer"
                        title="Escuchar pronunciación estonia"
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {c.descripcion}
                    </p>

                    {c.regla && (
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                        <strong className="text-slate-900 font-bold">Regla Estructural: </strong>
                        {c.regla}
                      </div>
                    )}

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-400 block">
                        COMPETENCIAS Y EJEMPLOS EN CONTEXTO:
                      </span>
                      <div className="grid grid-cols-1 gap-1.5">
                        {singularExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{singularExampleEt}</strong> {singularExampleEs ? `(${singularExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(singularExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {pluralExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{pluralExampleEt}</strong> {pluralExampleEs ? `(${pluralExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(pluralExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {profExampleEt && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <Check size={14} className="text-[#0072CE] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900">{profExampleEt}</strong> {profExampleEs ? `(${profExampleEs})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                playSpeech(profExampleEt);
                              }}
                              className="text-[#0072CE] hover:text-[#005A9C] p-0.5 rounded hover:bg-sky-50 transition-colors ml-1 cursor-pointer"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        )}

                        {c.errores_frecuentes && (
                          <div className="flex items-start gap-2 text-xs text-amber-800 bg-amber-50/80 p-2 rounded-xl border border-amber-200/80 mt-1">
                            <span className="font-bold text-amber-900 shrink-0">Precaución gramatical:</span>
                            <span>{c.errores_frecuentes}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => navigate(`/gramatica/caso/${c.slug || c.numero}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-[#0072CE] transition-all cursor-pointer group/btn"
                      >
                        <span>Estudiar {c.nombre_estonio}</span>
                        <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate('/cuaderno?wb=estructura-oracion-sintaxis-a2')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0072CE] hover:underline transition-all cursor-pointer"
                      >
                        <span>Práctica en Cuaderno ↗</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* ─────────────────────────────────────────────────────────────
          MODAL DE SIMULACRO DIAGNÓSTICO HARNO (EKK) POR NIVELES
          ───────────────────────────────────────────────────────────── */}
      {showHarnoModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 text-left my-8 animate-in fade-in zoom-in-95 duration-200">
            {/* Cabecera del modal */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0072CE] text-white font-mono font-bold text-[10px] uppercase tracking-wider">
                    ESTÁNDAR OFICIAL ESTONIO · HARNO / EKK
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500">
                    5 Preguntas Diagnósticas
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {HARNO_GRAMMAR_TESTS[harnoLevel]?.titulo}
                </h3>
                <p className="text-xs text-slate-500">
                  {HARNO_GRAMMAR_TESTS[harnoLevel]?.descripcion}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowHarnoModal(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Selector de nivel A1, A2, B1, B2 */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 mr-1">Nivel:</span>
              {['A1', 'A2', 'B1', 'B2'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setHarnoLevel(lvl);
                    setHarnoAnswers({});
                    setHarnoSubmitted(false);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    harnoLevel === lvl
                      ? 'bg-[#111111] text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  Nivel {lvl}
                </button>
              ))}
            </div>

            {/* Lista de preguntas */}
            <div className="space-y-5 max-h-[55vh] overflow-y-auto pr-1 no-scrollbar">
              {HARNO_GRAMMAR_TESTS[harnoLevel]?.preguntas.map((q, qIdx) => {
                const selectedOpt = harnoAnswers[q.id];
                const isChosen = selectedOpt !== undefined;

                return (
                  <div key={q.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
                    <div className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {qIdx + 1}
                      </span>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                        {q.pregunta}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {q.opciones.map((opt, optIdx) => {
                        const isOptionChosen = selectedOpt === optIdx;
                        let btnStyle = 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200';

                        if (harnoSubmitted) {
                          if (optIdx === q.correcta) {
                            btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                          } else if (isOptionChosen) {
                            btnStyle = 'bg-rose-50 border-rose-400 text-rose-800';
                          } else {
                            btnStyle = 'bg-white/50 text-slate-400 border-slate-200 opacity-60';
                          }
                        } else if (isOptionChosen) {
                          btnStyle = 'bg-[#0072CE] text-white border-[#0072CE] font-bold shadow-2xs';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={harnoSubmitted}
                            onClick={() => setHarnoAnswers(prev => ({ ...prev, [q.id]: optIdx }))}
                            className={`p-2.5 rounded-xl border text-xs text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {harnoSubmitted && optIdx === q.correcta && (
                              <Check size={14} className="text-emerald-600 shrink-0" />
                            )}
                            {harnoSubmitted && isOptionChosen && optIdx !== q.correcta && (
                              <X size={14} className="text-rose-500 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {harnoSubmitted && (
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 text-[11px] text-slate-600 space-y-0.5">
                        <span className="font-bold text-slate-800 block">Explicación oficial:</span>
                        <p>{q.explicacion}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Pie del modal con resultado o botón de evaluar */}
            <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              {harnoSubmitted ? (
                (() => {
                  const total = HARNO_GRAMMAR_TESTS[harnoLevel].preguntas.length;
                  const correctCount = HARNO_GRAMMAR_TESTS[harnoLevel].preguntas.filter(
                    q => harnoAnswers[q.id] === q.correcta
                  ).length;
                  const percent = Math.round((correctCount / total) * 100);

                  return (
                    <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-3">
                      <div className="space-y-0.5 text-center sm:text-left">
                        <span className="text-xs font-mono font-bold text-slate-500 uppercase">Resultado Diagnóstico:</span>
                        <p className="text-sm font-extrabold text-slate-900">
                          {correctCount} de {total} correctas ({percent}%) · {percent >= 80 ? '¡Excelente dominio del nivel!' : percent >= 60 ? 'Aprobado básico. Te recomendamos reforzar temas débiles.' : 'Nivel en desarrollo. Te sugerimos repasar las fichas.'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setHarnoSubmitted(false);
                          setHarnoAnswers({});
                        }}
                        className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all cursor-pointer"
                      >
                        Reintentar
                      </button>
                    </div>
                  );
                })()
              ) : (
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs text-slate-500 font-medium">
                    {Object.keys(harnoAnswers).length} de {HARNO_GRAMMAR_TESTS[harnoLevel]?.preguntas.length} respondidas
                  </span>
                  <button
                    type="button"
                    disabled={Object.keys(harnoAnswers).length < HARNO_GRAMMAR_TESTS[harnoLevel]?.preguntas.length}
                    onClick={() => setHarnoSubmitted(true)}
                    className="px-6 py-2.5 rounded-full bg-[#0072CE] hover:bg-[#005bb5] disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold transition-all shadow-xs cursor-pointer disabled:cursor-not-allowed"
                  >
                    Calificar Diagnóstico
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default GramaticaView;
