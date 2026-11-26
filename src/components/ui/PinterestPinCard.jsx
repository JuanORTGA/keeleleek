import React, { useState } from 'react';
import {
  Volume2,
  Share2,
  MoreHorizontal,
  ArrowUpRight,
  Check,
  ChevronDown,
  Bookmark,
  Play,
  Gauge,
  BookmarkPlus
} from 'lucide-react';
import { useAuthContext } from '../../context/AuthContext';
import { useSaveVocabularyMutation, useSavedVocabularyQuery } from '../../queries/useLessonQueries';
import { useUIStore } from '../../stores/useUIStore';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { useTranslation } from '../../stores/useLanguageStore';

// Paletas editoriales nórdicas (alta legibilidad pedagógica)
const EDITORIAL_PALETTES = [
  {
    bg: 'bg-[#F5F2EB]',
    text: 'text-[#111111]',
    sub: 'text-[#5A554C]',
    tagBg: 'bg-[#E6E1D6] text-[#111111]',
    accent: 'text-[#0072CE]',
    border: 'border-[#E5E0D5]'
  },
  {
    bg: 'bg-[#0072CE]',
    text: 'text-white',
    sub: 'text-blue-100',
    tagBg: 'bg-white/20 text-white',
    accent: 'text-white',
    border: 'border-[#005FA8]'
  },
  {
    bg: 'bg-[#111111]',
    text: 'text-white',
    sub: 'text-neutral-300',
    tagBg: 'bg-white/15 text-white',
    accent: 'text-[#4DA8FF]',
    border: 'border-neutral-800'
  },
  {
    bg: 'bg-[#EBF3F9]',
    text: 'text-[#0D233A]',
    sub: 'text-[#415A77]',
    tagBg: 'bg-[#D4E6F4] text-[#0072CE]',
    accent: 'text-[#0072CE]',
    border: 'border-[#D5E4F0]'
  },
  {
    bg: 'bg-[#1A2E29]',
    text: 'text-[#F4F7F5]',
    sub: 'text-[#A8C2BA]',
    tagBg: 'bg-white/15 text-white',
    accent: 'text-[#7CE0C3]',
    border: 'border-[#26423B]'
  },
  {
    bg: 'bg-[#F3ECE7]',
    text: 'text-[#2B1E1A]',
    sub: 'text-[#6E564F]',
    tagBg: 'bg-[#E4D6CD] text-[#2B1E1A]',
    accent: 'text-[#0072CE]',
    border: 'border-[#E2D5CC]'
  }
];

