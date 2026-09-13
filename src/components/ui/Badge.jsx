import React from 'react';

export const Badge = ({ level = 'A1', children, className = '' }) => {
  let colorStyle = "bg-slate-800 text-slate-400 border-slate-700";
  const cleanLevel = (children || level).toString().toUpperCase().trim();

  if (cleanLevel.includes('A1')) {
    colorStyle = "bg-emerald-50 text-emerald-700 border-emerald-200";
  } else if (cleanLevel.includes('A2')) {
    colorStyle = "bg-lime-50 text-lime-700 border-lime-200";
  } else if (cleanLevel.includes('B1')) {
    colorStyle = "bg-blue-50 text-[#0072CE] border-blue-200";
  } else if (cleanLevel.includes('B2')) {
    colorStyle = "bg-indigo-50 text-indigo-700 border-indigo-200";
  } else if (cleanLevel.includes('C1')) {
    colorStyle = "bg-purple-50 text-purple-700 border-purple-200";
  } else if (cleanLevel.includes('PROG') || cleanLevel.includes('IT')) {
    colorStyle = "bg-[#E3F5F7] text-[#0072CE] border-cyan-200";
  }

  return (
    <span className={`inline-flex items-center justify-center font-sans text-xs px-2.5 py-0.5 rounded-full border font-semibold tracking-wider ${colorStyle} ${className}`}>
      {children || level}
    </span>
  );
};

export default Badge;
