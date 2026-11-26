import { useAuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const {
    user,
    profile,
    session,
    loading,
    isAdmin,
    signIn,
    signUp,
    signOut,
    isSupabaseConfigured,
  } = useAuthContext();

  const login = async (email, password) => {
    return await signIn(email, password);
  };

  const register = async (email, password, nombreUsuario) => {
    return await signUp(email, password, nombreUsuario);
  };

  const logout = async () => {
    return await signOut();
  };

  return {
    user,
    profile,
    session,
    authLoading: loading,
    isAdmin,
    isSupabaseConfigured,
    login,
    register,
    logout,
    signIn,
    signUp,
    signOut,
  };
};

export default useAuth;
