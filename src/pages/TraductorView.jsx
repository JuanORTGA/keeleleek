import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useUIStore } from '../stores/useUIStore';
import { useTranslation } from '../stores/useLanguageStore';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { dictionary } from '../data/dictionary';
import { landingTranslations } from '../data/landingTranslations';
import { findCombinationsForQuery } from '../data/translatorCombinations';
import { LearningCard } from '../components/ui/LearningCard';
import {
  Search, Volume2, Globe, Copy, Check, RefreshCw, Layers,
  ArrowLeftRight, ShieldCheck, Mic, MicOff, Star, History, Bookmark,
  ChevronDown, CheckCircle2, FolderHeart, Trash2, Download, Shuffle,
  Lightbulb, Share2, ArrowRight, ArrowUpRight, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BalticCompassSwallow,
  BalticStudyPlan,
  BalticCultureTree,
  BalticChatBubbles,
  BalticGrammarCode,
  BalticFolkWriting,
  BalticReviewRepeat
} from '../components/ui/BalticIcons';

const EstoniaFlag = () => (
  <svg className="w-4 h-3 rounded-[2px] shadow-sm overflow-hidden flex-shrink-0 border border-slate-200/40" viewBox="0 0 33 21">
    <rect width="33" height="7" fill="#0072CE" />
    <rect y="7" width="33" height="7" fill="#000000" />
    <rect y="14" width="33" height="7" fill="#FFFFFF" />
  </svg>
);

