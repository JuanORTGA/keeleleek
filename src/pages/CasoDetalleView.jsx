import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { grammarService } from '../services/grammarService';
import { GRAMMAR_DEEP_STUDY } from '../data/grammarDeepStudyData';
import { evaluateAnswer, generateProgressiveHints } from '../utils/grammarEvaluator';
import { useAuthContext } from '../context/AuthContext';
import { useSaveVocabularyMutation, useSavedVocabularyQuery } from '../queries/useLessonQueries';
import { useUIStore } from '../stores/useUIStore';
import { useTranslation } from '../stores/useLanguageStore';
import {
  ArrowLeft, Volume2, Lightbulb, BookOpen,
  Check, Info, Award, ArrowUpRight, Compass,
  Layers, CheckCircle2, ChevronRight, Share2, AlertTriangle, BookmarkPlus,
  HelpCircle, Eye, Key, CheckCircle, XCircle, AlertCircle, RotateCcw
} from 'lucide-react';
import { motion } from 'framer-motion';

const ESTONIAN_LETTERS = ['õ', 'ä', 'ö', 'ü', 'š', 'ž', 'Õ', 'Ä', 'Ö', 'Ü'];

export const CasoDetalleView = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const saveVocabMutation = useSaveVocabularyMutation();
  const { data: savedVocab = [] } = useSavedVocabularyQuery(user?.id);
  const showToast = useUIStore((s) => s.showToast);
  const { t } = useTranslation();

  const [caso, setCaso] = useState(null);
  const [declensionPatterns, setDeclensionPatterns] = useState([]);
  const [localCasesData, setLocalCasesData] = useState(null);
  const [verbSystemData, setVerbSystemData] = useState(null);
  const [selectedVerbIdx, setSelectedVerbIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activeWordModel, setActiveWordModel] = useState('maja');
  const [speakingText, setSpeakingText] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [labAnswers, setLabAnswers] = useState({});
  const [wbAnswers, setWbAnswers] = useState({});
  const [wbFeedback, setWbFeedback] = useState({});
  const [wbHints, setWbHints] = useState({});
  const [wbSolutions, setWbSolutions] = useState({});
  const [activeWbInputId, setActiveWbInputId] = useState(null);

  useEffect(() => {
    setLabAnswers({});
    setWbAnswers({});
    setWbFeedback({});
    setWbHints({});
    setWbSolutions({});
    setActiveWbInputId(null);
    setQuizAnswer(null);
    setQuizSubmitted(false);
    async function loadData() {
      setLoading(true);
      try {
        const [targetCase, patternsData, localData, verbData] = await Promise.all([
          grammarService.getCaseBySlug(slug),
          grammarService.getDeclensionPatterns(),
          grammarService.getLocalCasesData(),
          grammarService.getVerbSystemData()
        ]);

        setDeclensionPatterns(patternsData || []);
        setLocalCasesData(localData || null);
        setVerbSystemData(verbData || null);

        if (targetCase) {
          setCaso(targetCase);
          const slugModelMap = {
            'tuupsona-maja': 'maja',
            'tuupsona-linn': 'linn',
            'tuupsona-kott-kass': 'kott',
            'tuupsona-tuba-jogi': 'tuba',
            'tuupsona-mote-sobra': 'mõte',
            'tuupsona-vesi-uus': 'vesi',
            'tuupsona-server-arvuti': 'server',
            'tuupsona-inimene-ne': 'inimene',
            'tuupsona-kusimus-us': 'küsimus'
          };
          if (slugModelMap[targetCase.slug]) {
            setActiveWordModel(slugModelMap[targetCase.slug]);
          }
        } else {
          const all = await grammarService.getAllCases();
          setCaso(all?.[0] || null);
        }
      } catch (err) {
        console.error('Error cargando detalle del caso:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [slug]);

  // Pronunciación de voz nativa estonia
  const playSpeech = (text) => {
    if (!text || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setSpeakingText(text);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'et-EE';
    utterance.rate = 0.9;
    utterance.onend = () => setSpeakingText(null);
    utterance.onerror = () => setSpeakingText(null);
    window.speechSynthesis.speak(utterance);
  };

  const getQuizData = (c) => {
    if (!c) return null;
    if (c.slug === 'nimetav') {
      return {
        pregunta: '¿Cuál es la forma del sujeto en plural de "maja" (casa)?',
        opciones: ['majast', 'majad', 'majasse'],
        correcta: 1,
        explicacion: 'El nominativo plural en estonio siempre termina en el sufijo "-d".'
      };
    } else if (c.slug === 'omastav') {
      return {
        pregunta: 'Completa la frase de posesión: "See on minu _____ auto." (sõber = amigo)',
        opciones: ['sõber', 'sõpra', 'sõbra'],
        correcta: 2,
        explicacion: 'El genitivo singular de "sõber" es "sõbra", terminando siempre en vocal.'
      };
    } else if (c.slug === 'osastav') {
      return {
        pregunta: '¿Qué caso exige la negación: "Mul ei ole _____"? (aeg = tiempo)',
        opciones: ['aega (Partitivo)', 'aja (Genitivo)', 'aeg (Nominativo)'],
        correcta: 0,
        explicacion: 'Tras una negación ("ei ole"), el objeto o cantidad siempre va en caso partitivo.'
      };
    } else if (c.slug === 'seesytlev') {
      return {
        pregunta: '¿Cómo dices "Estoy en la oficina" (kontor)?',
        opciones: ['kontorisse', 'kontoris', 'kontorist'],
        correcta: 1,
        explicacion: 'El inesivo (-s) responde a "Kus?" (¿Dónde en el interior?): kontoris.'
      };
    } else if (c.slug === 'sisseytlev') {
      return {
        pregunta: '¿Cómo dices "Voy a Tallinn"? (Kuhu?)',
        opciones: ['Tallinnas', 'Tallinnasse', 'Tallinnast'],
        correcta: 1,
        explicacion: 'El illativo (-sse) indica dirección hacia el interior o destino.'
      };
    } else if (c.slug === 'luhike-sisseytlev') {
      return {
        pregunta: '¿Cuál es la forma correcta del illativo corto para "maja" (casa)?',
        opciones: ['majas', 'majja', 'majasse'],
        correcta: 1,
        explicacion: 'En el habla viva, "maja" experimenta geminación consonántica: "majja" (al igual que kool -> kooli, pood -> poodi).'
      };
    } else if (c.slug === 'ruumi-susteem') {
      return {
        pregunta: '¿Por qué en estonio se dice "Olen Saaremaal" con el sufijo exterior -l y no con el interior -s?',
        opciones: ['Porque Saaremaa es una isla y las islas rigen la serie exterior (-l, -le, -lt)', 'Porque es una excepción arbitraria', 'Porque Saaremaa es una ciudad pequeña'],
        correcta: 0,
        explicacion: 'En la ontología espacial del estonio, todas las islas terminadas en -maa rigen rigurosamente la serie exterior: Saaremaal, Hiiumaal, Muhumaal.'
      };
    } else if (c.slug === 'seestytlev') {
      return {
        pregunta: '¿Cómo dices "Vengo de la oficina"? (kontor)',
        opciones: ['kontorist', 'kontorisse', 'kontoris'],
        correcta: 0,
        explicacion: 'El elativo interior (-st) indica origen o salida de un recinto cerrado.'
      };
    } else if (c.slug === 'alaleutlev') {
      return {
        pregunta: '¿Cómo dices "Voy al trabajo"? (töö)',
        opciones: ['töösse', 'tööle', 'tööl'],
        correcta: 1,
        explicacion: 'El trabajo y las actividades rigen la serie exterior: hacia el trabajo es "tööle" (-le).'
      };
    } else if (c.slug === 'alalytlev') {
      return {
        pregunta: '¿Cómo se expresa la posesión "Tengo un coche"? (auto)',
        opciones: ['Ma omastav auto', 'Mul on auto', 'Ma on auto'],
        correcta: 1,
        explicacion: 'En estonio no existe el verbo "tener"; se usa el pronombre en adesivo (-l) + "on" + sustantivo: "Mul on auto".'
      };
    } else if (c.slug === 'alaltutlev') {
      return {
        pregunta: '¿Cómo dices "Vengo del trabajo"? (töö)',
        opciones: ['tööst', 'töölt', 'tööl'],
        correcta: 1,
        explicacion: 'Salir físicamente del trabajo exige el ablativo exterior "-lt": "Tulen töölt". "Tööst" significa "acerca del trabajo".'
      };
    } else if (c.slug === 'kaasaütlev') {
      return {
        pregunta: '¿Cómo dices "con mis amigos" (sõbrad)?',
        opciones: ['sõbraga', 'sõpradega', 'sõbrast'],
        correcta: 1,
        explicacion: 'El comitativo plural se forma con el genitivo plural + el sufijo "-ga" (sõpradega).'
      };
    } else if (c.slug === 'ma-da-infinitivid') {
      return {
        pregunta: 'Completa: "Ma lähen poodi leiba _____" (ostma = comprar; tras verbo de movimiento "minema").',
        opciones: ['ostma (-MA)', 'osta (-DA)', 'ostan (Presente)'],
        correcta: 0,
        explicacion: 'Tras verbos de movimiento en el espacio (minema, tulema), es estrictamente obligatorio el infinitivo en -MA: "ostma".'
      };
    } else if (c.slug === 'neli-pohivormi') {
      return {
        pregunta: '¿Cuáles son las 4 formas básicas (neli põhivormi) del verbo irregular "olema" (ser/estar)?',
        opciones: ['olema, olla, olen, oli', 'olema, oleda, oleb, oli', 'olema, olla, on, olid'],
        correcta: 0,
        explicacion: 'Las 4 formas maestras de "olema" son: -MA (olema), -DA (olla), 1sg presente (olen) y 3sg pasado (oli).'
      };
    } else if (c.slug === 'olevik-ja-eitamine') {
      return {
        pregunta: '¿Cómo se dice correctamente en estonio "Ellos no trabajan aquí"?',
        opciones: ['Nad ei töötavad siin', 'Nad ei tööta siin', 'Nad pole töötada siin'],
        correcta: 1,
        explicacion: 'Regla de oro universal: la partícula "ei" jamás se conjuga y el verbo pierde su desinencia personal (-vad), quedando en su raíz pura: "ei tööta".'
      };
    } else if (c.slug === 'lihtminevik') {
      return {
        pregunta: '¿Cómo dices en pasado simple "Ayer compré un nuevo portátil"? (ostma -> ostsin)',
        opciones: ['Eile ma ostan uue sülearvuti', 'Eile ma ostsin uue sülearvuti', 'Eile ma olen ostnud uue sülearvuti'],
        correcta: 1,
        explicacion: 'El pasado simple (Lihtminevik) en 1ª persona singular añade el infijo "-si-" o "-i-": "ma ostsin".'
      };
    } else if (c.slug === 'taisminevik') {
      return {
        pregunta: '¿Cómo preguntas "¿Has estado alguna vez en Estonia?" en pretérito perfecto (experiencia vital)?',
        opciones: ['Kas sa oled kunagi Eestis olnud?', 'Kas sa oli kunagi Eestis olnud?', 'Kas sa kunagi Eestis olnud?'],
        correcta: 0,
        explicacion: 'El Täisminevik se compone de [olema en presente: oled] + [participio en -nud: olnud]: "Kas sa oled olnud?".'
      };
    } else if (c.slug === 'enneminevik') {
      return {
        pregunta: 'Completa: "Kui koosolek algas, _____ ma juba raporti lõpetanud" (acción anterior a otro pasado).',
        opciones: ['olin (Enneminevik)', 'olen (Täisminevik)', 'oleks (Condicional)'],
        correcta: 0,
        explicacion: 'El pluscuamperfecto (Enneminevik) requiere el auxiliar en pasado simple: "olin lõpetanud" (había terminado).'
      };
    } else if (c.slug === 'tulevik-aspekt') {
      return {
        pregunta: 'En estonio no hay tiempo futuro morfológico. ¿Cómo expresas que leerás/terminarás de leer un libro completo mañana?',
        opciones: ['Homme ma loen selle raamatu läbi (Objeto total en Genitivo)', 'Homme ma loen seda raamatut (Objeto parcial en Partitivo)', 'Homme ma saab lugeda raamatut'],
        correcta: 0,
        explicacion: 'Un objeto total en genitivo ("raamatu") combinado con presente convierte la frase en acción culminada en el futuro.'
      };
    } else if (c.slug === 'umbisikuline') {
      return {
        pregunta: '¿Cómo se dice en estonio "En la empresa se habla inglés y estonio" (sin mencionar sujeto personal)?',
        opciones: ['Ettevõttes räägitakse inglise ja eesti keelt', 'Ettevõttes me räägime inglise keelt', 'Ettevõttes rääkima inglise keelt'],
        correcta: 0,
        explicacion: 'La voz impersonal presente se forma con "-takse / -dakse": "räägitakse" (se habla).'
      };
    } else if (c.slug === 'tingiv-ja-kaskiv') {
      return {
        pregunta: '¿Cómo pides educadamente un café en una cafetería de Tallin usando el modo condicional de cortesía?',
        opciones: ['Ma tahaksin ühe kohvi, palun', 'Ma tahan kohv, palun', 'Tee mulle kohvi!'],
        correcta: 0,
        explicacion: 'El condicional en -ksin ("Ma tahaksin") es la fórmula estándar de amabilidad y cortesía diplomática en Estonia.'
      };
    } else if (c.slug === 'isikulised-asesonad') {
      return {
        pregunta: 'Alguien toca a la puerta y preguntas: "Kes seal on?" (¿Quién está ahí?). ¿Cómo se responde correctamente de forma aislada?',
        opciones: ['Ma!', 'Mina!', 'Mind!'],
        correcta: 1,
        explicacion: 'Cuando el pronombre se usa de forma aislada sin verbo acompañante, la regla exige la forma larga: "Mina!".'
      };
    } else if (c.slug === 'posesivo-oma') {
      return {
        pregunta: 'Peeter quiere decir que repara su propio coche. ¿Cuál es la opción correcta?',
        opciones: ['Peeter parandab tema autot', 'Peeter parandab oma autot', 'Peeter parandab minu autot'],
        correcta: 1,
        explicacion: 'Regla de oro: si el sujeto de la oración es el dueño de la persona u objeto, es OBLIGATORIO usar "oma". Usar "tema autot" significaría que repara el coche de otro hombre.'
      };
    } else if (c.slug === 'iseseisvad-omastavad') {
      return {
        pregunta: '¿Cómo dices "Estas llaves son las nuestras"? (objeto poseído en plural)',
        opciones: ['Need võtmed on meie omad', 'Need võtmed on meie oma', 'Need võtmed on meie'],
        correcta: 0,
        explicacion: 'En posición de pronombre independiente con objeto plural, "oma" se pluraliza a "omad": "meie omad".'
      };
    } else if (c.slug === 'naitavad-asesonad') {
      return {
        pregunta: '¿Cómo dices "En esta casa" concordando el demostrativo con el caso inesivo (-s)?',
        opciones: ['See majas', 'Selles majas', 'Seda majas'],
        correcta: 1,
        explicacion: 'El demostrativo "see" debe concordar con el caso del sustantivo: en inesivo es "selles majas".'
      };
    } else if (c.slug === 'kusivad-asesonad') {
      return {
        pregunta: 'Tienes dos ordenadores frente a ti y preguntas: "¿Cuál de los dos prefieres?". ¿Qué palabra interrogativa se usa estrictamente para dos opciones?',
        opciones: ['Kumb', 'Mis', 'Milline'],
        correcta: 0,
        explicacion: 'En estonio, para elegir entre exactamente dos opciones se usa obligatoriamente "Kumb".'
      };
    } else if (c.slug === 'maaramaata-asesonad') {
      return {
        pregunta: '¿Cómo dices en estonio "Nadie sabe la respuesta"?',
        opciones: ['Keegi teab vastust', 'Keegi ei tea vastust', 'Mitte keegi teab vastust'],
        correcta: 1,
        explicacion: 'Para negar con "keegi" es indispensable incluir la partícula de negación "ei": "Keegi ei tea".'
      };
    } else if (c.slug === 'osasihitis-partitiiv') {
      return {
        pregunta: 'Estás leyendo un libro ahora mismo (acción en progreso, aún no terminas). ¿Cómo dices "Leo un libro"?',
        opciones: ['Ma loen raamatu', 'Ma loen raamatut', 'Ma loen raamat'],
        correcta: 1,
        explicacion: 'Las acciones en progreso o incompletas (imperfectivas) exigen siempre el Objeto Parcial en Partitivo: "raamatut".'
      };
    } else if (c.slug === 'eitav-sihitis') {
      return {
        pregunta: 'En estonio, ¿qué caso lleva el objeto directo en CUALQUIER oración negativa ("No compré el billete")?',
        opciones: ['Genitivo (pileti)', 'Partitivo (piletit)', 'Nominativo (pilet)'],
        correcta: 1,
        explicacion: 'Ley absoluta sin excepciones: toda oración negativa con "ei" o "ära" fuerza el objeto directo al Partitivo ("Ma ei ostnud piletit").'
      };
    } else if (c.slug === 'partitiiviverbid') {
      return {
        pregunta: 'Los verbos de sentimiento y percepción ("armastama", "ootama", "otsima") son verbos atélicos. ¿Cómo se dice "Te amo"?',
        opciones: ['Ma armastan sinu', 'Ma armastan sind', 'Ma armastan sina'],
        correcta: 1,
        explicacion: '"Armastama" es un verbo de partitivo (sihitiseverb) porque amar no tiene un punto final físico de culminación: exige "sind" (Partitivo).'
      };
    } else if (c.slug === 'taissihitis-omastav') {
      return {
        pregunta: 'Quieres expresar que leíste el libro entero de principio a fin (acción afirmativa, total y completada). ¿Qué forma usas?',
        opciones: ['Ma lugesin raamatut', 'Ma lugesin raamatu (läbi)', 'Ma lugesin raamat'],
        correcta: 1,
        explicacion: 'Para un objeto singular contable en una acción afirmativa y 100% terminada, el Objeto Total va en Genitivo (Omastav): "raamatu".'
      };
    } else if (c.slug === 'taissihitis-nimetav') {
      return {
        pregunta: 'Le das una orden directa a alguien en imperativo afirmativo: "¡Abre la ventana!". ¿En qué caso va "la ventana"?',
        opciones: ['Ava aken! (Nominativo)', 'Ava akna! (Genitivo)', 'Ava akent! (Partitivo)'],
        correcta: 0,
        explicacion: 'Con imperativo afirmativo (Ava!, Võta!), impersonal (-takse) o "tuleb + -da", el Objeto Total singular va en Nominativo: "Ava aken!".'
      };
    } else if (c.slug === 'aspekti-vastandus') {
      return {
        pregunta: '¿Cuál es la diferencia exacta entre "Ma ehitasin maja" y "Ma ehitasin majat / maja (part.)"?',
        opciones: [
          'La primera indica que terminé de construir la casa; la segunda que estuve construyéndola sin terminarla',
          'Ambas significan exactamente lo mismo',
          'La primera es negativa y la segunda es afirmativa'
        ],
        correcta: 0,
        explicacion: 'El estonio marca el aspecto verbal (terminado vs en curso) mediante el caso del objeto: Genitivo (acción completada) vs Partitivo (acción en progreso).'
      };
    } else if (c.slug === 'sihitise-otsustuspuu') {
      return {
        pregunta: 'Según el Árbol de Decisión del Objeto Directo, ¿cuál es el Filtro #1 que debes verificar antes que nada?',
        opciones: [
          '¿La oración es NEGATIVA? (Si es negativa → 100% Partitivo)',
          '¿El objeto está en plural?',
          '¿El verbo está en imperativo?'
        ],
        correcta: 0,
        explicacion: 'El Filtro #1 del algoritmo es la negación: si hay "ei" o "ära", el objeto va automáticamente en Partitivo sin importar nada más.'
      };
    } else if (c.slug === 'tuupsona-maja') {
      return {
        pregunta: 'En el patrón vocálico "maja" (casa), ¿cuál es la forma del Illativo Corto (Lühike sisseütlev - "¿hacia dónde?")?',
        opciones: ['majja', 'majas', 'majale'],
        correcta: 0,
        explicacion: '"Maja" forma su illativo corto geminando la consonante central: "majja" (ir a casa / hacia dentro de la casa).'
      };
    } else if (c.slug === 'tuupsona-linn') {
      return {
        pregunta: 'En el patrón "linn" (ciudad), ¿cómo se diferencian el Genitivo, el Partitivo y el Illativo corto?',
        opciones: [
          'Se escriben igual ("linna"), pero Genitivo es Q2 (largo) y Partitivo/Illativo son Q3 (sobrelargo)',
          'Tienen sufijos escritos completamente diferentes',
          'El Partitivo termina en -t ("linnat")'
        ],
        correcta: 0,
        explicacion: 'En "linn", Genitivo (linna, Q2) y Partitivo/Illativo (linna, Q3) comparten ortografía pero contrastan en duración fonética.'
      };
    } else if (c.slug === 'tuupsona-kott-kass') {
      return {
        pregunta: 'El sustantivo "kott" (bolso/saco, Q3) sufre gradación cuantitativa débil en Genitivo (Q2). ¿Cuál es su Genitivo singular?',
        opciones: ['koti', 'kotti', 'kotid'],
        correcta: 0,
        explicacion: 'En Genitivo pasa a grado débil con una sola "t": "koti" (de ahí el Nominativo plural "kotid"). En Partitivo recupera la "tt" sobrelarga: "kotti".'
      };
    } else if (c.slug === 'tuupsona-tuba-jogi') {
      return {
        pregunta: 'El sustantivo "tuba" (habitación) tiene gradación cualitativa (b → Ø). ¿Cómo se dice "en la habitación" (Inesivo -s)?',
        opciones: ['tubas', 'toas', 'tuppa'],
        correcta: 1,
        explicacion: 'El Inesivo se construye siempre sobre la raíz del Genitivo ("toa"): "toas". En cambio, el Illativo corto es fuerte: "tuppa".'
      };
    } else if (c.slug === 'tuupsona-mote-sobra') {
      return {
        pregunta: 'El sustantivo "mõte" (pensamiento/idea) tiene gradación inversa (débil en Nominativo, fuerte en Genitivo). ¿Cuál es su Genitivo?',
        opciones: ['mõtte', 'mõte', 'mõtet'],
        correcta: 0,
        explicacion: 'En gradación inversa, el Nominativo "mõte" (y Partitivo "mõtet") están en grado débil, mientras que el Genitivo se fortalece a "mõtte".'
      };
    } else if (c.slug === 'tuupsona-vesi-uus') {
      return {
        pregunta: 'En el arquetipo histórico -si ("vesi", agua), ¿cuáles son sus tres formas base (Nominativo / Genitivo / Partitivo)?',
        opciones: ['vesi / vee / vett', 'vesi / vesi / vesit', 'vesi / vede / vett'],
        correcta: 0,
        explicacion: '"Vesi" pierde la consonante en Genitivo ("vee"), toma "-tt" en Partitivo ("vett") y forma su Illativo corto como "vette".'
      };
    } else if (c.slug === 'tuupsona-server-arvuti') {
      return {
        pregunta: 'Los préstamos técnicos internacionales como "server" añaden una vocal temática en Genitivo. ¿Cuáles son sus 3 formas base?',
        opciones: ['server / serveri / serverit', 'server / server / serverit', 'server / servere / serverid'],
        correcta: 0,
        explicacion: 'Añade "-i" en Genitivo ("serveri") y "-t" sobre el genitivo para el Partitivo ("serverit").'
      };
    }

    return {
      pregunta: `¿Cuál es el sufijo característico del caso ${c.nombre_estonio}?`,
      opciones: [c.terminacion, '-de', '-lt'],
      correcta: 0,
      explicacion: `El caso ${c.nombre_estonio} (${c.nombre_espanol}) se reconoce por su desinencia "${c.terminacion}".`
    };
  };

  const currentQuiz = getQuizData(caso);
  const deepStudy = caso?.slug ? GRAMMAR_DEEP_STUDY[caso.slug] : null;
  const currentPattern = declensionPatterns.find(p => p.palabra_base === activeWordModel) || declensionPatterns[0];
  const caseDeclRow = currentPattern?.declinaciones?.find(d => d.numero === caso?.numero);

  // Generador de Hoja de Trabajo Escrita (Töövihik Integrado) para cada tarjeta gramatical
  const getInlineWorkbookExercises = () => {
    if (!caso) return [];
    const list = [];

    // 1. Ejercicio de Palabra Base / Forma Singular
    if (caso.ejemplo_singular?.estonio) {
      const targetWord = caso.ejemplo_singular.forma || '';
      const baseWord = caso.ejemplo_singular.palabra_base || '';
      const sentence = caso.ejemplo_singular.estonio;
      if (targetWord && sentence.toLowerCase().includes(targetWord.toLowerCase())) {
        const regex = new RegExp(targetWord, 'i');
        list.push({
          id: `wb-${caso.slug}-1`,
          tipo: 'completar',
          nivel: caso.nivel || 'A1',
          instruccion: sentence.replace(regex, '________'),
          traduccion: caso.ejemplo_singular.espanol,
          palabra_base: baseWord || targetWord,
          respuesta_correcta: targetWord,
          respuestas_aceptables: [targetWord],
          pista: `Declina o conjuga la palabra base «${baseWord || targetWord}» aplicando la regla de ${caso.nombre_estonio} (${caso.terminacion}).`,
          explicacion: `Oración completa: «${sentence}» (${caso.ejemplo_singular.espanol}).`
        });
      }
    }

    // 2. Ejercicio de Forma Plural o Segunda Estructura
    if (caso.ejemplo_plural?.estonio) {
      const targetWord = caso.ejemplo_plural.forma || '';
      const baseWord = caso.ejemplo_plural.palabra_base || '';
      const sentence = caso.ejemplo_plural.estonio;
      if (targetWord && sentence.toLowerCase().includes(targetWord.toLowerCase())) {
        const regex = new RegExp(targetWord, 'i');
        list.push({
          id: `wb-${caso.slug}-2`,
          tipo: 'completar',
          nivel: caso.nivel || 'A2',
          instruccion: sentence.replace(regex, '________'),
          traduccion: caso.ejemplo_plural.espanol,
          palabra_base: baseWord || targetWord,
          respuesta_correcta: targetWord,
          respuestas_aceptables: [targetWord],
          pista: `Aplica la forma correspondiente de «${baseWord || targetWord}» en contexto (${caso.terminacion}).`,
          explicacion: `Oración completa: «${sentence}» (${caso.ejemplo_plural.espanol}).`
        });
      }
    }

    // 3. Ejercicio de Contexto Profesional / IT
    if (caso.ejemplo_profesional?.estonio) {
      const targetWord = caso.ejemplo_profesional.forma || '';
      const baseWord = caso.ejemplo_profesional.palabra_base || '';
      const sentence = caso.ejemplo_profesional.estonio;
      if (targetWord && sentence.toLowerCase().includes(targetWord.toLowerCase())) {
        const regex = new RegExp(targetWord, 'i');
        list.push({
          id: `wb-${caso.slug}-3`,
          tipo: 'completar',
          nivel: 'A2-B1',
          instruccion: sentence.replace(regex, '________'),
          traduccion: caso.ejemplo_profesional.espanol,
          palabra_base: baseWord || targetWord,
          respuesta_correcta: targetWord,
          respuestas_aceptables: [targetWord],
          pista: `Contexto profesional/IT: transforma la palabra base «${baseWord || targetWord}».`,
          explicacion: `Oración completa: «${sentence}» (${caso.ejemplo_profesional.espanol}).`
        });
      }
    }

    // 4. Ejercicios derivados de la Anatomía Morfológica y Contraste de Errores de DeepStudy
    if (deepStudy?.anatomia?.desglose?.length > 0) {
      deepStudy.anatomia.desglose.slice(0, 2).forEach((d, idx) => {
        const cleanResult = d.resultado.split('(')[0].split('/')[0].trim();
        const cleanBase = d.base.split('(')[0].trim();
        if (cleanResult && cleanResult.length >= 2 && !list.some(item => item.respuesta_correcta.toLowerCase() === cleanResult.toLowerCase())) {
          list.push({
            id: `wb-${caso.slug}-anat-${idx}`,
            tipo: 'completar',
            nivel: idx === 0 ? 'A1' : 'A2',
            instruccion: `Transformación morfológica: escribe la forma resultante para «${d.base}» (${d.raiz_gen} ${d.sufijo}): ________`,
            traduccion: d.resultado,
            palabra_base: cleanBase,
            respuesta_correcta: cleanResult,
            respuestas_aceptables: [cleanResult, d.resultado.replace(/\s*\(.*?\)/g, '').trim()],
            pista: `Fórmula: ${d.raiz_gen} ${d.sufijo}.`,
            explicacion: `Construcción exacta: ${d.base} → ${d.raiz_gen} ${d.sufijo} → ${d.resultado}.`
          });
        }
      });
    }

    // 5. Ejercicio de Corrección de Error Gramatical (de errores_contraste)
    if (deepStudy?.errores_contraste?.length > 0) {
      const errItem = deepStudy.errores_contraste[0];
      const cleanCorrect = errItem.correcto.split('(')[0].split('/')[0].trim().replace(/[.!]$/, '');
      if (cleanCorrect) {
        list.push({
          id: `wb-${caso.slug}-corr-1`,
          tipo: 'corregir',
          nivel: 'B1',
          instruccion: `Corrige el error gramatical en la siguiente frase: «${errItem.incorrecto}»`,
          traduccion: errItem.explicacion,
          palabra_base: errItem.incorrecto,
          respuesta_correcta: cleanCorrect,
          respuestas_aceptables: [
            cleanCorrect,
            errItem.correcto.replace(/\s*\(.*?\)/g, '').trim(),
            errItem.correcto.replace(/\s*\(.*?\)/g, '').trim().replace(/[.!]$/, '')
          ],
          pista: errItem.explicacion,
          explicacion: `Forma nativa correcta: «${errItem.correcto}». ${errItem.explicacion}`
        });
      }
    }

    return list;
  };

  const inlineExercises = getInlineWorkbookExercises();

  const handleWbInputChange = (exId, val) => {
    setWbAnswers(prev => ({ ...prev, [exId]: val }));
  };

  const handleInsertEstonianChar = (char) => {
    const targetId = activeWbInputId || inlineExercises[0]?.id;
    if (!targetId) return;
    setWbAnswers(prev => ({ ...prev, [targetId]: (prev[targetId] || '') + char }));
  };

  const handleCheckWbExercise = (ex) => {
    const userVal = wbAnswers[ex.id] || '';
    const result = evaluateAnswer(userVal, ex);
    setWbFeedback(prev => ({ ...prev, [ex.id]: result }));
  };

  const handleCycleWbHint = (exId, maxHints) => {
    setWbHints(prev => {
      const current = prev[exId] || 0;
      return { ...prev, [exId]: current < maxHints ? current + 1 : 0 };
    });
  };

  const handleToggleWbSolution = (exId) => {
    setWbSolutions(prev => ({ ...prev, [exId]: !prev[exId] }));
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-slate-400 font-mono text-xs gap-3">
        <div className="w-8 h-8 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin"></div>
        <span>{t('casoLoading')}</span>
      </div>
    );
  }

  if (!caso) {
    return (
      <div className="p-8 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">{t('casoNotFound')}</h2>
        <button
          onClick={() => navigate('/gramatica')}
          className="px-4 py-2 bg-[#0072CE] text-white rounded-xl text-xs font-bold"
        >
          {t('casoBackToGrammar')}
        </button>
      </div>
    );
  }

  return (
    <div className="w-full font-sans text-left py-4 space-y-6">
      {/* Barra Superior de Navegación del Caso */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => navigate('/gramatica')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EFEFEF] hover:bg-[#E2E2E2] text-xs font-bold text-[#111111] transition-colors cursor-pointer"
        >
          <ArrowLeft size={15} />
          <span>{t('casoBackToCases')}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(`${caso.nombre_estonio} (${caso.terminacion}) — ${caso.nombre_espanol}`);
              }
              showToast(`${t('cardCopiedToast')} ${caso.nombre_estonio}`);
            }}
            className="w-9 h-9 rounded-full bg-[#EFEFEF] hover:bg-[#E2E2E2] text-[#111111] flex items-center justify-center cursor-pointer"
            title={t('casoShareTitle')}
          >
            <Share2 size={15} />
          </button>

          <button
            type="button"
            onClick={async () => {
              if (!user?.id) {
                showToast(t('cardLoginToSave'));
                return;
              }
              const term = `${caso.nombre_estonio} (${caso.terminacion})`;
              try {
                await saveVocabMutation.mutateAsync({
                  userId: user.id,
                  word: term,
                  lessonId: null,
                });
                showToast(`"${caso.nombre_estonio}" ${t('cardAddedSuccess')}`);
              } catch (err) {
                console.error(err);
              }
            }}
            className={`px-5 py-2 rounded-full text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center gap-1.5 ${savedVocab.some((w) => w.palabra?.includes(caso.nombre_estonio))
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              : 'bg-[#0072CE] hover:bg-[#0058A3] text-white'
              }`}
          >
            {savedVocab.some((w) => w.palabra?.includes(caso.nombre_estonio)) ? (
              <>
                <Check size={14} strokeWidth={2.5} />
                <span>{t('casoSavedInSRS')}</span>
              </>
            ) : (
              <>
                <BookmarkPlus size={14} strokeWidth={2} />
                <span>{t('casoAddToSRS')}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Tarjeta Principal de la Lección del Caso */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-8 shadow-sm space-y-8">

        {/* Encabezado del Caso */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#0072CE] font-extrabold uppercase tracking-wider">
                {t('casoGrammarLesson')} • CASO #{caso.numero} • {caso.categoria?.toUpperCase()}
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px] font-bold">
                {caso.nivel || 'A1'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-black text-slate-900">{caso.nombre_estonio}</h1>
              <button
                onClick={() => playSpeech(caso.nombre_estonio)}
                className={`p-2 rounded-full border transition-all ${speakingText === caso.nombre_estonio
                  ? 'bg-[#0072CE] text-white border-[#0072CE]'
                  : 'bg-[#E3F5F7] text-[#0072CE] border-[#CCE7EB] hover:bg-[#ccebf0]'
                  }`}
                title={t('cardListen')}
              >
                <Volume2 size={18} />
              </button>
            </div>

            <p className="text-sm font-bold text-slate-500">{caso.nombre_espanol}</p>
            <p className="font-mono text-xs text-slate-500 pt-1">
              {t('casoKeyQuestion')} <span className="font-bold text-[#0072CE] bg-[#E3F5F7] px-2.5 py-0.5 rounded">{caso.pregunta}</span>
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">{t('casoEndingSuffix')}</span>
            <span className="px-4 py-2 rounded-2xl bg-[#E3F5F7] text-[#0072CE] font-mono text-base font-black border border-[#CCE7EB]">
              {caso.terminacion}
            </span>
          </div>
        </div>

        {/* Uso y Función Gramatical */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase font-bold text-slate-400 tracking-wider">
            {t('casoUsageFunction')}
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed font-normal">
            {caso.descripcion}
          </p>

          <div className="p-5 bg-[#F8FAFC] rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <Lightbulb size={16} className="text-amber-500 shrink-0" />
              <span>{t('casoRule')}</span>
            </div>
            <p className="leading-relaxed pl-6 text-slate-600">{caso.regla}</p>
          </div>
        </div>

        {/* MATRIZ FONÉTICA DEDICADA: ILLATIVO CORTO (LÜHIKE SISSEÜTLEV) */}
        {caso.slug === 'luhike-sisseytlev' && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                LOS 4 MODELOS FONÉTICOS DEL HABLA REAL
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Reglas de Formación de la Forma Corta sin Sufijo -sse
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  tipo: '1. Geminación',
                  desc: 'Duplicación de consonante medial',
                  ejemplos: [
                    { base: 'maja', corta: 'majja', es: 'a la casa' },
                    { base: 'jõgi', corta: 'jõkke', es: 'al río' }
                  ]
                },
                {
                  tipo: '2. Alargamiento',
                  desc: 'Vocal acentuada alargada',
                  ejemplos: [
                    { base: 'kool', corta: 'kooli', es: 'a la escuela' },
                    { base: 'pood', corta: 'poodi', es: 'a la tienda' },
                    { base: 'linn', corta: 'linna', es: 'a la ciudad' }
                  ]
                },
                {
                  tipo: '3. Gradación',
                  desc: 'Cambio consonántico fuerte',
                  ejemplos: [
                    { base: 'tuba', corta: 'tuppa', es: 'a la habitación' },
                    { base: 'mets', corta: 'metsa', es: 'al bosque' }
                  ]
                },
                {
                  tipo: '4. Forma Histórica',
                  desc: 'Irregular fija del idioma',
                  ejemplos: [
                    { base: 'kodu', corta: 'koju', es: 'a casa (¡nunca kodusse!)' },
                    { base: 'meri', corta: 'merre', es: 'al mar' }
                  ]
                }
              ].map((m, mIdx) => (
                <div key={mIdx} className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs space-y-2">
                  <span className="text-[11px] font-mono font-bold text-[#0072CE] block">{m.tipo}</span>
                  <p className="text-[11px] text-slate-500 leading-snug">{m.desc}</p>
                  <div className="space-y-1.5 pt-1 border-t border-slate-100">
                    {m.ejemplos.map((ex, eIdx) => (
                      <div key={eIdx} className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-mono">{ex.base} → <strong className="text-slate-900">{ex.corta}</strong></span>
                        <button
                          type="button"
                          onClick={() => playSpeech(ex.corta)}
                          className="text-[#0072CE] hover:text-[#0058A3] p-1 rounded hover:bg-sky-50"
                          title={`Pronunciar ${ex.corta}`}
                        >
                          <Volume2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: RUUMI SÜSTEEM (CRITERIOS INTERIOR VS EXTERIOR) */}
        {caso.slug === 'ruumi-susteem' && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                MATRIZ ONTO-ESPACIAL 3×2 DEL ESTONIO
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                ¿Cuándo elegir Serie Interior y cuándo Serie Exterior?
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-slate-900 text-sm">Trilogía Interior (-sse / -s / -st)</h5>
                  <span className="px-2 py-0.5 rounded bg-sky-50 text-[#0072CE] font-mono text-[10px] font-bold">Volumen Cerrado</span>
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 leading-relaxed">
                  <li><strong>Habitaciones y edificios:</strong> majas (en la casa), kontoris (en la oficina), toas (en la habitación).</li>
                  <li><strong>Contenedores y vehículos cerrados:</strong> autos (en el coche), kotis (en la bolsa), kastis (en la caja).</li>
                  <li><strong>Países y mayoría de ciudades:</strong> Eestis, Hispaanias, Tallinnas, Tartus, Pärnus.</li>
                </ul>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-slate-900 text-sm">Trilogía Exterior (-le / -l / -lt)</h5>
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-mono text-[10px] font-bold">Superficie / Actividad</span>
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 leading-relaxed">
                  <li><strong>Superficies planas abiertas:</strong> laual (sobre la mesa), tänaval (en la calle), põrandal (en el suelo).</li>
                  <li><strong>Todas las islas de Estonia (-maa):</strong> Saaremaal, Hiiumaal, Muhumaal (¡Siempre exterior!).</li>
                  <li><strong>Eventos, empleo y actividades:</strong> tööl (en el trabajo), peol (en la fiesta), koosolekul (en la reunión).</li>
                  <li><strong>Ciudades de excepción:</strong> Tapal, Keilal, Elval, Narva-Jõesuul.</li>
                </ul>
              </div>
            </div>

            {/* Brújula de las 3 Direcciones */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 block">
                Los 3 Vectores de Movimiento y Estado (Kuhu / Kus / Kust):
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 font-mono text-sm">1. Kuhu?</span>
                    <span className="text-[10px] font-mono text-[#0072CE] font-bold">-sse / -le</span>
                  </div>
                  <span className="text-slate-500 block text-[11px]">¿A dónde? (Dirección hacia adentro o superficie).</span>
                  <div className="font-mono text-xs pt-1 flex justify-between items-center text-slate-800">
                    <span>majja · lauale</span>
                    <button type="button" onClick={() => playSpeech('majja, lauale')} className="text-[#0072CE] hover:text-[#0058A3] p-0.5">
                      <Volume2 size={12} />
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 font-mono text-sm">2. Kus?</span>
                    <span className="text-[10px] font-mono text-[#0072CE] font-bold">-s / -l</span>
                  </div>
                  <span className="text-slate-500 block text-[11px]">¿En dónde? (Permanencia estática interior o exterior).</span>
                  <div className="font-mono text-xs pt-1 flex justify-between items-center text-slate-800">
                    <span>majas · laual</span>
                    <button type="button" onClick={() => playSpeech('majas, laual')} className="text-[#0072CE] hover:text-[#0058A3] p-0.5">
                      <Volume2 size={12} />
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 font-mono text-sm">3. Kust?</span>
                    <span className="text-[10px] font-mono text-[#0072CE] font-bold">-st / -lt</span>
                  </div>
                  <span className="text-slate-500 block text-[11px]">¿De dónde? (Salida u origen interior o exterior).</span>
                  <div className="font-mono text-xs pt-1 flex justify-between items-center text-slate-800">
                    <span>majast · laualt</span>
                    <button type="button" onClick={() => playSpeech('majast, laualt')} className="text-[#0072CE] hover:text-[#0058A3] p-0.5">
                      <Volume2 size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: PALABRAS MODELO ESPACIALES (SINCRONIZADO CON ADMIN) */}
        {['sisseytlev', 'seesytlev', 'seestytlev', 'alaleutlev', 'alalytlev', 'alaltutlev', 'luhike-sisseytlev', 'ruumi-susteem'].includes(caso.slug) && localCasesData?.modelWords?.length > 0 && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  TABLA DE REFERENCIA ESPACIAL • KUHU / KUS / KUST
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                  Modelos Espaciales Interiores y Exteriores en Vivo
                </h4>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                {localCasesData.modelWords.length} lugares modelo
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-y border-slate-200 font-mono text-[10px] uppercase text-slate-500">
                    <th className="py-2.5 px-3">Lugar Base</th>
                    <th className="py-2.5 px-3">Serie</th>
                    <th className="py-2.5 px-3 text-[#0072CE]">Kuhu? (Hacia dónde)</th>
                    <th className="py-2.5 px-3 text-slate-900">Kus? (En dónde)</th>
                    <th className="py-2.5 px-3 text-slate-700">Kust? (De dónde)</th>
                    <th className="py-2.5 px-3">Nota</th>
                    <th className="py-2.5 px-3 text-center">Audio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {localCasesData.modelWords.map((mw, idx) => (
                    <tr key={mw.palabra_base || idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 px-3 font-sans">
                        <strong className="text-slate-900">{mw.palabra_base}</strong>
                        <span className="text-slate-400 text-[11px] block">{mw.traduccion}</span>
                      </td>
                      <td className="py-2.5 px-3 font-sans">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          mw.tipo === 'interior' ? 'bg-sky-50 text-[#0072CE]' : 'bg-amber-50 text-amber-800'
                        }`}>
                          {mw.tipo === 'interior' ? 'Interior (-s)' : 'Exterior (-l)'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-bold text-[#0072CE]">{mw.kuhu}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-900">{mw.kus}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-700">{mw.kust}</td>
                      <td className="py-2.5 px-3 font-sans text-[11px] text-slate-500">{mw.nota || '—'}</td>
                      <td className="py-2.5 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => playSpeech(`${mw.kuhu}, ${mw.kus}, ${mw.kust}`)}
                          className="p-1 rounded text-[#0072CE] hover:bg-sky-50 cursor-pointer"
                          title="Escuchar trilogía"
                        >
                          <Volume2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: -MA VS -DA INFINITIVID */}
        {caso.slug === 'ma-da-infinitivid' && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-5">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                MATRIZ DE DISPARADORES VERBALES • -MA vs -DA
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Guía Rápida de Selección: ¿Cuándo usar -MA y cuándo -DA?
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-slate-900 text-sm">Infinitivo en -MA (Supino)</h5>
                  <span className="px-2 py-0.5 rounded bg-sky-50 text-[#0072CE] font-mono text-[10px] font-bold">Movimiento / Obligación / Inicio</span>
                </div>
                <div className="space-y-2 text-xs">
                  {[
                    { v: 'minema (ir a)', ex: 'Ma lähen poodi sööma.', tr: 'Voy a comer a la tienda.' },
                    { v: 'tulema (venir a)', ex: 'Ta tuleb mind aitama.', tr: 'Viene a ayudarme.' },
                    { v: 'hakkama (empezar a)', ex: 'Hakkame nüüd õppima.', tr: 'Empecemos a estudiar ahora.' },
                    { v: 'pidama (tener que)', ex: 'Ma pean täna töötama.', tr: 'Tengo que trabajar hoy.' },
                    { v: 'õppima (aprender a)', ex: 'Õpin autot juhtima.', tr: 'Aprendo a conducir un coche.' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
                      <div>
                        <strong className="text-slate-900 font-mono">{item.v}:</strong> <span className="font-bold text-[#0072CE]">{item.ex}</span>
                        <span className="text-slate-400 block text-[10.5px]">{item.tr}</span>
                      </div>
                      <button type="button" onClick={() => playSpeech(item.ex)} className="text-[#0072CE] hover:text-[#0058A3] p-1">
                        <Volume2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-slate-900 text-sm">Infinitivo en -DA / -TA / -A</h5>
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-mono text-[10px] font-bold">Deseo / Capacidad / Permiso</span>
                </div>
                <div className="space-y-2 text-xs">
                  {[
                    { v: 'tahtma (querer)', ex: 'Ma tahan kohvi juua.', tr: 'Quiero beber café.' },
                    { v: 'oskama (saber hacer)', ex: 'Ma oskan hästi süüa teha.', tr: 'Sé cocinar bien.' },
                    { v: 'saama (poder / conseguir)', ex: 'Kas ma saan aidata?', tr: '¿Puedo ayudar?' },
                    { v: 'meeldima (gustar)', ex: 'Mulle meeldib reisida.', tr: 'Me gusta viajar.' },
                    { v: 'on vaja / raske (es necesario/difícil)', ex: 'On vaja pilet osta.', tr: 'Hace falta comprar el billete.' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
                      <div>
                        <strong className="text-slate-900 font-mono">{item.v}:</strong> <span className="font-bold text-amber-700">{item.ex}</span>
                        <span className="text-slate-400 block text-[10.5px]">{item.tr}</span>
                      </div>
                      <button type="button" onClick={() => playSpeech(item.ex)} className="text-[#0072CE] hover:text-[#0058A3] p-1">
                        <Volume2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: NELI PÕHIVORMI */}
        {caso.slug === 'neli-pohivormi' && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                TABLA MAESTRA • LAS 4 FORMAS BÁSICAS (NELI PÕHIVORMI)
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Las 4 columnas que permiten deducir el 100% de la conjugación de cualquier verbo estonio
              </h4>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs bg-white rounded-xl overflow-hidden border border-slate-200">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 font-bold uppercase tracking-wider text-[11px] text-slate-700">
                    <th className="py-3 px-3">Verbo / Significado</th>
                    <th className="py-3 px-3 text-[#0072CE]">1. -MA (Supino)</th>
                    <th className="py-3 px-3 text-amber-700">2. -DA (Infinitivo)</th>
                    <th className="py-3 px-3 text-emerald-700">3. Presente (1sg)</th>
                    <th className="py-3 px-3 text-slate-900">4. Pasado (3sg)</th>
                    <th className="py-3 px-3 text-center">Audio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {[
                    { v: 'elama (vivir)', ma: 'elama', da: 'elada', pres: 'elan', pas: 'elas', tipo: 'Regular' },
                    { v: 'õppima (aprender)', ma: 'õppima', da: 'õppida', pres: 'õpin (pp→p)', pas: 'õppis', tipo: 'Gradación' },
                    { v: 'olema (ser/estar)', ma: 'olema', da: 'olla', pres: 'olen / on', pas: 'oli', tipo: 'Irregular' },
                    { v: 'tegema (hacer)', ma: 'tegema', da: 'teha', pres: 'teen', pas: 'tegi', tipo: 'Irregular' },
                    { v: 'minema (ir)', ma: 'minema', da: 'minna', pres: 'lähen', pas: 'läks', tipo: 'Supletivo' },
                    { v: 'võtma (tomar)', ma: 'võtma', da: 'võtta', pres: 'võtan', pas: 'võttis', tipo: 'Alternancia' }
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-3 font-bold font-sans text-slate-900">
                        {row.v} <span className="text-[10px] text-slate-400 block font-mono">[{row.tipo}]</span>
                      </td>
                      <td className="py-3 px-3 font-bold text-[#0072CE]">{row.ma}</td>
                      <td className="py-3 px-3 font-bold text-amber-700">{row.da}</td>
                      <td className="py-3 px-3 font-bold text-emerald-700">{row.pres}</td>
                      <td className="py-3 px-3 font-bold text-slate-900">{row.pas}</td>
                      <td className="py-3 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => playSpeech(`${row.ma}, ${row.da}, ${row.pres}, ${row.pas}`)}
                          className="text-[#0072CE] hover:text-[#0058A3] p-1 rounded hover:bg-sky-50"
                          title="Pronunciar 4 formas"
                        >
                          <Volume2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: OLEVIK JA EITAMINE (PRESENTE Y NEGACIÓN) */}
        {caso.slug === 'olevik-ja-eitamine' && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                FÓRMULA SINTÁCTICA • PRESENTE DE INDICATIVO Y NEGACIÓN UNIVERSAL
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Desinencias fijas en afirmativo vs Pérdida total de desinencia con «ei»
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-emerald-700 block uppercase font-mono">Afirmativo (Desinencias Personales)</span>
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between p-2 rounded bg-slate-50"><span>ma (yo):</span> <strong>-n (elan, teen)</strong></div>
                  <div className="flex justify-between p-2 rounded bg-slate-50"><span>sa (tú):</span> <strong>-d (elad, teed)</strong></div>
                  <div className="flex justify-between p-2 rounded bg-slate-50"><span>ta (él/ella):</span> <strong>-b (elab, teeb)</strong></div>
                  <div className="flex justify-between p-2 rounded bg-slate-50"><span>me (nosotros):</span> <strong>-me (elame, teeme)</strong></div>
                  <div className="flex justify-between p-2 rounded bg-slate-50"><span>te (vosotros):</span> <strong>-te (elate, teete)</strong></div>
                  <div className="flex justify-between p-2 rounded bg-slate-50"><span>nad (ellos):</span> <strong>-vad (elavad, teevad)</strong></div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-rose-200 space-y-2">
                <span className="text-xs font-bold text-rose-700 block uppercase font-mono">Negativo Fijo Universal (ei + Raíz Pura)</span>
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="p-2.5 rounded bg-rose-50 text-rose-900">
                    <strong>Fórmula:</strong> ei + raíz de 1ª persona sin terminación
                  </div>
                  <div className="p-2 rounded bg-slate-50"><span>ma / sa / ta / me / te / nad:</span> <strong className="text-rose-700 font-bold ml-1">ei ela</strong></div>
                  <div className="p-2 rounded bg-slate-50"><span>ma / sa / ta / me / te / nad:</span> <strong className="text-rose-700 font-bold ml-1">ei tee</strong></div>
                  <div className="p-2.5 rounded bg-amber-50 text-amber-900 text-[11px] font-sans">
                    <strong>Contracción olema:</strong> «ei ole» se contrae en el 90% de los casos como <strong>«pole»</strong> (Mul pole aega).
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: TIEMPOS PASADOS (LIHTMINEVIK, TÄISMINEVIK, ENNEMINEVIK) */}
        {(caso.slug === 'lihtminevik' || caso.slug === 'taisminevik' || caso.slug === 'enneminevik') && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                SISTEMA TEMPORAL • COMPARATIVA DE LOS 3 PASADOS
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Cuándo usar Pasado Simple, Pretérito Perfecto o Pluscuamperfecto
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className={`p-4 rounded-xl border space-y-2 ${caso.slug === 'lihtminevik' ? 'bg-white border-[#0072CE] ring-1 ring-[#0072CE]' : 'bg-white border-slate-200'}`}>
                <span className="font-bold text-slate-900 block font-mono">1. Lihtminevik (Simple)</span>
                <p className="text-slate-500 text-[11px]">Acción puntual terminada en momento específico del pasado.</p>
                <div className="p-2 rounded bg-slate-50 font-mono">
                  <span>Desinencia: <strong>-sin, -sid, -s, -sime...</strong></span>
                </div>
                <div className="p-2 rounded bg-slate-50 font-mono text-[11px]">
                  <span>Negación: <strong>ei + -nud</strong> (ei elanud)</span>
                </div>
                <span className="text-[#0072CE] font-bold block pt-1">«Eile ma töötasin kodus»</span>
              </div>

              <div className={`p-4 rounded-xl border space-y-2 ${caso.slug === 'taisminevik' ? 'bg-white border-[#0072CE] ring-1 ring-[#0072CE]' : 'bg-white border-slate-200'}`}>
                <span className="font-bold text-slate-900 block font-mono">2. Täisminevik (Perfecto)</span>
                <p className="text-slate-500 text-[11px]">Experiencia de vida o resultado con impacto directo en el presente.</p>
                <div className="p-2 rounded bg-slate-50 font-mono">
                  <span>Fórmula: <strong>olen, oled, on... + -nud</strong></span>
                </div>
                <div className="p-2 rounded bg-slate-50 font-mono text-[11px]">
                  <span>Negación: <strong>ei ole / pole + -nud</strong></span>
                </div>
                <span className="text-[#0072CE] font-bold block pt-1">«Kas sa oled Eestis käinud?»</span>
              </div>

              <div className={`p-4 rounded-xl border space-y-2 ${caso.slug === 'enneminevik' ? 'bg-white border-[#0072CE] ring-1 ring-[#0072CE]' : 'bg-white border-slate-200'}`}>
                <span className="font-bold text-slate-900 block font-mono">3. Enneminevik (Pluscuam.)</span>
                <p className="text-slate-500 text-[11px]">Acción anterior a otra acción también ocurrida en el pasado.</p>
                <div className="p-2 rounded bg-slate-50 font-mono">
                  <span>Fórmula: <strong>olin, olid, oli... + -nud</strong></span>
                </div>
                <div className="p-2 rounded bg-slate-50 font-mono text-[11px]">
                  <span>Negación: <strong>ei olnud / polnud + -nud</strong></span>
                </div>
                <span className="text-[#0072CE] font-bold block pt-1">«Olin lahkunud enne kõnet»</span>
              </div>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: TULEVIK JA ASPEKT (EXPRESIÓN DEL FUTURO) */}
        {caso.slug === 'tulevik-aspekt' && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                ASPECTO VERBAL • CÓMO FUNCIONA EL FUTURO EN ESTONIO
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Los 3 mecanismos para expresar el futuro sin existir una forma morfológica de futuro
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-mono text-sm">1. El Objeto Genitivo Total</span>
                <p className="text-slate-600 leading-relaxed text-[11.5px]">
                  Si el objeto va en caso Genitivo (total), la acción gramaticalmente indica resultado completado futuro.
                </p>
                <div className="p-2.5 rounded bg-slate-50 font-mono text-[11px] text-[#0072CE]">
                  «Ma loen raamatu läbi» (Leeré / terminaré el libro).
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-mono text-sm">2. Adverbios Temporales</span>
                <p className="text-slate-600 leading-relaxed text-[11.5px]">
                  El presente simple anclado por adverbios claros de futuro: <em>homme</em> (mañana), <em>varsti</em> (pronto), <em>järgmisel nädalal</em> (próxima semana).
                </p>
                <div className="p-2.5 rounded bg-slate-50 font-mono text-[11px] text-emerald-700">
                  «Homme me lendame Tallinna» (Mañana volamos a Tallin).
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-mono text-sm">3. Incoativo: hakkama + -ma</span>
                <p className="text-slate-600 leading-relaxed text-[11.5px]">
                  Perífrasis que expresa el inicio o la decisión firme de iniciar una acción en el porvenir.
                </p>
                <div className="p-2.5 rounded bg-slate-50 font-mono text-[11px] text-amber-700">
                  «Me hakkame kohe sööma» (Vamos a empezar a comer ya).
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: UMBISIKULINE (VOZ IMPERSONAL) */}
        {caso.slug === 'umbisikuline' && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                ESTRUCTURA DE LA VOZ IMPERSONAL (*UMBISIKULINE*)
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                El pilar del estonio técnico, legal y administrativo: «se hace», «se dice»
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-sans">Presente Impersonal</span>
                <div className="p-2 rounded bg-slate-50 flex justify-between">
                  <span>Afirmativo:</span> <strong className="text-[#0072CE]">-takse / -dakse</strong>
                </div>
                <div className="p-2 rounded bg-slate-50 flex justify-between">
                  <span>Negativo:</span> <strong className="text-rose-700">ei + -ta / -da</strong>
                </div>
                <span className="text-[11px] font-sans text-slate-500 block pt-1">
                  «Eestis räägitakse eesti keelt» (En Estonia se habla estonio).
                </span>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-sans">Pasado Impersonal</span>
                <div className="p-2 rounded bg-slate-50 flex justify-between">
                  <span>Afirmativo:</span> <strong className="text-slate-900">-ti / -di</strong>
                </div>
                <div className="p-2 rounded bg-slate-50 flex justify-between">
                  <span>Negativo:</span> <strong className="text-rose-700">ei + -tud / -dud</strong>
                </div>
                <span className="text-[11px] font-sans text-slate-500 block pt-1">
                  «Eile tehti otsus ära» (Ayer se tomó la decisión).
                </span>
              </div>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: TINGIV JA KÄSKIV (CONDICIONAL E IMPERATIVO) */}
        {caso.slug === 'tingiv-ja-kaskiv' && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                MODOS VERBALES • CONDICIONAL (-KS) E IMPERATIVO (-GE / -KE)
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Cortesía diplomática, deseos hipotéticos e instrucciones formales
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-mono">Modo Condicional (Tingiv)</span>
                <div className="p-2 rounded bg-slate-50 font-mono flex justify-between">
                  <span>Fórmula:</span> <strong className="text-[#0072CE]">raíz -DA + -ks / -ksin</strong>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Para expresar amabilidad en peticiones y compras. «Ma tahaksin kohvi» (Quisiera un café), «Kas sa saaksid aidata?» (¿Podrías ayudar?).
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-mono">Modo Imperativo (Käskiv)</span>
                <div className="p-2 rounded bg-slate-50 font-mono flex justify-between">
                  <span>Tú (informal):</span> <strong className="text-slate-900">raíz pura (Tule! Vaata!)</strong>
                </div>
                <div className="p-2 rounded bg-slate-50 font-mono flex justify-between">
                  <span>Usted / Vosotros:</span> <strong className="text-amber-700">-ge / -ke (Tulge! Vaadake!)</strong>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  «Palun olge head!» (¡Por favor sean tan amables!).
                </p>
              </div>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: CONJUGADOR EN VIVO DE MODELOS VERBALES (SINCRONIZADO CON ADMIN) */}
        {['ma-da-infinitivid', 'neli-pohivormi', 'olevik-ja-eitamine', 'lihtminevik', 'taisminevik', 'enneminevik', 'tulevik-aspekt', 'umbisikuline', 'tingiv-ja-kaskiv', 'ma-tegevusnimed-mas-mast-mata', 'kesksonad-v-tav-nud-tud'].includes(caso.slug) && verbSystemData?.modelVerbs?.length > 0 && (() => {
          const activeV = verbSystemData.modelVerbs[selectedVerbIdx] || verbSystemData.modelVerbs[0];
          return (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                    CONJUGADOR INTERACTIVO DE MODELOS VERBALES
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                    {activeV.infinitivo_ma} / {activeV.infinitivo_da} ({activeV.traduccion})
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {verbSystemData.modelVerbs.map((v, vIdx) => (
                    <button
                      key={v.infinitivo_ma || vIdx}
                      type="button"
                      onClick={() => setSelectedVerbIdx(vIdx)}
                      className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                        selectedVerbIdx === vIdx
                          ? 'bg-[#0072CE] text-white shadow-xs'
                          : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {v.infinitivo_ma}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                    <span className="font-bold text-[#0072CE] uppercase text-[11px]">Presente (Olevik)</span>
                    <button
                      type="button"
                      onClick={() => playSpeech(`ma ${activeV.presente?.ma}, sa ${activeV.presente?.sa}, ta ${activeV.presente?.ta}`)}
                      className="text-[#0072CE] hover:bg-sky-50 p-1 rounded cursor-pointer"
                    >
                      <Volume2 size={13} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {['ma', 'sa', 'ta', 'me', 'te', 'nad'].map(p => (
                      <div key={p} className="bg-white p-2 rounded border border-slate-100 flex justify-between">
                        <span className="text-slate-400">{p}:</span>
                        <strong className="text-slate-900">{activeV.presente?.[p] || '—'}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="bg-rose-50/70 p-2 rounded border border-rose-200/70 flex justify-between text-rose-800">
                    <span>Negativo:</span>
                    <strong>{activeV.presente?.negativo || '—'}</strong>
                  </div>
                </div>

                <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                    <span className="font-bold text-slate-900 uppercase text-[11px]">Pasado Simple (Lihtminevik)</span>
                    <button
                      type="button"
                      onClick={() => playSpeech(`ma ${activeV.pasado?.ma}, sa ${activeV.pasado?.sa}, ta ${activeV.pasado?.ta}`)}
                      className="text-[#0072CE] hover:bg-sky-50 p-1 rounded cursor-pointer"
                    >
                      <Volume2 size={13} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {['ma', 'sa', 'ta', 'me', 'te', 'nad'].map(p => (
                      <div key={p} className="bg-white p-2 rounded border border-slate-100 flex justify-between">
                        <span className="text-slate-400">{p}:</span>
                        <strong className="text-slate-900">{activeV.pasado?.[p] || '—'}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="bg-rose-50/70 p-2 rounded border border-rose-200/70 flex justify-between text-rose-800">
                    <span>Negativo:</span>
                    <strong>{activeV.pasado?.negativo || '—'}</strong>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex justify-between items-center">
                  <span className="text-slate-500">Impersonal Pres.:</span>
                  <strong className="text-[#0072CE]">{activeV.impersonal?.presente || '—'}</strong>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex justify-between items-center">
                  <span className="text-slate-500">Impersonal Pas.:</span>
                  <strong className="text-slate-900">{activeV.impersonal?.pasado || '—'}</strong>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex justify-between items-center">
                  <span className="text-slate-500">Condicional (-ks):</span>
                  <strong className="text-amber-700">{activeV.condicional || '—'}</strong>
                </div>
              </div>
            </div>
          );
        })()}

        {/* MATRIZ DEDICADA: ISIKULISED ASESÕNAD (DECLINACIÓN PERSONAL COMPLETA) */}
        {caso.slug === 'isikulised-asesonad' && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                MATRIZ DE DECLINACIÓN • PRONOMBRES PERSONALES
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Tabla Completa: Forma Larga vs Corta, Posesivo, Objeto y Posesión (Mul on)
              </h4>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs bg-white rounded-xl overflow-hidden border border-slate-200">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 font-bold uppercase tracking-wider text-[11px] text-slate-700">
                    <th className="py-3 px-3">Persona</th>
                    <th className="py-3 px-3 text-[#0072CE]">Larga (Énfasis)</th>
                    <th className="py-3 px-3 text-emerald-700">Corta (Estándar)</th>
                    <th className="py-3 px-3">Posesivo (Kelle?)</th>
                    <th className="py-3 px-3 text-amber-700">Partitivo (Objeto)</th>
                    <th className="py-3 px-3 font-bold text-slate-900">Adesivo (Mul on)</th>
                    <th className="py-3 px-3">Comitativo (-ga)</th>
                    <th className="py-3 px-3 text-center">Audio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {[
                    { p: '1sg (Yo)', l: 'mina', c: 'ma', pos: 'minu / mu', part: 'mind', ad: 'minul (mul)', com: 'minuga' },
                    { p: '2sg (Tú)', l: 'sina', c: 'sa', pos: 'sinu / su', part: 'sind', ad: 'sinul (sul)', com: 'sinuga' },
                    { p: '3sg (Él/Ella)', l: 'tema', c: 'ta', pos: 'tema / ta', part: 'teda', ad: 'temal (tal)', com: 'temaga' },
                    { p: '1pl (Nosotros)', l: 'meie', c: 'me', pos: 'meie / me', part: 'meid', ad: 'meil', com: 'meiega' },
                    { p: '2pl (Vosotros/Ud)', l: 'teie', c: 'te', pos: 'teie / te', part: 'teid', ad: 'teil', com: 'teiega' },
                    { p: '3pl (Ellos/Ellas)', l: 'nemad', c: 'nad', pos: 'nende', part: 'neid', ad: 'neil', com: 'nendega' }
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-3 font-bold font-sans text-slate-900">{row.p}</td>
                      <td className="py-3 px-3 font-bold text-[#0072CE]">{row.l}</td>
                      <td className="py-3 px-3 font-bold text-emerald-700">{row.c}</td>
                      <td className="py-3 px-3 text-slate-700">{row.pos}</td>
                      <td className="py-3 px-3 font-bold text-amber-700">{row.part}</td>
                      <td className="py-3 px-3 font-extrabold text-slate-900 bg-slate-50/50">{row.ad}</td>
                      <td className="py-3 px-3 text-slate-600">{row.com}</td>
                      <td className="py-3 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => playSpeech(`${row.l}, ${row.c}, ${row.pos}, ${row.part}, ${row.ad}`)}
                          className="text-[#0072CE] hover:text-[#0058A3] p-1 rounded hover:bg-sky-50"
                          title="Pronunciar fila"
                        >
                          <Volume2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: REGLE DE ORO DEL POSESIVO OMA */}
        {caso.slug === 'posesivo-oma' && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                CONTRASTE CRÍTICO • LA REGLA DE ORO DE OMA
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Sujeto = Dueño (OMA) frente a Posesivo de Tercera Persona Externa (TEMA)
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-emerald-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-emerald-800">Uso Obligatorio de OMA</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono text-[10px] font-bold">
                    El sujeto es el dueño
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-100">
                    <strong className="text-emerald-950 font-mono">«Peeter parandab oma autot»</strong>
                    <p className="text-emerald-800 text-[11px] mt-0.5">Peeter repara su propio coche (Peeter es el propietario).</p>
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-100">
                    <strong className="text-emerald-950 font-mono">«Ma armastan oma naist»</strong>
                    <p className="text-emerald-800 text-[11px] mt-0.5">Amo a mi esposa (¡Nunca decir «minu naist»!).</p>
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-100">
                    <strong className="text-emerald-950 font-mono">«Nad müüvad oma korterit»</strong>
                    <p className="text-emerald-800 text-[11px] mt-0.5">Ellos venden su propio piso.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-rose-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-rose-800">Uso de TEMA / TEMA OMA</span>
                  <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-mono text-[10px] font-bold">
                    Dueño externo diferente
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-lg bg-rose-50/60 border border-rose-100">
                    <strong className="text-rose-950 font-mono">«Peeter parandab tema autot»</strong>
                    <p className="text-rose-800 text-[11px] mt-0.5">Peeter repara el coche de él (de otro hombre, no de Peeter).</p>
                  </div>
                  <div className="p-3 rounded-lg bg-rose-50/60 border border-rose-100">
                    <strong className="text-rose-950 font-mono">«Andres helistas tema emale»</strong>
                    <p className="text-rose-800 text-[11px] mt-0.5">Andrés llamó a la madre de ella (de su amiga o esposa, no a la suya propia).</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: NÄITAVAD ASESÕNAD (DEMOSTRATIVOS SEE VS NEED) */}
        {caso.slug === 'naitavad-asesonad' && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                CONCORDANCIA MORFOLÓGICA • SEE (ESTE/ESE) VS NEED (ESTOS/ESOS)
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Declinación Paralela: El demostrativo debe concordar exactamente con el sustantivo
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-sans">Singular (See)</span>
                <div className="space-y-1.5 text-slate-700">
                  <div className="p-2 rounded bg-slate-50 flex justify-between"><span>Nominativo:</span> <strong>see maja (esta casa)</strong></div>
                  <div className="p-2 rounded bg-slate-50 flex justify-between"><span>Genitivo:</span> <strong>selle maja (de esta casa)</strong></div>
                  <div className="p-2 rounded bg-slate-50 flex justify-between"><span>Partitivo:</span> <strong>seda maja (a esta casa)</strong></div>
                  <div className="p-2 rounded bg-slate-50 flex justify-between"><span>Inesivo (-s):</span> <strong className="text-[#0072CE]">selles majas (en esta casa)</strong></div>
                  <div className="p-2 rounded bg-slate-50 flex justify-between"><span>Adesivo (-l):</span> <strong>sellel laual (en esta mesa)</strong></div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-sans">Plural (Need)</span>
                <div className="space-y-1.5 text-slate-700">
                  <div className="p-2 rounded bg-slate-50 flex justify-between"><span>Nominativo:</span> <strong>need majad (estas casas)</strong></div>
                  <div className="p-2 rounded bg-slate-50 flex justify-between"><span>Genitivo:</span> <strong>nende majade (de estas casas)</strong></div>
                  <div className="p-2 rounded bg-slate-50 flex justify-between"><span>Partitivo:</span> <strong>neid maju (a estas casas)</strong></div>
                  <div className="p-2 rounded bg-slate-50 flex justify-between"><span>Inesivo (-s):</span> <strong className="text-[#0072CE]">nendes majades (en estas casas)</strong></div>
                  <div className="p-2 rounded bg-slate-50 flex justify-between"><span>Adesivo (-l):</span> <strong>nendel laudadel (en estas mesas)</strong></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: KÜSIVAD JA MÄÄRAMATA (INTERROGATIVOS E INDEFINIDOS) */}
        {(caso.slug === 'kusivad-asesonad' || caso.slug === 'maaramaata-asesonad') && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                SISTEMA INTERROGATIVO E INDEFINIDO
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Personas (Kes / Keegi) vs Cosas (Mis / Miski) y Negación Fija con «Ei»
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-mono text-sm">1. Seres Humanos</span>
                <p className="text-slate-600 text-[11.5px] leading-relaxed">
                  Interrogativo <strong>Kes?</strong> (¿Quién?) rige personas. Indefinido: <strong>keegi</strong> (alguien). Negativo: <strong>keegi ei</strong> (nadie).
                </p>
                <div className="p-2 rounded bg-slate-50 font-mono text-[#0072CE] text-[11px]">
                  «Keegi ei tea vastust» (Nadie sabe la respuesta).
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-mono text-sm">2. Cosas y Conceptos</span>
                <p className="text-slate-600 text-[11.5px] leading-relaxed">
                  Interrogativo <strong>Mis?</strong> (¿Qué?) rige objetos. Indefinido: <strong>miski</strong> (algo). Negativo: <strong>miski ei</strong> (nada).
                </p>
                <div className="p-2 rounded bg-slate-50 font-mono text-emerald-700 text-[11px]">
                  «Siin ei ole mitte midagi» (Aquí no hay nada).
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block font-mono text-sm">3. Elección Dual: Kumb?</span>
                <p className="text-slate-600 text-[11.5px] leading-relaxed">
                  Interrogativo estricto para elegir entre <strong>exactamente dos opciones</strong> («¿cuál de los dos?»).
                </p>
                <div className="p-2 rounded bg-slate-50 font-mono text-amber-700 text-[11px]">
                  «Kumb neist on parem?» (¿Cuál de los dos es mejor?).
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: OBJETO TOTAL VS PARCIAL (SIHITIS) */}
        {['osasihitis-partitiiv', 'eitav-sihitis', 'partitiiviverbid', 'taissihitis-omastav', 'taissihitis-nimetav', 'aspekti-vastandus', 'sihitise-otsustuspuu'].includes(caso.slug) && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-5">
            <div className="border-b border-[#CCE2F5] pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                ALGORITMO SINTÁCTICO • SIHITIS (OBJETO DIRECTO ESTONIO)
              </span>
              <h4 className="text-base font-bold text-slate-900 mt-0.5">
                Árbol de Decisión en 4 Filtros: Partitivo (Osastav) vs Genitivo (Omastav) vs Nominativo (Nimetav)
              </h4>
            </div>

            {/* 4 Filtros del Árbol de Decisión */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className={`p-4 rounded-xl border space-y-1.5 ${caso.slug === 'eitav-sihitis' ? 'bg-rose-50 border-rose-300 ring-2 ring-rose-500/20' : 'bg-white border-slate-200'}`}>
                <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-mono text-[10px] font-bold uppercase">
                  Filtro #1 • Negación
                </span>
                <h5 className="font-bold text-slate-900 text-xs pt-1">¿La oración es negativa (ei / ära)?</h5>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  <strong>SÍ → 100% PARTITIVO (Osastav)</strong>. Sin excepciones en todo el idioma.
                </p>
                <div className="p-2 rounded bg-slate-50 font-mono text-[10.5px] text-rose-700 font-bold">
                  «Ma ei ostnud piletit»
                </div>
              </div>

              <div className={`p-4 rounded-xl border space-y-1.5 ${['osasihitis-partitiiv', 'partitiiviverbid', 'aspekti-vastandus'].includes(caso.slug) ? 'bg-amber-50 border-amber-300 ring-2 ring-amber-500/20' : 'bg-white border-slate-200'}`}>
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-mono text-[10px] font-bold uppercase">
                  Filtro #2 • Aspecto / Verbo
                </span>
                <h5 className="font-bold text-slate-900 text-xs pt-1">¿En progreso, cantidad parcial o verbo de emoción?</h5>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  <strong>SÍ → PARTITIVO (Osastav)</strong>. Acción abierta o verbos como <em>armastama, ootama, nägema</em>.
                </p>
                <div className="p-2 rounded bg-slate-50 font-mono text-[10.5px] text-amber-800 font-bold">
                  «Ma loen raamatut»
                </div>
              </div>

              <div className={`p-4 rounded-xl border space-y-1.5 ${caso.slug === 'taissihitis-nimetav' ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-500/20' : 'bg-white border-slate-200'}`}>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono text-[10px] font-bold uppercase">
                  Filtro #3 • Plural / Imperativo
                </span>
                <h5 className="font-bold text-slate-900 text-xs pt-1">¿Acción terminada en Plural, Imperativo o -takse?</h5>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  <strong>SÍ → NOMINATIVO (Nimetav)</strong>. Plurales totales (<em>-d</em>) u órdenes afirmativas.
                </p>
                <div className="p-2 rounded bg-slate-50 font-mono text-[10.5px] text-emerald-800 font-bold">
                  «Ava aken! / Ostsin piletid»
                </div>
              </div>

              <div className={`p-4 rounded-xl border space-y-1.5 ${caso.slug === 'taissihitis-omastav' ? 'bg-sky-50 border-sky-300 ring-2 ring-sky-500/20' : 'bg-white border-slate-200'}`}>
                <span className="px-2 py-0.5 rounded bg-sky-100 text-[#0072CE] font-mono text-[10px] font-bold uppercase">
                  Filtro #4 • Total Singular
                </span>
                <h5 className="font-bold text-slate-900 text-xs pt-1">¿Acción afirmativa, 100% culminada y objeto singular?</h5>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  <strong>SÍ → GENITIVO (Omastav)</strong>. Resultado físico completo de principio a fin.
                </p>
                <div className="p-2 rounded bg-slate-50 font-mono text-[10.5px] text-[#0072CE] font-bold">
                  «Lugesin raamatu läbi»
                </div>
              </div>
            </div>

            {/* Tabla Comparativa de Pares Mínimos Aspectuales */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase text-slate-700">
                  Contraste Aspectual en Vivo (Osasihitis vs Täissihitis)
                </span>
                <span className="text-[10px] font-mono text-slate-500">Haz clic en el altavoz para comparar</span>
              </div>
              <div className="divide-y divide-slate-100 text-xs">
                {[
                  {
                    parcial: 'Ma kirjutasin kirja (part. Q3)',
                    parcialEs: 'Estuve escribiendo una carta (en proceso)',
                    total: 'Ma kirjutasin kirja valmis (gen. Q2)',
                    totalEs: 'Escribí y terminé la carta entera'
                  },
                  {
                    parcial: 'Ta sõi leiba',
                    parcialEs: 'Él/ella comió (algo de) pan',
                    total: 'Ta sõi leiva ära',
                    totalEs: 'Él/ella se comió el pan entero'
                  },
                  {
                    parcial: 'Me ehitame maja',
                    parcialEs: 'Estamos construyendo una casa',
                    total: 'Me ehitasime maja valmis',
                    totalEs: 'Construimos la casa por completo'
                  }
                ].map((pair, idx) => (
                  <div key={idx} className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                    <div className="p-3.5 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-amber-700 uppercase block">Objeto Parcial (Partitivo)</span>
                        <strong className="font-mono text-slate-900">{pair.parcial}</strong>
                        <p className="text-[11px] text-slate-500">{pair.parcialEs}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => playSpeech(pair.parcial.replace(/\s*\(.*?\)/g, ''))}
                        className="p-1.5 rounded-lg text-[#0072CE] hover:bg-sky-50 shrink-0 cursor-pointer"
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>
                    <div className="p-3.5 flex items-center justify-between gap-2 bg-emerald-50/20">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase block">Objeto Total (Genitivo)</span>
                        <strong className="font-mono text-slate-900">{pair.total}</strong>
                        <p className="text-[11px] text-slate-500">{pair.totalEs}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => playSpeech(pair.total.replace(/\s*\(.*?\)/g, ''))}
                        className="p-1.5 rounded-lg text-emerald-700 hover:bg-emerald-50 shrink-0 cursor-pointer"
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MATRIZ DEDICADA: PATRONES Y ARQUETIPOS DE DECLINACIÓN (14 CASOS COMPLETOS) */}
        {['tuupsona-maja', 'tuupsona-linn', 'tuupsona-kott-kass', 'tuupsona-tuba-jogi', 'tuupsona-mote-sobra', 'tuupsona-vesi-uus', 'tuupsona-server-arvuti', 'tuupsona-inimene-ne', 'tuupsona-kusimus-us'].includes(caso.slug) && currentPattern && (
          <div className="bg-[#F0F7FC] p-6 rounded-2xl border border-[#CCE2F5] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#CCE2F5] pb-3">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                  PARADIGMA COMPLETO DE 14 CASOS • PALABRA MODELO: {currentPattern.palabra_base.toUpperCase()} ({currentPattern.traduccion_espanol.toUpperCase()})
                </span>
                <h4 className="text-base font-bold text-slate-900 mt-0.5">
                  {currentPattern.notas}
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['maja', 'linn', 'kott', 'tuba', 'mõte', 'vesi', 'server', 'inimene', 'küsimus'].map(word => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => setActiveWordModel(word)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${activeWordModel === word
                      ? 'bg-[#0072CE] text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                      }`}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono text-[10px] uppercase">
                    <th className="py-2.5 px-3">#</th>
                    <th className="py-2.5 px-3">Caso (Kääne)</th>
                    <th className="py-2.5 px-3">Pregunta</th>
                    <th className="py-2.5 px-3 text-[#0072CE]">Singular (Ainsus)</th>
                    <th className="py-2.5 px-3">Sufijo Sg</th>
                    <th className="py-2.5 px-3 text-slate-900">Plural (Mitmus)</th>
                    <th className="py-2.5 px-3">Sufijo Pl</th>
                    <th className="py-2.5 px-3 text-center">Audio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {(currentPattern.declinaciones || []).map((row) => (
                    <tr key={row.numero} className={`hover:bg-slate-50 transition-colors ${row.numero <= 3 ? 'bg-sky-50/30' : ''}`}>
                      <td className="py-2.5 px-3 font-bold text-slate-400">{row.numero}</td>
                      <td className="py-2.5 px-3 font-bold font-sans text-slate-900">
                        {row.caso}
                        {row.numero <= 3 && (
                          <span className="ml-1.5 px-1.5 py-0.2 rounded bg-sky-100 text-[#0072CE] font-mono text-[9px] font-bold">
                            BASE
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-slate-500 font-sans">{row.pregunta}</td>
                      <td className="py-2.5 px-3 font-extrabold text-[#0072CE]">{row.singular}</td>
                      <td className="py-2.5 px-3 text-slate-400 text-[11px]">{row.sufijo_sg}</td>
                      <td className="py-2.5 px-3 font-extrabold text-slate-900">{row.plural}</td>
                      <td className="py-2.5 px-3 text-slate-400 text-[11px]">{row.sufijo_pl}</td>
                      <td className="py-2.5 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => playSpeech(`${row.singular}, ${row.plural}`)}
                          className="text-[#0072CE] hover:text-[#0058A3] p-1 rounded hover:bg-sky-50 cursor-pointer"
                          title="Escuchar singular y plural"
                        >
                          <Volume2 size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Declinación en Vivo con Palabra Modelo */}
        {caseDeclRow && (
          <div className="bg-[#F0F7FC] p-5 rounded-2xl border border-[#CCE2F5] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                {t('casoLiveDeclension')}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['maja', 'linn', 'kott', 'tuba', 'mõte', 'vesi', 'server', 'inimene', 'küsimus'].map(word => (
                  <button
                    key={word}
                    onClick={() => setActiveWordModel(word)}
                    className={`px-3 py-1 rounded text-xs font-mono font-bold transition-all cursor-pointer ${activeWordModel === word
                      ? 'bg-[#0072CE] text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                      }`}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase font-bold block">{t('casoSingular')}</span>
                  <span className="text-lg font-black text-[#0072CE] font-mono">{caseDeclRow.singular}</span>
                </div>
                <button
                  onClick={() => playSpeech(caseDeclRow.singular)}
                  className="p-2 rounded-lg text-slate-400 hover:text-[#0072CE] hover:bg-slate-50"
                  title={t('cardListen')}
                >
                  <Volume2 size={16} />
                </button>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase font-bold block">{t('casoPlural')}</span>
                  <span className="text-lg font-black text-slate-900 font-mono">{caseDeclRow.plural}</span>
                </div>
                <button
                  onClick={() => playSpeech(caseDeclRow.plural)}
                  className="p-2 rounded-lg text-slate-400 hover:text-[#0072CE] hover:bg-slate-50"
                  title={t('cardListen')}
                >
                  <Volume2 size={16} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Ejemplos en Oraciones Reales */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">
            {t('casoRealExamples')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { key: 'singular', data: caso.ejemplo_singular, label: t('casoExampleSingular'), badge: t('casoSingular') },
              { key: 'plural', data: caso.ejemplo_plural, label: t('casoExamplePlural'), badge: t('casoPlural') },
              { key: 'profesional', data: caso.ejemplo_profesional, label: t('casoExampleProfessional'), badge: 'IT / Tech' }
            ].filter(item => item.data).map((item) => (
              <div
                key={item.key}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#0072CE] transition-all flex flex-col justify-between space-y-3 text-left shadow-2xs"
              >
                <div className="space-y-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-mono text-[10px] font-bold uppercase">
                    {item.badge}
                  </span>
                  <h4 className="text-sm font-black text-slate-900 leading-snug pt-1">
                    "{item.data.estonio}"
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.data.espanol}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => playSpeech(item.data.estonio)}
                    className="flex items-center gap-1.5 text-xs font-bold text-[#0072CE] hover:text-[#0058A3] cursor-pointer"
                  >
                    <Volume2 size={14} strokeWidth={1.75} />
                    <span>{t('casoListenSentence')}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advertencia / Errores Frecuentes */}
        {caso.errores_frecuentes && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/60 text-xs text-amber-900 space-y-1">
            <span className="font-bold font-mono text-[10px] uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
              <AlertTriangle size={13} className="text-amber-600 inline" strokeWidth={1.5} /> {t('casoAttentionTitle')}
            </span>
            <p className="leading-relaxed">{caso.errores_frecuentes}</p>
          </div>
        )}

        {/* BANNER MNEMOTÉCNICO: REGLA DE ORO "ROIK" (Casos 11-14: Rajav, Olev, Ilmaütlev, Kaasaütlev) */}
        {(['rajav', 'olev', 'ilmautlev', 'kaasautlev', '11', '12', '13', '14'].includes(String(caso?.slug || '').toLowerCase()) ||
          [11, 12, 13, 14].includes(Number(caso?.numero))) && (
          <div className="p-5 sm:p-6 rounded-3xl bg-[#FFFBF0] border border-[#F3E2B3] shadow-xs space-y-3.5 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3E2B3] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#B45309] text-white font-mono font-black text-xs tracking-wider">
                  MNEMOTECNIA OFICIAL · REGLA «ROIK»
                </span>
                <span className="text-xs font-bold text-[#92400E]">
                  ¡Excepción fundamental de los 4 últimos casos en estonio!
                </span>
              </div>
              <span className="text-[11px] font-mono font-semibold text-[#B45309]">
                Casos #11, #12, #13 y #14
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#78350F] leading-relaxed">
              En los primeros 10 casos del estonio, el adjetivo que califica al sustantivo se declina de forma idéntica (ejemplo: <em>suure<strong>s</strong> maja<strong>s</strong></em>, <em>uue<strong>sse</strong> kooli</em>). 
              <strong> Sin embargo, en los 4 casos ROIK (<span className="font-bold underline">R</span>ajav -ni, <span className="font-bold underline">O</span>lev -na, <span className="font-bold underline">I</span>lmaütlev -ta, <span className="font-bold underline">K</span>aasaütlev -ga) el adjetivo se CONGELA en Genitivo Singular (terminado en vocal) y NO recibe la desinencia del caso:</strong>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              <div className="bg-white/95 p-3 rounded-2xl border border-[#F3E2B3] space-y-1">
                <span className="text-[10px] font-mono font-bold text-[#B45309] uppercase block">11. Rajav (-ni, hasta)</span>
                <p className="text-xs font-bold text-slate-900 font-mono">suure majani</p>
                <span className="text-[10px] text-rose-600 font-mono block line-through">suureni majani (incorrecto)</span>
              </div>
              <div className="bg-white/95 p-3 rounded-2xl border border-[#F3E2B3] space-y-1">
                <span className="text-[10px] font-mono font-bold text-[#B45309] uppercase block">12. Olev (-na, como/en rol de)</span>
                <p className="text-xs font-bold text-slate-900 font-mono">hea õpetajana</p>
                <span className="text-[10px] text-rose-600 font-mono block line-through">heana õpetajana (incorrecto)</span>
              </div>
              <div className="bg-white/95 p-3 rounded-2xl border border-[#F3E2B3] space-y-1">
                <span className="text-[10px] font-mono font-bold text-[#B45309] uppercase block">13. Ilmaütlev (-ta, sin)</span>
                <p className="text-xs font-bold text-slate-900 font-mono">külma veeta</p>
                <span className="text-[10px] text-rose-600 font-mono block line-through">külmata veeta (incorrecto)</span>
              </div>
              <div className="bg-white/95 p-3 rounded-2xl border border-[#F3E2B3] space-y-1">
                <span className="text-[10px] font-mono font-bold text-[#B45309] uppercase block">14. Kaasaütlev (-ga, con/en)</span>
                <p className="text-xs font-bold text-slate-900 font-mono">uue autoga</p>
                <span className="text-[10px] text-rose-600 font-mono block line-through">uuega autoga (incorrecto)</span>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════
            ESTUDIO PROFUNDO EKI / HARNO (ANATOMÍA, USOS, RÉGIMEN, CONTRASTE Y DIÁLOGO)
            ═══════════════════════════════════════════════════════════════════ */}
        {deepStudy && (
          <div className="space-y-8 pt-4 border-t border-slate-200/80">
            {/* 1. ANATOMÍA MORFOLÓGICA Y DESGLOSE PASO A PASO */}
            {deepStudy.anatomia && (
              <div className="bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200 space-y-4">
                <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE]">
                      1. ANATOMÍA MORFOLÓGICA Y CONSTRUCCIÓN PASO A PASO
                    </span>
                    <h4 className="text-base font-bold text-slate-900 mt-0.5">
                      Fórmula Estructural: <span className="font-mono text-[#0072CE]">{deepStudy.anatomia.formula}</span>
                    </h4>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {deepStudy.anatomia.explicacion}
                </p>

                {deepStudy.anatomia.desglose?.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {deepStudy.anatomia.desglose.map((item, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200/90 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">
                            {item.base}
                          </span>
                          <button
                            type="button"
                            onClick={() => playSpeech(item.resultado.replace(/\s*\(.*?\)/g, ''))}
                            className="text-[#0072CE] hover:bg-sky-50 p-1 rounded cursor-pointer"
                            title="Escuchar pronunciación"
                          >
                            <Volume2 size={13} />
                          </button>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono pt-0.5">
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">{item.raiz_gen}</span>
                          <span className="px-2 py-0.5 rounded bg-sky-50 text-[#0072CE] font-bold">{item.sufijo}</span>
                          <span className="text-slate-400">→</span>
                          <strong className="text-slate-900 font-extrabold">{item.resultado}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 2. GUÍA DE USOS REALES NUMERADOS */}
            {deepStudy.usos_detallados?.length > 0 && (
              <div className="space-y-4">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                    2. FUNCIONES SINTÁCTICAS Y CONTEXTOS DE USO
                  </span>
                  <h4 className="text-base font-bold text-slate-900">
                    ¿Cuándo y por qué se utiliza exactamente en el estonio real?
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {deepStudy.usos_detallados.map((uso, idx) => (
                    <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <h5 className="text-sm font-bold text-slate-900">{uso.titulo}</h5>
                        <p className="text-xs text-slate-600 leading-relaxed">{uso.explicacion}</p>
                      </div>
                      {uso.ejemplo_et && (
                        <div className="p-3 rounded-xl bg-[#F0F7FC] border border-[#CCE2F5] flex items-start justify-between gap-2">
                          <div className="space-y-0.5">
                            <p className="text-xs font-bold text-slate-900 font-mono">«{uso.ejemplo_et}»</p>
                            <p className="text-[11px] text-slate-600">{uso.ejemplo_es}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => playSpeech(uso.ejemplo_et.replace(/\s*\(.*?\)/g, ''))}
                            className="p-1.5 rounded-lg bg-white text-[#0072CE] border border-[#CCE2F5] hover:bg-sky-50 shrink-0 cursor-pointer"
                            title="Escuchar ejemplo"
                          >
                            <Volume2 size={13} />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. RÉGIMEN VERBAL, POSPOSICIONES Y DISPARADORES CLAVE (REKTSIOON) */}
            {deepStudy.regimen_clave?.length > 0 && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                    3. RÉGIMEN Y DISPARADORES AUTOMÁTICOS (REKTSIOON)
                  </span>
                  <h4 className="text-base font-bold text-slate-900">
                    Verbos, Posposiciones y Estructuras que Exigen esta Forma
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {deepStudy.regimen_clave.map((reg, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="text-xs font-mono font-extrabold text-[#0072CE] block">{reg.termino}</span>
                        <span className="text-[11px] text-slate-600 block">{reg.significado}</span>
                        {reg.ejemplo && (
                          <span className="text-[11px] font-mono font-bold text-slate-800 block pt-0.5">
                            Ej: «{reg.ejemplo}»
                          </span>
                        )}
                      </div>
                      {reg.ejemplo && (
                        <button
                          type="button"
                          onClick={() => playSpeech(reg.ejemplo.replace(/\s*\(.*?\)/g, ''))}
                          className="p-1.5 rounded-lg bg-white text-[#0072CE] border border-slate-200 hover:bg-sky-50 shrink-0 cursor-pointer"
                          title="Escuchar"
                        >
                          <Volume2 size={13} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. CONTRASTE DIRECTO: ERROR DE HISPANOHABLANTE VS ESTONIO NATIVO */}
            {deepStudy.errores_contraste?.length > 0 && (
              <div className="space-y-3">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
                    4. DIAGNÓSTICO DE PRECISIÓN • CONTRASTE DE ERRORES
                  </span>
                  <h4 className="text-base font-bold text-slate-900">
                    Interferencia del Español frente a la Estructura Estonia Correcta
                  </h4>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {deepStudy.errores_contraste.map((err, idx) => (
                    <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200">
                          <span className="text-[10px] font-mono font-bold uppercase text-rose-700 block">
                            Forma Incorrecta (Calco)
                          </span>
                          <p className="text-xs font-mono font-bold text-rose-900 line-through mt-0.5">
                            {err.incorrecto}
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-mono font-bold uppercase text-emerald-700 block">
                              Estonio Nativo Correcto
                            </span>
                            <p className="text-xs font-mono font-extrabold text-emerald-950 mt-0.5">
                              {err.correcto}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => playSpeech(err.correcto.replace(/\s*\(.*?\)/g, ''))}
                            className="p-1.5 rounded-lg bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50 shrink-0 cursor-pointer"
                            title="Escuchar forma correcta"
                          >
                            <Volume2 size={13} />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        <strong className="text-slate-900">Por qué: </strong>{err.explicacion}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. MICRO-DIÁLOGO EN CONTEXTO REAL ESTONIO */}
            {deepStudy.dialogo && (
              <div className="bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                      5. INMERSIÓN COMUNICATIVA • DIÁLOGO EN CONTEXTO
                    </span>
                    <h4 className="text-base font-bold text-slate-900">
                      {deepStudy.dialogo.contexto}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => playSpeech(deepStudy.dialogo.lineas.map(l => l.et).join('. '))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0072CE] text-white text-xs font-bold hover:bg-[#0058A3] transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    <Volume2 size={14} />
                    <span>Escuchar Diálogo Completo</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {deepStudy.dialogo.lineas.map((linea, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200/90 flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-[#0072CE] bg-sky-50 px-2 py-0.5 rounded">
                          {linea.hablante}
                        </span>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 pt-0.5">
                          «{linea.et}»
                        </p>
                        <p className="text-xs text-slate-500">
                          {linea.es}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => playSpeech(linea.et)}
                        className="p-2 rounded-lg text-slate-400 hover:text-[#0072CE] hover:bg-slate-50 shrink-0 cursor-pointer"
                        title="Escuchar línea"
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 6. LABORATORIO DE PRÁCTICA PROGRESIVA (3 NIVELES: A1 → A2 → B1) */}
        {deepStudy?.laboratorio?.length > 0 ? (
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Award size={18} className="text-[#0072CE]" />
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                    6. LABORATORIO DE AUTOEVALUACIÓN PROGRESIVA
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">
                    Comprueba tu dominio práctico en 3 niveles (A1 → A2 → B1)
                  </h4>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-slate-500">
                {Object.keys(labAnswers).length} / {deepStudy.laboratorio.length} respondidas
              </span>
            </div>

            <div className="space-y-5">
              {deepStudy.laboratorio.map((q, qIdx) => {
                const chosenIdx = labAnswers[qIdx];
                const isAnswered = chosenIdx !== undefined;
                return (
                  <div key={qIdx} className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px] font-bold uppercase">
                        Ejercicio #{qIdx + 1} • Nivel {q.nivel || 'A1'}
                      </span>
                      {isAnswered && (
                        <span className={`text-[11px] font-mono font-bold ${chosenIdx === q.correcta ? 'text-emerald-700' : 'text-amber-700'}`}>
                          {chosenIdx === q.correcta ? '✓ Respuesta Correcta' : 'Revisa la explicación'}
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                      {q.pregunta}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {q.opciones.map((opt, oIdx) => {
                        const isChosen = chosenIdx === oIdx;
                        const isCorrect = oIdx === q.correcta;
                        let style = 'bg-slate-50/70 text-slate-700 border-slate-200 hover:border-slate-300';
                        if (isAnswered) {
                          if (isCorrect) style = 'bg-emerald-50 text-emerald-900 border-emerald-400 font-bold';
                          else if (isChosen) style = 'bg-rose-50 text-rose-800 border-rose-300';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => setLabAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                            className={`p-3 rounded-xl text-xs border text-left transition-all cursor-pointer ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className={`p-3.5 rounded-xl text-xs flex items-start gap-2 ${
                        chosenIdx === q.correcta ? 'bg-emerald-100/70 text-emerald-900' : 'bg-amber-100/70 text-amber-900'
                      }`}>
                        {chosenIdx === q.correcta ? (
                          <Check size={16} className="text-emerald-700 shrink-0 mt-0.5" />
                        ) : (
                          <Info size={16} className="text-amber-700 shrink-0 mt-0.5" />
                        )}
                        <span className="leading-relaxed">{q.explicacion}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : currentQuiz ? (
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2">
              <Award size={18} className="text-[#0072CE]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                {t('casoMiniChallenge')}
              </span>
            </div>
            <p className="text-xs font-bold text-slate-800">{currentQuiz.pregunta}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {currentQuiz.opciones.map((opt, idx) => {
                const isChosen = quizAnswer === idx;
                const isCorrect = idx === currentQuiz.correcta;
                let style = "bg-white text-slate-700 border-slate-200 hover:border-slate-300";
                if (quizSubmitted) {
                  if (isCorrect) style = "bg-emerald-50 text-emerald-800 border-emerald-400 font-bold";
                  else if (isChosen) style = "bg-red-50 text-red-700 border-red-300";
                } else if (isChosen) {
                  style = "bg-[#0072CE] text-white border-[#0072CE] font-bold";
                }
                return (
                  <button
                    key={idx}
                    onClick={() => { setQuizAnswer(idx); setQuizSubmitted(true); }}
                    className={`p-3 rounded-xl text-xs border text-left transition-all ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {quizSubmitted && (
              <div className={`p-3.5 rounded-xl text-xs flex items-center gap-2 ${quizAnswer === currentQuiz.correcta ? 'bg-emerald-100/70 text-emerald-800' : 'bg-amber-100/70 text-amber-900'
                }`}>
                {quizAnswer === currentQuiz.correcta ? <Check size={16} className="text-emerald-700" /> : <Info size={16} className="text-amber-700" />}
                <span>{currentQuiz.explicacion}</span>
              </div>
            )}
          </div>
        ) : null}

        {/* 7. CUADERNO DE EJERCICIOS PRÁCTICOS DE ESCRITURA (TÖÖVIHIK INTEGRADO EN LA HOJA) */}
        {inlineExercises.length > 0 && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                  7. HARJUTUSED • CUADERNO DE PRÁCTICA ESCRITA EN ESTA HOJA
                </span>
                <h4 className="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
                  Ejercicios de Escritura, Declinación y Corrección: {caso.nombre_estonio}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Escribe la palabra o frase declinada en estonio. Incluye detector inteligente de vocales (õ, ä, ö, ü), gradación y pistas progresivas.
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-mono text-xs font-bold">
                  {Object.values(wbFeedback).filter(f => f?.isCorrect).length} / {inlineExercises.length} completados
                </span>
                {Object.keys(wbAnswers).length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setWbAnswers({});
                      setWbFeedback({});
                      setWbHints({});
                      setWbSolutions({});
                    }}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                    title="Reiniciar ejercicios"
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* Teclado Rápido de Caracteres Estonios */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <span className="font-mono text-[#0072CE]">Caracteres estonios:</span>
                <span className="text-slate-400 text-[11px] hidden sm:inline">(haz clic en un campo y luego en la letra para insertarla)</span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {ESTONIAN_LETTERS.map((char) => (
                  <button
                    key={char}
                    type="button"
                    onClick={() => handleInsertEstonianChar(char)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-white hover:bg-[#0072CE] hover:text-white border border-slate-200 text-xs font-bold font-mono transition-colors shadow-2xs cursor-pointer"
                  >
                    {char}
                  </button>
                ))}
              </div>
            </div>

            {/* Lista de Ejercicios Escritos */}
            <div className="space-y-4">
              {inlineExercises.map((ex, exIdx) => {
                const currentFb = wbFeedback[ex.id];
                const hasText = Boolean((wbAnswers[ex.id] || '').trim());
                const exHints = generateProgressiveHints(ex);
                const currentHintLvl = wbHints[ex.id] || 0;

                return (
                  <div
                    key={ex.id}
                    className={`p-5 rounded-2xl border transition-all space-y-3 ${
                      currentFb?.isCorrect
                        ? 'bg-emerald-50/40 border-emerald-300'
                        : currentFb
                        ? 'bg-amber-50/30 border-amber-200'
                        : 'bg-slate-50/60 border-slate-200/90 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-200/80 text-slate-700">
                            Ejercicio #{exIdx + 1} • {ex.tipo === 'corregir' ? 'Corrección' : 'Completar Palabra'}
                          </span>
                          {ex.palabra_base && (
                            <span className="px-2 py-0.5 rounded bg-sky-50 text-[#0072CE] font-mono text-[10px] font-bold border border-sky-200/80">
                              Palabra Base: {ex.palabra_base}
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded bg-white text-slate-500 font-mono text-[10px] font-bold border border-slate-200">
                            Nivel {ex.nivel || 'A1'}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm font-bold text-slate-900 pt-1">
                          {ex.instruccion}
                        </p>
                        {ex.traduccion && (
                          <p className="text-xs text-slate-500">
                            Traducción / Guía: <em>{ex.traduccion}</em>
                          </p>
                        )}
                      </div>

                      {/* Botones de Audio, Pista Progresiva y Solución */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => playSpeech(ex.respuesta_correcta)}
                          className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-[#0072CE] hover:bg-sky-50 transition-colors cursor-pointer"
                          title="Escuchar respuesta en estonio"
                        >
                          <Volume2 size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCycleWbHint(ex.id, exHints.length)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1 border transition-colors cursor-pointer ${
                            currentHintLvl > 0
                              ? 'bg-amber-100 text-amber-900 border-amber-300'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-amber-50'
                          }`}
                          title="Ver pista progresiva"
                        >
                          <HelpCircle size={14} />
                          <span>{currentHintLvl > 0 ? `Pista ${currentHintLvl}/${exHints.length}` : 'Pista'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleWbSolution(ex.id)}
                          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                            wbSolutions[ex.id]
                              ? 'bg-sky-100 text-[#0072CE] border-sky-300'
                              : 'bg-white text-slate-500 border-slate-200 hover:text-[#0072CE]'
                          }`}
                          title="Revelar solución"
                        >
                          <Eye size={15} />
                        </button>
                      </div>
                    </div>

                    {/* Pista activa */}
                    {currentHintLvl > 0 && exHints[currentHintLvl - 1] && (
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-amber-900">
                            Nivel {exHints[currentHintLvl - 1].nivel}: {exHints[currentHintLvl - 1].titulo}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCycleWbHint(ex.id, exHints.length)}
                            className="text-[10px] font-mono font-bold text-amber-800 hover:underline uppercase cursor-pointer"
                          >
                            {currentHintLvl < exHints.length ? 'Siguiente pista →' : 'Ocultar ✕'}
                          </button>
                        </div>
                        <p className="text-[11.5px] text-amber-900">{exHints[currentHintLvl - 1].texto}</p>
                      </div>
                    )}

                    {/* Solución revelada */}
                    {wbSolutions[ex.id] && (
                      <div className="p-3 rounded-xl bg-[#F0F7FC] border border-[#CCE2F5] text-xs text-slate-800 flex items-center justify-between">
                        <div>
                          <strong className="text-[#0072CE]">Solución oficial: </strong>
                          <span className="font-mono font-extrabold text-slate-900">{ex.respuesta_correcta}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            handleWbInputChange(ex.id, ex.respuesta_correcta);
                            handleCheckWbExercise(ex);
                          }}
                          className="text-[11px] font-bold text-[#0072CE] hover:underline cursor-pointer"
                        >
                          Usar en el campo
                        </button>
                      </div>
                    )}

                    {/* Campo de Escritura y Botón Comprobar */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                      <input
                        type="text"
                        value={wbAnswers[ex.id] || ''}
                        onFocus={() => setActiveWbInputId(ex.id)}
                        onChange={(e) => handleWbInputChange(ex.id, e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleCheckWbExercise(ex)}
                        placeholder={
                          ex.tipo === 'corregir'
                            ? 'Escribe la oración corregida en estonio...'
                            : `Escribe la forma correcta de "${ex.palabra_base || ''}"...`
                        }
                        className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-mono font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0072CE]"
                      />
                      <button
                        type="button"
                        onClick={() => handleCheckWbExercise(ex)}
                        disabled={!hasText}
                        className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          hasText
                            ? 'bg-[#0072CE] hover:bg-[#0058A3] text-white shadow-2xs'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        Comprobar
                      </button>
                    </div>

                    {/* Diagnóstico Pedagógico Inteligente */}
                    {currentFb && (
                      <div
                        className={`p-3.5 rounded-xl text-xs flex items-start gap-2.5 border ${
                          currentFb.status === 'correct'
                            ? 'bg-emerald-50 text-emerald-950 border-emerald-200'
                            : currentFb.status === 'char_warning'
                            ? 'bg-amber-50 text-amber-950 border-amber-300'
                            : 'bg-rose-50 text-rose-950 border-rose-200'
                        }`}
                      >
                        {currentFb.status === 'correct' ? (
                          <CheckCircle size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                        ) : currentFb.status === 'char_warning' ? (
                          <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-1">
                          <p className="font-bold">{currentFb.message}</p>
                          {currentFb.pedagogicalTip && (
                            <p className="text-[11.5px] opacity-90 leading-relaxed">{currentFb.pedagogicalTip}</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Ecosistema Interconectado: Todo Conectado desde el Caso */}
        <div className="bg-[#FAF8F5] rounded-[28px] border border-[#E8E2D7] p-6 sm:p-7 space-y-4 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8E2D7] pb-3">
            <div>
              <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
                {t('casoEcosystemHeader')} #{caso?.numero} {caso?.nombre_estonio}
              </span>
              <h4 className="text-base font-black text-[#111111]">
                {t('casoEcosystemSubtitle')}
              </h4>
            </div>
            <span className="text-xs text-slate-500 font-medium">{t('casoNativeNavIntegrated')}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              onClick={() => {
                const s = (caso?.slug || '').toLowerCase();
                let wbTarget = '/cuaderno';
                if (s.includes('sees') || s.includes('seest') || s.includes('sisse')) {
                  wbTarget = '/cuaderno?wb=casos-locales-interiores-a1';
                } else if (s.includes('alal') || s.includes('alalt') || s.includes('alale') || ['tagasonad-ruumis-triad', 'kaassonad-rektsioon'].includes(s)) {
                  wbTarget = '/cuaderno?wb=casos-locales-exteriores-a1';
                } else if (['ma-da-infinitivid', 'neli-pohivormi', 'olevik-ja-eitamine', 'lihtminevik', 'taisminevik', 'enneminevik', 'tulevik-aspekt', 'umbisikuline', 'tingiv-ja-kaskiv', 'ma-tegevusnimed-mas-mast-mata', 'kesksonad-v-tav-nud-tud', 'uhendverbid-partiklid', 'kaudne-koneviis-vat'].includes(s)) {
                  wbTarget = '/cuaderno?wb=verbos-infinitivos-tiempos-a1';
                } else if (['isikulised-asesonad', 'posesivo-oma', 'iseseisvad-omastavad', 'naitavad-asesonad', 'kusivad-asesonad', 'maaramaata-asesonad', 'enesekohased-ise-ennast-teineteist'].includes(s)) {
                  wbTarget = '/cuaderno?wb=pronombres-posesivo-oma-a1';
                } else if (['osasihitis-partitiiv', 'eitav-sihitis', 'partitiiviverbid', 'taissihitis-omastav', 'taissihitis-nimetav', 'aspekti-vastandus', 'sihitise-otsustuspuu'].includes(s)) {
                  wbTarget = '/cuaderno?wb=objeto-total-parcial-a2';
                } else if (['tuupsona-maja', 'tuupsona-linn', 'tuupsona-kott-kass', 'tuupsona-tuba-jogi', 'tuupsona-mote-sobra', 'tuupsona-vesi-uus', 'tuupsona-server-arvuti', 'tuupsona-inimene-ne', 'tuupsona-kusimus-us'].includes(s)) {
                  wbTarget = '/cuaderno?wb=patrones-declinacion-gradacion-a2';
                } else if (['lause-svo-kas-eitus', 'omamine-mul-on-struktuur', 'arvsonad-partitiivi-reegel', 'sonajarg-v2-reegel', 'omadussonad-vordlemine', 'verbiraam-lause-lopp', 'sidesonad-korvallaused-koma'].includes(s)) {
                  wbTarget = '/cuaderno?wb=estructura-oracion-sintaxis-a2';
                } else {
                  wbTarget = `/cuaderno?caso=${caso?.slug || ''}`;
                }
                navigate(wbTarget);
              }}
              className="p-4 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#0072CE] group-hover:bg-[#0072CE] group-hover:text-white flex items-center justify-center transition-colors">
                <BookOpen size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">{t('casoPracticeWorkbook')}</span>
                <span className="text-[10.5px] text-slate-500">{t('casoWorkbookDesc')}</span>
              </div>
            </button>

            <button
              onClick={() => navigate('/practica?juego=sentence_drops')}
              className="p-4 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-colors">
                <Compass size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">{t('casoPracticeMinigames')}</span>
                <span className="text-[10.5px] text-slate-500">{t('casoMinigamesDesc')}</span>
              </div>
            </button>

            <button
              onClick={() => navigate('/gramatica')}
              className="p-4 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center transition-colors">
                <Layers size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">{t('caso14CasesTable')}</span>
                <span className="text-[10.5px] text-slate-500">{t('casoCasesTableDesc')}</span>
              </div>
            </button>

            <button
              onClick={() => navigate('/ruta')}
              className="p-4 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white flex items-center justify-center transition-colors">
                <Award size={16} />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">{t('casoRoadmapMcer')}</span>
                <span className="text-[10.5px] text-slate-500">{t('casoRoadmapDesc')}</span>
              </div>
            </button>
          </div>
        </div>

        {/* Botón de Práctica */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={() => navigate('/gramatica')}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            <ArrowLeft size={14} />
            <span>{t('casoBackGallery')}</span>
          </button>

          <button
            onClick={() => {
              const s = (caso?.slug || '').toLowerCase();
              let wbTarget = '/cuaderno';
              if (s.includes('sees') || s.includes('seest') || s.includes('sisse')) {
                wbTarget = '/cuaderno?wb=casos-locales-interiores-a1';
              } else if (s.includes('alal') || s.includes('alalt') || s.includes('alale') || ['tagasonad-ruumis-triad', 'kaassonad-rektsioon'].includes(s)) {
                wbTarget = '/cuaderno?wb=casos-locales-exteriores-a1';
              } else if (['ma-da-infinitivid', 'neli-pohivormi', 'olevik-ja-eitamine', 'lihtminevik', 'taisminevik', 'enneminevik', 'tulevik-aspekt', 'umbisikuline', 'tingiv-ja-kaskiv', 'ma-tegevusnimed-mas-mast-mata', 'kesksonad-v-tav-nud-tud', 'uhendverbid-partiklid', 'kaudne-koneviis-vat'].includes(s)) {
                wbTarget = '/cuaderno?wb=verbos-infinitivos-tiempos-a1';
              } else if (['isikulised-asesonad', 'posesivo-oma', 'iseseisvad-omastavad', 'naitavad-asesonad', 'kusivad-asesonad', 'maaramaata-asesonad', 'enesekohased-ise-ennast-teineteist'].includes(s)) {
                wbTarget = '/cuaderno?wb=pronombres-posesivo-oma-a1';
              } else if (['osasihitis-partitiiv', 'eitav-sihitis', 'partitiiviverbid', 'taissihitis-omastav', 'taissihitis-nimetav', 'aspekti-vastandus', 'sihitise-otsustuspuu'].includes(s)) {
                wbTarget = '/cuaderno?wb=objeto-total-parcial-a2';
              } else if (['tuupsona-maja', 'tuupsona-linn', 'tuupsona-kott-kass', 'tuupsona-tuba-jogi', 'tuupsona-mote-sobra', 'tuupsona-vesi-uus', 'tuupsona-server-arvuti', 'tuupsona-inimene-ne', 'tuupsona-kusimus-us'].includes(s)) {
                wbTarget = '/cuaderno?wb=patrones-declinacion-gradacion-a2';
              } else if (['lause-svo-kas-eitus', 'omamine-mul-on-struktuur', 'arvsonad-partitiivi-reegel', 'sonajarg-v2-reegel', 'omadussonad-vordlemine', 'verbiraam-lause-lopp', 'sidesonad-korvallaused-koma'].includes(s)) {
                wbTarget = '/cuaderno?wb=estructura-oracion-sintaxis-a2';
              } else {
                wbTarget = `/cuaderno?caso=${caso?.slug || ''}`;
              }
              navigate(wbTarget);
            }}
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0072CE] hover:bg-[#005bb5] text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
          >
            <span>{t('casoPracticeThisInWorkbook')}</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CasoDetalleView;
