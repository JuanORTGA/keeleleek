import React from 'react';
import { CheckCircle2, Loader2, Clock, AlertCircle, Info, Sparkles } from 'lucide-react';

/**
 * Componente profesional de estado (StatusBadge / Chip)
 * Sustituye puntos de colores genéricos por micro-píldoras tipográficas
 * y vectoriales alineadas al Design System de Keeleleek.
 *
 * @param {'completed' | 'processing' | 'pending' | 'error' | 'info' | 'active'} status
 * @param {string} label Texto legible (ej: "Completado", "En progreso", "Activo")
 * @param {'sm' | 'md'} size
 * @param {string} className Clases adicionales
 */
export const StatusBadge = ({ 
  status = 'active', 
  label, 
  size = 'sm',
  className = '' 
}) => {
  const configs = {
    completed: {
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
      icon: <CheckCircle2 size={size === 'sm' ? 12 : 14} className="text-emerald-600 shrink-0" />,
      defaultLabel: 'Completado'
    },
    active: {
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
      icon: <CheckCircle2 size={size === 'sm' ? 12 : 14} className="text-emerald-600 shrink-0" />,
      defaultLabel: 'Activo'
    },
    processing: {
      bg: 'bg-sky-50 text-sky-700 border-sky-200/70',
      icon: <Loader2 size={size === 'sm' ? 12 : 14} className="text-sky-600 animate-spin shrink-0" />,
      defaultLabel: 'Procesando'
    },
    pending: {
      bg: 'bg-amber-50 text-amber-700 border-amber-200/70',
      icon: <Clock size={size === 'sm' ? 12 : 14} className="text-amber-600 shrink-0" />,
      defaultLabel: 'Pendiente'
    },
    error: {
      bg: 'bg-rose-50 text-rose-700 border-rose-200/70',
      icon: <AlertCircle size={size === 'sm' ? 12 : 14} className="text-rose-600 shrink-0" />,
      defaultLabel: 'Inactivo'
    },
    info: {
      bg: 'bg-slate-50 text-slate-700 border-slate-200/70',
      icon: <Info size={size === 'sm' ? 12 : 14} className="text-slate-500 shrink-0" />,
      defaultLabel: 'Info'
    }
  };

  const current = configs[status] || configs.info;
  const text = label || current.defaultLabel;

  const sizeClasses = size === 'sm'
    ? 'px-2.5 py-0.5 text-[10px] gap-1.5'
    : 'px-3 py-1 text-xs gap-2';

  return (
    <span
      className={`inline-flex items-center font-mono font-bold tracking-wider uppercase rounded-full border shadow-2xs select-none transition-colors ${current.bg} ${sizeClasses} ${className}`}
    >
      {current.icon}
      <span>{text}</span>
    </span>
  );
};

export default StatusBadge;

