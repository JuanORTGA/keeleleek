import { supabase } from '../lib/supabase';
import { VOCABULARY_CATEGORIES } from '../data/vocabularyCategories';
import { dictionary } from '../data/dictionary';
import { wordsOfTheDay } from '../data/wordsOfTheDay';

const THEMES_STORAGE_KEY = 'keeleleek_vocabulary_themes_v1';
const CUSTOM_WORDS_KEY = 'keeleleek_vocabulary_words_v1';

const getCustomLocalWords = () => {
  try {
    const raw = localStorage.getItem(CUSTOM_WORDS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const vocabularyService = {
  // Lista todas las categorías temáticas (Supabase con fallback a localStorage y categorías predefinidas)
  async getCategories() {
    try {
      const { data, error } = await supabase
        .from('temas')
        .select('*')
        .order('nombre', { ascending: true });

      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (err) {
      console.warn('Supabase getCategories fallback to local categories:', err.message);
    }

    // Fallback a localStorage para que los cambios en el panel admin persistan inmediatamente
    try {
      const saved = localStorage.getItem(THEMES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Error leyendo temas de localStorage:', e);
    }

    return VOCABULARY_CATEGORIES;
  },

  // Guarda o actualiza un tema/categoría (con imagen, icono, descripción, nivel)
  async saveCategory(category) {
    // 1. Guardar en Supabase si la tabla existe
    try {
      if (category.id && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(category.id)) {
        await supabase.from('temas').upsert(category);
      } else {
        await supabase.from('temas').insert([category]);
      }
    } catch (err) {
      console.warn('Supabase saveCategory fallback:', err.message);
    }

    // 2. Persistir siempre en localStorage para disponibilidad y pruebas en vivo
    const current = await this.getCategories();
    let updated;
    const exists = current.some(c => c.id === category.id);
    if (exists) {
      updated = current.map(c => c.id === category.id ? { ...c, ...category } : c);
    } else {
      updated = [...current, { ...category, id: category.id || `tema-${Date.now()}` }];
    }
    localStorage.setItem(THEMES_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
    return updated;
  },

  // Elimina un tema/categoría
  async deleteCategory(categoryId) {
    try {
      await supabase.from('temas').delete().eq('id', categoryId);
    } catch (err) {
      console.warn('Supabase deleteCategory fallback:', err.message);
    }

    const current = await this.getCategories();
    const updated = current.filter(c => c.id !== categoryId);
    localStorage.setItem(THEMES_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
    return updated;
  },

  // Obtiene palabras por categoría temática o nivel
  async getWordsByCategory(categoryOrId, level = null) {
    const catId = typeof categoryOrId === 'object' && categoryOrId ? categoryOrId.id : categoryOrId;
    const catName = typeof categoryOrId === 'object' && categoryOrId ? categoryOrId.nombre : null;
    const tagsToTry = [catId, catName].filter(Boolean).map(s => String(s).toLowerCase());

    const customWords = getCustomLocalWords().filter(w => {
      if (!tagsToTry.length) return true;
      const wCat = (w.categoria || '').toLowerCase();
      const wTags = Array.isArray(w.etiquetas) ? w.etiquetas.map(t => String(t).toLowerCase()) : [];
      return tagsToTry.some(tag => wCat.includes(tag) || wTags.includes(tag));
    });

    try {
      // 1. Si es un UUID (como en la tabla temas), buscar a través de palabras_temas
      if (catId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(catId)) {
        const { data: joinData, error: joinErr } = await supabase
          .from('palabras_temas')
          .select('palabra_id, palabras(*)')
          .eq('tema_id', catId);

        if (!joinErr && joinData && joinData.length > 0) {
          const extracted = joinData.map(item => item.palabras).filter(Boolean);
          if (extracted.length > 0) return [...customWords, ...extracted];
        }
      }

      // 2. Buscar por etiquetas array en la tabla palabras (por id o nombre)
      for (const tag of tagsToTry) {
        const { data: tagData, error: tagErr } = await supabase
          .from('palabras')
          .select('*')
          .contains('etiquetas', [tag]);

        if (!tagErr && tagData && tagData.length > 0) {
          return [...customWords, ...tagData];
        }
      }

      // 3. Fallback directo a palabras de nivel si se especifica
      let query = supabase.from('palabras').select('*');
      if (level) {
        query = query.eq('nivel', level);
      }
      const { data, error } = await query.order('palabra', { ascending: true }).limit(30);
      if (!error && data && data.length > 0) {
        return [...customWords, ...data];
      }
    } catch (err) {
      console.warn(`Supabase getWordsByCategory(${catId}) fallback:`, err.message);
    }

    // Fallback a diccionario local transformado
    const localWords = Object.values(dictionary).map(item => ({
      id: item.word,
      palabra: item.word,
      traduccion: item.translation,
      categoria: item.type || 'sustantivo',
      nivel: 'A1',
      nominativo: item.nom || item.word,
      genitivo: item.gen || `${item.word}i`,
      partitivo: item.part || `${item.word}it`,
      ejemplo: `See on ${item.word}.`,
      ejemplo_es: `Esto es ${item.translation}.`
    }));

    return [...customWords, ...localWords];
  },

  // Búsqueda global de palabras en estonio, español o inglés
  async searchWords(query) {
    if (!query || !query.trim()) return [];
    const q = query.trim().toLowerCase();

    const customMatches = getCustomLocalWords().filter(
      w => (w.palabra || '').toLowerCase().includes(q) || (w.traduccion || '').toLowerCase().includes(q)
    );

    try {
      const { data, error } = await supabase
        .from('palabras')
        .select('*')
        .or(`palabra.ilike.%${q}%,traduccion.ilike.%${q}%`)
        .limit(20);

      if (!error && data && data.length > 0) {
        return [...customMatches, ...data];
      }
    } catch (err) {
      console.warn('Supabase searchWords fallback:', err.message);
    }

    // Fallback local
    const dictMatches = Object.values(dictionary)
      .filter(w => w.word.toLowerCase().includes(q) || w.translation.toLowerCase().includes(q))
      .slice(0, 20)
      .map(w => ({
        id: w.word,
        palabra: w.word,
        traduccion: w.translation,
        categoria: w.type || 'sustantivo'
      }));

    return [...customMatches, ...dictMatches];
  },

  // Palabra del día actual (rotativa)
  getWordOfTheDay() {
    const dayOfMonth = new Date().getDate(); // 1 a 31
    const index = (dayOfMonth - 1) % wordsOfTheDay.length;
    return wordsOfTheDay[index] || wordsOfTheDay[0];
  }
};

export default vocabularyService;
