import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export const useAdminVocabulary = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Search words with pagination and filters
  const searchWords = useCallback(async ({ query = '', limit = 50, offset = 0 }) => {
    setLoading(true);
    setError(null);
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

      if (fetchError) throw fetchError;
      return { data, count };
    } catch (err) {
      console.error('Error fetching words:', err);
      setError(err);
      return { data: [], count: 0 };
    } finally {
      setLoading(false);
    }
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
    try {
      const { data, error: updateError } = await supabase
        .from('palabras')
        .update(updates)
        .eq('id', palabraId)
        .select();

      if (updateError) throw updateError;
      return data[0];
    } catch (err) {
      console.error('Error updating word:', err);
      throw err;
    }
  }, []);

  // Delete a word completely
  const deleteWord = useCallback(async (palabraId) => {
    try {
      const { error: deleteError } = await supabase
        .from('palabras')
        .delete()
        .eq('id', palabraId);

      if (deleteError) throw deleteError;
      return true;
    } catch (err) {
      console.error('Error deleting word:', err);
      throw err;
    }
  }, []);
  
  // Create a new word
  const createWord = useCallback(async (wordData) => {
    try {
      const { data, error: createError } = await supabase
        .from('palabras')
        .insert([wordData])
        .select();

      if (createError) throw createError;
      return data[0];
    } catch (err) {
      console.error('Error creating word:', err);
      throw err;
    }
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
