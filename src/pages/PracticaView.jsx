import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Volume2, 
  ArrowRight, 
  ArrowLeft,
  Clock, 
  Award, 
  Play, 
  Filter, 
  RotateCcw,
  Check,
  X,
  Palette,
  Hash,
  Users,
  Utensils,
  Compass,
  Zap,
  BookOpen,
  Layers,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../stores/useLanguageStore';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { getMinigames } from '../data/minigamesData';
import { DropsObjectIllustration } from '../components/games/DropsObjectIllustration';

const TENSE_CONFIG = [
  { key: 'presente', label: 'Presente (Olevik)', short: 'Presente' },
  { key: 'pasado', label: 'Pasado (Lihtminevik)', short: 'Pasado' },
  { key: 'perfecto', label: 'Perfecto (Täisminevik)', short: 'Perfecto' },
  { key: 'futuro', label: 'Futuro (Tulevik)', short: 'Futuro' },
  { key: 'condicional', label: 'Condicional (Tingiv -ks)', short: 'Condicional' },
  { key: 'imperativo', label: 'Imperativo (Käskiv)', short: 'Imperativo' }
];

// Paletas inmersivas de pantalla completa estilo Drops (sin bordes blancos)
const DROPS_THEMES = {
  syllables: {
    bg: 'from-[#E0115F] via-[#C2105A] to-[#800A3B]',
    badgeBg: 'bg-[#C51162]',
    accentText: 'text-[#C51162]',
    title: 'Gota de Sílabas'
  },
  bubbles: {
    bg: 'from-[#16A34A] via-[#13803B] to-[#095424]',
    badgeBg: 'bg-[#15803D]',
    accentText: 'text-[#15803D]',
    title: 'Esferas con Dibujos'
  },
  truefalse: {
    bg: 'from-[#0077DF] via-[#005EB8] to-[#003B78]',
    badgeBg: 'bg-[#005EB8]',
    accentText: 'text-[#005EB8]',
    title: 'Tarjeta ✕ or ✓'
  },
  sentence_drops: {
    bg: 'from-[#7C3AED] via-[#5B21B6] to-[#34075E]',
    badgeBg: 'bg-[#5B21B6]',
    accentText: 'text-[#5B21B6]',
    title: 'Frases y 6 Tiempos'
  }
};

export function splitIntoSyllables(word = '', silabasField = '', pronunciationHint = '') {
  if (silabasField && typeof silabasField === 'string' && silabasField.trim().length > 0) {
    const parts = silabasField
      .split(/[-·\s]+/)
      .map(s => s.trim())
      .filter(Boolean);
    if (parts.length > 0) return parts;
  }
  if (pronunciationHint && pronunciationHint.includes('-')) {
    const partsCount = pronunciationHint.split('-').length;
    const cleanWord = word.trim();
    if (partsCount > 1 && cleanWord.length >= partsCount * 2 && !cleanWord.includes(' ')) {
      const chunkLen = Math.ceil(cleanWord.length / partsCount);
      const chunks = [];
      for (let i = 0; i < cleanWord.length; i += chunkLen) {
        chunks.push(cleanWord.slice(i, i + chunkLen));
      }
      return chunks.filter(Boolean);
    }
  }
  const clean = word.trim();
  if (!clean) return [];
  if (clean.includes(' ')) {
    return clean.split(/\s+/);
  }
  if (clean.length <= 3) return [clean];
  const chunks = [];
  for (let i = 0; i < clean.length; i += 2) {
    if (i + 3 === clean.length) {
      chunks.push(clean.slice(i));
      break;
    }
    chunks.push(clean.slice(i, i + 2));
  }
  return chunks;
}

