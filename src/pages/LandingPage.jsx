import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProgressStore } from '../stores/useProgressStore';
import { useUIStore } from '../stores/useUIStore';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { dictionary } from '../data/dictionary';
import { wordsOfTheDay } from '../data/wordsOfTheDay';
import { landingTranslations } from '../data/landingTranslations';
import { findCombinationsForQuery } from '../data/translatorCombinations';
import {
  Search, Code, Trophy, Clock, ExternalLink, ArrowRight, ArrowUpRight,
  Terminal, ShieldAlert, Menu, X, Laptop, Award, Info, Heart, Volume2,
  VolumeX, Globe, Copy, Check, Sparkles, RefreshCw, Layers, BookOpen,
  Cpu, ArrowLeftRight, Zap, ShieldCheck, CornerDownLeft, Keyboard,
  RotateCcw, ThumbsUp, Share2, HelpCircle, MessageSquare, Lightbulb,
  Mic, MicOff, Star, History, Bookmark, ChevronDown, CheckCircle2,
  FolderHeart, Shield, Cookie, FileText, Lock, Database, UserCheck,
  Trash2, Download, Shuffle, Filter, Code2, Briefcase, Coffee, Camera, Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BalticCompassSwallow,
  BalticStudyPlan,
  BalticProgressChart,
  BalticDictionary,
  BalticCultureTree,
  BalticChatBubbles,
  BalticPronunciation,
  BalticGrammarCode,
  BalticFolkWriting,
  BalticListening,
  BalticTranslator,
  BalticModules,
  BalticReviewRepeat,
  BalticHelpShield,
  BalticAdminSettings
} from '../components/ui/BalticIcons';

// Paths to images in assets
const heroTallinnImg = "/src/assets/images/hero-tallinn.jpeg";
const heroSecondaryImg = "/src/assets/images/hero-secondary.jpeg";
const heroCtaBgImg = "/src/assets/images/hero-cta-bg.jpeg";
const lessonA1BgImg = "/src/assets/images/lesson-a1-bg.jpeg";
const lessonA2BgImg = "/src/assets/images/lesson-a2-bg.jpeg";
const lessonB1BgImg = "/src/assets/images/lesson-b1-bg.jpeg";
const lessonItBgImg = "/src/assets/images/lesson-it-bg.jpeg";
const aboutDigitalImg = "/src/assets/images/about-digital.jpeg";
const aboutBalanceImg = "/src/assets/images/about-balance.jpeg";
const aboutCareerImg = "/src/assets/images/about-career.jpeg";
const testimonialJuanImg = "/src/assets/images/testimonial-juan.jpg";

// Paths for Level Cards backgrounds
const levelIntroBgImg = "/src/assets/images/level-intro-bg.jpeg";
const levelA1BgImg = "/src/assets/images/level-a1-bg.jpeg";
const levelA2BgImg = "/src/assets/images/level-a2-bg.jpeg";
const levelB1BgImg = "/src/assets/images/level-b1-bg.jpeg";
const levelB2BgImg = "/src/assets/images/level-b2-bg.jpeg";
const levelC1BgImg = "/src/assets/images/level-c1-bg.jpeg";
const levelItBgImg = "/src/assets/images/level-it-bg.jpeg";

// Paths for guide badges
const guideBeginnersImg = "/src/assets/images/guide-beginners.png";
const guideDevelopersImg = "/src/assets/images/guide-developers.jpeg";

// Mini SVG Flags for crisp, high-definition rendering on all OS/browsers
const SpainFlag = () => (
  <svg className="w-4 h-3 rounded-[2px] shadow-sm overflow-hidden flex-shrink-0 border border-slate-200/40" viewBox="0 0 750 500">
    <rect width="750" height="500" fill="#AA151B" />
    <rect width="750" height="250" y="125" fill="#F1BF00" />
  </svg>
);

const UKFlag = () => (
  <svg className="w-4 h-3 rounded-[2px] shadow-sm overflow-hidden flex-shrink-0 border border-slate-200/40" viewBox="0 0 60 30">
    <clipPath id="ukClip"><path d="M0,0 v30 h60 v-30 z" /></clipPath>
    <clipPath id="ukDiag"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
    <g clipPath="url(#ukClip)">
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#ukDiag)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </g>
  </svg>
);

const EstoniaFlag = () => (
  <svg className="w-4 h-3 rounded-[2px] shadow-sm overflow-hidden flex-shrink-0 border border-slate-200/40" viewBox="0 0 33 21">
    <rect width="33" height="7" fill="#0072CE" />
    <rect y="7" width="33" height="7" fill="#000000" />
    <rect y="14" width="33" height="7" fill="#FFFFFF" />
  </svg>
);

