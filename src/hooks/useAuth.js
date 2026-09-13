import { useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { useProgressStore } from '../stores/useProgressStore';
import { useLessonStore } from '../stores/useLessonStore';

export const useAuth = () => {
  const { user, profile, setUser, fetchProgress } = useProgressStore();
  const { fetchSavedVocabulary } = useLessonStore();
  const [authLoading, setAuthLoading] = useState(true);

  // Check real auth state on mount
  useEffect(() => {
    let isMounted = true;
    const checkAuth = async () => {
      try {
        const currentUser = await authService.getCurrentUser();
        if (currentUser) {
          if (isMounted) setUser(currentUser);
          await fetchProgress(currentUser.id);
          await fetchSavedVocabulary(currentUser.id);
        } else {
          // If no session exists, user is NULL (unauthenticated)
          if (isMounted) setUser(null);
        }
      } catch (err) {
        console.error('Auth check error:', err);
        if (isMounted) setUser(null);
      } finally {
        if (isMounted) setAuthLoading(false);
      }
    };

    checkAuth();
    return () => { isMounted = false; };
  }, [setUser, fetchProgress, fetchSavedVocabulary]);

  const login = async (email, password) => {
    setAuthLoading(true);
    try {
      const { user: loggedUser, profile: userProfile } = await authService.login(email, password);
      setUser(loggedUser);
      if (loggedUser && loggedUser.id) {
        await fetchProgress(loggedUser.id);
        await fetchSavedVocabulary(loggedUser.id);
      }
      return { user: loggedUser, profile: userProfile };
    } finally {
      setAuthLoading(false);
    }
  };

  const register = async (email, password, nombreUsuario) => {
    setAuthLoading(true);
    try {
      const { user: registeredUser, profile: userProfile } = await authService.register(email, password, nombreUsuario);
      setUser(registeredUser);
      if (registeredUser && registeredUser.id) {
        await fetchProgress(registeredUser.id);
        await fetchSavedVocabulary(registeredUser.id);
      }
      return { user: registeredUser, profile: userProfile };
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    setAuthLoading(true);
    try {
      localStorage.removeItem('keeleleek_logged_in');
      await authService.logout();
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  };

  return {
    user,
    profile,
    authLoading,
    login,
    register,
    logout,
    isDemo: authService.isDemoMode || (user?.isDemo)
  };
};

export default useAuth;
