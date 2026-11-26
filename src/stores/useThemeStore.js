import { create } from 'zustand';

const getInitialTheme = () => {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      return localStorage.getItem('keeleleek_theme') || 'dark';
    } catch {
      return 'dark';
    }
  }
  return 'dark';
};

export const useThemeStore = create((set, get) => ({
  theme: getInitialTheme(),
  
  toggleTheme: () => {
    const nextTheme = get().theme === 'dark' ? 'light' : 'dark';
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('keeleleek_theme', nextTheme);
      } catch {
        // silent
      }
    }
    
    // Sync class on document root
    if (typeof window !== 'undefined' && window.document) {
      const root = window.document.documentElement;
      if (nextTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
    
    set({ theme: nextTheme });
  },

  initTheme: () => {
    const currentTheme = get().theme;
    if (typeof window !== 'undefined' && window.document) {
      const root = window.document.documentElement;
      if (currentTheme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }
}));