// Component for rendering images with fallback placeholders
const ImagePlaceholder = ({ src, alt, className, fallbackText, pathInfo, objectPosition = "center" }) => {
  const [hasError, setHasError] = useState(!src);
  return (
    <div className={`relative overflow-hidden bg-slate-50/50 border-2 border-dashed border-slate-200/80 flex items-center justify-center ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
          style={{ objectPosition }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0072CE]/10 to-teal-500/5 flex flex-col items-center justify-center p-6 text-center select-none">
          <Camera size={28} className="text-[#0072CE] mb-1.5" strokeWidth={1.8} />
          <span className="font-mono text-[9px] text-[#0072CE] font-bold uppercase tracking-wider block">Falta Imagen</span>
          <span className="text-[11px] text-slate-500 mt-1 font-sans font-medium">{fallbackText}</span>
          <span className="text-[9px] text-slate-400 mt-2 font-mono italic">Ruta: {pathInfo}</span>
        </div>
      )}
    </div>
  );
};

export const LandingPage = () => {
  const navigate = useNavigate();
  const { user, profile } = useProgressStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState(null); // 'privacy' | 'cookies' | null
  const inputRef = useRef(null);

  // Language state (ES, EN, ET) with persistence
  const [currentLang, setCurrentLang] = useState(() => {
    return localStorage.getItem('keeleleek_landing_lang') || 'es';
  });

  const handleLanguageChange = (lang) => {
    setCurrentLang(lang);
    localStorage.setItem('keeleleek_landing_lang', lang);
  };

  const t = landingTranslations[currentLang] || landingTranslations.es;

  // Curricular levels dynamically mapped from active language
  const levelsData = [
    { level: 'INTRO', name: t.levels.intro.name, desc: t.levels.intro.desc, badge: t.levels.intro.badge, highlight: false, bgImage: levelIntroBgImg },
    { level: 'A1', name: t.levels.a1.name, desc: t.levels.a1.desc, badge: t.levels.a1.badge, highlight: false, bgImage: levelA1BgImg },
    { level: 'A2', name: t.levels.a2.name, desc: t.levels.a2.desc, badge: t.levels.a2.badge, highlight: false, bgImage: levelA2BgImg },
    { level: 'B1', name: t.levels.b1.name, desc: t.levels.b1.desc, badge: t.levels.b1.badge, highlight: false, bgImage: levelB1BgImg },
    { level: 'B2', name: t.levels.b2.name, desc: t.levels.b2.desc, badge: t.levels.b2.badge, highlight: false, bgImage: levelB2BgImg },
    { level: 'C1', name: t.levels.c1.name, desc: t.levels.c1.desc, badge: t.levels.c1.badge, highlight: false, bgImage: levelC1BgImg },
    { level: 'IT', name: t.levels.it.name, desc: t.levels.it.desc, badge: t.levels.it.badge, highlight: true, bgImage: levelItBgImg },
  ];

  const doubleLevels = [...levelsData, ...levelsData];

  // ==========================================
  // TRANSLATOR STUDIO STATE & ARCHITECTURE
  // ==========================================
  const [searchQuery, setSearchQuery] = useState('Hola, ¿dónde puedo encontrar el mejor café?');
  const [translationText, setTranslationText] = useState('Tere, kust ma leian parima kohvi?');
  const [localMorphology, setLocalMorphology] = useState(null);
  const [searchError, setSearchError] = useState('');
  const [srcLang, setSrcLang] = useState('es'); // 'es' | 'et' | 'en' | 'auto'
  const [targetLang, setTargetLang] = useState('et'); // 'et' | 'es' | 'en'
  const [detectedLang, setDetectedLang] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isStarred, setIsStarred] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [activeBottomTab, setActiveBottomTab] = useState(null); // 'history' | 'starred' | 'suggestions' | null
  const [starredSearchQuery, setStarredSearchQuery] = useState('');
  const [activeSuggestionCategory, setActiveSuggestionCategory] = useState('all'); // 'history' | 'starred' | 'suggestions' | null
  const [toastMessage, setToastMessage] = useState('');

  // History and Starred Storage in LocalStorage
  const [translationHistory, setTranslationHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('keeleleek_translator_history');
      return saved ? JSON.parse(saved) : [
        { src: 'Hola, ¿dónde puedo encontrar el mejor café?', trans: 'Tere, kust ma leian parima kohvi?', from: 'es', to: 'et' },
        { src: 'Me gustaría pedir un café solo', trans: 'Ma sooviksin tellida musta kohvi', from: 'es', to: 'et' }
      ];
    } catch {
      return [];
    }
  });

  const [starredPhrases, setStarredPhrases] = useState(() => {
    try {
      const saved = localStorage.getItem('keeleleek_translator_starred');
      return saved ? JSON.parse(saved) : [
        { src: 'Palun üks must kohv', trans: 'Por favor, un café negro', from: 'et', to: 'es' }
      ];
    } catch {
      return [];
    }
  });

  const { speechRate, setSpeechRate } = useUIStore();
  const { speak, stop, isPlaying } = useSpeechSynthesis();

  // Export Starred Phrases Tool
  const exportStarredPhrases = () => {
    if (starredPhrases.length === 0) {
      showToast('No tienes frases guardadas para exportar');
      return;
    }
    const textData = starredPhrases.map((p, i) => `${i + 1}. [${(p.from || 'es').toUpperCase()} → ${(p.to || 'et').toUpperCase()}] ${p.src} = ${p.trans}`).join('\n');
    const blob = new Blob([textData], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `keeleleek-frases-clave-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Frases clave exportadas en archivo de texto');
  };

  // Clear all Starred Phrases
  const clearAllStarred = () => {
    if (starredPhrases.length === 0) return;
    if (window.confirm('¿Deseas eliminar todas tus frases clave guardadas?')) {
      setStarredPhrases([]);
      localStorage.removeItem('keeleleek_translator_starred');
      showToast('Frases clave vaciadas');
    }
  };

  // Smart suggestions database
  const smartSuggestionsList = [
    { id: 1, category: 'it', et: 'Ma töötan tarkvaraarendajana.', es: 'Trabajo como desarrollador de software.', en: 'I work as a software developer.', tag: 'IT / Perfil' },
    { id: 2, category: 'it', et: 'Palun vaata minu koodi ülevaatus (pull request).', es: 'Por favor revisa mi pull request.', en: 'Please review my pull request.', tag: 'Code Review' },
    { id: 3, category: 'it', et: 'API tagastab serveris vea 500.', es: 'La API devuelve error 500 en el servidor.', en: 'The API returns a 500 server error.', tag: 'Backend / API' },
    { id: 4, category: 'it', et: 'Deploy tehti edukalt produktsiooni.', es: 'El despliegue se realizó con éxito a producción.', en: 'Deployment was successful to production.', tag: 'DevOps' },
    { id: 5, category: 'work', et: 'Millal meie järgmine koosolek algab?', es: '¿Cuándo empieza nuestra próxima reunión?', en: 'When does our next meeting start?', tag: 'Reuniones' },
    { id: 6, category: 'work', et: 'Saadan sulle selle dokumendi e-kirjaga.', es: 'Te envío este documento por correo electrónico.', en: 'I will send you this document by email.', tag: 'Email' },
    { id: 7, category: 'work', et: 'Tänan tagasiside eest, parandan selle kohe.', es: 'Gracias por el feedback, lo corrijo de inmediato.', en: 'Thanks for the feedback, I will fix it right away.', tag: 'Feedback' },
    { id: 8, category: 'daily', et: 'Tere tulemast Eestisse! Kuidas läheb?', es: '¡Bienvenido a Estonia! ¿Cómo estás?', en: 'Welcome to Estonia! How are you?', tag: 'Saludos' },
    { id: 9, category: 'daily', et: 'Palun üks must kohv ja värske kaneelisai.', es: 'Por favor, un café negro y un rollo de canela fresco.', en: 'Please, a black coffee and fresh cinnamon bun.', tag: 'Cafetería' },
    { id: 10, category: 'daily', et: 'Kus asub lähim bussipeatus või toidupood?', es: '¿Dónde está la parada de autobús o supermercado más cercano?', en: 'Where is the nearest bus stop or grocery store?', tag: 'Ciudad' },
    { id: 11, category: 'grammar', et: 'Ma elan ilusas Tallinnas.', es: 'Vivo en la hermosa Tallin (Inesiiv -s).', en: 'I live in beautiful Tallinn (Inessive).', tag: 'Inesiiv (-s)' },
    { id: 12, category: 'grammar', et: 'Mul on vaja uut sülearvutit.', es: 'Necesito una nueva laptop (Caso Partitivo).', en: 'I need a new laptop (Partitive).', tag: 'Osastav' },
    { id: 13, category: 'grammar', et: 'Läheme täna uude kontorisse.', es: 'Vamos hoy a la nueva oficina (Caso Ilativo -sse).', en: 'We are going to the new office today (Illative).', tag: 'Illatiiv (-sse)' }
  ];

  // Random suggestion trigger
  const handleRandomSuggestion = () => {
    const pool = activeSuggestionCategory === 'all'
      ? smartSuggestionsList
      : smartSuggestionsList.filter(s => s.category === activeSuggestionCategory);
    const chosen = pool[Math.floor(Math.random() * pool.length)] || smartSuggestionsList[0];
    handleSamplePhraseClick(chosen.et, 'et', currentLang === 'en' ? 'en' : 'es');
    speak(chosen.et, 'et');
    showToast(`Frase sugerida: "${chosen.et}"`);
  };

  // Estonian unique characters
  const estonianSpecialChars = ['õ', 'ä', 'ö', 'ü', 'š', 'ž'];

  const insertSpecialChar = (char) => {
    if (inputRef.current) {
      const start = inputRef.current.selectionStart ?? searchQuery.length;
      const end = inputRef.current.selectionEnd ?? searchQuery.length;
      const newText = searchQuery.substring(0, start) + char + searchQuery.substring(end);
      setSearchQuery(newText);
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
          inputRef.current.setSelectionRange(start + char.length, start + char.length);
        }
      }, 20);
    } else {
      setSearchQuery((prev) => prev + char);
    }
  };

  // Toast feedback helper
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Combinations & Deep Learning Data Memoization
  const deepLearningData = useMemo(() => {
    if (!searchQuery.trim() && !translationText.trim()) return null;
    return findCombinationsForQuery(searchQuery, translationText, srcLang, targetLang);
  }, [searchQuery, translationText, srcLang, targetLang]);

  // Swap language directions
  const handleSwapLanguages = () => {
    const effectiveSrc = srcLang === 'auto' ? (detectedLang || 'et') : srcLang;
    const newSrc = targetLang;
    const newTarget = effectiveSrc === targetLang ? (targetLang === 'et' ? 'es' : 'et') : effectiveSrc;

    setSrcLang(newSrc);
    setTargetLang(newTarget);

    if (translationText) {
      const oldQuery = searchQuery;
      setSearchQuery(translationText);
      setTranslationText(oldQuery);
    }
  };

  // Real-time live translate core function
  const performTranslation = useCallback(async (text, source = srcLang, target = targetLang) => {
    const cleanText = (text || '').trim();
    if (!cleanText) {
      setTranslationText('');
      setLocalMorphology(null);
      setSearchError('');
      setIsTranslating(false);
      return;
    }

    setIsTranslating(true);
    setSearchError('');

    try {
      const slParam = source === 'auto' ? 'auto' : source;
      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${slParam}&tl=${target}&dt=t&dt=bd&dt=rm&q=${encodeURIComponent(cleanText)}`
      );

      if (!res.ok) {
        throw new Error('Error al conectar con el servidor de traducción');
      }

      const data = await res.json();

      if (data && data[0]) {
        const fullTranslation = data[0].map(item => item[0]).filter(Boolean).join('');
        setTranslationText(fullTranslation);

        if (data[2] && source === 'auto') {
          setDetectedLang(data[2]);
        }

        // Add to history if not duplicate
        setTranslationHistory(prev => {
          const filtered = prev.filter(item => item.src.toLowerCase() !== cleanText.toLowerCase());
          const updated = [{ src: cleanText, trans: fullTranslation, from: source, to: target }, ...filtered].slice(0, 10);
          localStorage.setItem('keeleleek_translator_history', JSON.stringify(updated));
          return updated;
        });

        // Deep local linguistic match
        const sanitized = cleanText.toLowerCase().replace(/[^a-zA-Z0-9õäöüÕÄÖÜšžŠŽ]/g, "");
        const localEntry = (source === 'et' || (source === 'auto' && data[2] === 'et'))
          ? dictionary[sanitized]
          : Object.values(dictionary).find(
            entry => entry.translation && entry.translation.toLowerCase().includes(sanitized)
          );

        setLocalMorphology(localEntry || null);
      }
    } catch (err) {
      console.error(err);
      setSearchError(t.translatorHub.connError);
    } finally {
      setIsTranslating(false);
    }
  }, [srcLang, targetLang, t.translatorHub.connError]);

  // Debounced auto-translation as user types (350ms delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim()) {
        performTranslation(searchQuery, srcLang, targetLang);
      } else {
        setTranslationText('');
        setLocalMorphology(null);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [searchQuery, srcLang, targetLang, performTranslation]);

  // Copy Translation handler
  const handleCopyTranslation = () => {
    if (translationText) {
      navigator.clipboard.writeText(translationText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      showToast('¡Texto traducido copiado al portapapeles!');
    }
  };

  // Paste from clipboard handler
  const handlePasteClipboard = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          setSearchQuery(text);
          showToast('Texto pegado del portapapeles');
        }
      }
    } catch (e) {
      console.warn("Clipboard access denied or unavailable", e);
    }
  };

  // Toggle Star Phrase
  const handleToggleStar = () => {
    if (!translationText) return;
    setIsStarred(prev => {
      const next = !prev;
      if (next) {
        setStarredPhrases(current => {
          const updated = [{ src: searchQuery, trans: translationText, from: srcLang, to: targetLang }, ...current];
          localStorage.setItem('keeleleek_translator_starred', JSON.stringify(updated));
          return updated;
        });
        showToast('Frase guardada en tus frases clave');
      } else {
        setStarredPhrases(current => {
          const updated = current.filter(item => item.src !== searchQuery);
          localStorage.setItem('keeleleek_translator_starred', JSON.stringify(updated));
          return updated;
        });
        showToast('Frase removida de tus favoritas');
      }
      return next;
    });
  };

  // Voice Input Speech Recognition
  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("El reconocimiento de voz no está soportado en este navegador.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = srcLang === 'et' ? 'et-EE' : srcLang === 'en' ? 'en-US' : 'es-ES';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => {
      setIsRecording(true);
      showToast('🎙️ Escuchando...');
    };
    recognition.onend = () => setIsRecording(false);
    recognition.onerror = () => {
      setIsRecording(false);
      showToast('No se pudo reconocer la voz.');
    };
    recognition.onresult = (event) => {
      const speechResult = event.results[0][0].transcript;
      setSearchQuery(speechResult);
      showToast(`Reconocido: "${speechResult}"`);
    };
    recognition.start();
  };

  // Share text
  const handleShare = async () => {
    if (!translationText) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Traducción Keeleleek',
          text: `${searchQuery} -> ${translationText}`,
        });
      } catch {
        // Ignored
      }
    } else {
      handleCopyTranslation();
    }
  };

  // Sample phrase click
  const handleSamplePhraseClick = (phraseText, phraseSrcLang = 'et', phraseTargetLang = 'es') => {
    setSrcLang(phraseSrcLang);
    setTargetLang(phraseTargetLang);
    setSearchQuery(phraseText);
  };

  // Save full combination to vocabulary
  const handleSaveToVocabulary = () => {
    if (deepLearningData) {
      showToast(`✅ "${deepLearningData.baseWordEt || searchQuery}" añadida a tus combinaciones de estudio!`);
    } else {
      showToast(`✅ Frase añadida a tus combinaciones de estudio!`);
    }
  };

  // Scroll handler
  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Modern Language Switcher Component with HD SVG Flags
  const LanguageSwitcher = ({ isMobile = false }) => {
    const languages = [
      { code: 'es', label: 'ES', flag: <SpainFlag />, name: 'Español' },
      { code: 'en', label: 'EN', flag: <UKFlag />, name: 'English' },
      { code: 'et', label: 'ET', flag: <EstoniaFlag />, name: 'Eesti' },
    ];

    return (
      <div className={`inline-flex items-center p-0.5 bg-slate-100/90 backdrop-blur-md rounded-full border border-slate-200/90 shadow-inner select-none gap-0.5 ${isMobile ? 'w-full justify-between' : ''}`}>
        {languages.map((lang) => {
          const isActive = currentLang === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => handleLanguageChange(lang.code)}
              className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold transition-all duration-200 flex items-center gap-1.5 ${isActive
                  ? 'text-white bg-[#0072CE] shadow-sm font-black'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                } ${isMobile ? 'flex-1 justify-center' : ''}`}
              title={lang.name}
            >
              {lang.flag}
              <span className="tracking-wider uppercase text-[9.5px]">{lang.label}</span>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans antialiased selection:bg-[#0072CE]/20 selection:text-[#0072CE]">

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-slate-900/95 text-white text-xs font-semibold rounded-full shadow-lg border border-slate-700 flex items-center gap-2 backdrop-blur-md"
          >
            <CheckCircle2 size={14} className="text-cyan-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Header / Navbar (Work in Estonia Style) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100/80 py-2">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-2 lg:gap-4 xl:gap-6">

          {/* Logo Brand */}
          <div className="flex items-center flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 group">
              <img src="/images/logo.png" alt="Keeleleek Logo" className="h-8 w-auto object-contain group-hover:scale-105 transition-transform" />
              <div className="flex flex-col">
                <span className="font-sans text-base lg:text-[17px] font-black tracking-wider text-[#002244] uppercase leading-none">
                  Keeleleek
                </span>
                <span className="font-mono text-[8px] text-[#0072CE] font-bold tracking-widest uppercase mt-0.5 whitespace-nowrap">
                  {t.nav.tagline}
                </span>
              </div>
            </Link>
          </div>

          {/* Menú de Navegación Central */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-3 2xl:space-x-5 text-[11.5px] xl:text-[12.5px] font-semibold text-slate-700 tracking-normal whitespace-nowrap">
            <button onClick={() => scrollToSection('inicio')} className="px-2 xl:px-2.5 py-1 rounded-full hover:text-[#0072CE] hover:bg-slate-50 transition-all">{t.nav.everydayLife}</button>
            <button onClick={() => scrollToSection('caracteristicas')} className="px-2 xl:px-2.5 py-1 rounded-full hover:text-[#0072CE] hover:bg-slate-50 transition-all">{t.nav.features}</button>
            <button onClick={() => scrollToSection('como-funciona')} className="px-2 xl:px-2.5 py-1 rounded-full hover:text-[#0072CE] hover:bg-slate-50 transition-all">{t.nav.howItWorks}</button>
            <button onClick={() => scrollToSection('traductor-global')} className="px-2 xl:px-2.5 py-1 rounded-full hover:text-[#0072CE] hover:bg-slate-50 transition-all">{t.nav.translator || 'traductor'}</button>
            <Link to="/blog" className="px-2 xl:px-2.5 py-1 rounded-full hover:text-[#0072CE] hover:bg-slate-50 transition-all">{t.nav.blogResources}</Link>
          </nav>

          {/* Selector de Idioma Work in Estonia + CTAs */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3.5 text-xs font-bold flex-shrink-0 whitespace-nowrap">
            <LanguageSwitcher />

            {user ? (
              <div className="flex items-center gap-2.5">
                <span className="text-slate-500 text-[10px] font-mono hidden 2xl:inline">
                  {t.nav.user}: <strong className="text-slate-800 font-extrabold">{profile?.nombre_usuario || user.email}</strong>
                </span>
                <Link
                  to="/dashboard"
                  className="py-1.5 px-3.5 xl:px-4 border-2 border-black bg-white text-black hover:bg-black hover:text-white rounded-full transition-all font-bold tracking-wide text-xs whitespace-nowrap"
                >
                  {t.nav.dashboard}
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 xl:gap-2.5">
                <Link
                  to="/login"
                  className="text-slate-700 hover:text-[#0072CE] transition-all px-2 py-1 font-semibold whitespace-nowrap text-xs"
                >
                  {t.nav.login}
                </Link>
                <Link
                  to="/register"
                  className="py-1.5 px-3 xl:px-4 border-2 border-black bg-white text-black hover:bg-black hover:text-white rounded-full transition-all font-bold tracking-wide text-xs whitespace-nowrap hover:scale-105 active:scale-95"
                >
                  {t.nav.signup}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile / Tablet Menu Trigger & Mini Lang */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-slate-800 hover:text-black rounded-lg"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white p-5 space-y-4 text-xs font-bold text-slate-800 border-t border-slate-100 animate-fadeIn">
            <div className="flex flex-col space-y-3.5 lowercase">
              <button onClick={() => { scrollToSection('inicio'); setMobileMenuOpen(false); }} className="text-left hover:text-[#0072CE] py-1">{t.nav.everydayLife}</button>
              <button onClick={() => { scrollToSection('caracteristicas'); setMobileMenuOpen(false); }} className="text-left hover:text-[#0072CE] py-1">{t.nav.features}</button>
              <button onClick={() => { scrollToSection('como-funciona'); setMobileMenuOpen(false); }} className="text-left hover:text-[#0072CE] py-1">{t.nav.howItWorks}</button>
              <button onClick={() => { scrollToSection('traductor-global'); setMobileMenuOpen(false); }} className="text-left hover:text-[#0072CE] py-1">{t.nav.translator || 'traductor'}</button>
              <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="text-left hover:text-[#0072CE] py-1">{t.nav.blogResources}</Link>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              {user ? (
                <>
                  <div className="text-slate-500 text-[10px] text-center font-mono">
                    {t.nav.user}: <strong className="text-slate-800">{profile?.nombre_usuario || user.email}</strong>
                  </div>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 border-2 border-black bg-white text-black hover:bg-black hover:text-white rounded-full font-bold uppercase tracking-wider text-xs transition-all"
                  >
                    {t.nav.dashboard}
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2 text-slate-800 font-bold"
                  >
                    {t.nav.login}
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 border-2 border-black bg-white text-black hover:bg-black hover:text-white rounded-full font-bold uppercase tracking-wider text-xs transition-all"
                  >
                    {t.nav.signup}
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* 2. Hero Section */}
      <section id="inicio" className="py-8 md:py-14 relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            {/* Tallinn Landscape Image Area */}
            <div className="lg:col-span-8 relative min-h-[340px] md:min-h-[480px]">
              <ImagePlaceholder
                src={heroTallinnImg}
                alt="Tallinn Old Town View"
                fallbackText="Vista panorámica de Tallin o Estonia"
                pathInfo="src/assets/images/hero-tallinn.jpg"
                className="w-full h-full rounded-tl-[60px] rounded-br-[60px] md:rounded-tl-[100px] md:rounded-br-[100px] shadow-sm"
              />
            </div>

            {/* Blue CTA Container */}
            <div className="lg:col-span-4 flex flex-col gap-6 justify-between">

              <ImagePlaceholder
                src={heroSecondaryImg}
                alt="Complementary Estonia view"
                fallbackText="Imagen secundaria"
                pathInfo="src/assets/images/hero-secondary.jpeg"
                className="hidden lg:flex h-[25%] rounded-[60px] shadow-sm"
              />

              <div className="bg-slate-900 text-white p-7 sm:p-8 rounded-[40px] md:rounded-[60px] flex flex-col justify-between flex-1 relative overflow-hidden shadow-lg">
                <div
                  className="absolute inset-0 bg-cover bg-center z-0 opacity-65 hover:opacity-75 transition-opacity duration-300"
                  style={{ backgroundImage: `url(${heroCtaBgImg})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10 z-0" />

                <div className="relative z-10 flex flex-col justify-between h-full flex-1">
                  <div className="space-y-4">
                    <h1 className="text-2xl md:text-3xl font-extrabold leading-tight tracking-tight drop-shadow-md font-display">
                      {t.hero.title}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans drop-shadow-sm">
                      {t.hero.subtitle}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/20 mt-6 flex justify-between items-center">
                    {user ? (
                      <Link
                        to="/dashboard"
                        className="text-xs font-mono font-bold hover:underline flex items-center gap-1.5 uppercase drop-shadow-sm"
                      >
                        <span>{t.hero.readMore}</span>
                      </Link>
                    ) : (
                      <Link
                        to="/register"
                        className="text-xs font-mono font-bold hover:underline flex items-center gap-1.5 uppercase drop-shadow-sm"
                      >
                        <span>{t.hero.getStarted}</span>
                      </Link>
                    )}

                    <div
                      className="w-10 h-10 rounded-full text-white hover:scale-105 transition-all flex items-center justify-center shadow-md select-none"
                      style={{ background: 'linear-gradient(to bottom, #0072CE 33.3%, #000000 33.3%, #000000 66.6%, #ffffff 66.6%)' }}
                    >
                      <ArrowRight size={16} strokeWidth={3} />
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. "About Keeleleek" Section */}
      <section className="py-16 md:py-24 bg-[#E3F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-black tracking-tight font-display lowercase">
              {t.about.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="flex flex-col space-y-5">
              <ImagePlaceholder
                src={aboutDigitalImg}
                alt="Digital Estonia learning"
                fallbackText="Entorno de programación o aprendizaje digital"
                pathInfo="src/assets/images/about-digital.jpg"
                className="w-full h-52 rounded-[40px] md:rounded-[50px] shadow-sm"
              />
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-black tracking-tight lowercase">{t.about.card1Title}</h4>
                <p className="text-slate-650 text-xs leading-relaxed font-sans">
                  {t.about.card1Desc}
                </p>
              </div>
            </div>

            <div className="flex flex-col space-y-5">
              <ImagePlaceholder
                src={aboutBalanceImg}
                alt="Work life balance in Estonia"
                fallbackText="Gente disfrutando del ocio y naturaleza en Estonia"
                pathInfo="src/assets/images/about-balance.jpg"
                className="w-full h-52 rounded-[40px] md:rounded-[50px] shadow-sm"
              />
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-black tracking-tight lowercase">{t.about.card2Title}</h4>
                <p className="text-slate-655 text-xs leading-relaxed font-sans">
                  {t.about.card2Desc}
                </p>
              </div>
            </div>

            <div className="flex flex-col space-y-5">
              <ImagePlaceholder
                src={aboutCareerImg}
                alt="Career boost IT"
                fallbackText="Oficina de desarrollo tecnológico o equipo de trabajo"
                pathInfo="src/assets/images/about-career.jpg"
                className="w-full h-52 rounded-[40px] md:rounded-[50px] shadow-sm"
              />
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-black tracking-tight lowercase">{t.about.card3Title}</h4>
                <p className="text-slate-655 text-xs leading-relaxed font-sans">
                  {t.about.card3Desc}
                </p>
              </div>
            </div>

          </div>

          <div className="flex justify-end mt-12">
            <button
              onClick={() => scrollToSection('caracteristicas')}
              className="w-12 h-12 rounded-full text-white flex items-center justify-center shadow hover:scale-105 transition-all duration-200"
              style={{ background: 'linear-gradient(to bottom, #0072CE 33.3%, #000000 33.3%, #000000 66.6%, #ffffff 66.6%)' }}
            >
              <ArrowRight size={20} strokeWidth={3} />
            </button>
          </div>

        </div>
      </section>

      {/* 4. "Lecciones Destacadas" Horizontal Cards Section */}
      <section id="caracteristicas" className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl md:text-4xl font-light text-black tracking-tight lowercase">
              {t.featured.title}
            </h2>
            {user ? (
              <Link
                to="/dashboard"
                className="py-2 px-6 bg-[#D5EBF0] hover:bg-[#C2DFE5] text-slate-800 font-bold rounded-full text-xs transition-colors"
              >
                {t.featured.viewAll}
              </Link>
            ) : (
              <Link
                to="/register"
                className="py-2 px-6 bg-[#D5EBF0] hover:bg-[#C2DFE5] text-slate-800 font-bold rounded-full text-xs transition-colors"
              >
                {t.featured.getStarted}
              </Link>
            )}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">

            {/* Card 1 */}
            <div className="bg-slate-900 border-2 border-[#0072CE]/20 rounded-[32px] p-6 shadow-sm flex flex-col justify-between items-center text-center space-y-4 hover:border-[#0072CE]/60 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover z-0 opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                style={{
                  backgroundImage: `url(${lessonA1BgImg})`,
                  backgroundPosition: 'center 80%'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10 z-0" />

              <div className="relative z-10 w-full h-full flex flex-col justify-between items-center space-y-4 flex-1">
                <span className="text-[9px] text-[#0072CE] font-bold tracking-widest px-2.5 py-0.5 bg-white rounded-full block font-mono">{t.featured.badgeIntro}</span>
                <div className="space-y-1.5 text-white">
                  <h4 className="text-sm font-bold leading-tight drop-shadow-md">{t.featured.card1Title}</h4>
                  <p className="text-[10px] text-slate-350 font-mono drop-shadow-sm">{t.featured.card1Meta}</p>
                </div>
                {user ? (
                  <Link to="/leccion/L001" className="py-1.5 px-5 bg-[#0072CE] hover:bg-[#006BBF] text-white font-mono font-bold text-[10px] rounded-full uppercase tracking-wider transition-all">
                    {t.featured.startBtn}
                  </Link>
                ) : (
                  <Link to="/register" className="py-1.5 px-5 bg-[#0072CE] hover:bg-[#006BBF] text-white font-mono font-bold text-[10px] rounded-full uppercase tracking-wider transition-all">
                    {t.featured.startBtn}
                  </Link>
                )}
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-900 border-2 border-[#0072CE]/20 rounded-[32px] p-6 shadow-sm flex flex-col justify-between items-center text-center space-y-4 hover:border-[#0072CE]/60 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center z-0 opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                style={{ backgroundImage: `url(${lessonA2BgImg})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10 z-0" />

              <div className="relative z-10 w-full h-full flex flex-col justify-between items-center space-y-4 flex-1">
                <span className="text-[9px] text-[#0072CE] font-bold tracking-widest px-2.5 py-0.5 bg-white rounded-full block font-mono">{t.featured.badgeCases}</span>
                <div className="space-y-1.5 text-white">
                  <h4 className="text-sm font-bold leading-tight drop-shadow-md">{t.featured.card2Title}</h4>
                  <p className="text-[10px] text-slate-350 font-mono drop-shadow-sm">{t.featured.card2Meta}</p>
                </div>
                {user ? (
                  <Link to="/leccion/L017" className="py-1.5 px-5 bg-[#0072CE] hover:bg-[#006BBF] text-white font-mono font-bold text-[10px] rounded-full uppercase tracking-wider transition-all">
                    {t.featured.startBtn}
                  </Link>
                ) : (
                  <Link to="/register" className="py-1.5 px-5 bg-[#0072CE] hover:bg-[#006BBF] text-white font-mono font-bold text-[10px] rounded-full uppercase tracking-wider transition-all">
                    {t.featured.startBtn}
                  </Link>
                )}
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-900 border-2 border-[#0072CE]/20 rounded-[32px] p-6 shadow-sm flex flex-col justify-between items-center text-center space-y-4 hover:border-[#0072CE]/60 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover z-0 opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                style={{
                  backgroundImage: `url(${lessonB1BgImg})`,
                  backgroundPosition: 'center 10%'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10 z-0" />

              <div className="relative z-10 w-full h-full flex flex-col justify-between items-center space-y-4 flex-1">
                <span className="text-[9px] text-[#0072CE] font-bold tracking-widest px-2.5 py-0.5 bg-white rounded-full block font-mono">{t.featured.badgeAdvanced}</span>
                <div className="space-y-1.5 text-white">
                  <h4 className="text-sm font-bold leading-tight drop-shadow-md">{t.featured.card3Title}</h4>
                  <p className="text-[10px] text-slate-350 font-mono drop-shadow-sm">{t.featured.card3Meta}</p>
                </div>
                {user ? (
                  <Link to="/leccion/L071" className="py-1.5 px-5 bg-[#0072CE] hover:bg-[#006BBF] text-white font-mono font-bold text-[10px] rounded-full uppercase tracking-wider transition-all">
                    {t.featured.startBtn}
                  </Link>
                ) : (
                  <Link to="/register" className="py-1.5 px-5 bg-[#0072CE] hover:bg-[#006BBF] text-white font-mono font-bold text-[10px] rounded-full uppercase tracking-wider transition-all">
                    {t.featured.startBtn}
                  </Link>
                )}
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-900 border-2 border-[#0072CE]/20 rounded-[32px] p-6 shadow-sm flex flex-col justify-between items-center text-center space-y-4 hover:border-[#0072CE]/60 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center z-0 opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                style={{ backgroundImage: `url(${lessonItBgImg})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10 z-0" />

              <div className="relative z-10 w-full h-full flex flex-col justify-between items-center space-y-4 flex-1">
                <span className="text-[9px] text-[#0072CE] font-bold tracking-widest px-2.5 py-0.5 bg-white rounded-full block font-mono">{t.featured.badgeIT}</span>
                <div className="space-y-1.5 text-white">
                  <h4 className="text-sm font-bold leading-tight drop-shadow-md">{t.featured.card4Title}</h4>
                  <p className="text-[10px] text-slate-350 font-mono drop-shadow-sm">{t.featured.card4Meta}</p>
                </div>
                {user ? (
                  <Link to="/leccion/L101" className="py-1.5 px-5 bg-[#0072CE] hover:bg-[#006BBF] text-white font-mono font-bold text-[10px] rounded-full uppercase tracking-wider transition-all">
                    {t.featured.startBtn}
                  </Link>
                ) : (
                  <Link to="/register" className="py-1.5 px-5 bg-[#0072CE] hover:bg-[#006BBF] text-white font-mono font-bold text-[10px] rounded-full uppercase tracking-wider transition-all">
                    {t.featured.startBtn}
                  </Link>
                )}
              </div>
            </div>

          </div>

          <div className="flex justify-end mt-10">
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="w-12 h-12 rounded-full text-white flex items-center justify-center shadow hover:scale-105 transition-all duration-200"
              style={{ background: 'linear-gradient(to bottom, #0072CE 33.3%, #000000 33.3%, #000000 66.6%, #ffffff 66.6%)' }}
            >
              <ArrowRight size={20} strokeWidth={3} />
            </button>
          </div>

        </div>
      </section>

      {/* 5. "Nuestros Niveles y Especialidades" Section */}
      <section className="py-16 md:py-24 bg-[#E3F5F7] overflow-hidden select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-light text-black tracking-tight lowercase">
              {t.levels.title}
            </h2>
          </div>
        </div>

        <div className="relative w-full overflow-hidden py-4">
          <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-[#E3F5F7] via-[#E3F5F7]/70 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-[#E3F5F7] via-[#E3F5F7]/70 to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee flex gap-6">
            {doubleLevels.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-64 h-48 p-5 rounded-[32px] flex flex-col items-center justify-between shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden group bg-slate-900 text-white border-2 border-[#0072CE]/20 hover:border-[#0072CE]/60"
              >
                {item.bgImage && (
                  <div
                    className="absolute inset-0 bg-cover bg-center z-0 opacity-80 group-hover:opacity-95 transition-opacity duration-300 pointer-events-none"
                    style={{ backgroundImage: `url(${item.bgImage})` }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15 z-0 pointer-events-none" />

                <div className="relative z-10 w-full h-full flex flex-col items-center justify-between pointer-events-none text-center">
                  <span className="font-sans text-4xl font-black text-white tracking-tight drop-shadow-md">
                    {item.level}
                  </span>
                  <div className="text-center space-y-1">
                    <span className="font-mono text-[10px] font-bold text-white uppercase tracking-widest block drop-shadow-sm">
                      {item.name}
                    </span>
                    <span className="text-[9px] font-mono text-slate-200 block drop-shadow-xs">
                      {item.desc}
                    </span>
                  </div>
                  <div className="py-1 px-4 bg-black/60 backdrop-blur-md text-white font-bold text-[10px] rounded-full border border-white/15 shadow-inner">
                    {item.badge}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. "Cómo funciona" Section */}
      <section id="como-funciona" className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light text-black tracking-tight lowercase">
              {t.howItWorks.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="space-y-4">
              <span className="font-mono text-3xl font-light text-[#0072CE]">01</span>
              <h4 className="text-base font-bold text-slate-900 uppercase font-mono">{t.howItWorks.step1Title}</h4>
              <p className="text-slate-600 text-xs leading-relaxed font-sans">
                {t.howItWorks.step1Desc}
              </p>
            </div>

            <div className="space-y-4">
              <span className="font-mono text-3xl font-light text-[#0072CE]">02</span>
              <h4 className="text-base font-bold text-slate-900 uppercase font-mono">{t.howItWorks.step2Title}</h4>
              <p className="text-slate-600 text-xs leading-relaxed font-sans">
                {t.howItWorks.step2Desc}
              </p>
            </div>

            <div className="space-y-4">
              <span className="font-mono text-3xl font-light text-[#0072CE]">03</span>
              <h4 className="text-base font-bold text-slate-900 uppercase font-mono">{t.howItWorks.step3Title}</h4>
              <p className="text-slate-600 text-xs leading-relaxed font-sans">
                {t.howItWorks.step3Desc}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 7. ESTUDIO TRADUCTOR GLOBAL REDISEÑADO CON APRENDIZAJE PROFUNDO (UI SCREENSHOT 1 & 2) */}
      <section id="traductor-global" className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-[#E3F5F7] via-slate-100 to-[#E3F5F7]">

        {/* Background Ambient Landscape Glow with blur */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35 mix-blend-multiply pointer-events-none filter blur-[2px]"
          style={{ backgroundImage: `url(${heroTallinnImg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#E3F5F7]/90 via-white/80 to-[#E3F5F7]/95 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">

          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl md:text-5xl font-light text-black tracking-tight lowercase font-display">
              {t.translatorHub.mainTitle}
            </h2>
            <p className="text-slate-600 text-xs md:text-sm font-sans leading-relaxed">
              {t.translatorHub.mainSubtitle}
            </p>
          </div>

          {/* MAIN FLOATING DUAL TRANSLATION CARDS CONTAINER */}
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-4 md:gap-3">

            {/* LEFT CARD: INPUT BOX */}
            <div className="w-full md:w-[48.5%] bg-white/95 backdrop-blur-md rounded-[28px] md:rounded-[32px] p-6 shadow-lg border border-slate-200/80 flex flex-col justify-between min-h-[260px] md:min-h-[290px] transition-all hover:shadow-xl relative group">

              {/* Language Selector Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="relative inline-block text-left">
                  <select
                    value={srcLang}
                    onChange={(e) => setSrcLang(e.target.value)}
                    className="appearance-none bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm py-1.5 pl-3 pr-8 rounded-full border border-slate-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0072CE]/30 transition-all font-sans"
                  >
                    <option value="es">Español</option>
                    <option value="et">Estonia (Eesti)</option>
                    <option value="en">Inglés</option>
                    <option value="auto">Detectar idioma {detectedLang ? `(${detectedLang.toUpperCase()})` : ''}</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setTranslationText('');
                      setLocalMorphology(null);
                    }}
                    className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-all"
                    title="Borrar texto"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Text Input Area */}
              <div className="my-2 flex-1">
                <textarea
                  ref={inputRef}
                  rows={4}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    srcLang === 'et'
                      ? 'Kirjuta siia mis tahes tekst...'
                      : srcLang === 'en'
                        ? 'Type any text here...'
                        : 'Escribe cualquier texto aquí...'
                  }
                  className="w-full h-full bg-transparent border-0 p-0 text-slate-900 placeholder-slate-400 focus:outline-none text-base md:text-xl font-medium resize-none leading-relaxed"
                />
              </div>

              {/* PESTAÑA / BOTÓN DESPLEGABLE PARA CARACTERES ESPECIALES ESTONIOS */}
              <div className="pt-2 pb-1 border-t border-slate-100/90">
                <button
                  type="button"
                  onClick={() => setShowKeyboard(!showKeyboard)}
                  className={`w-full py-1.5 px-3 rounded-xl border text-xs font-mono font-bold transition-all flex items-center justify-between group ${showKeyboard
                      ? 'bg-blue-50/80 border-blue-200 text-[#0072CE]'
                      : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200/80 text-slate-700'
                    }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs">🇪🇪</span>
                    <span className="text-[11px] sm:text-xs font-semibold">Letras especiales de texto</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-sans font-medium text-slate-500 group-hover:text-[#0072CE]">
                    <span>{showKeyboard ? 'Ocultar' : 'Mostrar'}</span>
                    <ChevronDown size={13} className={`transition-transform duration-200 ${showKeyboard ? 'rotate-180 text-[#0072CE]' : ''}`} />
                  </div>
                </button>

                <AnimatePresence>
                  {showKeyboard && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pt-2"
                    >
                      <div className="flex flex-wrap items-center gap-1.5 p-2 bg-slate-50/90 rounded-xl border border-slate-200/60">
                        {['õ', 'ä', 'ö', 'ü', 'š', 'ž'].map((char) => (
                          <button
                            key={char}
                            type="button"
                            onClick={() => insertSpecialChar(char)}
                            className="w-8 h-8 bg-white hover:bg-[#0072CE] hover:text-white text-slate-800 font-mono font-bold text-sm rounded-xl border border-slate-200 shadow-2xs hover:scale-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
                            title={`Insertar letra ${char}`}
                          >
                            {char}
                          </button>
                        ))}
                        <div className="h-5 w-px bg-slate-200 mx-0.5" />
                        {['Õ', 'Ä', 'Ö', 'Ü', 'Š', 'Ž'].map((char) => (
                          <button
                            key={char}
                            type="button"
                            onClick={() => insertSpecialChar(char)}
                            className="w-8 h-8 bg-white hover:bg-[#0072CE] hover:text-white text-slate-800 font-mono font-bold text-xs rounded-xl border border-slate-200 shadow-2xs hover:scale-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
                            title={`Insertar mayúscula ${char}`}
                          >
                            {char}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Left Card Bottom Action Toolbar (Voice + Audio + Length) */}
              <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-slate-500">
                <div className="flex items-center gap-2">
                  {/* Microphone Voice Recognition */}
                  <button
                    type="button"
                    onClick={handleVoiceInput}
                    className={`p-2.5 rounded-full transition-all ${isRecording
                        ? 'bg-rose-500 text-white animate-pulse shadow-md'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-[#0072CE]'
                      }`}
                    title="Dictado por voz"
                  >
                    {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
                  </button>

                  {/* Speaker to listen to source */}
                  <button
                    type="button"
                    disabled={!searchQuery.trim()}
                    onClick={() => speak(searchQuery, sourceLang)}
                    className="p-2.5 rounded-full text-slate-600 hover:bg-slate-100 hover:text-[#0072CE] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Escuchar texto de entrada"
                  >
                    <Volume2 size={18} />
                  </button>

                  {/* Paste button */}
                  <button
                    type="button"
                    onClick={handlePasteClipboard}
                    className="px-2.5 py-1 rounded-full hover:bg-slate-100 text-slate-600 text-[11px] font-medium transition-all flex items-center gap-1 font-sans"
                    title="Pegar del portapapeles"
                  >
                    <Copy size={13} />
                    <span>Pegar</span>
                  </button>
                </div>

                <span className="text-[11px] font-mono text-slate-400">
                  {searchQuery.length} / 5000
                </span>
              </div>

            </div>

            {/* CENTRAL FLOATING SWAP BUTTON ⇄ */}
            <div className="z-20 my-[-10px] md:my-0 flex-shrink-0">
              <button
                type="button"
                onClick={handleSwapLanguages}
                className="w-11 h-11 md:w-12 md:h-12 bg-white text-[#0072CE] hover:bg-[#0072CE] hover:text-white rounded-full shadow-lg border border-slate-200/90 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group"
                title="Intercambiar idiomas de entrada y salida"
              >
                <ArrowLeftRight size={18} strokeWidth={2.5} className="group-hover:rotate-180 transition-transform duration-300" />
              </button>
            </div>

            {/* RIGHT CARD: OUTPUT TRANSLATION BOX */}
            <div className="w-full md:w-[48.5%] bg-white/95 backdrop-blur-md rounded-[28px] md:rounded-[32px] p-6 shadow-lg border border-slate-200/80 flex flex-col justify-between min-h-[260px] md:min-h-[290px] transition-all hover:shadow-xl relative group">

              {/* Target Language Selector Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="relative inline-block text-left">
                  <select
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    className="appearance-none bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm py-1.5 pl-3 pr-8 rounded-full border border-slate-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0072CE]/30 transition-all font-sans"
                  >
                    <option value="et">Estonia (Eesti)</option>
                    <option value="es">Español</option>
                    <option value="en">Inglés</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>

                {isTranslating && (
                  <div className="flex items-center gap-1.5 text-[#0072CE]">
                    <RefreshCw size={13} className="animate-spin" />
                    <span className="text-[10.5px] font-mono">Traduciendo...</span>
                  </div>
                )}
              </div>

              {/* Output Display Area */}
              <div className="my-3 flex-1">
                {translationText ? (
                  <div className="text-slate-900 text-base md:text-xl font-medium leading-relaxed select-text font-sans">
                    {translationText}
                  </div>
                ) : (
                  <div className="text-slate-400 text-base md:text-xl font-normal italic select-none font-sans">
                    {isTranslating ? 'Traduciendo en tiempo real...' : 'La traducción aparecerá aquí...'}
                  </div>
                )}
              </div>

              {/* Right Card Bottom Action Toolbar (Speaker + Star + Copy + Share) */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-slate-600">
                <div className="flex items-center gap-2">
                  {/* Speaker Pronunciation with Rate Toggle */}
                  <button
                    type="button"
                    disabled={!translationText.trim()}
                    onClick={() => {
                      if (isPlaying) {
                        stop();
                      } else {
                        speak(translationText, targetLang);
                      }
                    }}
                    className={`p-2.5 rounded-full transition-all disabled:opacity-30 disabled:cursor-not-allowed ${isPlaying ? 'bg-cyan-100 text-[#0072CE]' : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    title="Escuchar pronunciación"
                  >
                    <Volume2 size={20} className="text-[#0072CE]" />
                  </button>

                  {/* Speed toggle mini pills */}
                  <div className="flex items-center gap-1 bg-slate-100 rounded-full p-0.5 text-[10px] font-mono font-bold">
                    <button
                      type="button"
                      onClick={() => setSpeechRate(0.6)}
                      className={`px-2 py-0.5 rounded-full transition-all ${speechRate === 0.6 ? 'bg-[#0072CE] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                      0.6x
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpeechRate(1.0)}
                      className={`px-2 py-0.5 rounded-full transition-all ${speechRate === 1.0 ? 'bg-[#0072CE] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                      1.0x
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Star / Favorite Button */}
                  <button
                    type="button"
                    disabled={!translationText.trim()}
                    onClick={handleToggleStar}
                    className={`p-2.5 rounded-full transition-all disabled:opacity-30 disabled:cursor-not-allowed ${isStarred ? 'text-amber-500 bg-amber-50' : 'text-slate-500 hover:bg-slate-100 hover:text-amber-500'
                      }`}
                    title="Guardar en Frases Clave"
                  >
                    <Star size={18} fill={isStarred ? 'currentColor' : 'none'} />
                  </button>

                  {/* Copy Button */}
                  <button
                    type="button"
                    disabled={!translationText.trim()}
                    onClick={handleCopyTranslation}
                    className="p-2.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#0072CE] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Copiar traducción"
                  >
                    {copied ? <Check size={18} className="text-emerald-600" /> : <Copy size={18} />}
                  </button>

                  {/* Share Button */}
                  <button
                    type="button"
                    disabled={!translationText.trim()}
                    onClick={handleShare}
                    className="p-2.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#0072CE] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Compartir traducción"
                  >
                    <Share2 size={18} />
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* DEEP LEARNING PANEL: "EXPLORAR Y COMBINAR / UURI JA KOMBINEERI" */}
          {deepLearningData && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[28px] md:rounded-[34px] border border-slate-200 shadow-xl p-6 md:p-8 space-y-6 text-left"
            >

              {/* Header: Title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Sparkles size={18} className="text-[#0072CE]" />
                    <h3 className="text-base md:text-lg font-bold text-slate-900 tracking-tight font-sans">
                      Explorar y Combinar <span className="text-slate-400 font-mono text-xs md:text-sm font-normal">/ Uuri ja kombineeri</span>
                    </h3>
                  </div>
                  <p className="text-[11.5px] text-slate-500 font-sans">
                    Profundiza en combinaciones reales de verbos, sustantivos y contexto para: <strong className="text-slate-800 font-mono font-bold">"{deepLearningData.baseWordEt || searchQuery}"</strong>
                  </p>
                </div>

                <span className="px-3 py-1 bg-blue-50 text-[#0072CE] border border-blue-200 text-[10.5px] font-mono font-bold rounded-full self-start sm:self-auto">
                  Aprendizaje Profundo
                </span>
              </div>

              {/* 2-Column Split: Palabras Relacionadas (Left) & Frases de Referencia (Right) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {/* Left Column (6 cols): Palabras Relacionadas / Seotud sõnad */}
                <div className="lg:col-span-6 space-y-5">
                  <span className="font-mono text-xs font-bold text-slate-800 uppercase tracking-wider block">
                    Palabras Relacionadas <span className="text-slate-400 font-normal">/ Seotud sõnad</span>
                  </span>

                  {/* Verbos / Tegusõnad */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
                      Verbos / Tegusõnad
                    </span>
                    <div className="space-y-1.5">
                      {deepLearningData.verbs?.map((verb, vIdx) => (
                        <div
                          key={vIdx}
                          onClick={() => handleSamplePhraseClick(`${verb.et} ${deepLearningData.baseWordEt || ''}`, 'et', 'es')}
                          className="flex items-center justify-between p-2.5 bg-slate-50 hover:bg-blue-50/70 border border-slate-200/80 rounded-xl cursor-pointer transition-all text-xs group"
                        >
                          <div className="flex items-center gap-2">
                            <span>{verb.icon || '📖'}</span>
                            <span className="font-bold text-slate-900 group-hover:text-[#0072CE] font-sans">{verb.et}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-slate-400">➔ {verb.en || verb.es}</span>
                            <span className="text-[10.5px] text-slate-600 font-medium">({verb.es})</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sustantivos y Adjetivos / Nimisõnad */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
                      Sustantivos & Combinaciones / Nimisõnad
                    </span>
                    <div className="space-y-1.5">
                      {deepLearningData.nouns?.map((noun, nIdx) => (
                        <div
                          key={nIdx}
                          onClick={() => handleSamplePhraseClick(noun.et, 'et', 'es')}
                          className="flex items-center justify-between p-2.5 bg-slate-50 hover:bg-blue-50/70 border border-slate-200/80 rounded-xl cursor-pointer transition-all text-xs group"
                        >
                          <div className="flex items-center gap-2">
                            <span>{noun.icon || '🏷️'}</span>
                            <span className="font-bold text-slate-900 group-hover:text-[#0072CE] font-sans">{noun.et}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-slate-400">➔ {noun.en}</span>
                            <span className="text-[10.5px] text-slate-600 font-medium">({noun.es})</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column (6 cols): Frases de Referencia / Näitelauseid */}
                <div className="lg:col-span-6 space-y-4">
                  <span className="font-mono text-xs font-bold text-slate-800 uppercase tracking-wider block">
                    Frases de Referencia <span className="text-slate-400 font-normal">/ Näitelauseid</span>
                  </span>

                  <div className="space-y-3">
                    {deepLearningData.references?.map((ref, rIdx) => (
                      <div
                        key={rIdx}
                        className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2 hover:border-[#0072CE]/40 transition-all"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1 flex-1">
                            <p className="text-xs text-slate-500 font-medium font-sans">
                              <span className="font-mono font-bold text-slate-400 uppercase text-[9px] mr-1">ES:</span> {ref.es}
                            </p>
                            <p className="text-sm font-bold text-slate-900 font-sans">
                              <span className="font-mono font-bold text-[#0072CE] uppercase text-[9px] mr-1">ET:</span> {ref.et}
                            </p>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => speak(ref.et)}
                              className="p-2 text-slate-500 hover:text-[#0072CE] hover:bg-white rounded-lg transition-all"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setStarredPhrases(curr => [{ src: ref.es, trans: ref.et, from: 'es', to: 'et' }, ...curr]);
                                showToast('Frase guardada en tus frases clave');
                              }}
                              className="p-2 text-slate-500 hover:text-amber-500 hover:bg-white rounded-lg transition-all"
                              title="Guardar en favoritas"
                            >
                              <Star size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

              </div>

              {/* Bottom Action Button: Añadir a Combinaciones Clave */}
              <div className="pt-4 border-t border-slate-100 flex justify-center">
                <button
                  type="button"
                  onClick={handleSaveToVocabulary}
                  className="w-full py-3 px-6 rounded-xl border border-slate-300 hover:border-slate-800 bg-white hover:bg-slate-900 hover:text-white text-slate-800 font-bold text-xs md:text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-2xs group"
                >
                  <FolderHeart size={16} className="text-[#0072CE] group-hover:text-cyan-400 transition-colors" />
                  <span>Añadir a Combinaciones Clave / Lisa põhisõnavarasse</span>
                </button>
              </div>

            </motion.div>
          )}

          {/* 3-ACTION BUTTON BAR (HISTORIAL, FRASES CLAVE, SUGERENCIAS) - UBICADO DEBAJO DE EXPLORAR Y COMBINAR */}
          <div className="flex justify-center pt-2">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-sm border border-slate-200/80 p-1.5 flex flex-wrap items-center justify-center gap-1 sm:gap-3 text-xs font-semibold text-slate-700">

              <button
                type="button"
                onClick={() => setActiveBottomTab(activeBottomTab === 'history' ? null : 'history')}
                className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 font-medium ${activeBottomTab === 'history'
                    ? 'bg-[#0072CE] text-white shadow-sm font-bold'
                    : 'hover:bg-slate-100 text-slate-700'
                  }`}
              >
                <History size={15} />
                <span>Historial</span>
                {translationHistory.length > 0 && (
                  <span className="text-[10px] bg-slate-200/80 text-slate-800 px-1.5 py-0.2 rounded-full font-mono font-bold">
                    {translationHistory.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveBottomTab(activeBottomTab === 'starred' ? null : 'starred')}
                className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 font-medium ${activeBottomTab === 'starred'
                    ? 'bg-[#0072CE] text-white shadow-sm font-bold'
                    : 'hover:bg-slate-100 text-slate-700'
                  }`}
              >
                <Bookmark size={15} />
                <span>Frases Clave</span>
                {starredPhrases.length > 0 && (
                  <span className="text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.2 rounded-full font-mono font-bold">
                    {starredPhrases.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveBottomTab(activeBottomTab === 'suggestions' ? null : 'suggestions')}
                className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 font-medium ${activeBottomTab === 'suggestions'
                    ? 'bg-[#0072CE] text-white shadow-sm font-bold'
                    : 'hover:bg-slate-100 text-slate-700'
                  }`}
              >
                <Lightbulb size={15} />
                <span>Sugerencias</span>
              </button>

            </div>
          </div>

          {/* DRAWER CONTENEDORES CONDICIONALES PARA HISTORIAL / FRASES CLAVE / SUGERENCIAS */}
          <AnimatePresence>
            {activeBottomTab === 'history' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white rounded-[28px] border border-slate-200 p-6 shadow-md text-left space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                    <History size={14} className="text-[#0072CE]" /> Historial de Traducciones Recientes
                  </span>
                  <button
                    onClick={() => {
                      setTranslationHistory([]);
                      localStorage.removeItem('keeleleek_translator_history');
                    }}
                    className="text-[11px] text-slate-400 hover:text-rose-600 font-mono"
                  >
                    Borrar Historial
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto">
                  {translationHistory.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setSrcLang(item.from || 'es');
                        setTargetLang(item.to || 'et');
                        setSearchQuery(item.src);
                      }}
                      className="p-3 bg-slate-50 hover:bg-blue-50 border border-slate-200/80 rounded-xl cursor-pointer transition-all space-y-1 group"
                    >
                      <p className="text-xs font-bold text-slate-900 truncate group-hover:text-[#0072CE]">{item.src}</p>
                      <p className="text-[11px] text-slate-500 truncate font-mono">{item.trans}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeBottomTab === 'starred' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white rounded-[32px] border-2 border-amber-200/80 p-6 md:p-7 shadow-xl text-left space-y-4 relative overflow-hidden"
              >
                {/* Top header with management tools */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-amber-100">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center justify-center"><BalticReviewRepeat size={30} /></div>
                    <div>
                      <h4 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                        <span>Frases Clave Guardadas</span>
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-900 text-[10px] rounded-full font-mono font-bold">
                          {starredPhrases.length}
                        </span>
                      </h4>
                      <p className="text-[10.5px] text-slate-500 font-sans">Tus frases y expresiones favoritas guardadas para repaso rápido.</p>
                    </div>
                  </div>

                  {/* Toolbar buttons: Search, Export, Clear */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {starredPhrases.length > 2 && (
                      <div className="relative">
                        <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          value={starredSearchQuery}
                          onChange={(e) => setStarredSearchQuery(e.target.value)}
                          placeholder="Filtrar..."
                          className="pl-7 pr-2.5 py-1 text-xs bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:border-amber-400 font-mono w-28 sm:w-36 transition-all"
                        />
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={exportStarredPhrases}
                      title="Exportar en archivo de texto"
                      className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 rounded-xl font-mono text-[10.5px] font-bold flex items-center gap-1.5 transition-all shadow-2xs hover:scale-105 active:scale-95"
                    >
                      <Download size={12} />
                      <span>Exportar</span>
                    </button>
                    {starredPhrases.length > 0 && (
                      <button
                        type="button"
                        onClick={clearAllStarred}
                        title="Eliminar todas las frases guardadas"
                        className="px-2.5 py-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-600 rounded-xl font-mono text-[10.5px] font-bold flex items-center gap-1 transition-all"
                      >
                        <Trash2 size={12} />
                        <span>Limpiar</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Grid of Starred cards */}
                {starredPhrases.length === 0 ? (
                  <div className="py-8 text-center space-y-2">
                    <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-400 flex items-center justify-center mx-auto mb-1">
                      <Star size={22} className="fill-amber-200 text-amber-400" />
                    </div>
                    <p className="text-xs font-bold text-slate-700">No tienes frases clave guardadas todavía</p>
                    <p className="text-[11px] text-slate-400 max-w-sm mx-auto">
                      Traduce cualquier texto y presiona el botón de la estrella ⭐ en la barra de acciones para tenerla siempre a mano aquí.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
                    {starredPhrases
                      .filter(item => !starredSearchQuery || (item.src && item.src.toLowerCase().includes(starredSearchQuery.toLowerCase())) || (item.trans && item.trans.toLowerCase().includes(starredSearchQuery.toLowerCase())))
                      .map((item, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 bg-gradient-to-br from-amber-50/40 via-white to-amber-50/20 hover:bg-amber-50/70 border border-amber-200/80 hover:border-amber-400 rounded-2xl transition-all shadow-2xs hover:shadow-md flex flex-col justify-between group space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="space-y-0.5 flex-1 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="px-1.5 py-0.2 bg-amber-100 text-amber-900 text-[8.5px] font-mono font-bold rounded uppercase">
                                  {item.from || 'es'} → {item.to || 'et'}
                                </span>
                              </div>
                              <p className="text-xs font-bold text-slate-900 truncate" title={item.src}>
                                {item.src}
                              </p>
                              <p className="text-[11.5px] text-amber-900 font-mono font-medium truncate" title={item.trans}>
                                {item.trans}
                              </p>
                            </div>

                            {/* Actions on this card */}
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <button
                                type="button"
                                onClick={() => speak(item.trans)}
                                title="Escuchar pronunciación"
                                className="p-1.5 text-slate-500 hover:text-[#0072CE] hover:bg-white rounded-lg transition-all"
                              >
                                <Volume2 size={13} />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText(item.trans);
                                  showToast('Frase copiada al portapapeles');
                                }}
                                title="Copiar traducción"
                                className="p-1.5 text-slate-500 hover:text-[#0072CE] hover:bg-white rounded-lg transition-all"
                              >
                                <Copy size={13} />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setStarredPhrases(curr => {
                                    const updated = curr.filter((_, i) => i !== idx);
                                    localStorage.setItem('keeleleek_translator_starred', JSON.stringify(updated));
                                    return updated;
                                  });
                                  showToast('Frase eliminada de tus favoritas');
                                }}
                                title="Eliminar de frases clave"
                                className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>

                          {/* Quick load button */}
                          <div className="pt-2 border-t border-amber-100/80 flex items-center justify-between">
                            <span className="text-[9px] font-mono text-slate-400">Clic para traducir →</span>
                            <button
                              type="button"
                              onClick={() => {
                                setSrcLang(item.from || 'es');
                                setTargetLang(item.to || 'et');
                                setSearchQuery(item.src);
                                showToast('Frase cargada en el traductor');
                              }}
                              className="text-[9.5px] font-mono font-bold text-amber-800 hover:text-[#0072CE] uppercase tracking-wider flex items-center gap-1"
                            >
                              <span>Cargar en Traductor</span>
                              <ArrowRight size={10} />
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeBottomTab === 'suggestions' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white rounded-[32px] border-2 border-cyan-200/80 p-6 md:p-7 shadow-xl text-left space-y-4 relative overflow-hidden"
              >
                {/* Top header with category filters & Random phrase trigger */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-cyan-100">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center justify-center"><BalticChatBubbles size={30} /></div>
                    <div>
                      <h4 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                        <span>Sugerencias y Expresiones Útiles</span>
                        <span className="px-2 py-0.5 bg-cyan-100 text-cyan-900 text-[10px] rounded-full font-mono font-bold">
                          Estonio Práctico
                        </span>
                      </h4>
                      <p className="text-[10.5px] text-slate-500 font-sans">Expresiones cotidianas, técnicas y de oficina listas para practicar y traducir con audio.</p>
                    </div>
                  </div>

                  {/* Random Phrase Trigger */}
                  <button
                    type="button"
                    onClick={handleRandomSuggestion}
                    className="px-3.5 py-1.5 bg-gradient-to-r from-[#0072CE] to-[#005FA3] hover:from-[#005FA3] hover:to-[#002244] text-white rounded-xl font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs hover:scale-105 active:scale-95 self-start md:self-auto"
                  >
                    <Shuffle size={13} />
                    <span>¡Sorpréndeme!</span>
                  </button>
                </div>

                {/* Category Pills Filter with Modern Vector Line Icons */}
                <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                  {[
                    { id: 'all', label: 'Todas las Frases', icon: BalticCompassSwallow },
                    { id: 'it', label: 'IT & Developers', icon: BalticGrammarCode },
                    { id: 'work', label: 'Oficina & Trabajo', icon: BalticStudyPlan },
                    { id: 'daily', label: 'Vida Diaria', icon: BalticCultureTree },
                    { id: 'grammar', label: 'Casos & Gramática', icon: BalticFolkWriting }
                  ].map(cat => {
                    const IconComponent = cat.icon;
                    const isActive = activeSuggestionCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveSuggestionCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-full font-mono text-[10.5px] font-bold transition-all flex items-center gap-1.5 shadow-2xs ${isActive
                            ? 'bg-[#002244] text-white scale-105'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                          }`}
                      >
                        <IconComponent size={18} className="flex-shrink-0" />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Suggestions Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-72 overflow-y-auto pr-1">
                  {smartSuggestionsList
                    .filter(s => activeSuggestionCategory === 'all' || s.category === activeSuggestionCategory)
                    .map(item => (
                      <div
                        key={item.id}
                        className="p-3.5 bg-gradient-to-br from-slate-50 via-white to-cyan-50/20 hover:bg-blue-50/40 border border-slate-200/80 hover:border-[#0072CE] rounded-2xl transition-all shadow-2xs hover:shadow-md flex flex-col justify-between group space-y-2"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="px-2 py-0.2 bg-cyan-50 border border-cyan-200/60 text-cyan-900 text-[8.5px] font-mono font-bold rounded-md">
                              {item.tag}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => speak(item.et)}
                                title="Escuchar pronunciación"
                                className="p-1 text-slate-400 hover:text-[#0072CE] hover:bg-white rounded-md transition-all"
                              >
                                <Volume2 size={12} />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setStarredPhrases(curr => {
                                    if (curr.some(p => p.src === item.et)) return curr;
                                    const updated = [{ src: item.et, trans: currentLang === 'en' ? item.en : item.es, from: 'et', to: currentLang === 'en' ? 'en' : 'es' }, ...curr];
                                    localStorage.setItem('keeleleek_translator_starred', JSON.stringify(updated));
                                    return updated;
                                  });
                                  showToast('Frase guardada en tus frases clave');
                                }}
                                title="Guardar en Frases Clave"
                                className="p-1 text-slate-400 hover:text-amber-500 hover:bg-white rounded-md transition-all"
                              >
                                <Star size={12} />
                              </button>
                            </div>
                          </div>

                          <p className="text-xs font-bold text-slate-900 font-sans leading-snug">
                            {item.et}
                          </p>
                          <p className="text-[11px] text-slate-500 leading-snug">
                            {currentLang === 'en' ? item.en : item.es}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => {
                              handleSamplePhraseClick(item.et, 'et', currentLang === 'en' ? 'en' : 'es');
                              showToast('Sugerencia cargada en el traductor');
                            }}
                            className="text-[9.5px] font-mono font-bold text-[#0072CE] hover:underline flex items-center gap-1 uppercase tracking-wider"
                          >
                            <span>Traducir & Analizar</span>
                            <ArrowRight size={10} />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* 8. Reseña del Traductor Global (sustituyendo proverbio) y Enlaces Externos EKI */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">

            {/* Tarjeta Izquierda: Reseña Informativa de Keeleleek (Sustituyendo Proverbio del Día) */}
            <div className="md:col-span-6 flex flex-col justify-between p-7 md:p-8 rounded-[36px] bg-gradient-to-tr from-[#00008F]/5 to-[#0072CE]/5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 space-y-5 text-left">
              <div className="space-y-3">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight leading-tight">
                  {t.translatorHub.reviewTitle}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed font-sans">
                  {t.translatorHub.reviewP1}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200/60">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 text-[#0072CE] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Globe size={14} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 font-sans">{t.translatorHub.reviewFeat1Title}</h4>
                    <p className="text-[10.5px] text-slate-500 leading-relaxed">{t.translatorHub.reviewFeat1Desc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Volume2 size={14} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 font-sans">{t.translatorHub.reviewFeat2Title}</h4>
                    <p className="text-[10.5px] text-slate-500 leading-relaxed">{t.translatorHub.reviewFeat2Desc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Layers size={14} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 font-sans">{t.translatorHub.reviewFeat3Title}</h4>
                    <p className="text-[10.5px] text-slate-500 leading-relaxed">{t.translatorHub.reviewFeat3Desc}</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200/60 flex items-center gap-2 text-slate-500 text-[9.5px] font-mono">
                <ShieldCheck size={13} className="text-[#0072CE] flex-shrink-0" />
                <span>{t.translatorHub.officialNote}</span>
              </div>
            </div>

            {/* Tarjeta Derecha: Herramientas Explicativas Oficiales (Sõnaveeb & Keeleveeb) - 100% al ras con la izquierda */}
            <div className="md:col-span-6 flex flex-col justify-between p-7 md:p-8 rounded-[36px] bg-gradient-to-tr from-[#00008F]/5 to-[#0072CE]/5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 space-y-5 text-left">

              {/* Header idéntico en nivel y estructura al de la izquierda */}
              <div className="space-y-3">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight leading-tight">
                  {t.proverbsAndLinks.toolsTitle}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed font-sans">
                  {currentLang === 'es'
                    ? 'Accede directamente a los diccionarios y portales académicos del Eesti Keele Instituut (EKI).'
                    : currentLang === 'et'
                      ? 'Otsene juurdepääs Eesti Keele Instituudi (EKI) ametlikele sõnastikele ja keeleportaalidele.'
                      : 'Direct access to official academic dictionaries and portals from the Institute of the Estonian Language (EKI).'}
                </p>
              </div>

              {/* Grid de las 2 tarjetas de recursos con fondo creativo de la bandera de Estonia */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 items-stretch pt-2 border-t border-slate-200/60">

                {/* Tarjeta 1: SÕNAVEEB (EKI) */}
                <a
                  href="https://sonaveeb.ee/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 sm:p-6 rounded-[28px] bg-white border border-slate-200 hover:border-[#0072CE] shadow-2xs hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden text-left"
                >
                  {/* Línea superior tricolor de la Bandera de Estonia (Sinimustvalge) */}
                  <div className="absolute top-0 left-0 right-0 h-1 flex z-20 overflow-hidden rounded-t-[28px]">
                    <div className="w-1/3 bg-[#0072CE]" />
                    <div className="w-1/3 bg-[#000000]" />
                    <div className="w-1/3 bg-[#FFFFFF] border-b border-slate-200/60" />
                  </div>

                  {/* Marca de agua artística: Ondas fluidas de la Bandera de Estonia */}
                  <div className="absolute -right-4 -bottom-4 w-36 h-36 pointer-events-none opacity-20 group-hover:opacity-35 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 z-0">
                    <svg viewBox="0 0 160 160" className="w-full h-full">
                      <defs>
                        <linearGradient id="flagBlueGlow1" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0072CE" stopOpacity="0.95" />
                          <stop offset="100%" stopColor="#005FA3" stopOpacity="0.4" />
                        </linearGradient>
                      </defs>
                      <path d="M10,45 C50,15 90,65 150,35 L150,65 C90,95 50,45 10,75 Z" fill="url(#flagBlueGlow1)" />
                      <path d="M10,75 C50,45 90,95 150,65 L150,95 C90,125 50,75 10,105 Z" fill="#000000" fillOpacity="0.85" />
                      <path d="M10,105 C50,75 90,125 150,95 L150,125 C90,155 50,105 10,135 Z" fill="#FFFFFF" stroke="#CCE7EB" strokeWidth="1.5" />
                    </svg>
                  </div>

                  {/* Resplandor suave */}
                  <div className="absolute -right-8 -top-8 w-24 h-24 bg-[#0072CE]/10 rounded-full blur-xl group-hover:bg-[#0072CE]/25 transition-all pointer-events-none" />

                  <div className="space-y-2.5 relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 bg-[#E3F5F7] text-[#0072CE] text-[9px] font-mono font-black uppercase tracking-wider rounded-full flex items-center gap-1.5 shadow-2xs">
                        <EstoniaFlag />
                        {t.proverbsAndLinks.sonaveebBadge}
                      </span>
                      <span className="text-[8.5px] font-mono font-bold text-slate-400">OFICIAL</span>
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base font-black text-[#002244] font-mono tracking-tight group-hover:text-[#0072CE] transition-colors flex items-center gap-1.5">
                        {t.proverbsAndLinks.sonaveebTitle}
                      </h4>
                      <p className="text-slate-600 text-[11px] sm:text-xs leading-relaxed font-sans mt-1">
                        {t.proverbsAndLinks.sonaveebDesc}
                      </p>
                    </div>

                    {/* Feature tags */}
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      <span className="px-2 py-0.5 bg-slate-100 border border-slate-200/60 text-slate-700 font-mono text-[9px] font-semibold rounded-md shadow-2xs">14 Casos</span>
                      <span className="px-2 py-0.5 bg-slate-100 border border-slate-200/60 text-slate-700 font-mono text-[9px] font-semibold rounded-md shadow-2xs">Fonética</span>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between relative z-10">
                    <span className="text-[10px] font-mono font-bold text-[#0072CE] group-hover:underline flex items-center gap-1 uppercase tracking-wider">
                      {t.proverbsAndLinks.openResource}
                    </span>
                    <div className="w-7 h-7 rounded-full bg-[#E3F5F7] text-[#0072CE] group-hover:bg-[#0072CE] group-hover:text-white transition-all flex items-center justify-center shadow-xs group-hover:scale-105">
                      <ArrowUpRight size={13} strokeWidth={2.5} />
                    </div>
                  </div>
                </a>

                {/* Tarjeta 2: KEELEVEEB */}
                <a
                  href="https://keeleveeb.ee/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 sm:p-6 rounded-[28px] bg-white border border-slate-200 hover:border-[#002244] shadow-2xs hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden text-left"
                >
                  {/* Línea superior tricolor de la Bandera de Estonia (Sinimustvalge) */}
                  <div className="absolute top-0 left-0 right-0 h-1 flex z-20 overflow-hidden rounded-t-[28px]">
                    <div className="w-1/3 bg-[#0072CE]" />
                    <div className="w-1/3 bg-[#000000]" />
                    <div className="w-1/3 bg-[#FFFFFF] border-b border-slate-200/60" />
                  </div>

                  {/* Marca de agua artística: Ondas fluidas de la Bandera de Estonia */}
                  <div className="absolute -right-4 -bottom-4 w-36 h-36 pointer-events-none opacity-20 group-hover:opacity-35 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 z-0">
                    <svg viewBox="0 0 160 160" className="w-full h-full">
                      <defs>
                        <linearGradient id="flagBlueGlow2" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0072CE" stopOpacity="0.95" />
                          <stop offset="100%" stopColor="#002244" stopOpacity="0.5" />
                        </linearGradient>
                      </defs>
                      <path d="M10,45 C50,15 90,65 150,35 L150,65 C90,95 50,45 10,75 Z" fill="url(#flagBlueGlow2)" />
                      <path d="M10,75 C50,45 90,95 150,65 L150,95 C90,125 50,75 10,105 Z" fill="#000000" fillOpacity="0.85" />
                      <path d="M10,105 C50,75 90,125 150,95 L150,125 C90,155 50,105 10,135 Z" fill="#FFFFFF" stroke="#CCE7EB" strokeWidth="1.5" />
                    </svg>
                  </div>

                  {/* Resplandor suave */}
                  <div className="absolute -right-8 -top-8 w-24 h-24 bg-[#002244]/10 rounded-full blur-xl group-hover:bg-[#002244]/25 transition-all pointer-events-none" />

                  <div className="space-y-2.5 relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 bg-slate-100 text-slate-900 text-[9px] font-mono font-black uppercase tracking-wider rounded-full flex items-center gap-1.5 shadow-2xs">
                        <EstoniaFlag />
                        {t.proverbsAndLinks.keeleveebBadge}
                      </span>
                      <span className="text-[8.5px] font-mono font-bold text-slate-400">GLOSARIOS</span>
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base font-black text-[#002244] font-mono tracking-tight group-hover:text-[#0072CE] transition-colors flex items-center gap-1.5">
                        {t.proverbsAndLinks.keeleveebTitle}
                      </h4>
                      <p className="text-slate-600 text-[11px] sm:text-xs leading-relaxed font-sans mt-1">
                        {t.proverbsAndLinks.keeleveebDesc}
                      </p>
                    </div>

                    {/* Feature tags */}
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      <span className="px-2 py-0.5 bg-slate-100 border border-slate-200/60 text-slate-700 font-mono text-[9px] font-semibold rounded-md shadow-2xs">Términos IT</span>
                      <span className="px-2 py-0.5 bg-slate-100 border border-slate-200/60 text-slate-700 font-mono text-[9px] font-semibold rounded-md shadow-2xs">Glosarios</span>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between relative z-10">
                    <span className="text-[10px] font-mono font-bold text-slate-900 group-hover:underline flex items-center gap-1 uppercase tracking-wider">
                      {t.proverbsAndLinks.openResource}
                    </span>
                    <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-800 group-hover:bg-[#002244] group-hover:text-white transition-all flex items-center justify-center shadow-xs group-hover:scale-105">
                      <ArrowUpRight size={13} strokeWidth={2.5} />
                    </div>
                  </div>
                </a>

              </div>

              <div className="pt-3 border-t border-slate-200/60 flex items-center gap-2 text-slate-500 text-[9.5px] font-mono">
                <ShieldCheck size={13} className="text-[#0072CE] flex-shrink-0" />
                <span>Eesti Keele Instituut (EKI) • Keeleveeb.ee</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 9. Sección "guía de aprendizaje" */}
      <section className="py-16 md:py-24 bg-[#E3F5F7] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200/60 rounded-[40px] overflow-hidden shadow-sm">

            {/* Guía Izquierda */}
            <div className="bg-[#E3F5F7] p-8 md:p-10 flex flex-col items-center text-center justify-between min-h-[580px] space-y-6">
              <div className="w-full h-72 md:h-80 rounded-[36px] md:rounded-[48px] overflow-hidden bg-[#FAF6F5] shadow-sm flex items-center justify-center">
                <img src={guideBeginnersImg} alt="A1 - C1 Vocabulario" className="w-full h-full object-cover object-center select-none" />
              </div>
              <div className="space-y-2 mt-4 flex-1 flex flex-col justify-center">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block font-semibold">{t.guides.guideBadge}</span>
                <h3 className="text-xs md:text-[13px] font-black text-slate-900 tracking-wider uppercase font-mono leading-relaxed max-w-xs">
                  {t.guides.guide1Title}
                </h3>
              </div>
              <button
                onClick={() => scrollToSection('caracteristicas')}
                className="w-10 h-10 rounded-full text-white flex items-center justify-center shadow hover:scale-105 active:scale-95 transition-all duration-200"
                style={{ background: 'linear-gradient(to bottom, #0072CE 33.3%, #000000 33.3%, #000000 66.6%, #ffffff 66.6%)' }}
              >
                <ArrowRight size={16} strokeWidth={3} />
              </button>
            </div>

            {/* Guía Derecha */}
            <div className="bg-[#E3F5F7] p-8 md:p-10 flex flex-col items-center text-center justify-between min-h-[580px] space-y-6">
              <div className="w-full h-72 md:h-80 rounded-[36px] md:rounded-[48px] overflow-hidden bg-[#D8E8F2] shadow-sm flex items-center justify-center">
                <img src={guideDevelopersImg} alt="Tech & Developers Vocabulario" className="w-full h-full object-cover object-center select-none" />
              </div>
              <div className="space-y-2 mt-4 flex-1 flex flex-col justify-center">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block font-semibold">{t.guides.guideBadge}</span>
                <h3 className="text-xs md:text-[13px] font-black text-slate-900 tracking-wider uppercase font-mono leading-relaxed max-w-xs">
                  {t.guides.guide2Title}
                </h3>
              </div>
              <button
                onClick={() => scrollToSection('caracteristicas')}
                className="w-10 h-10 rounded-full text-white flex items-center justify-center shadow hover:scale-105 active:scale-95 transition-all duration-200"
                style={{ background: 'linear-gradient(to bottom, #0072CE 33.3%, #000000 33.3%, #000000 66.6%, #ffffff 66.6%)' }}
              >
                <ArrowRight size={16} strokeWidth={3} />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 10. Sección "keeleleek experience" */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-light text-black tracking-tight font-display lowercase">
              {t.experience.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-4 relative w-full h-[250px] md:h-[320px]">
              <ImagePlaceholder
                src={testimonialJuanImg}
                alt="Juan Ortega - Fullstack Developer"
                fallbackText="Juan Ortega, Fullstack Developer en Tallin"
                pathInfo="src/assets/images/testimonial-juan.jpg"
                className="w-full h-full rounded-tl-[60px] rounded-br-[60px] md:rounded-tl-[80px] md:rounded-br-[80px] shadow-sm"
                objectPosition="center 15%"
              />
            </div>

            <div className="lg:col-span-8 space-y-4">
              <span className="text-3xl text-[#00008F] font-serif font-black block">“</span>
              <p className="text-lg md:text-xl font-light text-slate-800 leading-relaxed font-sans italic">
                {t.experience.quote}
              </p>
              <div className="pt-2 border-t border-slate-100">
                <strong className="text-sm font-bold text-black block">{t.experience.author}</strong>
                <span className="text-[11px] text-slate-500 font-mono block">{t.experience.authorRole}</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 11. Footer Informativo Completo (Work in Estonia Style con fondo #E3F5F7) */}
      <footer className="bg-[#E3F5F7] text-slate-800 py-16 md:py-20 border-t border-[#CCE7EB] text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-[#CCE7EB] pb-12">

            {/* Columna 1: Marca, Descripción, Email y Redes Sociales */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3 group">
                <img src="/images/logo.png" alt="Keeleleek Logo" className="h-8 w-auto object-contain group-hover:scale-105 transition-transform" />
                <div className="flex flex-col">
                  <span className="font-mono text-base font-black tracking-widest text-[#002244] uppercase leading-none">Keeleleek</span>
                  <span className="font-mono text-[9px] text-[#0072CE] font-bold tracking-widest uppercase mt-0.5">estonia</span>
                </div>
              </div>
              <p className="text-slate-700 text-xs leading-relaxed max-w-sm">
                {t.footer.desc}
              </p>
              <div className="space-y-1">
                <a href="mailto:hello@keeleleek.com" className="text-slate-900 hover:text-[#0072CE] font-bold underline transition-colors block">
                  hello@keeleleek.com
                </a>
                <span onClick={() => scrollToSection('acerca-de')} className="text-[11px] text-slate-600 hover:text-[#0072CE] cursor-pointer transition-colors block">
                  → {t.footer.aboutUs}
                </span>
              </div>

              {/* Connect circles */}
              <div className="pt-2 space-y-2">
                <span className="font-mono text-[10.5px] text-slate-500 font-bold block uppercase tracking-wider">{t.footer.connect}</span>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/90 hover:bg-[#0072CE] hover:text-white text-slate-700 border border-[#CCE7EB] shadow-2xs hover:scale-110 active:scale-95 transition-all flex items-center justify-center font-mono font-bold text-xs cursor-pointer" title="Facebook">f</div>
                  <div className="w-8 h-8 rounded-full bg-white/90 hover:bg-[#0072CE] hover:text-white text-slate-700 border border-[#CCE7EB] shadow-2xs hover:scale-110 active:scale-95 transition-all flex items-center justify-center font-mono font-bold text-xs cursor-pointer" title="LinkedIn">in</div>
                  <div className="w-8 h-8 rounded-full bg-white/90 hover:bg-[#0072CE] hover:text-white text-slate-700 border border-[#CCE7EB] shadow-2xs hover:scale-110 active:scale-95 transition-all flex items-center justify-center font-mono font-bold text-xs cursor-pointer" title="Instagram">ig</div>
                  <div className="w-8 h-8 rounded-full bg-white/90 hover:bg-[#0072CE] hover:text-white text-slate-700 border border-[#CCE7EB] shadow-2xs hover:scale-110 active:scale-95 transition-all flex items-center justify-center font-mono font-bold text-xs cursor-pointer" title="YouTube">yt</div>
                </div>
              </div>
            </div>

            {/* Columna 2: Enlaces Útiles */}
            <div className="md:col-span-3 space-y-3.5">
              <h4 className="font-mono text-[11px] text-slate-500 font-bold uppercase tracking-wider">{t.footer.usefulLinks}</h4>
              <ul className="space-y-2.5 text-slate-700 font-medium">
                <li className="hover:text-[#0072CE] hover:translate-x-1 transition-all cursor-pointer flex items-center gap-1.5" onClick={() => scrollToSection('como-funciona')}>
                  <span>{t.footer.linkRelocation}</span>
                </li>
                <li className="hover:text-[#0072CE] hover:translate-x-1 transition-all cursor-pointer flex items-center gap-1.5" onClick={() => scrollToSection('caracteristicas')}>
                  <span>{t.footer.linkJobs}</span>
                </li>
                <li className="hover:text-[#0072CE] hover:translate-x-1 transition-all cursor-pointer flex items-center gap-1.5" onClick={() => navigate('/blog')}>
                  <span>{t.footer.linkBlog}</span>
                </li>
              </ul>
            </div>

            {/* Columna 3: Descubre */}
            <div className="md:col-span-4 space-y-3.5">
              <h4 className="font-mono text-[11px] text-slate-500 font-bold uppercase tracking-wider">{t.footer.discover}</h4>
              <ul className="space-y-2.5 text-slate-700 font-medium font-mono text-[11px]">
                <li><a href="https://e-estonia.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0072CE] hover:translate-x-1 transition-all flex items-center gap-1.5"><span>e-estonia</span> <ArrowUpRight size={11} className="text-slate-400 group-hover:text-[#0072CE]" /></a></li>
                <li><a href="https://www.e-resident.gov.ee" target="_blank" rel="noopener noreferrer" className="hover:text-[#0072CE] hover:translate-x-1 transition-all flex items-center gap-1.5"><span>e-residency</span> <ArrowUpRight size={11} className="text-slate-400 group-hover:text-[#0072CE]" /></a></li>
                <li><a href="https://investinestonia.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0072CE] hover:translate-x-1 transition-all flex items-center gap-1.5"><span>invest estonia</span> <ArrowUpRight size={11} className="text-slate-400 group-hover:text-[#0072CE]" /></a></li>
                <li><a href="https://startupestonia.ee" target="_blank" rel="noopener noreferrer" className="hover:text-[#0072CE] hover:translate-x-1 transition-all flex items-center gap-1.5"><span>startupestonia</span> <ArrowUpRight size={11} className="text-slate-400 group-hover:text-[#0072CE]" /></a></li>
                <li><a href="https://visitestonia.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0072CE] hover:translate-x-1 transition-all flex items-center gap-1.5"><span>visit estonia</span> <ArrowUpRight size={11} className="text-slate-400 group-hover:text-[#0072CE]" /></a></li>
              </ul>
            </div>

          </div>

          {/* Fila inferior de créditos & Legal */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-slate-600 text-[10.5px] gap-6">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="w-10 h-10 bg-[#002244] text-white font-mono text-center flex items-center justify-center font-black rounded-xl text-xs leading-tight shadow-xs flex-shrink-0">
                EIS
              </div>
              <div className="flex flex-col space-y-1">
                <p className="text-slate-600 leading-relaxed max-w-md font-sans">
                  {t.footer.agencyNote}
                </p>
                <p className="font-mono text-[10.5px] text-slate-500 font-medium pt-1">
                  © 2026 Keeleleek.Todos los derechos reservados
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 font-mono text-[10px]">
              <button
                type="button"
                onClick={() => setLegalModalType('privacy')}
                className="hover:text-[#0072CE] cursor-pointer uppercase transition-colors font-bold flex items-center gap-1 focus:outline-none"
              >
                <span>{t.footer.privacy}</span>
              </button>
              <span className="text-slate-300">/</span>
              <button
                type="button"
                onClick={() => setLegalModalType('cookies')}
                className="hover:text-[#0072CE] cursor-pointer uppercase transition-colors font-bold flex items-center gap-1 focus:outline-none"
              >
                <span>{t.footer.cookies}</span>
              </button>
              <span className="text-slate-300">/</span>
              <Link
                to="/admin/login"
                className="hover:text-[#0072CE] uppercase transition-colors font-bold flex items-center gap-1 text-slate-500"
              >
                <span>Admin</span>
              </Link>
            </div>
          </div>

        </div>
      </footer>

      {/* MODAL INTERACTIVO DE POLÍTICA DE PRIVACIDAD & COOKIES */}
      <AnimatePresence>
        {legalModalType && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLegalModalType(null)}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-2xl bg-white rounded-[32px] shadow-2xl border border-slate-200/80 overflow-hidden z-10 flex flex-col max-h-[88vh]"
            >
              {/* Modal Header */}
              <div className="p-6 sm:p-8 bg-slate-50/80 border-b border-slate-100 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {legalModalType === 'privacy' ? (
                      <ShieldCheck size={20} className="text-[#0072CE]" />
                    ) : (
                      <Cookie size={20} className="text-amber-600" />
                    )}
                    <span className="font-mono text-[10px] text-[#0072CE] font-bold uppercase tracking-widest">
                      Keeleleek Estonia • Legal & Compliance
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight font-sans">
                    {legalModalType === 'privacy' ? 'Política de Privacidad' : 'Política de Cookies y Almacenamiento'}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setLegalModalType(null)}
                  className="w-9 h-9 rounded-full bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 border border-slate-200 flex items-center justify-center transition-all shadow-xs"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Tabs Switcher */}
              <div className="px-6 sm:px-8 pt-4 pb-2 bg-white flex gap-2 border-b border-slate-100 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setLegalModalType('privacy')}
                  className={`pb-2 px-3.5 font-bold transition-all border-b-2 flex items-center gap-1.5 ${legalModalType === 'privacy'
                      ? 'border-[#0072CE] text-[#0072CE]'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                >
                  <ShieldCheck size={14} />
                  <span>Privacidad (GDPR)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModalType('cookies')}
                  className={`pb-2 px-3.5 font-bold transition-all border-b-2 flex items-center gap-1.5 ${legalModalType === 'cookies'
                      ? 'border-[#0072CE] text-[#0072CE]'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                >
                  <Cookie size={14} />
                  <span>Cookies & Almacenamiento</span>
                </button>
              </div>

              {/* Modal Body (Scrollable) */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-slate-700 font-sans leading-relaxed flex-1">
                {legalModalType === 'privacy' ? (
                  <div className="space-y-5">
                    <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-100 flex items-start gap-3">
                      <Shield className="text-[#0072CE] flex-shrink-0 mt-0.5" size={18} />
                      <p className="text-slate-800 text-xs">
                        <strong>Cumplimiento Normativo:</strong> Keeleleek opera bajo los más altos estándares de privacidad digital en estricto cumplimiento con el <strong>Reglamento General de Protección de Datos (RGPD / GDPR)</strong> de la Unión Europea y el marco regulatorio digital de la <strong>República de Estonia</strong>.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Database size={14} className="text-[#0072CE]" />
                        <span>1. Datos que Recopilamos</span>
                      </h4>
                      <p>
                        Únicamente recolectamos los datos indispensables para ofrecerte la experiencia personalizada de aprendizaje: tu dirección de correo electrónico, nombre de perfil, progreso en cada módulo de lecciones (A1 a C1 e IT), historial de ejercicios completados y notas de estudio.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Lock size={14} className="text-[#0072CE]" />
                        <span>2. Seguridad y Cifrado</span>
                      </h4>
                      <p>
                        Toda la comunicación entre tu navegador y nuestros servidores está protegida mediante cifrado SSL/TLS de 256 bits. La base de datos opera bajo infraestructura segura de <strong>Supabase</strong> con políticas de seguridad a nivel de fila (Row Level Security), asegurando que solo tú tengas acceso a tu información y progreso.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <UserCheck size={14} className="text-[#0072CE]" />
                        <span>3. Tus Derechos ARCO / GDPR</span>
                      </h4>
                      <p>
                        Tienes derecho absoluto a acceder, rectificar, exportar en formato estructurado o solicitar la supresión definitiva de todos tus datos personales y cuenta en cualquier momento.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <FileText size={14} className="text-[#0072CE]" />
                        <span>4. Contacto de Privacidad</span>
                      </h4>
                      <p>
                        Si deseas ejercer tus derechos de privacidad o realizar cualquier consulta legal, puedes escribirnos a: <strong className="text-[#0072CE]">hello@keeleleek.com</strong> o a nuestro delegado de protección de datos.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-100 flex items-start gap-3">
                      <Cookie className="text-amber-600 flex-shrink-0 mt-0.5" size={18} />
                      <p className="text-slate-800 text-xs">
                        <strong>Transparencia de Cookies:</strong> En Keeleleek <strong>no vendemos tus datos a terceros ni utilizamos cookies de rastreo invasivas</strong>. Usamos únicamente almacenamiento técnico esencial para recordar tu sesión y preferencias de estudio.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-emerald-600" />
                        <span>1. Cookies Esenciales de Sesión</span>
                      </h4>
                      <p>
                        Son necesarias para autenticar tu cuenta de forma segura, permitir la navegación entre lecciones interactivas y mantener tu progreso sincronizado.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Database size={14} className="text-[#0072CE]" />
                        <span>2. Almacenamiento Local (Local Storage)</span>
                      </h4>
                      <p>
                        Guardamos en la memoria de tu navegador tus elecciones para agilizar tu experiencia:
                      </p>
                      <ul className="list-disc list-inside pl-2 space-y-1 text-slate-600">
                        <li>Idioma seleccionado para la interfaz (Español, Inglés o Estonio).</li>
                        <li>Historial reciente y frases favoritas guardadas en el traductor.</li>
                        <li>Configuración del sintetizador de voz (TTS) para pronunciación de audio.</li>
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Lock size={14} className="text-[#0072CE]" />
                        <span>3. Control y Eliminación</span>
                      </h4>
                      <p>
                        Puedes borrar o bloquear las cookies y el almacenamiento local en cualquier instante desde el panel de ajustes de tu navegador web sin comprometer tu acceso público a la plataforma.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-mono text-[9px] text-slate-400 text-center sm:text-left">
                  Última actualización: Agosto 2026 • República de Estonia / UE
                </span>
                <button
                  type="button"
                  onClick={() => setLegalModalType(null)}
                  className="w-full sm:w-auto py-2 px-6 bg-[#0072CE] hover:bg-[#005FA3] text-white font-mono font-bold text-xs rounded-full uppercase tracking-wider transition-all shadow-md hover:scale-105 active:scale-95"
                >
                  Entendido y Aceptar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default LandingPage;
