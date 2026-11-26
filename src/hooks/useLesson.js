import { useMemo } from 'react';
import {
  useModulesQuery,
  useLessonQuery,
  useSavedVocabularyQuery,
  useDueVocabularyQuery,
  useSaveWordMutation,
  useRemoveWordMutation,
  useReviewWordSRSMutation,
} from '../queries/useLessonQueries';
import { useAuthContext } from '../context/AuthContext';

export const useLesson = (lessonId = null) => {
  const { user } = useAuthContext();
  const userId = user?.id || null;

  // React Query fetching with cache and automatic background re-fetch
  const modulesQuery = useModulesQuery();
  const lessonQuery = useLessonQuery(lessonId);
  const vocabQuery = useSavedVocabularyQuery(userId);
  const dueVocabQuery = useDueVocabularyQuery(userId);

  const saveWordMutation = useSaveWordMutation();
  const removeWordMutation = useRemoveWordMutation();
  const reviewWordMutation = useReviewWordSRSMutation();

  const modules = useMemo(() => modulesQuery.data || [], [modulesQuery.data]);
  const currentLesson = useMemo(() => lessonQuery.data || null, [lessonQuery.data]);
  const savedVocabulary = useMemo(() => vocabQuery.data || [], [vocabQuery.data]);
  const dueVocabulary = useMemo(() => dueVocabQuery.data || [], [dueVocabQuery.data]);

  const handleSaveWord = async (word) => {
    return await saveWordMutation.mutateAsync({ userId, word, lessonId });
  };

  const handleRemoveWord = async (word) => {
    return await removeWordMutation.mutateAsync({ userId, word });
  };

  const handleReviewWordSRS = async (palabra, srsData) => {
    return await reviewWordMutation.mutateAsync({ userId, palabra, srsData });
  };

  const isWordSaved = (word) => {
    if (!word) return false;
    return savedVocabulary.some((v) => (v.palabra || '').toLowerCase() === word.toLowerCase());
  };

  return {
    modules,
    currentLesson,
    savedVocabulary,
    dueVocabulary,
    dueVocabularyLoading: dueVocabQuery.isLoading,
    lessonLoading: modulesQuery.isLoading || (Boolean(lessonId) && lessonQuery.isLoading),
    lessonError: modulesQuery.error || lessonQuery.error || null,
    refetchModules: modulesQuery.refetch,
    refetchLesson: lessonQuery.refetch,
    refetchDueVocabulary: dueVocabQuery.refetch,
    saveWord: handleSaveWord,
    removeWord: handleRemoveWord,
    reviewWordSRS: handleReviewWordSRS,
    isWordSaved,
  };
};

export default useLesson;
