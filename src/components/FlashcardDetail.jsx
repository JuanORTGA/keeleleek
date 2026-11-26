import React, { useState } from 'react';
import { Volume2, BookmarkPlus, Check, X, BookOpen, Layers, Info } from 'lucide-react';
import { useAuthContext } from '../context/AuthContext';
import { useSaveVocabularyMutation, useSavedVocabularyQuery } from '../queries/useLessonQueries';
import { useWordCasesQuery } from '../queries/useWordCasesQuery';

// Nombres canónicos de los 14 casos en estonio y su traducción pedagógica
const ESTONIAN_CASE_LABELS = {
  nominativo: { et: 'Nimetav', es: 'Nominativo', preposicion: '¿Quién? ¿Qué?' },
  genitivo: { et: 'Omastav', es: 'Genitivo', preposicion: '¿De quién? Posesión / Raíz' },
  partitivo: { et: 'Osastav', es: 'Partitivo', preposicion: '¿A quién? Objeto parcial' },
  ilativo: { et: 'Sisseütlev', es: 'Ilativo', preposicion: 'Hacia dentro (en/a)' },
  inesivo: { et: 'Seesütlev', es: 'Inesivo', preposicion: 'Dentro de (en)' },
  elativo: { et: 'Seestütlev', es: 'Elativo', preposicion: 'Desde dentro (de/desde)' },
  alativo: { et: 'Alaleütlev', es: 'Alativo', preposicion: 'Hacia sobre (a/hacia)' },
  adesivo: { et: 'Alalütlev', es: 'Adesivo', preposicion: 'Sobre / En poder de (en/con)' },
  ablativo: { et: 'Altütlev', es: 'Ablativo', preposicion: 'Desde sobre (de/desde)' },
  translativo: { et: 'Saav', es: 'Translativo', preposicion: 'Convertirse en (-ks)' },
  terminativo: { et: 'Rajav', es: 'Terminativo', preposicion: 'Hasta (-ni)' },
  esivo: { et: 'Olev', es: 'Esivo', preposicion: 'En calidad de (-na)' },
  abesivo: { et: 'Ilmaütlev', es: 'Abesivo', preposicion: 'Sin (-ta)' },
  comitativo: { et: 'Kaasaütlev', es: 'Comitativo', preposicion: 'En compañía de (-ga)' },
};

