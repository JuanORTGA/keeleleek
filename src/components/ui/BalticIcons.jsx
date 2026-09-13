import React from 'react';

/**
 * BALTIC ICONS LIBRARY (Keeleleek)
 * Inspired by the clean, soft, modern Nordic design aesthetic of "Work in Estonia".
 * Featuring authentic Estonian Flag Blue (#0072CE), Baltic Navy (#002244),
 * Ice Cyan accents (#CCE7EB, #7DD3FC), and gentle pastel duotone fills.
 */

// 1. Keeleõpe / Learning: Compass + Estonian National Swallow (Suitsupääsuke)
export const BalticCompassSwallow = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Soft subtle pastel pill container */}
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Compass Dial Outer Ring */}
    <circle cx="18" cy="22" r="11" fill="#FFFFFF" stroke="#CCE7EB" strokeWidth="1.4" />
    <circle cx="18" cy="22" r="8" stroke="#0072CE" strokeWidth="1" strokeDasharray="2 2" strokeOpacity="0.6" />
    
    {/* Compass Needle */}
    <polygon points="18,14 19.5,22 18,23 16.5,22" fill="#0072CE" />
    <polygon points="18,30 19.5,22 18,21 16.5,22" fill="#002244" />
    <circle cx="18" cy="22" r="1.5" fill="#FFFFFF" stroke="#002244" strokeWidth="1" />
    
    {/* Minimalist Swallow (Suitsupääsuke) in Flight */}
    <path
      d="M17 17C21 13 27 9 34 7C32 12 30 15 32 17C34 18 37 18 39 19C33 21 29 23 26 27C25 24 23 22 21 21L17 17Z"
      fill="#002244"
    />
    <path d="M22 15C25 11 29 9 32 8C29 13 28 15 30 17C27 18 24 18 22 15Z" fill="#0072CE" />
  </svg>
);

// 2. Tunniplaan / Study Schedule: Minimalist Nordic Notebook with Pen
export const BalticStudyPlan = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Soft subtle pastel pill container */}
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Minimalist Notebook Base */}
    <rect x="9" y="9" width="20" height="23" rx="4" fill="#FFFFFF" stroke="#CCE7EB" strokeWidth="1.4" />
    
    {/* Clean aesthetic notebook lines */}
    <line x1="13" y1="15" x2="22" y2="15" stroke="#0072CE" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="13" y1="19.5" x2="20" y2="19.5" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" />
    <line x1="13" y1="24" x2="18" y2="24" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" />
    
    {/* Sleek Minimalist Stylus / Pen */}
    <path
      d="M21.5 27.5L30.2 15.3C30.7 14.6 31.7 14.6 32.2 15.1C32.7 15.6 32.7 16.6 32 17.3L23.3 29.5L20.5 30.5L21.5 27.5Z"
      fill="#0072CE"
    />
    <path
      d="M30.2 15.3L32.2 15.1C32.7 15.6 32.7 16.6 32 17.3L30 17.5L30.2 15.3Z"
      fill="#002244"
    />
  </svg>
);

// 3. Edusammud / Progress: Elegant Growth Chart with Nordic Accent
export const BalticProgressChart = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Soft subtle pastel pill container */}
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Baseline */}
    <line x1="9" y1="29" x2="31" y2="29" stroke="#CCE7EB" strokeWidth="1.4" strokeLinecap="round" />
    
    {/* Soft Harmonious Nordic Bars */}
    <rect x="10.5" y="21.5" width="4.5" height="7.5" rx="1.8" fill="#CCE7EB" />
    <rect x="17.5" y="16.5" width="4.5" height="12.5" rx="1.8" fill="#7DD3FC" />
    <rect x="24.5" y="11.5" width="4.5" height="17.5" rx="1.8" fill="#0072CE" />
    
    {/* Elegant Ascending Growth Line */}
    <path
      d="M11 21L17.5 15.5L24.5 10.5L29.5 7.5"
      stroke="#0072CE"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Clean node point */}
    <circle cx="29.5" cy="7.5" r="2" fill="#002244" stroke="#FFFFFF" strokeWidth="1" />
  </svg>
);

