import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({ children, className = '', hoverEffect = true, onClick, ...props }) => {
  const CardComponent = onClick ? motion.div : 'div';

  const motionProps = onClick && hoverEffect ? {
    whileHover: { y: -3, boxShadow: '0 10px 25px -5px rgba(0, 112, 206, 0.08)' },
    transition: { duration: 0.2, ease: 'easeOut' }
  } : {};

  return (
    <CardComponent
      onClick={onClick}
      className={`bg-slate-50 border border-slate-200/80 rounded-[28px] p-6 shadow-sm transition-all duration-300 ${onClick ? 'cursor-pointer hover:border-[#0072CE]/40' : ''} ${className}`}
      {...motionProps}
      {...props}
    >
      {children}
    </CardComponent>
  );
};

export default Card;
