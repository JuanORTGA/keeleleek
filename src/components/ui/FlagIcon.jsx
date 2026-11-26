import React from 'react';

export const FlagIcon = ({ lang = 'es', className = "w-5 h-3.5" }) => {
  if (lang === 'en') {
    return (
      <svg className={`${className} rounded-[3px] shadow-2xs overflow-hidden flex-shrink-0`} viewBox="0 0 60 30">
        <clipPath id="uk-clip"><path d="M0,0 v30 h60 v-30 z"/></clipPath>
        <clipPath id="uk-diag"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath>
        <g clipPath="url(#uk-clip)">
          <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6"/>
          <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-diag)" stroke="#C8102E" strokeWidth="4"/>
          <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10"/>
          <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/>
        </g>
      </svg>
    );
  }

  if (lang === 'et') {
    return (
      <svg className={`${className} rounded-[3px] shadow-2xs border border-slate-200/60 overflow-hidden flex-shrink-0`} viewBox="0 0 33 21">
        <rect width="33" height="7" fill="#0072CE"/>
        <rect width="33" height="7" y="7" fill="#000000"/>
        <rect width="33" height="7" y="14" fill="#FFFFFF"/>
      </svg>
    );
  }

  // Default: Spanish Flag (es)
  return (
    <svg className={`${className} rounded-[3px] shadow-2xs border border-slate-200/40 overflow-hidden flex-shrink-0`} viewBox="0 0 750 500">
      <rect width="750" height="500" fill="#c60b1e"/>
      <rect width="750" height="250" y="125" fill="#ffc400"/>
    </svg>
  );
};

export default FlagIcon;
