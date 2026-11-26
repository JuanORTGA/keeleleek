import React, { useState, useEffect, useRef } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Loader2 } from 'lucide-react';
import { useUIStore } from '../stores/useUIStore';

/**
 * Componente de protección de rutas y forzado de autenticación real.
 * 
 * Reglas:
 * 1. Si loading -> Spinner minimalista nórdico (máximo 2s de espera para evitar congelamientos).
 * 2. Si no hay user -> Redirección a /login guardando la ruta previa.
 * 3. Si hay user pero la ruta requiere rol admin y user.rol !== 'admin' -> Redirección a /dashboard con toast "Acceso restringido".
 */
export const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user, isAdmin, authLoading } = useAuth();
  const location = useLocation();
  const toastFiredRef = useRef(false);
  const [timedOut, setTimedOut] = useState(false);

  // Timeout de seguridad: nunca dejar la pantalla bloqueada más de 2 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setTimedOut(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const isAdminPath = location.pathname.startsWith('/admin') || requireAdmin;
  const isUnauthorizedAdmin = Boolean(user && isAdminPath && !isAdmin);

  useEffect(() => {
    if (!authLoading && isUnauthorizedAdmin && !toastFiredRef.current) {
      toastFiredRef.current = true;
      useUIStore.getState().showToast('Acceso restringido: Se requieren permisos de administrador');
    }
  }, [authLoading, isUnauthorizedAdmin]);

  // 1. Estado de carga: spinner minimalista nórdico (máximo 2s)
  if (authLoading && !timedOut) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center font-sans text-slate-700">
        <Loader2 className="w-8 h-8 text-[#0072CE] animate-spin" strokeWidth={1.5} />
        <span className="text-xs font-bold tracking-wider text-slate-500 mt-3 uppercase font-mono">
          Verificando credenciales...
        </span>
      </div>
    );
  }

  // 2. No autenticado (o tiempo de espera agotado sin sesión activa) -> Redirigir a login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 3. Intento de acceso a /admin/* sin rol de administrador
  if (isUnauthorizedAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;

