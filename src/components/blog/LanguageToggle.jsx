import React from 'react';

// Mini Crisp Vector Flags
const SpainFlag = () => (
  <svg className="w-4 h-3 rounded-[2px] shadow-2xs overflow-hidden flex-shrink-0 border border-black/10" viewBox="0 0 750 500">
    <rect width="750" height="500" fill="#AA151B" />
    <rect width="750" height="250" y="125" fill="#F1BF00" />
  </svg>
);

const UKFlag = () => (
  <svg className="w-4 h-3 rounded-[2px] shadow-2xs overflow-hidden flex-shrink-0 border border-black/10" viewBox="0 0 60 30">
    <clipPath id="ukClipNav"><path d="M0,0 v30 h60 v-30 z" /></clipPath>
    <clipPath id="ukDiagNav"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
    <g clipPath="url(#ukClipNav)">
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#ukDiagNav)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </g>
  </svg>
);

const EstoniaFlag = () => (
  <svg className="w-4 h-3 rounded-[2px] shadow-2xs overflow-hidden flex-shrink-0 border border-black/10" viewBox="0 0 33 21">
    <rect width="33" height="7" fill="#0072CE" />
    <rect y="7" width="33" height="7" fill="#000000" />
    <rect y="14" width="33" height="7" fill="#FFFFFF" />
  </svg>
);

export const LanguageToggle = ({ currentLanguage = 'es', onLanguageChange = () => {} }) => {
  const languages = [
    { code: 'es', label: 'ES', flag: <SpainFlag /> },
    { code: 'en', label: 'EN', flag: <UKFlag /> },
    { code: 'et', label: 'ET', flag: <EstoniaFlag /> }
  ];

  return (
    <div className="inline-flex items-center bg-white/95 backdrop-blur-xs p-1 rounded-full border border-slate-200/90 shadow-2xs font-mono select-none">
      {languages.map((lang) => {
        const isActive = (currentLanguage || 'es').toLowerCase() === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => onLanguageChange(lang.code)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black tracking-wider transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-[#0072CE] text-white shadow-xs scale-100'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
            }`}
            title={`Cambiar idioma a ${lang.label}`}
          >
            <span className="flex-shrink-0 flex items-center">{lang.flag}</span>
            <span className="leading-none">{lang.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;
