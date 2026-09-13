import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export const useAdminExamenes = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get all exams (and their associated module)
  const getExamenes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: err } = await supabase
        .from('examenes')
        .select(`
          *,
          modulos ( nombre, id, orden )
        `)
        .order('created_at', { ascending: false });

      if (err) throw err;
      return data || [];
    } catch (err) {
      console.error('Error fetching examenes:', err);
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch modules for dropdowns
  const getModulosList = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('modulos')
        .select('id, nombre, orden')
        .order('orden', { ascending: true });
        
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Error fetching modulos:', err);
      return [];
    }
  }, []);

  // Get all exam questions (from examenes_pool)
  const getPreguntas = useCallback(async (examenId = null) => {
    setLoading(true);
    setError(null);
    try {
      let query = supabase
        .from('examenes_pool')
        .select(`
          *,
          examenes ( titulo )
        `)
        .order('created_at', { ascending: false });

      if (examenId) {
        query = query.eq('examen_id', examenId);
      }

      const { data, error: err } = await query;
      if (err) throw err;
      return data || [];
    } catch (err) {
      console.error('Error fetching preguntas:', err);
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const updatePregunta = async (id, updates) => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: err } = await supabase
        .from('examenes_pool')
        .update(updates)
        .eq('id', id)
        .select();

      if (err) throw err;
      return data?.[0];
    } catch (err) {
      console.error('Error updating pregunta:', err);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deletePregunta = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase
        .from('examenes_pool')
        .delete()
        .eq('id', id);

      if (err) throw err;
      return true;
    } catch (err) {
      console.error('Error deleting pregunta:', err);
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    getExamenes,
    getModulosList,
    getPreguntas,
    updatePregunta,
    deletePregunta
  };
};
