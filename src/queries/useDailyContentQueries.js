import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

export const DAILY_CONTENT_KEYS = {
  all: ['daily-content'],
  byType: (tipo) => ['daily-content', tipo],
  adminAll: ['daily-content-admin'],
};

/**
 * Consulta de contenido diario para estudiantes (solo elementos activos)
 * Respetando Supabase-First: si Supabase falla, devuelve error para UI de reintento.
 */
export const useDailyContentQuery = (tipo) => {
  return useQuery({
    queryKey: tipo ? DAILY_CONTENT_KEYS.byType(tipo) : DAILY_CONTENT_KEYS.all,
    queryFn: async () => {
      let query = supabase
        .from('contenido_diario')
        .select('*')
        .eq('activo', true)
        .order('orden', { ascending: true });

      if (tipo) {
        query = query.eq('tipo', tipo);
      }

      const { data, error } = await query;
      if (error) {
        console.error(`[useDailyContentQuery] Error consultando contenido (${tipo || 'todos'}):`, error);
        throw error;
      }
      return data || [];
    },
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Consulta completa para el panel de administración (incluye inactivos)
 */
export const useAllDailyContentAdminQuery = () => {
  return useQuery({
    queryKey: DAILY_CONTENT_KEYS.adminAll,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('contenido_diario')
        .select('*')
        .order('tipo', { ascending: true })
        .order('orden', { ascending: true });

      if (error) {
        console.error('[useAllDailyContentAdminQuery] Error consultando admin:', error);
        throw error;
      }
      return data || [];
    },
    staleTime: 60 * 1000,
  });
};

/**
 * Mutación para crear nuevo contenido diario (Admin)
 */
export const useCreateDailyContentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newItem) => {
      const { data, error } = await supabase
        .from('contenido_diario')
        .insert([{
          ...newItem,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DAILY_CONTENT_KEYS.all });
      queryClient.invalidateQueries({ queryKey: DAILY_CONTENT_KEYS.adminAll });
    },
  });
};

/**
 * Mutación para actualizar contenido diario existente (Admin)
 */
export const useUpdateDailyContentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, updates }) => {
      const { data, error } = await supabase
        .from('contenido_diario')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DAILY_CONTENT_KEYS.all });
      queryClient.invalidateQueries({ queryKey: DAILY_CONTENT_KEYS.adminAll });
    },
  });
};

/**
 * Mutación para eliminar contenido diario (Admin)
 */
export const useDeleteDailyContentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      const { error } = await supabase
        .from('contenido_diario')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DAILY_CONTENT_KEYS.all });
      queryClient.invalidateQueries({ queryKey: DAILY_CONTENT_KEYS.adminAll });
    },
  });
};