export const PracticaView = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t, currentLang } = useTranslation();
  const { speak, stop: stopSpeech } = useSpeechSynthesis();

  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedGame, setSelectedGame] = useState(null);
  const [games, setGames] = useState(() => getMinigames());

  // ── ESTADOS DE LA SESIÓN PANTALLA COMPLETA ESTILO DROPS ──
  const [gameMode, setGameMode] = useState('syllables');
  const [autoFlow, setAutoFlow] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [activeTenseKey, setActiveTenseKey] = useState('presente');
  const [xpEarned, setXpEarned] = useState(0);
  const [streak, setStreak] = useState(0);
  const [sessionCompleted, setSessionCompleted] = useState(false);

  // Sincronización con query parameter (?juego=)
  const juegoParam = searchParams.get('juego');
  useEffect(() => {
    if (juegoParam) {
      if (['syllables', 'bubbles', 'truefalse', 'sentence_drops'].includes(juegoParam)) {
        setGameMode(juegoParam);
      }
      if (games && games.length > 0) {
        const found = games.find(g => g.id === juegoParam || g.mode === juegoParam || g.type === juegoParam);
        if (found) {
          setSelectedGame(found);
        }
      }
    }
  }, [juegoParam, games]);

  // Modo 1 (Rosa - Sílabas)
  const [syllableTargetChunks, setSyllableTargetChunks] = useState([]);
  const [syllablePool, setSyllablePool] = useState([]);
  const [syllableSelected, setSyllableSelected] = useState([]);
  const [wrongSyllableId, setWrongSyllableId] = useState(null);
  const [syllableStatus, setSyllableStatus] = useState(null);

  // Modo 2 (Verde - Constelación de Esferas con Dibujos)
  const [bubbleNodes, setBubbleNodes] = useState([]);
  const [firstSelectedBubble, setFirstSelectedBubble] = useState(null);
  const [matchedPairIds, setMatchedPairIds] = useState([]);
  const [wrongBubblePair, setWrongBubblePair] = useState([]);

  // Modo 3 (Azul - Tarjeta Deslizable / Tap ✓ o ✕)
  const [tfCardData, setTfCardData] = useState(null);
  const [tfFeedback, setTfFeedback] = useState(null);

  // Modo 4 (Púrpura - Burbujas de Oración en Frases y los 6 Tiempos)
  const [sentenceTargetScope, setSentenceTargetScope] = useState('presente');
  const [sentenceTargetWords, setSentenceTargetWords] = useState([]);
  const [sentencePool, setSentencePool] = useState([]);
  const [sentenceSelected, setSentenceSelected] = useState([]);
  const [wrongWordId, setWrongWordId] = useState(null);
  const [sentenceStatus, setSentenceStatus] = useState(null);

  const autoAdvanceTimerRef = useRef(null);

  // Sincronización instantánea con el Panel Admin
  useEffect(() => {
    const syncGames = () => {
      const updated = getMinigames();
      setGames(updated);
      if (selectedGame) {
        const refreshed = updated.find(g => g.id === selectedGame.id);
        if (refreshed) setSelectedGame(refreshed);
      }
    };
    window.addEventListener('storage', syncGames);
    window.addEventListener('focus', syncGames);
    return () => {
      window.removeEventListener('storage', syncGames);
      window.removeEventListener('focus', syncGames);
    };
  }, [selectedGame]);

  // Cronómetro de 5:00 minutos estilo Drops
  useEffect(() => {
    if (!selectedGame || sessionCompleted) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSessionCompleted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [selectedGame, sessionCompleted]);

  const formatDropsTimer = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const getIconForCategory = (categoria) => {
    switch (categoria) {
      case 'colores': return Palette;
      case 'numeros': return Hash;
      case 'familia': return Users;
      case 'cocina': return Utensils;
      default: return Compass;
    }
  };

  const activeGames = games.filter(g => g.activo !== false);

  const filterOptions = [
    { id: 'all', label: t('gamesFilterAllThemes') },
    { id: 'colores', label: t('gamesFilterColors') },
    { id: 'numeros', label: t('gamesFilterNumbers') },
    { id: 'familia', label: t('gamesFilterFamily') },
    { id: 'cocina', label: t('gamesFilterKitchen') },
    { id: 'cotidiano', label: t('gamesFilterDaily') }
  ];

  const filteredGames = activeFilter === 'all'
    ? activeGames
    : activeGames.filter(g => g.categoria === activeFilter);

  const gameItems = useMemo(() => {
    if (!selectedGame || !Array.isArray(selectedGame.items)) return [];
    return selectedGame.items;
  }, [selectedGame]);

  const currentItem = gameItems[currentItemIndex] || null;

  const handleAdvanceSequence = () => {
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
    }
    if (currentItemIndex < gameItems.length - 1) {
      setCurrentItemIndex(prev => prev + 1);
    } else {
      if (gameMode === 'syllables') {
        setGameMode('bubbles');
        setCurrentItemIndex(0);
      } else if (gameMode === 'bubbles') {
        setGameMode('truefalse');
        setCurrentItemIndex(0);
      } else if (gameMode === 'truefalse') {
        setGameMode('sentence_drops');
        setCurrentItemIndex(0);
      } else {
        setSessionCompleted(true);
      }
    }
  };

  // ── 1. INICIALIZAR MODO ROSA: BURBUJAS DE SÍLABAS + SÍLABA DISTRACTORA ──
  useEffect(() => {
    if (!currentItem || gameMode !== 'syllables') return;
    const chunks = splitIntoSyllables(
      currentItem.palabra_et,
      currentItem.silabas,
      currentItem.pronunciacion
    );
    setSyllableTargetChunks(chunks);

    // Añadimos también 1 o 2 sílabas distractoras de otras palabras de la misma temática para hacerlo aún más dinámico
    const distractors = [];
    const otherItems = gameItems.filter(it => it.id !== currentItem.id);
    if (otherItems.length > 0) {
      const otherChunks = splitIntoSyllables(
        otherItems[0].palabra_et,
        otherItems[0].silabas,
        otherItems[0].pronunciacion
      );
      if (otherChunks[0] && !chunks.map(c => c.toLowerCase()).includes(otherChunks[0].toLowerCase())) {
        distractors.push({
          id: `dist-0-${otherChunks[0]}-${Date.now()}`,
          text: otherChunks[0].toLowerCase(),
          isDistractor: true,
          offsetY: 9
        });
      }
    }

    const pool = [
      ...chunks.map((text, idx) => ({
        id: `syl-${idx}-${text}-${Date.now()}`,
        text: text.toLowerCase(),
        order: idx,
        isDistractor: false,
        offsetY: idx % 2 === 0 ? -9 : 9
      })),
      ...distractors
    ].sort(() => Math.random() - 0.5);

    setSyllablePool(pool);
    setSyllableSelected([]);
    setSyllableStatus(null);
    setWrongSyllableId(null);

    const timer = setTimeout(() => speak(currentItem.palabra_et, 'et'), 220);
    return () => clearTimeout(timer);
  }, [currentItem, gameMode, gameItems]);

  // ── 2. INICIALIZAR MODO VERDE: CONSTELACIÓN DE ESFERAS CON DIBUJOS ──
  useEffect(() => {
    if (!selectedGame || gameMode !== 'bubbles' || gameItems.length === 0) return;
    const subset = gameItems.slice(0, Math.min(5, gameItems.length));
    const nodes = [];
    subset.forEach((it, idx) => {
      nodes.push({
        uid: `et-${it.id}`,
        pairId: it.id,
        text: it.palabra_et,
        sub: it.frase_et,
        itemRef: it,
        lang: 'et',
        sizeClass: 'w-28 h-28 sm:w-32 sm:h-32',
        floatDelay: idx * 0.3
      });
      nodes.push({
        uid: `es-${it.id}`,
        pairId: it.id,
        text: it.palabra_es,
        sub: it.frase_es,
        itemRef: it,
        lang: 'es',
        sizeClass: 'w-28 h-28 sm:w-32 sm:h-32',
        floatDelay: idx * 0.4 + 0.2
      });
    });
    setBubbleNodes(nodes.sort(() => Math.random() - 0.5));
    setFirstSelectedBubble(null);
    setMatchedPairIds([]);
    setWrongBubblePair([]);
  }, [selectedGame, gameMode, gameItems]);

  // ── 3. INICIALIZAR MODO AZUL: TARJETA RÁPIDA ✓ / ✕ (SWIPE O TAP) ──
  useEffect(() => {
    if (!currentItem || gameMode !== 'truefalse' || gameItems.length === 0) return;
    const isTrueMatch = Math.random() > 0.42 || gameItems.length < 2;
    let shownEs = currentItem.palabra_es;
    let shownPhraseEs = currentItem.tiempos?.[activeTenseKey]?.es || currentItem.frase_es;

    if (!isTrueMatch) {
      const others = gameItems.filter(it => it.id !== currentItem.id);
      const randomOther = others[Math.floor(Math.random() * others.length)] || currentItem;
      shownEs = randomOther.palabra_es;
      shownPhraseEs = randomOther.tiempos?.[activeTenseKey]?.es || randomOther.frase_es;
    }

    const shownEt = currentItem.palabra_et;
    const shownPhraseEt = currentItem.tiempos?.[activeTenseKey]?.et || currentItem.frase_et;

    setTfCardData({
      shownEt,
      shownEs,
      shownPhraseEt,
      shownPhraseEs,
      realEs: currentItem.palabra_es,
      realPhraseEs: currentItem.tiempos?.[activeTenseKey]?.es || currentItem.frase_es,
      isTrueMatch
    });
    setTfFeedback(null);
    const timer = setTimeout(() => speak(shownEt, 'et'), 220);
    return () => clearTimeout(timer);
  }, [currentItem, gameMode, activeTenseKey, gameItems]);

  // ── 4. INICIALIZAR MODO PÚRPURA: BURBUJAS DE ORACIÓN Y 6 TIEMPOS ──
  useEffect(() => {
    if (!currentItem || gameMode !== 'sentence_drops') return;
    const targetEt = sentenceTargetScope === 'frase'
      ? (currentItem.frase_et || currentItem.palabra_et)
      : (currentItem.tiempos?.[sentenceTargetScope]?.et || currentItem.frase_et);

    const words = targetEt
      .replace(/[.,!?¡¿]/g, '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    setSentenceTargetWords(words);

    const pool = words.map((w, i) => ({
      id: `w-${i}-${w}-${Date.now()}`,
      text: w,
      order: i,
      floatDelay: (i * 0.25) % 1.4
    })).sort(() => Math.random() - 0.5);

    setSentencePool(pool);
    setSentenceSelected([]);
    setSentenceStatus(null);
    setWrongWordId(null);

    const timer = setTimeout(() => speak(targetEt, 'et'), 220);
    return () => clearTimeout(timer);
  }, [currentItem, gameMode, sentenceTargetScope]);

  // ── INTERACCIÓN MODO 1 (SÍLABAS FLOTANTES ROSA) ──
  const handleSelectSyllable = (syl) => {
    if (syllableStatus === 'correct') return;
    const expectedIndex = syllableSelected.length;
    const expectedText = (syllableTargetChunks[expectedIndex] || '').toLowerCase();

    if (!syl.isDistractor && syl.text.toLowerCase() === expectedText) {
      const nextSel = [...syllableSelected, syl];
      const nextPool = syllablePool.filter(s => s.id !== syl.id);
      setSyllableSelected(nextSel);
      setSyllablePool(nextPool);
      setWrongSyllableId(null);

      // Si ya completó todas las sílabas reales de la palabra
      if (nextSel.length >= syllableTargetChunks.length) {
        setSyllableStatus('correct');
        setSyllablePool([]);
        setXpEarned(prev => prev + 15);
        setStreak(prev => prev + 1);
        speak(currentItem.palabra_et, 'et');

        if (autoFlow) {
          autoAdvanceTimerRef.current = setTimeout(() => {
            handleAdvanceSequence();
          }, 1250);
        }
      }
    } else {
      setWrongSyllableId(syl.id);
      setStreak(0);
      setTimeout(() => setWrongSyllableId(null), 500);
    }
  };

  // ── INTERACCIÓN MODO 2 (ESFERAS DE PARES VERDE ESMERALDA) ──
  const handleBubbleTap = (node) => {
    if (matchedPairIds.includes(node.pairId)) return;
    if (node.lang === 'et') {
      speak(node.text, 'et');
    }

    if (!firstSelectedBubble) {
      setFirstSelectedBubble(node);
      return;
    }

    if (firstSelectedBubble.uid === node.uid) {
      setFirstSelectedBubble(null);
      return;
    }

    if (firstSelectedBubble.pairId === node.pairId && firstSelectedBubble.lang !== node.lang) {
      const nextMatched = [...matchedPairIds, node.pairId];
      setMatchedPairIds(nextMatched);
      setFirstSelectedBubble(null);
      setXpEarned(prev => prev + 20);
      setStreak(prev => prev + 1);

      const totalPairs = Math.min(5, gameItems.length);
      if (nextMatched.length >= totalPairs && autoFlow) {
        autoAdvanceTimerRef.current = setTimeout(() => {
          setGameMode('truefalse');
          setCurrentItemIndex(0);
        }, 1200);
      }
    } else {
      setWrongBubblePair([firstSelectedBubble.uid, node.uid]);
      setStreak(0);
      setTimeout(() => {
        setWrongBubblePair([]);
        setFirstSelectedBubble(null);
      }, 550);
    }
  };

  // ── INTERACCIÓN MODO 3 (TARJETA AZUL ✓ / ✕) ──
  const handleTrueFalseAnswer = (userSaysTrue) => {
    if (!tfCardData || tfFeedback) return;
    const isRight = userSaysTrue === tfCardData.isTrueMatch;
    if (isRight) {
      setTfFeedback('correct');
      setXpEarned(prev => prev + 15);
      setStreak(prev => prev + 1);
      speak(tfCardData.shownPhraseEt, 'et');
    } else {
      setTfFeedback('wrong');
      setStreak(0);
      speak(tfCardData.shownEt, 'et');
    }

    if (autoFlow) {
      autoAdvanceTimerRef.current = setTimeout(() => {
        handleAdvanceSequence();
      }, 1350);
    }
  };

  // ── INTERACCIÓN MODO 4 (BURBUJAS DE ORACIÓN Y 6 TIEMPOS) ──
  const handleSelectSentenceBubble = (wordObj) => {
    if (sentenceStatus === 'correct') return;
    const expectedIndex = sentenceSelected.length;
    const expectedWord = (sentenceTargetWords[expectedIndex] || '').toLowerCase();

    if (wordObj.text.toLowerCase() === expectedWord) {
      const nextSel = [...sentenceSelected, wordObj];
      const nextPool = sentencePool.filter(w => w.id !== wordObj.id);
      setSentenceSelected(nextSel);
      setSentencePool(nextPool);
      setWrongWordId(null);
      speak(wordObj.text, 'et');

      if (nextPool.length === 0) {
        const targetEt = sentenceTargetScope === 'frase'
          ? (currentItem.frase_et || currentItem.palabra_et)
          : (currentItem.tiempos?.[sentenceTargetScope]?.et || currentItem.frase_et);
        setSentenceStatus('correct');
        setXpEarned(prev => prev + 25);
        setStreak(prev => prev + 1);
        setTimeout(() => speak(targetEt, 'et'), 250);

        if (autoFlow) {
          autoAdvanceTimerRef.current = setTimeout(() => {
            const scopesOrder = ['frase', 'presente', 'pasado', 'perfecto', 'futuro', 'condicional', 'imperativo'];
            const currentScopeIdx = scopesOrder.indexOf(sentenceTargetScope);
            if (currentScopeIdx >= 0 && currentScopeIdx < 2) {
              setSentenceTargetScope(scopesOrder[currentScopeIdx + 1]);
            } else {
              setSentenceTargetScope('presente');
              handleAdvanceSequence();
            }
          }, 1500);
        }
      }
    } else {
      setWrongWordId(wordObj.id);
      setStreak(0);
      setTimeout(() => setWrongWordId(null), 500);
    }
  };

  const handleStartGameInPage = (game) => {
    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    setSelectedGame(game);
    setGameMode('syllables');
    setSecondsLeft(300);
    setCurrentItemIndex(0);
    setActiveTenseKey('presente');
    setSentenceTargetScope('presente');
    setXpEarned(0);
    setStreak(0);
    setSessionCompleted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCatalog = () => {
    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
    stopSpeech();
    setSelectedGame(null);
    setSessionCompleted(false);
  };

  const renderDropsUnderscoreBar = () => {
    const builtText = syllableSelected.map(s => s.text).join('');
    const totalLength = (currentItem?.palabra_et || '').replace(/\s+/g, '').length;
    const remainingCount = Math.max(0, totalLength - builtText.length);
    const underscores = Array.from({ length: remainingCount }).map(() => '_').join(' ');

    return (
      <div className="w-full max-w-md mx-auto h-14 rounded-full bg-black/25 backdrop-blur-md border-2 border-white/45 px-8 flex items-center justify-center gap-2 shadow-inner">
        <span className="text-xl sm:text-2xl font-black tracking-wider text-white lowercase">
          {builtText}
        </span>
        {remainingCount > 0 && (
          <span className="text-lg sm:text-xl font-mono font-bold text-white/75 tracking-widest">
            {underscores}
          </span>
        )}
      </div>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════════
  // APARTADO 100% PANTALLA COMPLETA DE BORDE A BORDE (SIN BORDES BLANCOS)
  // ═══════════════════════════════════════════════════════════════════════════
  if (selectedGame) {
    const activeTheme = DROPS_THEMES[gameMode] || DROPS_THEMES.syllables;
    const progressPercent = gameItems.length > 0 ? Math.round(((currentItemIndex + 1) / gameItems.length) * 100) : 100;

    return (
      <div
        className={`fixed left-[72px] right-0 bottom-0 top-[68px] z-20 overflow-y-auto bg-[#0B1528] text-white font-sans select-none text-left flex flex-col justify-between transition-colors duration-500`}
      >
        {/* Esferas decorativas animadas de fondo para dar profundidad dinámica */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <motion.div
            animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-white/5 blur-2xl"
          />
          <motion.div
            animate={{ y: [0, 35, 0], x: [0, -20, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-10 -right-24 w-96 h-96 rounded-full bg-black/15 blur-2xl"
          />
        </div>

        {/* Barra de Progreso Superior Continua de Borde a Borde */}
        <div className="w-full h-1.5 bg-black/25 z-20 shrink-0">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4 }}
            className="h-full bg-white shadow-sm"
          />
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            CABECERA INTEGRADA DE BORDE A BORDE (DISEÑO EDITORIAL NÓRDICO)
            ═════════════════════════════════════════════════════════════════ */}
        <div className="bg-black/20 backdrop-blur-md border-b border-white/15 px-5 sm:px-8 py-4 space-y-3.5 z-10 shrink-0">
          
          {/* FILA 1: Volver + Título Temático + Controles de Flujo, Tiempo, Racha y XP */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={handleBackToCatalog}
                className="px-4 py-2 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#002848] border border-white/30 text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <ArrowLeft size={14} />
                <span>Salir a Temáticas</span>
              </button>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/80 font-bold block">
                  SECUENCIA INTERACTIVA • {selectedGame.categoria.toUpperCase()}
                </span>
                <h1 className="text-base sm:text-xl font-black text-white leading-tight">
                  {selectedGame.nombre} <span className="font-normal text-white/85">— {selectedGame.subtitulo}</span>
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setAutoFlow(!autoFlow)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border transition-all flex items-center gap-2 cursor-pointer ${
                  autoFlow
                    ? 'bg-white text-[#002244] border-white shadow-xs'
                    : 'bg-white/10 border-white/25 text-white/80 hover:bg-white/20'
                }`}
              >
                <Zap size={13} className={autoFlow ? 'text-[#0072CE] fill-[#0072CE]' : 'text-white/60'} />
                <span>Flujo Continuo: {autoFlow ? 'ON' : 'OFF'}</span>
              </button>

              <div className="px-3.5 py-1.5 rounded-full bg-white/15 border border-white/30 flex items-center gap-1.5 text-white text-xs font-mono font-extrabold">
                <Clock size={13} className="text-white/90" />
                <span>{formatDropsTimer(secondsLeft)}</span>
              </div>

              <div className="px-3.5 py-1.5 rounded-full bg-white/15 border border-white/30 flex items-center gap-1.5 text-white text-xs font-mono font-extrabold">
                <span className="text-[10px] uppercase tracking-wider text-white/75">Racha</span>
                <span>×{streak}</span>
              </div>

              <div className="px-4 py-1.5 rounded-full bg-white text-[#002848] text-xs font-mono font-black shadow-sm">
                +{xpEarned} XP
              </div>
            </div>
          </div>

          {/* FILA 2: Selector Editorial de los 4 Modos de Juego Integrados (Sin puntos de colores IA) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {[
              { id: 'syllables', num: '01', label: 'Gota de Sílabas', sub: 'Sílabas Flotantes + Dibujo' },
              { id: 'bubbles', num: '02', label: 'Esferas con Dibujos', sub: 'Constelación de Pares' },
              { id: 'truefalse', num: '03', label: 'Tarjeta ✕ or ✓', sub: 'Decisión Deslizable' },
              { id: 'sentence_drops', num: '04', label: 'Frases y 6 Tiempos', sub: 'Constructor Multitiempo' }
            ].map((m) => {
              const active = gameMode === m.id && !sessionCompleted;
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
                    setSessionCompleted(false);
                    setGameMode(m.id);
                  }}
                  className={`px-3.5 py-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                    active
                      ? 'bg-white text-[#002848] border-white shadow-2xs border border-slate-200/70 scale-[1.01]'
                      : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-xl font-mono text-[11px] font-black flex items-center justify-center shrink-0 border ${
                      active
                        ? 'bg-[#002244] text-white border-[#002244]'
                        : 'bg-black/25 text-white border-white/25'
                    }`}
                  >
                    {m.num}
                  </span>
                  <div className="min-w-0">
                    <span className="text-xs font-black block truncate">{m.label}</span>
                    <span className={`text-[10px] block truncate ${active ? 'text-slate-500 font-semibold' : 'text-white/75'}`}>
                      {m.sub}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* FILA 3: Píldoras de Secuencia de Objetos + Botones Escuchar y Saltar */}
          {!sessionCompleted && currentItem && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-white/15">
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {gameItems.map((it, idx) => {
                  const isCurrent = idx === currentItemIndex;
                  return (
                    <button
                      key={it.id || idx}
                      onClick={() => {
                        if (autoAdvanceTimerRef.current) clearTimeout(autoAdvanceTimerRef.current);
                        setCurrentItemIndex(idx);
                      }}
                      className={`pl-1.5 pr-3.5 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                        isCurrent
                          ? 'bg-white text-[#002848] shadow-md scale-105'
                          : 'bg-white/15 text-white hover:bg-white/25 border border-white/20'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                          isCurrent ? activeTheme.badgeBg : 'bg-black/25'
                        }`}
                      >
                        <DropsObjectIllustration item={it} size="xs" animateFloat={false} />
                      </span>
                      <span>{idx + 1}. {it.palabra_et}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => speak(currentItem.palabra_et, 'et')}
                  className="px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/35 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 size={14} />
                  <span>Escuchar Audio</span>
                </button>
                <button
                  onClick={handleAdvanceSequence}
                  className="px-4 py-1.5 rounded-full bg-black/25 hover:bg-black/40 border border-white/25 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>Saltar</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            ESCENARIO INTERACTIVO CENTRAL (PANTALLA COMPLETA)
            ═════════════════════════════════════════════════════════════════ */}
        {sessionCompleted ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 sm:p-14 text-center space-y-6 z-10">
            <div className="w-24 h-24 rounded-full bg-white/15 border-2 border-white/35 mx-auto flex items-center justify-center shadow-xs border border-slate-200/80">
              <Award size={48} className="text-amber-300" />
            </div>
            <div className="space-y-2 max-w-lg mx-auto">
              <span className="text-xs font-mono uppercase tracking-widest text-sky-200 font-bold">
                ¡SESIÓN DE 5 MINUTOS COMPLETADA! • +{xpEarned} XP GANADOS
              </span>
              <h2 className="text-3xl sm:text-4xl font-black">
                ¡Dominaste {selectedGame.nombre}!
              </h2>
              <p className="text-sm text-white/85 leading-relaxed">
                Completaste las gotas de sílabas, la constelación ilustrada de pares, las tarjetas rápidas y las oraciones en los 6 tiempos verbales.
              </p>
            </div>
            <div className="flex justify-center gap-4 pt-2">
              <button
                onClick={() => {
                  setSessionCompleted(false);
                  setSecondsLeft(300);
                  setGameMode('syllables');
                  setCurrentItemIndex(0);
                }}
                className="px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw size={15} />
                <span>Volver a Jugar</span>
              </button>
              <button
                onClick={handleBackToCatalog}
                className="px-7 py-3 rounded-full bg-white text-[#002848] hover:bg-sky-50 text-xs font-extrabold flex items-center gap-2 cursor-pointer shadow-2xs border border-slate-200/70"
              >
                <span>Elegir Otra Temática</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        ) : currentItem ? (
          <div className="flex-1 flex flex-col justify-between px-6 sm:px-12 py-6 z-10 max-w-6xl w-full mx-auto">
            
            {/* ─────────────────────────────────────────────────────────────────
                MODO 1 (FUCSIA): DIBUJO DEL OBJETO + BURBUJAS DE SÍLABAS + TIEMPOS RÁPIDOS
                ───────────────────────────────────────────────────────────────── */}
            {gameMode === 'syllables' && (
              <div className="flex-1 flex flex-col items-center justify-between py-2 space-y-5">
                
                {/* Dibujo Correspondiente del Objeto + Significado + Pronunciación */}
                <div className="text-center space-y-2 max-w-xl mx-auto">
                  <div
                    onClick={() => speak(currentItem.palabra_et, 'et')}
                    className="cursor-pointer inline-block relative group"
                    title="Toca el dibujo para escuchar en estonio"
                  >
                    <DropsObjectIllustration item={currentItem} size="lg" />
                    <span className="mt-1 inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-black/25 border border-white/25 text-[10px] font-mono text-white/90">
                      <Volume2 size={11} />
                      <span>[{currentItem.pronunciacion}]</span>
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                    {currentItem.palabra_es}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/90 font-medium">
                    «{currentItem.frase_et}» — <span className="text-white/75">{currentItem.frase_es}</span>
                  </p>
                </div>

                {/* Burbujas Circulares Flotantes de Sílabas */}
                <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 my-auto py-2 min-h-[115px]">
                  <AnimatePresence>
                    {syllablePool.map((syl, idx) => {
                      const isShaking = wrongSyllableId === syl.id;
                      return (
                        <motion.button
                          key={syl.id}
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{
                            scale: 1,
                            opacity: 1,
                            y: [0, syl.offsetY || -8, 0],
                            x: isShaking ? [-10, 10, -8, 8, 0] : 0
                          }}
                          exit={{ scale: 0.2, y: 60, opacity: 0 }}
                          transition={{
                            y: { duration: 2.5 + (idx * 0.2), repeat: Infinity, ease: 'easeInOut' },
                            x: { duration: 0.35 }
                          }}
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.92 }}
                          onClick={() => handleSelectSyllable(syl)}
                          className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 font-black text-lg sm:text-2xl shadow-xs border border-slate-200/80 flex items-center justify-center cursor-pointer transition-colors ${
                            isShaking
                              ? 'bg-rose-950 border-rose-300 text-white'
                              : 'bg-white/20 hover:bg-white hover:text-[#C51162] border-white/60 text-white backdrop-blur-xs'
                          }`}
                        >
                          {syl.text}
                        </motion.button>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {/* Píldora Inferior con Guiones + Barra Rápida de Tiempos Verbales de esta Palabra */}
                <div className="w-full max-w-2xl mx-auto space-y-4">
                  {renderDropsUnderscoreBar()}

                  {syllableStatus === 'correct' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white text-slate-900 rounded-full px-6 py-3 flex items-center justify-between shadow-xs border border-slate-200/80"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <span className={`w-10 h-10 rounded-full flex items-center justify-center ${activeTheme.badgeBg}`}>
                          <DropsObjectIllustration item={currentItem} size="xs" animateFloat={false} />
                        </span>
                        <div>
                          <span className="text-[10px] font-mono font-bold uppercase text-emerald-600 block">
                            ✓ ¡PALABRA DOMINADA! (+15 XP)
                          </span>
                          <span className="text-sm sm:text-base font-black text-[#002848]">
                            {currentItem.palabra_et} = {currentItem.palabra_es}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={handleAdvanceSequence}
                        className="px-5 py-2.5 rounded-full bg-[#E0115F] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Siguiente Gota</span>
                        <ArrowRight size={14} />
                      </button>
                    </motion.div>
                  ) : (
                    /* Explorador instantáneo de los 6 tiempos verbales de esta palabra mientras armas las sílabas */
                    <div className="bg-black/20 backdrop-blur-xs border border-white/20 rounded-2xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1">
                        {TENSE_CONFIG.map((tense) => (
                          <button
                            key={tense.key}
                            onClick={() => {
                              setActiveTenseKey(tense.key);
                              const sentenceEt = currentItem.tiempos?.[tense.key]?.et;
                              if (sentenceEt) speak(sentenceEt, 'et');
                            }}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                              activeTenseKey === tense.key
                                ? 'bg-white text-[#C51162]'
                                : 'bg-white/10 text-white/80 hover:bg-white/20'
                            }`}
                          >
                            {tense.short}
                          </button>
                        ))}
                      </div>
                      <div
                        onClick={() => {
                          const s = currentItem.tiempos?.[activeTenseKey]?.et;
                          if (s) speak(s, 'et');
                        }}
                        className="text-xs text-white/95 font-medium truncate cursor-pointer flex items-center gap-1.5"
                        title="Toca para escuchar la oración en este tiempo verbal"
                      >
                        <Volume2 size={13} className="shrink-0 text-white/80" />
                        <span>
                          <strong>{currentItem.tiempos?.[activeTenseKey]?.et}</strong> ({currentItem.tiempos?.[activeTenseKey]?.es})
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────────
                MODO 2 (VERDE): CONSTELACIÓN DE ESFERAS CON DIBUJOS
                ───────────────────────────────────────────────────────────────── */}
            {gameMode === 'bubbles' && (
              <div className="flex-1 flex flex-col items-center justify-between py-2 space-y-5">
                <div className="text-center space-y-1">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-white/85 block">
                    CONSTELACIÓN ILUSTRADA • EMPAREJA CADA OBJETO Y SU SIGNIFICADO
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    Conecta cada esfera en estonio con su par en español
                  </h2>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 max-w-4xl mx-auto my-auto py-3">
                  {bubbleNodes.map((node, i) => {
                    const isMatched = matchedPairIds.includes(node.pairId);
                    const isSelected = firstSelectedBubble?.uid === node.uid;
                    const isWrong = wrongBubblePair.includes(node.uid);

                    return (
                      <motion.button
                        key={node.uid}
                        animate={
                          isMatched
                            ? { scale: 0, opacity: 0 }
                            : {
                                scale: isSelected ? 1.08 : 1,
                                opacity: 1,
                                y: [0, i % 2 === 0 ? -7 : 7, 0],
                                x: isWrong ? [-8, 8, -8, 8, 0] : 0
                              }
                        }
                        transition={{
                          y: { duration: 2.8 + (i * 0.15), repeat: Infinity, ease: 'easeInOut' },
                          scale: { duration: 0.25 }
                        }}
                        disabled={isMatched}
                        onClick={() => handleBubbleTap(node)}
                        className={`${node.sizeClass} rounded-full p-2.5 flex flex-col items-center justify-center text-center shadow-xs border border-slate-200/80 border-2 cursor-pointer transition-colors ${
                          isMatched
                            ? 'pointer-events-none'
                            : isWrong
                            ? 'bg-rose-500 border-white text-white'
                            : isSelected
                            ? 'bg-white text-[#15803D] border-white ring-4 ring-white/40'
                            : node.lang === 'et'
                            ? 'bg-white/25 hover:bg-white/35 text-white border-white/60 backdrop-blur-xs'
                            : 'bg-black/25 hover:bg-black/35 text-white border-white/80 backdrop-blur-xs'
                        }`}
                      >
                        <div className={`mb-1 rounded-full p-1 ${isSelected ? 'bg-[#15803D]' : ''}`}>
                          <DropsObjectIllustration item={node.itemRef} size="sm" animateFloat={false} />
                        </div>
                        <span className="text-[11px] sm:text-xs font-black leading-tight line-clamp-2 px-1">
                          {node.text}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="w-full max-w-md mx-auto text-center">
                  {matchedPairIds.length >= Math.min(5, gameItems.length) ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white text-slate-900 rounded-full px-6 py-3 flex items-center justify-between shadow-xs border border-slate-200/80"
                    >
                      <span className="text-xs sm:text-sm font-black text-[#0D8A3E]">
                        ✓ ¡Constelación de objetos completada! (+100 XP)
                      </span>
                      <button
                        onClick={() => {
                          setGameMode('truefalse');
                          setCurrentItemIndex(0);
                        }}
                        className="px-5 py-2 rounded-full bg-[#16A34A] text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <span>Continuar</span>
                        <ArrowRight size={13} />
                      </button>
                    </motion.div>
                  ) : (
                    <span className="text-xs font-mono text-white/95 bg-black/25 px-5 py-2 rounded-full border border-white/20">
                      Objetos emparejados: {matchedPairIds.length} / {Math.min(5, gameItems.length)}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────────
                MODO 3 (AZUL): TARJETA CENTRAL CON DIBUJO DEL OBJETO Y ✕ / ✓
                ───────────────────────────────────────────────────────────────── */}
            {gameMode === 'truefalse' && tfCardData && (
              <div className="flex-1 flex flex-col items-center justify-between py-2 space-y-4">
                
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {TENSE_CONFIG.map((tense) => (
                    <button
                      key={tense.key}
                      onClick={() => setActiveTenseKey(tense.key)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        activeTenseKey === tense.key
                          ? 'bg-white text-[#0055A5] shadow-sm'
                          : 'bg-white/15 text-white/85 hover:bg-white/25'
                      }`}
                    >
                      {tense.short}
                    </button>
                  ))}
                </div>

                <motion.div
                  drag={!tfFeedback ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(e, info) => {
                    if (info.offset.x > 80) handleTrueFalseAnswer(true);
                    else if (info.offset.x < -80) handleTrueFalseAnswer(false);
                  }}
                  whileDrag={{ scale: 1.03, rotate: 2 }}
                  className="w-full max-w-md bg-white/15 backdrop-blur-md border-2 border-white/40 rounded-[36px] p-7 text-center space-y-4 shadow-xs border border-slate-200/80 cursor-grab active:cursor-grabbing"
                >
                  <div onClick={() => speak(tfCardData.shownPhraseEt, 'et')} className="cursor-pointer">
                    <DropsObjectIllustration item={currentItem} size="lg" />
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-3xl font-black text-white">
                      {tfCardData.shownEt}
                    </h2>
                    <p className="text-xs sm:text-sm text-sky-100 font-medium">
                      «{tfCardData.shownPhraseEt}»
                    </p>
                  </div>

                  <div className="border-t border-white/25 pt-3 space-y-1">
                    <p className="text-2xl font-extrabold text-amber-300">
                      {tfCardData.shownEs}
                    </p>
                    <p className="text-xs sm:text-sm text-white/90">
                      «{tfCardData.shownPhraseEs}»
                    </p>
                  </div>
                </motion.div>

                {!tfFeedback ? (
                  <div className="flex items-center justify-center gap-8 pt-1">
                    <button
                      onClick={() => handleTrueFalseAnswer(false)}
                      className="w-16 h-16 rounded-full bg-white/20 hover:bg-rose-500 border-2 border-white/60 text-white flex items-center justify-center shadow-xs border border-slate-200/80 transition-all hover:scale-110 active:scale-95 cursor-pointer"
                      title="Falso (o desliza la tarjeta a la izquierda)"
                    >
                      <X size={28} strokeWidth={2.8} />
                    </button>

                    <span className="font-mono text-xs lowercase tracking-widest text-white/80 font-bold">
                      or
                    </span>

                    <button
                      onClick={() => handleTrueFalseAnswer(true)}
                      className="w-16 h-16 rounded-full bg-white/20 hover:bg-emerald-500 border-2 border-white/60 text-white flex items-center justify-center shadow-xs border border-slate-200/80 transition-all hover:scale-110 active:scale-95 cursor-pointer"
                      title="Verdadero (o desliza la tarjeta a la derecha)"
                    >
                      <Check size={28} strokeWidth={2.8} />
                    </button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md bg-white text-slate-900 rounded-full px-6 py-3 flex items-center justify-between shadow-xs border border-slate-200/80"
                  >
                    <div className="flex items-center gap-3 text-left">
                      <span className={`w-9 h-9 rounded-full flex items-center justify-center ${activeTheme.badgeBg}`}>
                        <DropsObjectIllustration item={currentItem} size="xs" animateFloat={false} />
                      </span>
                      <div>
                        <span className={`text-[10px] font-mono font-bold uppercase block ${tfFeedback === 'correct' ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {tfFeedback === 'correct' ? '✓ ¡RESPUESTA CORRECTA!' : '✕ TRADUCCIÓN REAL:'}
                        </span>
                        <span className="text-xs sm:text-sm font-black text-[#002848]">
                          {tfCardData.shownEt} = {tfCardData.realEs}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={handleAdvanceSequence}
                      className="px-4 py-2 rounded-full bg-[#0072CE] text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <span>Siguiente</span>
                      <ArrowRight size={13} />
                    </button>
                  </motion.div>
                )}
              </div>
            )}

            {/* ─────────────────────────────────────────────────────────────────
                MODO 4 (PÚRPURA): DIBUJO DEL OBJETO + ORACIONES EN 6 TIEMPOS
                ───────────────────────────────────────────────────────────────── */}
            {gameMode === 'sentence_drops' && (
              <div className="flex-1 flex flex-col items-center justify-between py-2 space-y-4">
                
                <div className="w-full flex flex-wrap items-center justify-center gap-1.5">
                  <button
                    onClick={() => setSentenceTargetScope('frase')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      sentenceTargetScope === 'frase'
                        ? 'bg-white text-[#3B0764] shadow-sm'
                        : 'bg-white/15 text-white/85 hover:bg-white/25'
                    }`}
                  >
                    Frase Clave
                  </button>
                  {TENSE_CONFIG.map((tense) => (
                    <button
                      key={tense.key}
                      onClick={() => setSentenceTargetScope(tense.key)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        sentenceTargetScope === tense.key
                          ? 'bg-white text-[#3B0764] shadow-sm'
                          : 'bg-white/15 text-white/85 hover:bg-white/25'
                      }`}
                    >
                      {tense.short}
                    </button>
                  ))}
                </div>

                <div className="text-center space-y-1.5 max-w-xl mx-auto">
                  <DropsObjectIllustration item={currentItem} size="md" />
                  <span className="px-3 py-0.5 rounded-full bg-white/15 text-[10px] font-mono uppercase tracking-widest text-violet-200 inline-block">
                    {sentenceTargetScope === 'frase'
                      ? `FRASE CLAVE • ${currentItem.palabra_et.toUpperCase()}`
                      : `${TENSE_CONFIG.find(t => t.key === sentenceTargetScope)?.label} • ${currentItem.palabra_et.toUpperCase()}`}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white leading-snug">
                    «{sentenceTargetScope === 'frase'
                      ? currentItem.frase_es
                      : currentItem.tiempos?.[sentenceTargetScope]?.es || currentItem.frase_es}»
                  </h2>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3.5 max-w-2xl mx-auto min-h-[100px]">
                  <AnimatePresence>
                    {sentencePool.map((wObj, idx) => {
                      const isShaking = wrongWordId === wObj.id;
                      return (
                        <motion.button
                          key={wObj.id}
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{
                            scale: 1,
                            opacity: 1,
                            y: [0, idx % 2 === 0 ? -6 : 6, 0],
                            x: isShaking ? [-10, 10, -8, 8, 0] : 0
                          }}
                          exit={{ scale: 0.3, y: 40, opacity: 0 }}
                          transition={{
                            y: { duration: 2.7 + (idx * 0.15), repeat: Infinity, ease: 'easeInOut' },
                            x: { duration: 0.35 }
                          }}
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.94 }}
                          onClick={() => handleSelectSentenceBubble(wObj)}
                          className={`px-5 py-3.5 rounded-full border-2 font-extrabold text-sm sm:text-base shadow-xs border border-slate-200/80 cursor-pointer transition-colors ${
                            isShaking
                              ? 'bg-rose-600 border-rose-200 text-white'
                              : 'bg-white/20 hover:bg-white hover:text-[#3B0764] border-white/55 text-white backdrop-blur-xs'
                          }`}
                        >
                          {wObj.text}
                        </motion.button>
                      );
                    })}
                  </AnimatePresence>
                </div>

                <div className="w-full max-w-2xl mx-auto space-y-3">
                  <div className="w-full min-h-[60px] rounded-full bg-black/25 backdrop-blur-md border-2 border-white/40 px-6 py-3 flex items-center justify-center gap-2 flex-wrap shadow-inner">
                    {sentenceSelected.length === 0 ? (
                      <span className="text-xs font-mono text-white/75">
                        Toca cada burbuja en orden para formar la oración en {sentenceTargetScope}...
                      </span>
                    ) : (
                      sentenceSelected.map((wObj) => (
                        <span
                          key={wObj.id}
                          className="px-3.5 py-1 rounded-full bg-white text-[#3B0764] font-extrabold text-sm shadow-xs"
                        >
                          {wObj.text}
                        </span>
                      ))
                    )}
                  </div>

                  {sentenceStatus === 'correct' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white text-slate-900 rounded-full px-6 py-3 flex items-center justify-between shadow-xs border border-slate-200/80"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <span className={`w-9 h-9 rounded-full flex items-center justify-center ${activeTheme.badgeBg}`}>
                          <DropsObjectIllustration item={currentItem} size="xs" animateFloat={false} />
                        </span>
                        <div>
                          <span className="text-[10px] font-mono font-bold uppercase text-emerald-600 block">
                            ✓ ¡ORACIÓN COMPLETADA EN {sentenceTargetScope.toUpperCase()}! (+25 XP)
                          </span>
                          <span className="text-xs sm:text-sm font-black text-[#002848]">
                            {sentenceTargetScope === 'frase'
                              ? currentItem.frase_et
                              : currentItem.tiempos?.[sentenceTargetScope]?.et}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={handleAdvanceSequence}
                        className="px-5 py-2 rounded-full bg-[#6D28D9] text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <span>Siguiente</span>
                        <ArrowRight size={13} />
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            )}

            {/* Pie del Lienzo con Nota Gramatical */}
            {currentItem.nota && (
              <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-white/90">
                <span className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-black/25 border border-white/20 font-mono text-[10px] font-bold uppercase tracking-wider">
                    Nota
                  </span>
                  <span>{currentItem.nota}</span>
                </span>
                <span className="font-mono text-[10px] uppercase shrink-0 ml-4">
                  Gota {currentItemIndex + 1} / {gameItems.length}
                </span>
              </div>
            )}
          </div>
        ) : null}
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // VISTA PRINCIPAL: CATÁLOGO DE TARJETAS TEMÁTICAS CON DIBUJOS DE LOS OBJETOS
  // ═══════════════════════════════════════════════════════════════════════════
  return (
    <div className="w-full font-sans select-none text-left py-4 space-y-6">
      <div className="mb-8 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#E3F5F7] text-[#0072CE] border border-[#CCE7EB] text-xs font-mono font-bold uppercase tracking-wider mb-2">
          <Compass size={13} />
          <span>{t('gamesHeroTag')}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-[#002244] tracking-tight">
          {t('gamesHeroTitle')}
        </h1>
        <p className="text-slate-600 text-sm mt-1 max-w-3xl leading-relaxed">
          {t('gamesHeroDesc')}
        </p>

        {/* Pestañas de Filtros */}
        <div className="flex flex-wrap items-center gap-2 mt-6">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mr-1 flex items-center gap-1">
            <Filter size={12} />
            {t('gamesThematics')}
          </span>
          {filterOptions.map(option => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                onClick={() => setActiveFilter(option.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-none border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#002848] text-white border-[#002848] shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid de Tarjetas Temáticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredGames.map(game => {
          const IconComponent = getIconForCategory(game.categoria);
          const itemCount = Array.isArray(game.items) ? game.items.length : 0;

          return (
            <div
              key={game.id}
              onClick={() => handleStartGameInPage(game)}
              className="bg-white rounded-none border border-slate-200 hover:border-[#0072CE]/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group cursor-pointer"
            >
              <div>
                <div
                  className="w-full h-44 border-b border-slate-200 relative overflow-hidden flex items-center justify-center"
                  style={{
                    background: game.imagen
                      ? '#f1f5f9'
                      : `linear-gradient(135deg, ${game.badgeColor || '#0072CE'} 0%, #002848 100%)`
                  }}
                >
                  {game.imagen ? (
                    <img 
                      src={game.imagen} 
                      alt={game.nombre} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-4 text-center w-full">
                      <div className="flex items-center justify-center gap-2 sm:gap-3 group-hover:scale-105 transition-transform duration-300">
                        {(game.items || []).slice(0, 4).map((it, idx) => (
                          <div
                            key={it.id || idx}
                            className="p-1.5 rounded-2xl bg-white/15 backdrop-blur-xs border border-white/25 shadow-md"
                            title={`${it.palabra_et} (${it.palabra_es})`}
                          >
                            <DropsObjectIllustration item={it} size="sm" animateFloat={false} />
                          </div>
                        ))}
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-white/85 mt-3 font-bold">
                        {itemCount} {t('gamesIllustratedSequence')}
                      </span>
                    </div>
                  )}

                  <span className="absolute top-3 left-3 px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-white/95 text-slate-800 border border-slate-200 shadow-sm">
                    {game.nivel}
                  </span>

                  <div 
                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center text-white shadow-sm border border-white/30"
                    style={{ backgroundColor: game.badgeColor || '#0072CE' }}
                  >
                    <IconComponent size={16} />
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Clock size={12} />
                      {game.tiempo} • {itemCount} {t('gamesIllustratedDrops')}
                    </span>
                    <span className="text-[#0072CE] bg-[#E3F5F7] px-2 py-0.5">
                      {game.xp}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#002244] group-hover:text-[#0072CE] transition-colors">
                      {game.nombre}
                    </h3>
                    <span className="text-xs font-medium text-slate-500 block mt-0.5">
                      {game.subtitulo}
                    </span>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                      {game.descripcion}
                    </p>
                  </div>

                  {itemCount > 0 && (
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {game.items.slice(0, 4).map((it, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 border border-slate-200/80 flex items-center gap-1"
                        >
                          <span className="font-bold text-[#002848]">{it.palabra_et}</span>
                          <span>({it.palabra_es})</span>
                        </span>
                      ))}
                      {itemCount > 4 && (
                        <span className="text-[10px] font-mono text-[#0072CE] px-1.5 py-0.5 font-bold">
                          +{itemCount - 4} {t('gamesMoreItems')}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStartGameInPage(game);
                  }}
                  className="w-full py-2.5 rounded-none bg-[#002848] group-hover:bg-[#0072CE] text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play size={13} fill="currentColor" />
                  <span>{t('gamesPlayBtn')}</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ECOSISTEMA INTERCONECTADO DE PRÁCTICA (TODO CONECTADO) */}
      <div className="bg-[#FAF8F5] rounded-[28px] border border-[#E8E2D7] p-6 sm:p-7 space-y-4 text-left mt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E8E2D7] pb-3">
          <div>
            <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0072CE] block">
              Ecosistema Keeleleek • Todo Conectado
            </span>
            <h4 className="text-base font-black text-[#111111]">
              Aplica tu agilidad de juego en los módulos teóricos y prácticos
            </h4>
          </div>
          <span className="text-xs text-slate-500 font-medium">Navegación nativa integrada</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => navigate('/cuaderno')}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#0072CE] group-hover:bg-[#0072CE] group-hover:text-white flex items-center justify-center transition-colors">
              <BookOpen size={16} />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Cuaderno Töövihik</span>
              <span className="text-[10.5px] text-slate-500">Ejercicios de escritura</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/gramatica')}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Layers size={16} />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">14 Casos Gramaticales</span>
              <span className="text-[10.5px] text-slate-500">Reglas morfológicas</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/vocabulario')}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Volume2 size={16} />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Vocabulario Oficial</span>
              <span className="text-[10.5px] text-slate-500">Tarjetas con pronunciación</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/ruta')}
            className="p-3.5 rounded-2xl bg-white hover:bg-[#F0F7FF] border border-slate-200/90 hover:border-[#0072CE] transition-all flex flex-col items-start gap-2 group cursor-pointer shadow-2xs text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Award size={16} />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#111111] block group-hover:text-[#0072CE]">Hoja de Ruta MCER</span>
              <span className="text-[10.5px] text-slate-500">Plan curricular oficial</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PracticaView;