export const PinterestPinCard = ({
  id,
  title,
  subtitle,
  estonianWord,
  phonetic,
  translation,
  exampleEt,
  exampleEs,
  category = 'Eesti keel',
  level = 'A1',
  deck = null,
  board = null,
  image = null,
  heightClass = 'min-h-[240px]',
  paletteIndex = 0,
  audioText = '',
  ctaLabel = 'Abrir',
  badgeText = '',
  footerMeta = '',
  onClick,
  children
}) => {
  const { user } = useAuthContext();
  const saveVocabMutation = useSaveVocabularyMutation();
  const { data: savedVocab = [] } = useSavedVocabularyQuery(user?.id);
  const showToast = useUIStore((s) => s.showToast);
  const { speak } = useSpeechSynthesis();
  const { t } = useTranslation();

  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeDeck = deck || board || t('sidebarVocab');
  const termToSave = estonianWord || title || '';
  const saved = savedVocab.some(
    (w) => w.palabra?.toLowerCase() === termToSave.toLowerCase()
  );
  const palette = EDITORIAL_PALETTES[paletteIndex % EDITORIAL_PALETTES.length];
  const speakTarget = audioText || estonianWord || title;

  const handleSave = async (e) => {
    e.stopPropagation();
    if (!user?.id) {
      showToast(t('cardLoginToSave'));
      return;
    }
    if (!termToSave) return;
    try {
      await saveVocabMutation.mutateAsync({
        userId: user.id,
        word: termToSave,
        lessonId: null,
      });
      showToast(`"${termToSave}" ${t('cardAddedSuccess')}`);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSpeak = (e, rate = 0.95) => {
    e.stopPropagation();
    if (!speakTarget) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(speakTarget);
      u.lang = 'et-EE';
      u.rate = rate;
      window.speechSynthesis.speak(u);
    } else {
      speak(speakTarget);
    }
  };

  const handleShare = (e) => {
    e.stopPropagation();
    const textToCopy = `${estonianWord || title} — ${translation || subtitle || ''}`.trim();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy);
    }
    setCopied(true);
    showToast(`${t('cardCopiedToast')} "${textToCopy}"`);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      onClick={onClick}
      className="break-inside-avoid mb-5 group select-none cursor-pointer text-left"
    >
      {/* LIENZO VISUAL DEL PIN (Bordes redondeados 24px auténticos de Pinterest) */}
      <div
        className={`relative rounded-[24px] overflow-hidden transition-all duration-200 ${heightClass} ${image ? 'bg-[#EAEAEA]' : `${palette.bg} border ${palette.border}`
          } flex flex-col justify-between p-5`}
      >
        {/* Imagen de fondo si el Pin es fotográfico */}
        {image && (
          <>
            <img
              src={image}
              alt={title || estonianWord}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10 pointer-events-none" />
          </>
        )}

        {/* CONTENIDO INTERNO DEL LIENZO */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-tight shadow-2xs ${image ? 'bg-white/95 text-[#111111] backdrop-blur-xs' : palette.tagBg
              }`}
          >
            <span>{category}</span>
            {level && <span className="opacity-70 font-mono text-[10.5px]">· {level}</span>}
          </span>

          {badgeText && (
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold ${image ? 'bg-black/60 text-white' : palette.tagBg
                }`}
            >
              {badgeText}
            </span>
          )}
        </div>

        {/* CUERPO EDITORIAL DEL PIN (Tipografía orgánica estilo póster de idiomas de Pinterest) */}
        <div className="relative z-10 my-auto py-4">
          {estonianWord ? (
            <div className="space-y-2">
              <div className="flex items-baseline gap-2 flex-wrap">
                <h3
                  className={`text-2xl sm:text-[26px] font-extrabold tracking-tight leading-tight ${image ? 'text-white' : palette.text
                    }`}
                >
                  {estonianWord}
                </h3>
                {phonetic && (
                  <span
                    className={`text-xs font-mono ${image ? 'text-white/80' : palette.sub
                      }`}
                  >
                    [{phonetic}]
                  </span>
                )}
              </div>

              {translation && (
                <p
                  className={`text-sm font-semibold ${image ? 'text-sky-200' : palette.accent
                    }`}
                >
                  {translation}
                </p>
              )}

              {exampleEt && (
                <div
                  className={`mt-3 pt-2.5 border-t ${image ? 'border-white/20 text-white/90' : 'border-current/10'
                    } space-y-0.5`}
                >
                  <p
                    className={`text-xs font-medium italic ${image ? 'text-white' : palette.text
                      }`}
                  >
                    “{exampleEt}”
                  </p>
                  {exampleEs && (
                    <p
                      className={`text-[11px] ${image ? 'text-white/75' : palette.sub
                        }`}
                    >
                      {exampleEs}
                    </p>
                  )}
                </div>
              )}
            </div>
          ) : children ? (
            children
          ) : (
            <div className="space-y-1.5">
              <h3
                className={`text-lg sm:text-xl font-bold tracking-tight leading-snug ${image ? 'text-white' : palette.text
                  }`}
              >
                {title}
              </h3>
              {subtitle && (
                <p
                  className={`text-xs leading-relaxed line-clamp-3 ${image ? 'text-white/85' : palette.sub
                    }`}
                >
                  {subtitle}
                </p>
              )}
            </div>
          )}
        </div>

        {/* PIE DEL LIENZO (Visible antes del hover) */}
        <div className="relative z-10 flex items-center justify-between text-[11px] pt-1 opacity-85 group-hover:opacity-0 transition-opacity">
          <span className={image ? 'text-white/90 font-medium' : palette.sub}>
            {footerMeta || activeDeck}
          </span>
          {speakTarget && (
            <span
              className={`inline-flex items-center gap-1 font-semibold ${image ? 'text-white' : palette.accent
                }`}
            >
              <Volume2 size={13} />
              <span>{t('cardAudioEt')}</span>
            </span>
          )}
        </div>

        {/* ================================================================= */}
        {/* OVERLAY INTERACTIVO AL PASAR EL CURSOR (HOVER)                    */}
        {/* ================================================================= */}
        <div
          className={`absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-3.5 flex flex-col justify-between z-20 ${showMoreMenu ? 'opacity-100' : ''
            }`}
        >
          {/* FILA SUPERIOR: Mazo Temático + Botón Guardar SRS (#0072CE) */}
          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-1.5 rounded-full bg-black/65 text-white text-[11px] font-bold backdrop-blur-xs truncate max-w-[150px]">
              {activeDeck || category}
            </span>

            {/* Botón Principal SRS (#0072CE) */}
            <button
              type="button"
              onClick={handleSave}
              className={`px-4 py-2 rounded-full text-xs font-bold shadow-md transition-all active:scale-95 cursor-pointer shrink-0 ${saved
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-[#0072CE] hover:bg-[#0058A3] text-white'
                }`}
            >
              {saved ? t('cardSavedInSRS') : t('cardAddToSRS')}
            </button>
          </div>

          {/* FILA INFERIOR: Píldora de Audio/Enlace + Acciones Rápidas */}
          <div className="flex items-center justify-between gap-2">
            {speakTarget ? (
              <button
                type="button"
                onClick={(e) => handleSpeak(e, 0.95)}
                className="px-3 py-1.5 rounded-full bg-white/95 hover:bg-white text-[#111111] text-xs font-bold shadow-md flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
                title="Escuchar pronunciación estonia"
              >
                <Volume2 size={14} className="text-[#0072CE]" />
                <span>{t('cardListen')}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onClick) onClick();
                }}
                className="px-3 py-1.5 rounded-full bg-white/95 hover:bg-white text-[#111111] text-xs font-bold shadow-md flex items-center gap-1 transition-transform active:scale-95 cursor-pointer"
              >
                <ArrowUpRight size={14} className="text-[#0072CE]" />
                <span>{ctaLabel}</span>
              </button>
            )}

            <div className="flex items-center gap-1.5 relative">
              {/* Botón Circular 1: Compartir / Copiar */}
              <button
                type="button"
                onClick={handleShare}
                className="w-8 h-8 rounded-full bg-white/95 hover:bg-white text-[#111111] flex items-center justify-center shadow-md transition-transform active:scale-95 cursor-pointer"
                title={t('cardShareTerm')}
              >
                {copied ? <Check size={14} className="text-[#0072CE]" /> : <Share2 size={14} />}
              </button>

              {/* Botón Circular 2: Más Opciones (•••) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMoreMenu(!showMoreMenu);
                }}
                className="w-8 h-8 rounded-full bg-white/95 hover:bg-white text-[#111111] flex items-center justify-center shadow-md transition-transform active:scale-95 cursor-pointer"
                title={t('cardShareTerm')}
              >
                <MoreHorizontal size={15} />
              </button>

              {showMoreMenu && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-0 bottom-10 w-52 bg-white rounded-2xl shadow-xs border border-slate-200/80 border border-[#EFEFEF] py-1.5 z-40 text-[#111111]"
                >
                  {speakTarget && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          handleSpeak(e, 0.95);
                          setShowMoreMenu(false);
                        }}
                        className="w-full px-3.5 py-2 text-left text-xs font-semibold hover:bg-[#F5F5F5] flex items-center gap-2 cursor-pointer"
                      >
                        <Play size={13} className="text-[#0072CE]" />
                        <span>{t('cardNormalSpeed')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          handleSpeak(e, 0.65);
                          setShowMoreMenu(false);
                        }}
                        className="w-full px-3.5 py-2 text-left text-xs font-semibold hover:bg-[#F5F5F5] flex items-center gap-2 cursor-pointer"
                      >
                        <Gauge size={13} className="text-[#0072CE]" />
                        <span>{t('cardSlowSpeed')}</span>
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      handleSave(e);
                      setShowMoreMenu(false);
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-semibold hover:bg-[#F5F5F5] flex items-center gap-2 cursor-pointer"
                  >
                    <Bookmark size={13} className="text-[#0072CE]" />
                    <span>{saved ? t('cardSavedInSRSWord') : t('cardAddToSRSWord')}</span>
                  </button>
                  {onClick && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowMoreMenu(false);
                        onClick();
                      }}
                      className="w-full px-3.5 py-2 text-left text-xs font-semibold hover:bg-[#F5F5F5] flex items-center gap-2 cursor-pointer border-t border-[#F0F0F0] mt-1 pt-2"
                    >
                      <ArrowUpRight size={13} className="text-[#0072CE]" />
                      <span>{ctaLabel}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PIE EXTERIOR DEL PIN (Exactamente como el título y autor debajo de cada tarjeta en Pinterest) */}
      {(title || subtitle) && (
        <div className="pt-2.5 px-1.5 space-y-0.5">
          {title && (
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-[14px] font-bold text-[#111111] leading-snug line-clamp-1 group-hover:text-[#0072CE] transition-colors">
                {title}
              </h4>
            </div>
          )}
          {subtitle && (
            <p className="text-[12px] text-[#5F5F5F] leading-snug line-clamp-2">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// TARJETA DE TABLERO DE PINTEREST (PINTEREST BOARD COLLAGE DE 3 PANELES)
// ============================================================================
export const PinterestBoardCard = ({
  title,
  subtitle,
  level = 'A1',
  pinCount = 0,
  progressPercent = 0,
  coverImage = null,
  previewItems = [],
  primaryActionLabel = null,
  secondaryActionLabel = null,
  onPrimaryClick,
  onSecondaryClick,
  isLocked = false
}) => {
  const { t } = useTranslation();
  const effectivePrimaryLabel = primaryActionLabel || t('cardOpenBoard');
  const tile1 = previewItems[0] || { title: 'Fundamentos', sub: 'Eesti keel' };
  const tile2 = previewItems[1] || { title: 'Práctica Guiada', sub: 'Harjutused' };

  return (
    <div
      onClick={!isLocked ? onPrimaryClick : undefined}
      className={`group select-none text-left transition-all ${isLocked ? 'opacity-65 cursor-not-allowed' : 'cursor-pointer'
        }`}
    >
      {/* COLLAGE DE 3 PANELES CARACTERÍSTICO DE LOS TABLEROS DE PINTEREST */}
      <div className="relative h-48 rounded-[24px] overflow-hidden grid grid-cols-3 gap-1 bg-white border border-[#EFEFEF] shadow-2xs group-hover:shadow-md transition-all">
        {/* Panel Principal Izquierdo (2/3 del ancho) */}
        <div className="col-span-2 relative bg-[#0D233A] overflow-hidden flex flex-col justify-between p-4 text-white">
          {coverImage && (
            <>
              <img
                src={coverImage}
                alt={title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />
            </>
          )}
          <div className="relative z-10 flex items-center gap-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-[#0072CE] text-white text-[10px] font-bold tracking-wide">
              {t('cardLevel')} {level}
            </span>
            {progressPercent === 100 && (
              <span className="px-2 py-0.5 rounded-full bg-white text-[#111111] text-[10px] font-bold">
                {t('cardCompletedBadge')}
              </span>
            )}
          </div>

          <div className="relative z-10 space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-sky-200 font-semibold block">
              {t('cardCurricularDeck')}
            </span>
            <h3 className="text-base font-extrabold text-white leading-snug line-clamp-2">
              {title}
            </h3>
          </div>
        </div>

        {/* 2 Paneles Apilados a la Derecha (1/3 del ancho) */}
        <div className="col-span-1 grid grid-rows-2 gap-1">
          <div className="bg-[#EBF3F9] p-3 flex flex-col justify-between text-[#0D233A]">
            <span className="text-[9.5px] font-bold text-[#0072CE] uppercase">01</span>
            <p className="text-[11px] font-bold leading-tight line-clamp-2">
              {tile1.title || tile1}
            </p>
          </div>
          <div className="bg-[#F5F2EB] p-3 flex flex-col justify-between text-[#111111]">
            <span className="text-[9.5px] font-bold text-[#5A554C] uppercase">02</span>
            <p className="text-[11px] font-bold leading-tight line-clamp-2">
              {tile2.title || tile2}
            </p>
          </div>
        </div>

        {/* Overlay de Hover pedagógico con botón azul #0072CE */}
        {!isLocked && (
          <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-3.5 flex flex-col justify-between z-20">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onPrimaryClick) onPrimaryClick();
                }}
                className="px-4 py-2 rounded-full bg-[#0072CE] hover:bg-[#0058A3] text-white text-xs font-bold shadow-md transition-transform active:scale-95 cursor-pointer"
              >
                {effectivePrimaryLabel}
              </button>
            </div>

            {secondaryActionLabel && onSecondaryClick && (
              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSecondaryClick(e);
                  }}
                  className="px-3 py-1.5 rounded-full bg-white/95 hover:bg-white text-[#111111] text-xs font-bold shadow-md flex items-center gap-1 cursor-pointer"
                >
                  <ArrowUpRight size={13} className="text-[#0072CE]" />
                  <span>{secondaryActionLabel}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* PIE DEL MAZO CURRICULAR */}
      <div className="pt-2.5 px-1.5 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-[15px] font-bold text-[#111111] truncate group-hover:text-[#0072CE] transition-colors">
            {title}
          </h4>
          <span className="text-xs font-semibold text-[#5F5F5F] shrink-0">
            {pinCount} {t('cardCardsCount')}
          </span>
        </div>

        {subtitle && (
          <p className="text-xs text-[#5F5F5F] line-clamp-1">{subtitle}</p>
        )}

        {/* Barra sutil de progreso del mazo */}
        <div className="pt-1 flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-[#EFEFEF] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0072CE] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-[11px] font-bold text-[#0072CE]">{progressPercent}%</span>
        </div>
      </div>
    </div>
  );
};

export const LearningCard = PinterestPinCard;
export const LearningDeckCard = PinterestBoardCard;

export default PinterestPinCard;