export const FlashcardDetail = ({ wordData, onClose }) => {
  const { user } = useAuthContext();
  const saveVocabMutation = useSaveVocabularyMutation();
  const { data: savedList = [] } = useSavedVocabularyQuery(user?.id);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const wordText = wordData?.estonio || wordData?.palabra || wordData?.title || '';
  const wordSpanish = wordData?.espanol || wordData?.traduccion || wordData?.subtitle || '';
  const wordIpa = wordData?.fonetica || wordData?.pronunciacion || '';
  const wordContext = wordData?.contexto || wordData?.notas || '';
  const wordLevel = wordData?.nivel || 'A1';

  // Consulta de los 14 casos reales desde la tabla casos_palabras
  const { data: casesData = [], isLoading: isLoadingCases } = useWordCasesQuery(
    wordData?.palabra_id || wordData?.id,
    wordText
  );

  // Comprobar si ya está guardada en el SRS
  const isAlreadySaved = savedList.some(
    (item) => item.palabra?.toLowerCase() === wordText.toLowerCase()
  );

  const handlePlayAudio = () => {
    if (!wordText) return;
    setIsPlayingAudio(true);
    try {
      if (wordData?.audio_url) {
        const audio = new Audio(wordData.audio_url);
        audio.onended = () => setIsPlayingAudio(false);
        audio.onerror = () => playBrowserSynthesis();
        audio.play();
      } else {
        playBrowserSynthesis();
      }
    } catch {
      playBrowserSynthesis();
    }
  };

  const playBrowserSynthesis = () => {
    if (!('speechSynthesis' in window)) {
      setIsPlayingAudio(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(wordText);
    utterance.lang = 'et-EE';
    utterance.rate = 0.9;
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleAddToSRS = async () => {
    if (!user?.id || !wordText || isAlreadySaved) return;
    try {
      await saveVocabMutation.mutateAsync({
        userId: user.id,
        word: wordText,
        lessonId: wordData?.leccion_id || null,
      });
    } catch (err) {
      console.error('[FlashcardDetail] Error guardando en SRS:', err);
    }
  };

  if (!wordData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs select-none animate-fadeIn">
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del Flashcard */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#002848] text-white text-[11px] font-bold font-mono uppercase tracking-wider">
              Nivel {wordLevel}
            </span>
            <span className="text-xs text-slate-500 font-medium">Tarjeta Pedagógica SRS</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-200/80 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            title="Cerrar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Contenido scrolleable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Palabra principal + Fonética + Audio */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {wordText}
              </h2>
              {wordIpa && (
                <span className="text-xs font-mono font-medium text-[#0072CE] block">
                  {wordIpa}
                </span>
              )}
              <p className="text-base font-bold text-slate-700 pt-1">
                {wordSpanish}
              </p>
            </div>

            <button
              type="button"
              onClick={handlePlayAudio}
              disabled={isPlayingAudio}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-xs ${
                isPlayingAudio
                  ? 'bg-[#0072CE] text-white animate-pulse'
                  : 'bg-blue-50 text-[#0072CE] hover:bg-[#0072CE] hover:text-white'
              }`}
              title="Escuchar pronunciación nativa"
            >
              <Volume2 size={22} strokeWidth={1.75} />
            </button>
          </div>

          {/* Contexto de uso */}
          {wordContext && (
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5">
              <Info size={16} className="text-[#0072CE] shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 leading-relaxed">
                <span className="font-bold text-slate-800 block mb-0.5">Contexto pedagógico:</span>
                {wordContext}
              </div>
            </div>
          )}

          {/* Sección de Casos Gramaticales (Estrictamente Database-First) */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers size={16} className="text-[#0072CE]" />
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">
                  Declinaciones (14 Casos Oficiales)
                </h4>
              </div>

              {casesData.length > 0 && casesData.length < 14 && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                  Completando casos ({casesData.length}/14)
                </span>
              )}
            </div>

            {isLoadingCases ? (
              <div className="py-6 flex items-center justify-center text-xs text-slate-400 gap-2">
                <div className="w-4 h-4 border-2 border-slate-300 border-t-[#0072CE] rounded-full animate-spin" />
                <span>Consultando casos gramaticales...</span>
              </div>
            ) : casesData.length > 0 ? (
              <div className="border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100 bg-white">
                <div className="grid grid-cols-12 bg-slate-50 p-2.5 text-[11px] font-bold text-slate-500 uppercase">
                  <span className="col-span-4">Caso</span>
                  <span className="col-span-4">Singular</span>
                  <span className="col-span-4">Plural</span>
                </div>
                {casesData.map((c) => {
                  const meta = ESTONIAN_CASE_LABELS[c.caso_nombre?.toLowerCase()] || {
                    et: c.caso_nombre,
                    es: c.caso_nombre,
                    preposicion: ''
                  };

                  return (
                    <div
                      key={c.id || c.caso_nombre}
                      className="grid grid-cols-12 p-2.5 text-xs hover:bg-slate-50/80 transition-colors items-center"
                    >
                      <div className="col-span-4">
                        <span className="font-bold text-slate-800 block text-xs">{meta.et}</span>
                        <span className="text-[10px] text-slate-400 block">{meta.es}</span>
                      </div>
                      <div className="col-span-4 font-mono font-semibold text-[#002848]">
                        {c.forma || '—'}
                      </div>
                      <div className="col-span-4 font-mono text-slate-600">
                        {c.forma_plural || '—'}
                      </div>
                      {c.ejemplo_estonio && (
                        <div className="col-span-12 mt-1.5 pt-1.5 border-t border-slate-50 text-[11px] text-slate-500">
                          <span className="italic text-slate-700">"{c.ejemplo_estonio}"</span>
                          {c.ejemplo_espanol && <span> — {c.ejemplo_espanol}</span>}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-center space-y-2">
                <div className="w-8 h-8 rounded-full bg-white text-slate-400 border border-slate-200 flex items-center justify-center mx-auto shadow-2xs">
                  <BookOpen size={16} />
                </div>
                <p className="text-xs text-slate-600 font-medium max-w-sm mx-auto leading-relaxed">
                  Los casos gramaticales de esta palabra se están verificando con el corpus estatal oficial. Repasa su significado y audio mientras tanto.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Barra inferior con acción directa SRS */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Cerrar
          </button>

          <button
            type="button"
            onClick={handleAddToSRS}
            disabled={isAlreadySaved || saveVocabMutation.isPending}
            className={`px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs active:scale-95 ${
              isAlreadySaved
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-[#0072CE] hover:bg-[#0058A3] text-white'
            }`}
          >
            {isAlreadySaved ? (
              <>
                <Check size={14} strokeWidth={2.5} />
                <span>Guardada en tu SRS</span>
              </>
            ) : (
              <>
                <BookmarkPlus size={15} strokeWidth={2} />
                <span>{saveVocabMutation.isPending ? 'Guardando...' : 'Añadir al SRS'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FlashcardDetail;
