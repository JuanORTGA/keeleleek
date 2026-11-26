import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const CUSTOM_WORDS_KEY = 'keeleleek_vocabulary_words_v1';

const getLocalWords = () => {
  try {
    const raw = localStorage.getItem(CUSTOM_WORDS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveLocalWords = (words) => {
  try {
    localStorage.setItem(CUSTOM_WORDS_KEY, JSON.stringify(words));
  } catch {}
};

export const useAdminVocabulary = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Search words with pagination and filters
  const searchWords = useCallback(async ({ query = '', limit = 50, offset = 0 }) => {
    setLoading(true);
    setError(null);
    let dbWords = [];
    let dbCount = 0;

    try {
      let supabaseQuery = supabase
        .from('palabras')
        .select('*', { count: 'exact' });

      if (query) {
        supabaseQuery = supabaseQuery.or(`palabra.ilike.%${query}%,traduccion.ilike.%${query}%`);
      }

      const { data, count, error: fetchError } = await supabaseQuery
        .order('palabra', { ascending: true })
        .range(offset, offset + limit - 1);

      if (!fetchError && data) {
        dbWords = data;
        dbCount = count || data.length;
      }
    } catch (err) {
      console.warn('Error fetching words from Supabase, using local cache:', err);
    } finally {
      setLoading(false);
    }

    const localWords = getLocalWords().filter(w => {
      if (!query) return true;
      const q = query.toLowerCase();
      return (w.palabra || '').toLowerCase().includes(q) || (w.traduccion || '').toLowerCase().includes(q);
    });

    const mergedMap = new Map();
    [...dbWords, ...localWords].forEach(w => {
      if (w) mergedMap.set(w.id || w.palabra, w);
    });
    const combined = Array.from(mergedMap.values());

    return { data: combined, count: Math.max(dbCount, combined.length) };
  }, []);

  // Fetch all cases for a specific word
  const getWordCases = useCallback(async (palabraId) => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('casos_palabras')
        .select('*')
        .eq('palabra_id', palabraId)
        .order('caso_nombre');

      if (fetchError) throw fetchError;
      return data;
    } catch (err) {
      console.error('Error fetching word cases:', err);
      setError(err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Update a single case
  const updateWordCase = useCallback(async (casoId, updates) => {
    try {
      const { data, error: updateError } = await supabase
        .from('casos_palabras')
        .update(updates)
        .eq('id', casoId)
        .select();

      if (updateError) throw updateError;
      return data[0];
    } catch (err) {
      console.error('Error updating word case:', err);
      throw err;
    }
  }, []);

  // Update the word itself (e.g. adding audio_url)
  const updateWord = useCallback(async (palabraId, updates) => {
    let updatedData = null;
    try {
      const { data, error: updateError } = await supabase
        .from('palabras')
        .update(updates)
        .eq('id', palabraId)
        .select();

      if (!updateError && data && data[0]) updatedData = data[0];
    } catch (err) {
      console.warn('Error updating word in Supabase, updating localStorage:', err);
    }

    const currentLocal = getLocalWords();
    const idx = currentLocal.findIndex(w => w.id === palabraId || w.palabra === palabraId);
    if (idx >= 0) {
      currentLocal[idx] = { ...currentLocal[idx], ...updates };
      saveLocalWords(currentLocal);
      return currentLocal[idx];
    }
    return updatedData || { id: palabraId, ...updates };
  }, []);

  // Delete a word completely
  const deleteWord = useCallback(async (palabraId) => {
    try {
      await supabase
        .from('palabras')
        .delete()
        .eq('id', palabraId);
    } catch (err) {
      console.warn('Error deleting word in Supabase:', err);
    }

    const currentLocal = getLocalWords().filter(w => w.id !== palabraId && w.palabra !== palabraId);
    saveLocalWords(currentLocal);
    return true;
  }, []);
  
  // Create a new word
  const createWord = useCallback(async (wordData) => {
    let created = null;
    try {
      const { data, error: createError } = await supabase
        .from('palabras')
        .insert([wordData])
        .select();

      if (!createError && data && data[0]) created = data[0];
    } catch (err) {
      console.warn('Error creating word in Supabase, saving to localStorage:', err);
    }

    const record = created || { id: `word-${Date.now()}`, ...wordData };
    const currentLocal = getLocalWords();
    currentLocal.unshift(record);
    saveLocalWords(currentLocal);
    return record;
  }, []);
  
  // Add a new case for a word if it doesn't exist
  const createWordCase = useCallback(async (palabraId, casoData) => {
    try {
      const { data, error: createError } = await supabase
        .from('casos_palabras')
        .insert([
          { palabra_id: palabraId, ...casoData }
        ])
        .select();

      if (createError) throw createError;
      return data[0];
    } catch (err) {
      console.error('Error creating word case:', err);
      throw err;
    }
  }, []);

  return {
    loading,
    error,
    searchWords,
    getWordCases,
    updateWordCase,
    createWordCase,
    updateWord,
    createWord,
    deleteWord
  };
};