// 4. Sõnastik / Dictionary (EKI): Open Lexicon with 'S' Letter & Ribbon
export const BalticDictionary = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Open Book Base */}
    <path d="M8 13C8 13 14 11.5 20 13C26 11.5 32 13 32 13V29C32 29 26 27.5 20 29C14 27.5 8 29 8 29V13Z" fill="#FFFFFF" stroke="#CCE7EB" strokeWidth="1.4" strokeLinejoin="round" />
    
    {/* Spine line */}
    <line x1="20" y1="13" x2="20" y2="29" stroke="#CCE7EB" strokeWidth="1.4" />
    
    {/* Ribbon */}
    <path d="M19 13V19L20 18L21 19V13" fill="#0072CE" />
    
    {/* Stylized 'S' for Sõnaveeb */}
    <text x="14" y="24" fontFamily="system-ui, -apple-system, sans-serif" fontSize="10" fontWeight="900" fill="#0072CE" textAnchor="middle">S</text>
    
    {/* Right lines */}
    <line x1="23" y1="17" x2="29" y2="17" stroke="#0072CE" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.8" />
    <line x1="23" y1="21" x2="28" y2="21" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.7" />
    <line x1="23" y1="25" x2="27" y2="25" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.7" />
  </svg>
);

// 5. Kultuurinurk / Cultural Tree: Minimalist Nordic Birch / Oak
export const BalticCultureTree = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Baseline */}
    <line x1="10" y1="31" x2="30" y2="31" stroke="#CCE7EB" strokeWidth="1.4" strokeLinecap="round" />
    
    {/* Trunk */}
    <path d="M20 31V19M20 25L16 21M20 22L24 18" stroke="#002244" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    
    {/* Soft Foliage Blobs */}
    <circle cx="20" cy="14" r="7" fill="#CCE7EB" />
    <circle cx="15" cy="17" r="5" fill="#7DD3FC" fillOpacity="0.6" />
    <circle cx="25" cy="16" r="5.5" fill="#0072CE" fillOpacity="0.25" />
    
    {/* Cultural Note accent */}
    <circle cx="27" cy="10" r="1.8" fill="#0072CE" />
    <path d="M27 10V6C27 6 29 5 31 6" stroke="#0072CE" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

// 6. Vestlus / Conversation: Soft Chat Bubbles with Sinimustvalge accent
export const BalticChatBubbles = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Back Bubble */}
    <path
      d="M17 16C17 12 21 9 27 9C33 9 37 12 37 16C37 20 33 23 27 23C25 23 23.5 24 21 25C21.5 23.5 21.5 22.5 21 22C18.5 21 17 19 17 16Z"
      fill="#FFFFFF"
      stroke="#CCE7EB"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    
    {/* Front Bubble with Soft Estonian Blue Pill */}
    <path
      d="M7 21C7 16 12 12.5 19 12.5C26 12.5 30 16 30 21C30 26 25 29.5 19 29.5C17 29.5 14.5 31 11 33C11.5 30.5 11.5 29.5 10.5 28.5C8.5 27 7 24.5 7 21Z"
      fill="#0072CE"
    />
    {/* Inner speech dots */}
    <circle cx="14" cy="21" r="1.3" fill="#FFFFFF" />
    <circle cx="18.5" cy="21" r="1.3" fill="#FFFFFF" />
    <circle cx="23" cy="21" r="1.3" fill="#FFFFFF" />
  </svg>
);

