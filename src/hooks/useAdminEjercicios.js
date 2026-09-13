import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export const useAdminEjercicios = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get all exercises (optionally filter by lesson)
  const getEjercicios = useCallback(async (lessonId = null) => {
    setLoading(true);
    setError(null);
    try {
      let query = supabase
        .from('ejercicios_cuaderno')
        .select(`
          *,
          lecciones ( titulo, modulo_id )
        `)
        .order('created_at', { ascending: false });
        
      if (lessonId) {
        query = query.eq('leccion_id', lessonId);
      }

      const { data, error: err } = await query;

      if (err) throw err;
      return data || [];
    } catch (err) {
      console.error('Error fetching ejercicios:', err);
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new exercise
  const createEjercicio = async (ejercicioData) => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: err } = await supabase
        .from('ejercicios_cuaderno')
        .insert([ejercicioData])
        .select();

      if (err) throw err;
      return data?.[0];
    } catch (err) {
      console.error('Error creating ejercicio:', err);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Update an exercise
  const updateEjercicio = async (id, updates) => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: err } = await supabase
        .from('ejercicios_cuaderno')
        .update(updates)
        .eq('id', id)
        .select();

      if (err) throw err;
      return data?.[0];
    } catch (err) {
      console.error('Error updating ejercicio:', err);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Delete an exercise
  const deleteEjercicio = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const { error: err } = await supabase
        .from('ejercicios_cuaderno')
        .delete()
        .eq('id', id);

      if (err) throw err;
      return true;
    } catch (err) {
      console.error('Error deleting ejercicio:', err);
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Fetch lessons for the dropdown
  const getLeccionesList = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('lecciones')
        .select('id, titulo, modulo_id')
        .order('modulo_id', { ascending: true })
        .order('orden', { ascending: true });
        
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Error fetching lecciones:', err);
      return [];
    }
  }, []);

  return {
    loading,
    error,
    getEjercicios,
    createEjercicio,
    updateEjercicio,
    deleteEjercicio,
    getLeccionesList
  };
};
