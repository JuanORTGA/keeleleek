import { create } from 'zustand';
import { appTranslations } from '../data/appTranslations';

const getInitialLanguage = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const saved = localStorage.getItem('keeleleek_lang');
      if (saved && (saved === 'es' || saved === 'en' || saved === 'et')) {
        return saved;
      }
    } catch (e) {
      // Ignore security errors in sandboxed iframes or private mode
    }
  }
  return 'es';
};

export const useLanguageStore = create((set, get) => ({
  currentLang: getInitialLanguage(),

  setLanguage: (lang) => {
    if (lang !== 'es' && lang !== 'en' && lang !== 'et') return;
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        localStorage.setItem('keeleleek_lang', lang);
        localStorage.setItem('keeleleek_landing_lang', lang);
      } catch (e) {
        // Ignore quota/security errors
      }
    }
    set({ currentLang: lang });
  },

  // Helper function to get translation by key
  t: (key) => {
    const lang = get().currentLang;
    const dict = appTranslations[lang] || appTranslations.es;
    return dict[key] || appTranslations.es[key] || key;
  }
}));

export const useTranslation = () => {
  const currentLang = useLanguageStore((s) => s.currentLang);
  const setLanguage = useLanguageStore((s) => s.setLanguage);
  const dict = appTranslations[currentLang] || appTranslations.es;
  const t = (key) => dict[key] || appTranslations.es[key] || key;
  return { t, currentLang, setLanguage };
};

export default useLanguageStore;
