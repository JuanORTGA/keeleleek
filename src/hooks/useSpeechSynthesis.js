import { useState, useEffect, useCallback, useRef } from 'react';
import { useUIStore } from '../stores/useUIStore';

/**
 * Enhanced Speech Synthesis Hook for Keeleleek:
 * - High-definition Spanish & English native voice selection.
 * - Ultra-clear Estonian Neural TTS playback with fallback to Web Speech API.
 * - Eliminates voice distortion and robotic accents.
 */
export const useSpeechSynthesis = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [voices, setVoices] = useState([]);
  const speechRate = useUIStore((state) => state.speechRate) || 1.0;
  const activeAudioRef = useRef(null);

  // Load all available system voices
  const loadVoices = useCallback(() => {
    if (!('speechSynthesis' in window)) return;
    const available = window.speechSynthesis.getVoices() || [];
    setVoices(available);
  }, []);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    loadVoices();
    
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, [loadVoices]);

  // Helper: Detect language if not explicitly provided
  const detectLanguage = (text, defaultLang = 'et') => {
    if (!text || typeof text !== 'string') return defaultLang;
    const clean = text.trim();
    
    // Estonian distinctive characters: õ, ä, ö, ü, š, ž
    if (/[õäöüšžÕÄÖÜŠŽ]/.test(clean)) return 'et';
    
    // Spanish distinctive characters: ñ, á, é, í, ó, ú, ¿, ¡
    if (/[ñáéíóú¿¡ÑÁÉÍÓÚ]/.test(clean)) return 'es';

    return defaultLang;
  };

  // Find best voice for a specific language
  const getBestVoiceForLang = useCallback((langCode) => {
    if (!voices || voices.length === 0) return null;
    const code = (langCode || 'et').toLowerCase();

    if (code.startsWith('es')) {
      // Prioritize natural Spanish voices (Google, Microsoft, Apple, natural)
      return (
        voices.find(v => (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Online')) && v.lang.startsWith('es')) ||
        voices.find(v => v.lang.startsWith('es')) ||
        null
      );
    }

    if (code.startsWith('en')) {
      return (
        voices.find(v => (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Jenny')) && v.lang.startsWith('en')) ||
        voices.find(v => v.lang.startsWith('en')) ||
        null
      );
    }

    if (code.startsWith('et')) {
      // Look for native Estonian voice first
      const nativeEstonian = voices.find(v => v.lang.startsWith('et') || v.lang.toLowerCase().includes('ee'));
      if (nativeEstonian) return nativeEstonian;

      // Finnish is phonetically closest to Estonian as speech synthesizer fallback
      const finnishVoice = voices.find(v => v.lang.startsWith('fi'));
      if (finnishVoice) return finnishVoice;
    }

    return null;
  }, [voices]);

  const stop = useCallback(() => {
    // Stop HTML5 Audio if playing
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current = null;
    }
    // Stop Web Speech API
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, []);

  const speak = useCallback((text, explicitLang = null) => {
    if (!text || typeof text !== 'string') return;
    const cleanText = text.trim();
    if (!cleanText) return;

    // Stop any currently playing audio
    stop();

    const targetLang = (explicitLang || detectLanguage(cleanText, 'et')).toLowerCase();

    // 1. FOR ESTONIAN: Try Google's High-Fidelity Neural Estonian TTS stream first for natural human pronunciation
    if (targetLang.startsWith('et')) {
      try {
        const encodedText = encodeURIComponent(cleanText.slice(0, 200));
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=et&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        activeAudioRef.current = audio;
        
        audio.playbackRate = speechRate || 1.0;
        
        audio.onplay = () => setIsPlaying(true);
        audio.onended = () => {
          setIsPlaying(false);
          activeAudioRef.current = null;
        };
        audio.onerror = () => {
          // Fallback to Web Speech API if network audio fails
          fallbackWebSpeech(cleanText, 'et-EE');
        };

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // If browser autoplay blocks audio stream, fallback to speech synthesis
            fallbackWebSpeech(cleanText, 'et-EE');
          });
        }
        return;
      } catch (err) {
        console.warn('Neural audio stream error, falling back to Web Speech API:', err);
      }
    }

    // 2. FOR SPANISH, ENGLISH & FALLBACKS: Use Web Speech API with the highest quality matching voice
    const langTag = targetLang.startsWith('es') ? 'es-ES' : targetLang.startsWith('en') ? 'en-US' : 'et-EE';
    fallbackWebSpeech(cleanText, langTag);
  }, [speechRate, getBestVoiceForLang, stop]);

  const fallbackWebSpeech = (cleanText, langTag) => {
    if (!('speechSynthesis' in window)) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    const chosenVoice = getBestVoiceForLang(langTag);

    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;
    } else {
      utterance.lang = langTag;
    }

    // Calibrate natural cadence
    utterance.rate = Math.max(0.85, Math.min(1.2, speechRate * 0.95));
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = (e) => {
      console.warn('Speech synthesis utterance error:', e);
      setIsPlaying(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  return {
    speak,
    stop,
    isPlaying,
    voiceName: 'Voz HD Inteligente (Estonio, Español, Inglés)'
  };
};
