import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';

/**
 * Consulta de los 14 casos de una palabra directamente desde la base de datos `casos_palabras`
 * 
 * REGLA PEDAGÓGICA (FASE 9):
 * Estrictamente Database-First. Si la palabra tiene registros en `casos_palabras`,
 * se devuelven intactos. Si devuelve 0 filas, devuelve `[]`.
 * NUNCA se generan declinaciones automáticas sintéticas para evitar errores de gradación (astmevaheldus).
 */
export const useWordCasesQuery = (palabraId, palabraTexto) => {
  return useQuery({
    queryKey: ['word-cases', palabraId, palabraTexto],
    queryFn: async () => {
      if (!palabraId && !palabraTexto) return [];

      let targetPalabraId = palabraId;

      // Si no tenemos palabraId pero sí la palabra en texto nominativo, buscar primero en la tabla palabras
      if (!targetPalabraId && palabraTexto) {
        const { data: palabraRow, error: pError } = await supabase
          .from('palabras')
          .select('id')
          .ilike('palabra', palabraTexto.trim())
          .limit(1)
          .maybeSingle();

        if (!pError && palabraRow?.id) {
          targetPalabraId = palabraRow.id;
        }
      }

      if (!targetPalabraId) {
        return [];
      }

      const { data, error } = await supabase
        .from('casos_palabras')
        .select('*')
        .eq('palabra_id', targetPalabraId);

      if (error) {
        console.warn(`[useWordCasesQuery] No se pudieron cargar los casos para ${palabraTexto || palabraId}:`, error);
        return [];
      }

      return data || [];
    },
    enabled: Boolean(palabraId || palabraTexto),
    staleTime: 10 * 60 * 1000,
  });
};

