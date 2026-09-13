import { useEffect } from 'react';
import { useLessonStore } from '../stores/useLessonStore';
import { useProgressStore } from '../stores/useProgressStore';

export const useLesson = (lessonId = null) => {
  const { user } = useProgressStore();
  const {
    modules,
    currentLesson,
    savedVocabulary,
    isLoading,
    error,
    fetchModules,
    setCurrentLesson,
    fetchSavedVocabulary,
    saveWord,
    removeWord
  } = useLessonStore();

  useEffect(() => {
    if (modules.length === 0) {
      fetchModules();
    }
  }, [modules, fetchModules]);

  useEffect(() => {
    if (lessonId) {
      setCurrentLesson(lessonId);
    }
  }, [lessonId, setCurrentLesson]);

  useEffect(() => {
    const userId = user ? user.id : 'demo-user-123';
    fetchSavedVocabulary(userId);
  }, [user, fetchSavedVocabulary]);

  const handleSaveWord = async (word) => {
    const userId = user ? user.id : 'demo-user-123';
    await saveWord(userId, word, lessonId);
  };

  const handleRemoveWord = async (word) => {
    const userId = user ? user.id : 'demo-user-123';
    await removeWord(userId, word);
  };

  const isWordSaved = (word) => {
    return savedVocabulary.some(v => v.palabra.toLowerCase() === word.toLowerCase());
  };

  return {
    modules,
    currentLesson,
    savedVocabulary,
    lessonLoading: isLoading,
    lessonError: error,
    saveWord: handleSaveWord,
    removeWord: handleRemoveWord,
    isWordSaved
  };
};
