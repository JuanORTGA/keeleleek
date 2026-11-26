import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary', // 'primary', 'secondary', 'terminal', 'danger'
  disabled = false,
  className = '',
  ...props
}) => {
  let baseStyle = "px-5 py-2.5 rounded-xl font-sans font-bold tracking-wide transition-all flex items-center justify-center gap-2 outline-none select-none text-xs cursor-pointer";
  let variantStyle = "";

  if (variant === 'primary') {
    variantStyle = "bg-[#002848] text-white hover:bg-[#0072CE] transition-colors border border-slate-800/20 shadow-2xs";
  } else if (variant === 'secondary') {
    variantStyle = "bg-white text-slate-800 border border-slate-200 hover:bg-slate-50 transition-colors shadow-2xs";
  } else if (variant === 'terminal') {
    variantStyle = "bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 font-mono shadow-2xs";
  } else if (variant === 'danger') {
    variantStyle = "bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 shadow-2xs";
  }

  if (disabled) {
    variantStyle = "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed opacity-60 shadow-none";
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      className={`${baseStyle} ${variantStyle} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
