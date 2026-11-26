import { useQuery } from '@tanstack/react-query';
import { examService } from '../services/examService';

export const EXAM_QUERY_KEYS = {
  exam: (moduleId) => ['exam', moduleId],
};

export const useExamQuery = (moduleId) => {
  return useQuery({
    queryKey: EXAM_QUERY_KEYS.exam(moduleId),
    queryFn: async () => {
      if (!moduleId) return null;
      return await examService.getExamByModuleId(moduleId);
    },
    enabled: Boolean(moduleId),
    staleTime: 10 * 60 * 1000,
  });
};