export const TraductorView = () => {
  const { currentLang } = useTranslation();
  const t = landingTranslations[currentLang] || landingTranslations.es;
  const inputRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState('Hola, ¿dónde puedo encontrar el mejor café?');
  const [translationText, setTranslationText] = useState('Tere, kust ma leian parima kohvi?');
  const [localMorphology, setLocalMorphology] = useState(null);
  const [searchError, setSearchError] = useState('');
  const [srcLang, setSrcLang] = useState('es');
  const [targetLang, setTargetLang] = useState('et');
  const [detectedLang, setDetectedLang] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isStarred, setIsStarred] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [activeBottomTab, setActiveBottomTab] = useState('suggestions');
  const [starredSearchQuery, setStarredSearchQuery] = useState('');
  const [activeSuggestionCategory, setActiveSuggestionCategory] = useState('all');
  const [toastMessage, setToastMessage] = useState('');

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

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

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

  const clearAllStarred = () => {
    if (starredPhrases.length === 0) return;
    if (window.confirm('¿Deseas eliminar todas tus frases clave guardadas?')) {
      setStarredPhrases([]);
      localStorage.removeItem('keeleleek_translator_starred');
      showToast('Frases clave vaciadas');
    }
  };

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

  const handleSamplePhraseClick = (phraseText, phraseSrcLang = 'et', phraseTargetLang = 'es') => {
    setSrcLang(phraseSrcLang);
    setTargetLang(phraseTargetLang);
    setSearchQuery(phraseText);
  };

  const handleRandomSuggestion = () => {
    const pool = activeSuggestionCategory === 'all'
      ? smartSuggestionsList
      : smartSuggestionsList.filter(s => s.category === activeSuggestionCategory);
    const chosen = pool[Math.floor(Math.random() * pool.length)] || smartSuggestionsList[0];
    handleSamplePhraseClick(chosen.et, 'et', currentLang === 'en' ? 'en' : 'es');
    speak(chosen.et, 'et');
    showToast(`Frase sugerida: "${chosen.et}"`);
  };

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

  const deepLearningData = useMemo(() => {
    if (!searchQuery.trim() && !translationText.trim()) return null;
    return findCombinationsForQuery(searchQuery, translationText, srcLang, targetLang);
  }, [searchQuery, translationText, srcLang, targetLang]);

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

        setTranslationHistory(prev => {
          const filtered = prev.filter(item => item.src.toLowerCase() !== cleanText.toLowerCase());
          const updated = [{ src: cleanText, trans: fullTranslation, from: source, to: target }, ...filtered].slice(0, 10);
          localStorage.setItem('keeleleek_translator_history', JSON.stringify(updated));
          return updated;
        });

        const sanitized = cleanText.toLowerCase().replace(/[^a-zA-Z0-9õäöüÕÄÖÜšžŠŽ]/g, '');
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

  const handleCopyTranslation = () => {
    if (translationText) {
      navigator.clipboard.writeText(translationText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      showToast('Texto traducido copiado al portapapeles');
    }
  };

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
      console.warn('Clipboard access denied or unavailable', e);
    }
  };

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

  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('El reconocimiento de voz no está soportado en este navegador.');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = srcLang === 'et' ? 'et-EE' : srcLang === 'en' ? 'en-US' : 'es-ES';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => {
      setIsRecording(true);
      showToast('Escuchando...');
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

  const handleSaveToVocabulary = () => {
    const itemSrc = (deepLearningData?.baseWordEs || searchQuery || '').trim();
    const itemTrans = (deepLearningData?.baseWordEt || translationText || '').trim();
    if (!itemSrc && !itemTrans) return;

    setStarredPhrases(current => {
      const exists = current.some(p => p.src.toLowerCase() === itemSrc.toLowerCase());
      if (exists) return current;
      const updated = [{ src: itemSrc, trans: itemTrans, from: srcLang, to: targetLang }, ...current];
      try {
        localStorage.setItem('keeleleek_translator_starred', JSON.stringify(updated));
      } catch (e) {
        console.warn(e);
      }
      return updated;
    });

    if (deepLearningData?.baseWordEt) {
      showToast(`"${deepLearningData.baseWordEt}" guardada en tus frases clave`);
    } else {
      showToast('Frase guardada en tus frases clave');
    }
  };

  return (
    <div className="space-y-12 font-sans text-left select-none">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-slate-900/95 text-white text-xs font-semibold rounded-full shadow-2xs border border-slate-200/70 border border-slate-700 flex items-center gap-2 backdrop-blur-md"
          >
            <CheckCircle2 size={14} className="text-cyan-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cabecera Editorial del Estudio de Traducción */}
      <div className="bg-[#002848] text-white rounded-[36px] p-8 sm:p-10 border border-slate-800 shadow-2xs relative overflow-hidden">
        <div className="max-w-3xl space-y-3 relative z-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-mono font-bold uppercase tracking-widest text-sky-200">
            TÕLKESTUUDIO • APRENDIZAJE PROFUNDO E INMERSIÓN MORFOLÓGICA
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {t.translatorHub.mainTitle}
          </h1>
          <p className="text-sky-100 text-xs sm:text-sm leading-relaxed max-w-2xl">
            {t.translatorHub.mainSubtitle}
          </p>
        </div>
      </div>

      {/* Contenedor Principal del Estudio Traductor */}
      <div className="space-y-6">
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-4 md:gap-3">
          {/* LEFT CARD: INPUT BOX */}
          <div className="w-full md:w-[48.5%] bg-white rounded-[28px] md:rounded-[32px] p-6 shadow-md border border-slate-200/80 flex flex-col justify-between min-h-[270px] md:min-h-[290px] transition-all hover:shadow-2xs border border-slate-200/70 relative">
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

            {/* Teclado de Caracteres Especiales Estonios */}
            <div className="pt-2 pb-1 border-t border-slate-100/90">
              <button
                type="button"
                onClick={() => setShowKeyboard(!showKeyboard)}
                className={`w-full py-1.5 px-3 rounded-xl border text-xs font-mono font-bold transition-all flex items-center justify-between group ${
                  showKeyboard
                    ? 'bg-blue-50/80 border-blue-200 text-[#0072CE]'
                    : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200/80 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <EstoniaFlag />
                  <span className="text-[11px] sm:text-xs font-semibold">Letras especiales estonias (õ, ä, ö, ü, š, ž)</span>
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
                        >
                          {char}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-slate-500">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleVoiceInput}
                  className={`p-2.5 rounded-full transition-all ${
                    isRecording
                      ? 'bg-rose-500 text-white animate-pulse shadow-md'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0072CE]'
                  }`}
                  title="Dictado por voz"
                >
                  {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
                </button>

                <button
                  type="button"
                  disabled={!searchQuery.trim()}
                  onClick={() => speak(searchQuery, srcLang === 'auto' ? 'et' : srcLang)}
                  className="p-2.5 rounded-full text-slate-600 hover:bg-slate-100 hover:text-[#0072CE] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                  title="Escuchar texto de entrada"
                >
                  <Volume2 size={18} />
                </button>

                <button
                  type="button"
                  onClick={handlePasteClipboard}
                  className="px-2.5 py-1 rounded-full hover:bg-slate-100 text-slate-600 text-[11px] font-medium transition-all flex items-center gap-1 font-sans"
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

          {/* CENTRAL FLOATING SWAP BUTTON */}
          <div className="z-20 my-[-10px] md:my-0 flex-shrink-0">
            <button
              type="button"
              onClick={handleSwapLanguages}
              className="w-11 h-11 md:w-12 md:h-12 bg-white text-[#0072CE] hover:bg-[#0072CE] hover:text-white rounded-full shadow-2xs border border-slate-200/70 border border-slate-200/90 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group cursor-pointer"
              title="Intercambiar idiomas"
            >
              <ArrowLeftRight size={18} strokeWidth={2.5} className="group-hover:rotate-180 transition-transform duration-300" />
            </button>
          </div>

          {/* RIGHT CARD: OUTPUT TRANSLATION BOX */}
          <div className="w-full md:w-[48.5%] bg-white rounded-[28px] md:rounded-[32px] p-6 shadow-md border border-slate-200/80 flex flex-col justify-between min-h-[270px] md:min-h-[290px] transition-all hover:shadow-2xs border border-slate-200/70 relative">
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

            <div className="my-3 flex-1">
              {searchError ? (
                <div className="text-rose-600 text-sm font-medium">{searchError}</div>
              ) : translationText ? (
                <div className="space-y-3">
                  <div className="text-slate-900 text-base md:text-xl font-medium leading-relaxed select-text font-sans">
                    {translationText}
                  </div>
                  {localMorphology && (
                    <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200/80 text-xs text-slate-700 font-mono">
                      <strong>Morfología local:</strong> {localMorphology.case || 'Forma base'} · {localMorphology.explanation || localMorphology.translation}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-slate-400 text-base md:text-xl font-normal italic select-none font-sans">
                  {isTranslating ? 'Traduciendo en tiempo real...' : 'La traducción aparecerá aquí...'}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-slate-600">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!translationText.trim()}
                  onClick={() => {
                    if (isPlaying) stop();
                    else speak(translationText, targetLang);
                  }}
                  className={`p-2.5 rounded-full transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
                    isPlaying ? 'bg-cyan-100 text-[#0072CE]' : 'hover:bg-slate-100 text-slate-700'
                  }`}
                  title="Escuchar pronunciación"
                >
                  <Volume2 size={20} className="text-[#0072CE]" />
                </button>

                <div className="flex items-center gap-1 bg-slate-100 rounded-full p-0.5 text-[10px] font-mono font-bold">
                  <button
                    type="button"
                    onClick={() => setSpeechRate(0.6)}
                    className={`px-2 py-0.5 rounded-full transition-all ${
                      speechRate === 0.6 ? 'bg-[#0072CE] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    0.6x
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpeechRate(1.0)}
                    className={`px-2 py-0.5 rounded-full transition-all ${
                      speechRate === 1.0 ? 'bg-[#0072CE] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    1.0x
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={!translationText.trim()}
                  onClick={handleToggleStar}
                  className={`p-2.5 rounded-full transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
                    isStarred ? 'text-amber-500 bg-amber-50' : 'text-slate-500 hover:bg-slate-100 hover:text-amber-500'
                  }`}
                  title="Guardar en Frases Clave"
                >
                  <Star size={18} fill={isStarred ? 'currentColor' : 'none'} />
                </button>

                <button
                  type="button"
                  disabled={!translationText.trim()}
                  onClick={handleCopyTranslation}
                  className="p-2.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#0072CE] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                  title="Copiar traducción"
                >
                  {copied ? <Check size={18} className="text-emerald-600" /> : <Copy size={18} />}
                </button>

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
            className="bg-white rounded-[28px] md:rounded-[34px] border border-slate-200 shadow-md p-6 md:p-8 space-y-6 text-left"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <h3 className="text-base md:text-lg font-bold text-slate-900 tracking-tight font-sans">
                  Explorar y Combinar <span className="text-slate-400 font-mono text-xs md:text-sm font-normal">/ Uuri ja kombineeri</span>
                </h3>
                <p className="text-[11.5px] text-slate-500 font-sans">
                  Profundiza en combinaciones reales de verbos, sustantivos y contexto para: <strong className="text-slate-800 font-mono font-bold">"{deepLearningData.baseWordEt || searchQuery}"</strong>
                </p>
              </div>

              <span className="px-3 py-1 bg-blue-50 text-[#0072CE] border border-blue-200 text-[10.5px] font-mono font-bold rounded-full self-start sm:self-auto">
                Aprendizaje Profundo
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-5">
                <span className="font-mono text-xs font-bold text-slate-800 uppercase tracking-wider block">
                  Palabras Relacionadas <span className="text-slate-400 font-normal">/ Seotud sõnad</span>
                </span>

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
                        <span className="font-bold text-slate-900 group-hover:text-[#0072CE] font-sans">{verb.et}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-slate-400">→ {verb.en || verb.es}</span>
                          <span className="text-[10.5px] text-slate-600 font-medium">({verb.es})</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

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
                        <span className="font-bold text-slate-900 group-hover:text-[#0072CE] font-sans">{noun.et}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-slate-400">→ {noun.en}</span>
                          <span className="text-[10.5px] text-slate-600 font-medium">({noun.es})</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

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

            <div className="pt-4 border-t border-slate-100 flex justify-center">
              <button
                type="button"
                onClick={handleSaveToVocabulary}
                className="w-full py-3 px-6 rounded-xl border border-slate-300 hover:border-slate-800 bg-white hover:bg-slate-900 hover:text-white text-slate-800 font-bold text-xs md:text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-2xs group cursor-pointer"
              >
                <FolderHeart size={16} className="text-[#0072CE] group-hover:text-cyan-400 transition-colors" />
                <span>Añadir a Combinaciones Clave / Lisa põhisõnavarasse</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* 3-ACTION BUTTON BAR (HISTORIAL, FRASES CLAVE, SUGERENCIAS) */}
        <div className="flex justify-center pt-2">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-1.5 flex flex-wrap items-center justify-center gap-1 sm:gap-3 text-xs font-semibold text-slate-700">
            <button
              type="button"
              onClick={() => setActiveBottomTab(activeBottomTab === 'history' ? null : 'history')}
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 font-medium cursor-pointer ${
                activeBottomTab === 'history'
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
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 font-medium cursor-pointer ${
                activeBottomTab === 'starred'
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
              className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 font-medium cursor-pointer ${
                activeBottomTab === 'suggestions'
                  ? 'bg-[#0072CE] text-white shadow-sm font-bold'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              <Lightbulb size={15} />
              <span>Sugerencias</span>
            </button>
          </div>
        </div>

        {/* DRAWER CONTENEDORES PARA HISTORIAL / FRASES CLAVE / SUGERENCIAS */}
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
                  className="text-[11px] text-slate-400 hover:text-rose-600 font-mono cursor-pointer"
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
              className="bg-white rounded-[32px] border border-slate-200 p-6 md:p-7 shadow-md text-left space-y-4 relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center justify-center">
                    <BalticReviewRepeat size={30} />
                  </div>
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
                    className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 rounded-xl font-mono text-[10.5px] font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Download size={12} />
                    <span>Exportar</span>
                  </button>
                  {starredPhrases.length > 0 && (
                    <button
                      type="button"
                      onClick={clearAllStarred}
                      className="px-2.5 py-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-600 rounded-xl font-mono text-[10.5px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                    >
                      <Trash2 size={12} />
                      <span>Limpiar</span>
                    </button>
                  )}
                </div>
              </div>

              {starredPhrases.length === 0 ? (
                <div className="py-8 text-center space-y-2">
                  <p className="text-xs font-bold text-slate-700">No tienes frases clave guardadas todavía</p>
                  <p className="text-[11px] text-slate-400 max-w-sm mx-auto">
                    Traduce cualquier texto y presiona el botón de la estrella en la barra de acciones para tenerla siempre a mano aquí.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
                  {starredPhrases
                    .filter(item => !starredSearchQuery || (item.src && item.src.toLowerCase().includes(starredSearchQuery.toLowerCase())) || (item.trans && item.trans.toLowerCase().includes(starredSearchQuery.toLowerCase())))
                    .map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 bg-slate-50/70 hover:bg-amber-50/50 border border-slate-200 hover:border-amber-400 rounded-2xl transition-all flex flex-col justify-between group space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-0.5 flex-1 min-w-0">
                            <span className="px-1.5 py-0.2 bg-amber-100 text-amber-900 text-[8.5px] font-mono font-bold rounded uppercase">
                              {item.from || 'es'} → {item.to || 'et'}
                            </span>
                            <p className="text-xs font-bold text-slate-900 truncate">{item.src}</p>
                            <p className="text-[11.5px] text-amber-900 font-mono font-medium truncate">{item.trans}</p>
                          </div>

                          <div className="flex items-center gap-1 flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => speak(item.trans)}
                              className="p-1.5 text-slate-500 hover:text-[#0072CE] hover:bg-white rounded-lg transition-all"
                            >
                              <Volume2 size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setSrcLang(item.from || 'es');
                                setTargetLang(item.to || 'et');
                                setSearchQuery(item.src);
                              }}
                              className="p-1.5 text-slate-500 hover:text-[#0072CE] hover:bg-white rounded-lg transition-all"
                            >
                              <ArrowRight size={13} />
                            </button>
                          </div>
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
              className="bg-white rounded-[32px] border border-slate-200 p-6 md:p-7 shadow-md text-left space-y-4 relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center justify-center">
                    <BalticChatBubbles size={30} />
                  </div>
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

                <button
                  type="button"
                  onClick={handleRandomSuggestion}
                  className="px-3.5 py-1.5 bg-[#002244] hover:bg-[#0072CE] text-white rounded-xl font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer self-start md:self-auto"
                >
                  <Shuffle size={13} />
                  <span>Frase Aleatoria</span>
                </button>
              </div>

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
                      className={`px-3 py-1.5 rounded-full font-mono text-[10.5px] font-bold transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer ${
                        isActive
                          ? 'bg-[#002244] text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      <IconComponent size={18} className="flex-shrink-0" />
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 pt-2">
                {smartSuggestionsList
                  .filter(s => activeSuggestionCategory === 'all' || s.category === activeSuggestionCategory)
                  .map((item, idx) => (
                    <LearningCard
                      key={item.id}
                      id={`translator-card-${item.id}`}
                      category={item.tag}
                      level="Práctico"
                      deck="Frases Cotidianas"
                      estonianWord={item.et}
                      translation={currentLang === 'en' ? item.en : item.es}
                      title={item.et}
                      subtitle={currentLang === 'en' ? item.en : item.es}
                      heightClass="min-h-[210px]"
                      paletteIndex={idx}
                      audioText={item.et}
                      ctaLabel="Cargar en Traductor"
                      footerMeta={item.tag}
                      onClick={() => {
                        handleSamplePhraseClick(item.et, 'et', currentLang === 'en' ? 'en' : 'es');
                        showToast('Sugerencia cargada en el traductor');
                      }}
                    />
                  ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Portales Oficiales EKI (Sõnaveeb & Keeleveeb) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-4">
        <div className="md:col-span-6 flex flex-col justify-between p-7 md:p-8 rounded-[36px] bg-white border border-slate-200/80 shadow-sm space-y-5 text-left">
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

        <div className="md:col-span-6 flex flex-col justify-between p-7 md:p-8 rounded-[36px] bg-white border border-slate-200/80 shadow-sm space-y-5 text-left">
          <div className="space-y-3">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight leading-tight">
              {t.proverbsAndLinks.toolsTitle}
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed font-sans">
              Accede directamente a los diccionarios y portales académicos del Eesti Keele Instituut (EKI).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 items-stretch pt-2 border-t border-slate-200/60">
            <a
              href="https://sonaveeb.ee/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 sm:p-6 rounded-[28px] bg-slate-50/70 border border-slate-200 hover:border-[#0072CE] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden text-left"
            >
              <div className="space-y-2.5 relative z-10">
                <span className="px-2.5 py-0.5 bg-[#E3F5F7] text-[#0072CE] text-[9px] font-mono font-black uppercase tracking-wider rounded-full inline-flex items-center gap-1.5">
                  <EstoniaFlag />
                  {t.proverbsAndLinks.sonaveebBadge}
                </span>
                <div>
                  <h4 className="text-sm sm:text-base font-black text-[#002244] font-mono tracking-tight group-hover:text-[#0072CE] transition-colors">
                    {t.proverbsAndLinks.sonaveebTitle}
                  </h4>
                  <p className="text-slate-600 text-[11px] sm:text-xs leading-relaxed font-sans mt-1">
                    {t.proverbsAndLinks.sonaveebDesc}
                  </p>
                </div>
              </div>
              <div className="pt-3 mt-3 border-t border-slate-200/70 flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-[#0072CE] uppercase tracking-wider">
                  {t.proverbsAndLinks.openResource}
                </span>
                <ArrowUpRight size={14} className="text-[#0072CE]" />
              </div>
            </a>

            <a
              href="https://keeleveeb.ee/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 sm:p-6 rounded-[28px] bg-slate-50/70 border border-slate-200 hover:border-[#002244] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden text-left"
            >
              <div className="space-y-2.5 relative z-10">
                <span className="px-2.5 py-0.5 bg-slate-200/70 text-slate-900 text-[9px] font-mono font-black uppercase tracking-wider rounded-full inline-flex items-center gap-1.5">
                  <EstoniaFlag />
                  {t.proverbsAndLinks.keeleveebBadge}
                </span>
                <div>
                  <h4 className="text-sm sm:text-base font-black text-[#002244] font-mono tracking-tight group-hover:text-[#0072CE] transition-colors">
                    {t.proverbsAndLinks.keeleveebTitle}
                  </h4>
                  <p className="text-slate-600 text-[11px] sm:text-xs leading-relaxed font-sans mt-1">
                    {t.proverbsAndLinks.keeleveebDesc}
                  </p>
                </div>
              </div>
              <div className="pt-3 mt-3 border-t border-slate-200/70 flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-slate-900 uppercase tracking-wider">
                  {t.proverbsAndLinks.openResource}
                </span>
                <ArrowUpRight size={14} className="text-slate-800" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TraductorView;

