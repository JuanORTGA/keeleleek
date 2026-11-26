import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Carga inicial de sesión y perfil desde Supabase
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    // Timer de seguridad maestro: NUNCA dejar el estado de carga bloqueado más de 2.5s
    const safetyTimer = setTimeout(() => {
      if (isMounted) {
        console.warn('[Keeleleek Auth] Tiempo de espera inicial de sesión agotado (2.5s). Desbloqueando UI.');
        setLoading(false);
      }
    }, 2500);

    const fetchProfile = async (userId) => {
      try {
        const queryPromise = supabase
          .from('users')
          .select('*')
          .eq('id', userId)
          .maybeSingle();

        const timeoutPromise = new Promise((resolve) => setTimeout(() => resolve({ data: null, error: null }), 1500));
        const { data, error } = await Promise.race([queryPromise, timeoutPromise]);

        if (error) throw error;
        if (isMounted && data) setProfile(data);
      } catch (err) {
        console.warn('Error fetching profile from Supabase:', err.message);
        if (isMounted) setProfile(null);
      }
    };

    const initializeAuth = async () => {
      try {
        const sessionPromise = supabase.auth.getSession();
        const timeoutPromise = new Promise((resolve) =>
          setTimeout(() => resolve({ data: { session: null }, error: null }), 2000)
        );

        const { data: { session: initialSession }, error } = await Promise.race([sessionPromise, timeoutPromise]);
        if (error) throw error;

        if (isMounted) {
          setSession(initialSession);
          setUser(initialSession?.user || null);
        }

        if (initialSession?.user?.id) {
          await fetchProfile(initialSession.user.id);
        }
      } catch (err) {
        console.error('Error inicializando sesión de Supabase:', err);
        if (isMounted) {
          setSession(null);
          setUser(null);
          setProfile(null);
        }
      } finally {
        if (isMounted) {
          clearTimeout(safetyTimer);
          setLoading(false);
        }
      }
    };

    initializeAuth();

    // Listener de cambios de autenticación en tiempo real
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, currentSession) => {
      if (!isMounted) return;

      setSession(currentSession);
      setUser(currentSession?.user || null);

      if (currentSession?.user?.id) {
        await fetchProfile(currentSession.user.id);
      } else {
        setProfile(null);
      }

      clearTimeout(safetyTimer);
      setLoading(false);
    });

    return () => {
      isMounted = false;
      clearTimeout(safetyTimer);
      subscription?.unsubscribe();
    };
  }, []);

  const signIn = async (email, password) => {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Supabase no está configurado. Revisa las variables VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en el archivo .env');
    }

    console.log('[Keeleleek Auth] Iniciando signInWithPassword para:', email.trim());

    // Timeout de 15 segundos para evitar que la interfaz quede congelada indefinidamente
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(
        () =>
          reject(
            new Error(
              'Tiempo de espera agotado (15s) al conectar con Supabase. Revisa tu conexión a internet o verifica si tu proyecto en Supabase está activo.'
            )
          ),
        15000
      )
    );

    const authPromise = supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    const { data, error } = await Promise.race([authPromise, timeoutPromise]);

    if (error) {
      console.error('[Keeleleek Auth] Error en signInWithPassword:', error);
      throw error;
    }

    console.log('[Keeleleek Auth] Autenticación exitosa en Supabase Auth. User ID:', data?.user?.id);

    let userProfile = null;
    if (data?.user?.id) {
      try {
        console.log('[Keeleleek Auth] Consultando perfil en tabla public.users...');
        const profilePromise = supabase
          .from('users')
          .select('*')
          .eq('id', data.user.id)
          .maybeSingle();

        // 4 segundos de timeout máximo para perfil; nunca debe bloquear el ingreso
        const profileTimeout = new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Timeout de consulta de perfil')), 4000)
        );

        const { data: prof, error: profError } = await Promise.race([profilePromise, profileTimeout]);
        if (!profError && prof) {
          userProfile = prof;
          setProfile(prof);
          console.log('[Keeleleek Auth] Perfil obtenido:', prof);
        } else if (profError) {
          console.warn('[Keeleleek Auth] Advertencia al consultar public.users:', profError.message);
        }
      } catch (profErr) {
        console.warn('[Keeleleek Auth] No se pudo obtener el perfil de inmediato (no bloqueante):', profErr.message);
      }
    }

    setSession(data.session);
    setUser(data.user);

    const userIsAdmin = Boolean(
      userProfile?.rol === 'admin' ||
      data?.user?.app_metadata?.role === 'admin' ||
      data?.user?.user_metadata?.role === 'admin'
    );

    console.log('[Keeleleek Auth] Estado final determinado. isAdmin:', userIsAdmin);

    return {
      ...data,
      profile: userProfile,
      isAdmin: userIsAdmin,
    };
  };

  const signUp = async (email, password, nombreUsuario) => {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Supabase no está configurado. Revisa las variables VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en el archivo .env');
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          nombre_usuario: nombreUsuario?.trim() || email.split('@')[0],
        },
      },
    });

    if (error) throw error;
    return data;
  };

  const signOut = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
    setSession(null);
    setProfile(null);
  };

  const isAdmin = useMemo(() => {
    if (!user) return false;
    return Boolean(
      profile?.rol === 'admin' ||
      user?.app_metadata?.role === 'admin'
    );
  }, [user, profile]);

  const value = {
    session,
    user,
    profile,
    loading,
    isAdmin,
    signIn,
    signUp,
    signOut,
    isSupabaseConfigured,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext debe usarse dentro de un <AuthProvider>');
  }
  return context;
};

export default AuthContext;

