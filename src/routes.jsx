import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

// Safe Protected Route wrapper component
export const ProtectedRoute = ({ children }) => {
  const { user, authLoading } = useAuth();
  
  if (authLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center font-sans">
        <div className="w-10 h-10 rounded-full border-4 border-[#0072CE]/20 border-t-[#0072CE] animate-spin mb-3"></div>
        <span className="text-slate-400 text-xs font-mono font-bold">Cargando sesión...</span>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