// 7. Hääldus / Pronunciation: Sound waves with Phonetic Vowel Õ
export const BalticPronunciation = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Minimalist Megaphone */}
    <path d="M14 16L23 10V30L14 24H9C8.4 24 8 23.6 8 23V17C8 16.4 8.4 16 9 16H14Z" fill="#0072CE" />
    
    {/* Sound Waves */}
    <path d="M26 15C28 17 29 18.5 29 20C29 21.5 28 23 26 25" stroke="#0072CE" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M30 11C33.5 14 35 17 35 20C35 23 33.5 26 30 29" stroke="#7DD3FC" strokeWidth="1.6" strokeLinecap="round" />
    
    {/* Vowel 'õ' badge */}
    <circle cx="17" cy="20" r="3" fill="#FFFFFF" />
    <text x="17" y="22.2" fontFamily="system-ui, -apple-system, sans-serif" fontSize="4.8" fontWeight="bold" fill="#002244" textAnchor="middle">õ</text>
  </svg>
);

// 8. Grammatika / Grammar: Logic & Code Braces { }
export const BalticGrammarCode = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Central Card */}
    <rect x="8" y="8" width="24" height="24" rx="6" fill="#FFFFFF" stroke="#CCE7EB" strokeWidth="1.4" />
    
    {/* Braces { } */}
    <path d="M14 14C12.5 14 12 15.5 12 17C12 18.5 11 19.5 9.5 20C11 20.5 12 21.5 12 23C12 24.5 12.5 26 14 26" stroke="#0072CE" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M26 14C27.5 14 28 15.5 28 17C28 18.5 29 19.5 30.5 20C29 20.5 28 21.5 28 23C28 24.5 27.5 26 26 26" stroke="#0072CE" strokeWidth="1.6" strokeLinecap="round" />
    
    {/* Logic Slash */}
    <line x1="17" y1="24" x2="23" y2="16" stroke="#002244" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

// 9. Kirjutamine / Writing: Document with Quill & Folk Accent
export const BalticFolkWriting = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Document Paper */}
    <path d="M10 8H24L30 14V32H10V8Z" fill="#FFFFFF" stroke="#CCE7EB" strokeWidth="1.4" strokeLinejoin="round" />
    <polygon points="24,8 24,14 30,14" fill="#CCE7EB" />
    
    {/* Estonian Blue Stripe Accent */}
    <line x1="14" y1="18" x2="22" y2="18" stroke="#0072CE" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="14" y1="22" x2="26" y2="22" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" />
    <line x1="14" y1="26" x2="20" y2="26" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" />
    
    {/* Quill Feather */}
    <path d="M30 9C29 15 25 24 20 31L19 32L20 28C23 22 27 15 30 9Z" fill="#002244" />
  </svg>
);

// 10. Kuulamine / Listening: Acoustic Waves with Ear Silhouette
export const BalticListening = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Minimalist Ear Silhouette */}
    <path
      d="M17 11C12 11 9.5 15.5 9.5 20.5C9.5 27 13.5 30.5 17.5 30.5C20.5 30.5 22 28.5 22 26C22 23.5 19.5 23 17.5 23C14.5 23 13.5 21 13.5 19C13.5 15 16 14.5 18.5 14.5C21.5 14.5 23 16.5 23 19"
      stroke="#002244"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    
    {/* Acoustic Sonic Waves in Estonian Blue */}
    <path d="M26 15C28 17 29 18.5 29 20C29 21.5 28 23 26 25" stroke="#0072CE" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M30 11C33.5 14 35 17 35 20C35 23 33.5 26 30 29" stroke="#7DD3FC" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

// 11. Tõlkija / Translator: Language Cards EE <-> ES
export const BalticTranslator = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* EE Card Top Left */}
    <rect x="7" y="10" width="18" height="13" rx="3" fill="#FFFFFF" stroke="#CCE7EB" strokeWidth="1.3" />
    <rect x="7" y="10" width="18" height="4.5" fill="#0072CE" rx="1" />
    <text x="16" y="20" fontFamily="system-ui, -apple-system, sans-serif" fontSize="7" fontWeight="bold" fill="#002244" textAnchor="middle">EE</text>
    
    {/* ES Card Bottom Right */}
    <rect x="15" y="17" width="18" height="13" rx="3" fill="#FFFFFF" stroke="#CCE7EB" strokeWidth="1.3" />
    <rect x="15" y="17" width="18" height="4.5" fill="#002244" rx="1" />
    <text x="24" y="27" fontFamily="system-ui, -apple-system, sans-serif" fontSize="7" fontWeight="bold" fill="#0072CE" textAnchor="middle">ES</text>
    
    {/* Translation Flow Arrows */}
    <path d="M26 12L31 12L29 10" stroke="#0072CE" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 28L9 28L11 30" stroke="#002244" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// 12. Moduulid / Modules: Nordic Cascading Level Stack
export const BalticModules = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Level Stack */}
    <rect x="8" y="24" width="24" height="8" rx="2.5" fill="#002244" />
    <rect x="8" y="16" width="24" height="8" rx="2.5" fill="#0072CE" />
    <rect x="8" y="8" width="24" height="8" rx="2.5" fill="#CCE7EB" />
    
    <circle cx="12" cy="12" r="1.5" fill="#0072CE" />
    <circle cx="12" cy="20" r="1.5" fill="#FFFFFF" />
    <circle cx="12" cy="28" r="1.5" fill="#7DD3FC" />
  </svg>
);

// 13. Kordamine / Review & Repeat: Soft Cycle with Checkmark
export const BalticReviewRepeat = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Circular Cycle Arrows */}
    <path
      d="M20 8C26 8 31 13 31 20C31 23 29.5 26 27.5 28M20 32C14 32 9 27 9 20C9 17 10.5 14 12.5 12"
      stroke="#0072CE"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <polyline points="26,8 31,8 31,13" stroke="#0072CE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <polyline points="14,32 9,32 9,27" stroke="#0072CE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    
    {/* Center Checkmark Pill */}
    <circle cx="20" cy="20" r="6" fill="#FFFFFF" stroke="#CCE7EB" strokeWidth="1.3" />
    <polyline points="17.5,20 19.5,22 23,18" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// 14. Abi / Help & Security: Minimalist Nordic Shield with Question Mark
export const BalticHelpShield = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Shield Base */}
    <path
      d="M20 7L30 11V20C30 27 20 33 20 33C20 33 10 27 10 20V11L20 7Z"
      fill="#FFFFFF"
      stroke="#CCE7EB"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M20 10L27 13.5V20C27 25 20 29.5 20 29.5C20 29.5 13 25 13 20V13.5L20 10Z"
      fill="#0072CE"
      fillOpacity="0.1"
    />
    
    {/* Question Mark */}
    <text x="20" y="23" fontFamily="system-ui, -apple-system, sans-serif" fontSize="11" fontWeight="bold" fill="#0072CE" textAnchor="middle">?</text>
  </svg>
);

// 15. Seaded / Settings & Admin: Clean Minimalist Adjustment Gears
export const BalticAdminSettings = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="3" width="34" height="34" rx="11" fill="#0072CE" fillOpacity="0.07" />
    
    {/* Minimalist Sliders / Tools */}
    <line x1="11" y1="14" x2="29" y2="14" stroke="#CCE7EB" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="17" cy="14" r="3.5" fill="#0072CE" stroke="#FFFFFF" strokeWidth="1.2" />
    
    <line x1="11" y1="21" x2="29" y2="21" stroke="#CCE7EB" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="24" cy="21" r="3.5" fill="#002244" stroke="#FFFFFF" strokeWidth="1.2" />
    
    <line x1="11" y1="28" x2="29" y2="28" stroke="#CCE7EB" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="15" cy="28" r="3.5" fill="#7DD3FC" stroke="#FFFFFF" strokeWidth="1.2" />
  </svg>
);
