import React from 'react';
import ReactMarkdown from 'react-markdown';
import { useUIStore } from '../../stores/useUIStore';
import { useLesson } from '../../hooks/useLesson';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { useTranslation } from '../../stores/useLanguageStore';
import { Terminal, Bookmark, BookmarkCheck, BookOpen, X, Info, Play, Square, Volume2, Zap, RotateCcw, Gauge, FastForward } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const RightPanel = () => {
  const { inspectorOpen, inspectedWord, closeInspector, speechRate, setSpeechRate } = useUIStore();
  const { saveWord, removeWord, isWordSaved } = useLesson();
  const { speak, stop, isPlaying, voiceName } = useSpeechSynthesis();
  const { t, currentLang } = useTranslation();

  if (!inspectorOpen) return null;

  const isSaved = inspectedWord ? isWordSaved(inspectedWord.palabra) : false;

  const handleVocabularyToggle = async () => {
    if (!inspectedWord) return;
    if (isSaved) {
      await removeWord(inspectedWord.palabra);
    } else {
      await saveWord(inspectedWord.palabra);
    }
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      stop();
    } else if (inspectedWord) {
      speak(inspectedWord.palabra);
    }
  };

  const handleSpeedPreset = (speed) => {
    setSpeechRate(speed);
    // Auto-play after setting preset with short timeout to ensure state update
    setTimeout(() => {
      if (inspectedWord) {
        speak(inspectedWord.palabra);
      }
    }, 50);
  };

  return (
    <div className="w-80 h-screen border-l border-slate-200 bg-[#E3F5F7]/95 backdrop-blur-md flex flex-col font-sans text-xs select-none sticky top-0 right-0 z-30 shadow-xs border border-slate-200/80">
      {/* Header (Work in Estonia Style) */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#CCE7EB] bg-white select-none">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-lg bg-[#E3F5F7] border border-[#CCE7EB] flex items-center justify-center text-[#0072CE]">
            <BookOpen size={13} />
          </div>
          <span className="text-[10.5px] text-[#002244] font-mono font-bold tracking-wider uppercase">
            {t('inspectorTitle') || 'Inspector Gramatical'}
          </span>
        </div>
        
        <button 
          onClick={closeInspector} 
          className="w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:text-[#002244] hover:bg-slate-100 transition-all active:scale-95"
          title={t('inspectorClosePanel') || 'Cerrar panel'}
        >
          <X size={15} />
        </button>
      </div>

      {/* Main Panel Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        <AnimatePresence mode="wait">
          {inspectedWord ? (
            <motion.div
              key={inspectedWord.palabra}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="space-y-4"
            >
              {/* Word Details */}
              <div className="text-left">
                <span className="text-[10px] text-slate-500 font-sans font-bold block mb-1.5 uppercase tracking-widest">{t('inspectorAnalyzedTerm') || 'término analizado'}</span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight font-sans">
                  {inspectedWord.palabra}
                </h3>
              </div>

              {/* Translation */}
              <div className="bg-white border border-slate-200/80 rounded-[24px] p-5 text-left shadow-sm">
                <span className="text-[10px] text-slate-500 font-sans font-bold block mb-1.5 uppercase tracking-widest">{t('inspectorTranslation') || 'traducción'}</span>
                <span className="text-slate-800 text-sm font-sans font-bold leading-snug">
                  {inspectedWord.traduccion}
                </span>
              </div>

              {/* Case / Part of Speech */}
              <div className="text-left flex flex-col gap-1">
                <span className="text-[10px] text-slate-500 font-sans font-bold block mb-1.5 uppercase tracking-widest">{t('inspectorMorphology') || 'morfología y casos'}</span>
                <div>
                  <span className="inline-block px-3.5 py-1.5 bg-[#0072CE]/10 border border-[#0072CE]/20 text-[#0072CE] font-bold font-sans text-[10px] rounded-full uppercase tracking-wider">
                    {inspectedWord.caso}
                  </span>
                </div>
              </div>

              {/* Root/Lemma */}
              <div className="text-left flex flex-col gap-1">
                <span className="text-[10px] text-slate-500 font-sans font-bold block mb-1.5 uppercase tracking-widest">{t('inspectorRoot') || 'raíz (lema)'}</span>
                <div>
                  <span className="inline-block px-3.5 py-1 bg-white border border-slate-200 text-[#0072CE] font-bold font-sans text-xs rounded-full shadow-xs">
                    {inspectedWord.raiz}
                  </span>
                </div>
              </div>

              {/* Grammar Explanation */}
              <div className="text-left bg-white border border-slate-200/80 rounded-[24px] p-5 shadow-sm">
                <span className="text-[10px] text-slate-500 font-sans font-bold block mb-2.5 uppercase tracking-widest">{t('inspectorGrammarAnalysis') || 'análisis gramatical'}</span>
                <div className="prose prose-slate max-w-none text-xs font-sans text-slate-700 leading-relaxed prose-strong:text-slate-900 prose-p:my-1.5 prose-ul:list-disc prose-ul:pl-4 prose-li:my-0.5">
                  <ReactMarkdown>{inspectedWord.explicacion}</ReactMarkdown>
                </div>
              </div>

              {/* Pronunciation & Audio Section */}
              <div className="border-t border-[#CCE7EB]/80 pt-5 space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-mono font-bold flex items-center gap-1.5 uppercase tracking-wider">
                    <Volume2 size={13} className="text-[#0072CE]" /> {t('inspectorPronunciation') || 'Pronunciación Estonia'}
                  </span>
                  <span className="text-[9px] text-[#0072CE] font-mono font-bold bg-[#E3F5F7] px-2 py-0.5 rounded-full border border-[#CCE7EB]">
                    {speechRate.toFixed(1)}x
                  </span>
                </div>
                
                {/* Audio Buttons with Soft Modern Nordic Styling */}
                <div className="grid grid-cols-12 gap-2.5">
                  <button
                    onClick={handlePlayToggle}
                    className={`col-span-8 py-2.5 px-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all duration-200 text-xs font-sans shadow-xs hover:shadow-md active:scale-[0.98] ${
                      isPlaying 
                        ? 'bg-rose-500 hover:bg-rose-600 text-white border border-rose-600' 
                        : 'bg-gradient-to-r from-[#0072CE] to-[#005CAD] hover:from-[#005CAD] hover:to-[#004A8F] text-white border border-[#005CAD]/20'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <Square size={12} fill="currentColor" className="text-white" />
                        <span className="tracking-wide">{t('inspectorStopAudio') || 'Detener audio'}</span>
                      </>
                    ) : (
                      <>
                        <Play size={12} fill="currentColor" className="text-white ml-0.5" />
                        <span className="tracking-wide">{t('inspectorListen') || 'Escuchar'}</span>
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={() => speak(inspectedWord.palabra)}
                    className="col-span-4 py-2.5 px-3 rounded-2xl font-bold border border-[#CCE7EB] bg-slate-50/80 hover:bg-[#E3F5F7] text-slate-700 hover:text-[#0072CE] transition-all duration-200 font-sans text-xs flex items-center justify-center gap-1.5 shadow-2xs active:scale-[0.98]"
                    title={t('inspectorRepeat') || 'Repetir audio'}
                  >
                    <RotateCcw size={12} />
                    <span>{t('inspectorRepeat') || 'Repetir'}</span>
                  </button>
                </div>

                {/* Speed Slider */}
                <div className="space-y-2 pt-1">
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">
                    <span>{t('inspectorFineTuning') || 'Ajuste fino'}</span>
                    <span className="text-slate-500 font-mono">{speechRate.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={speechRate}
                    onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-slate-200/80 rounded-lg appearance-none cursor-pointer accent-[#0072CE]"
                  />
                </div>

                {/* Speed Presets - Refined Soft Nordic Chips */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleSpeedPreset(0.7)}
                    className={`py-2 px-1 text-[11px] rounded-2xl font-mono font-bold border transition-all duration-200 flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 ${
                      speechRate === 0.7 
                        ? 'bg-[#E3F5F7] border-[#0072CE] text-[#0072CE] shadow-xs' 
                        : 'bg-white border-[#CCE7EB] text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Gauge size={12} className={speechRate === 0.7 ? 'text-[#0072CE]' : 'text-slate-400'} />
                    <span>0.7x</span>
                  </button>
                  <button
                    onClick={() => handleSpeedPreset(1.0)}
                    className={`py-2 px-1 text-[11px] rounded-2xl font-mono font-bold border transition-all duration-200 flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 ${
                      speechRate === 1.0 
                        ? 'bg-[#E3F5F7] border-[#0072CE] text-[#0072CE] shadow-xs' 
                        : 'bg-white border-[#CCE7EB] text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Play size={10} className={`fill-current ${speechRate === 1.0 ? 'text-[#0072CE]' : 'text-slate-400'}`} />
                    <span>1.0x</span>
                  </button>
                  <button
                    onClick={() => handleSpeedPreset(1.5)}
                    className={`py-2 px-1 text-[11px] rounded-2xl font-mono font-bold border transition-all duration-200 flex items-center justify-center gap-1.5 shadow-2xs active:scale-95 ${
                      speechRate === 1.5 
                        ? 'bg-[#E3F5F7] border-[#0072CE] text-[#0072CE] shadow-xs' 
                        : 'bg-white border-[#CCE7EB] text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Zap size={11} className={speechRate === 1.5 ? 'text-[#0072CE] fill-current' : 'text-slate-400'} />
                    <span>1.5x</span>
                  </button>
                </div>
                
                {/* Voice info debug */}
                <div className="text-[8.5px] text-slate-400 font-mono text-center pt-0.5 tracking-tight">
                  {t('inspectorVoice') || 'Voz'}: {voiceName}
                </div>
              </div>

              {/* Save Word Toggle Button */}
              <button
                onClick={handleVocabularyToggle}
                className={`w-full py-3 px-4 rounded-2xl border font-sans font-bold flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] shadow-xs text-xs ${
                  isSaved
                    ? 'bg-emerald-50/80 border-emerald-300 text-emerald-700 hover:bg-emerald-100'
                    : 'bg-white hover:bg-slate-50 border-[#CCE7EB] text-slate-700 hover:text-slate-900'
                }`}
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck size={14} className="text-emerald-600" />
                    <span>{t('inspectorSavedInGlossary') || 'Guardado en Glosario'}</span>
                  </>
                ) : (
                  <>
                    <Bookmark size={14} className="text-[#0072CE]" />
                    <span>{t('inspectorSaveInGlossary') || 'Guardar en Glosario'}</span>
                  </>
                )}
              </button>
            </motion.div>
          ) : (
            // Reference guide when no word is selected
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-5 py-4"
            >
              <div className="flex flex-col items-center text-center py-8 px-4 bg-white border border-slate-200/80 rounded-[28px] shadow-sm">
                <div className="w-12 h-12 rounded-full bg-[#E3F5F7] flex items-center justify-center text-[#0072CE] mb-3 shadow-xs">
                  <BookOpen size={20} />
                </div>
                <span className="text-[10px] font-sans tracking-widest text-slate-500 font-bold uppercase">{t('inspectorSelectTerm') || 'Selecciona un Término'}</span>
                <p className="text-xs font-sans mt-3 text-slate-500 leading-relaxed">
                  {t('inspectorSelectTermDesc') || 'Haz clic en cualquier palabra resaltada en azul en la lección para abrir el inspector gramatical.'}
                </p>
              </div>

              <div className="border-t border-slate-200/60 pt-5 space-y-3.5 text-left">
                <span className="text-[10px] text-slate-500 font-sans tracking-widest font-bold block flex items-center gap-1.5 uppercase">
                  <Info size={13} className="text-[#0072CE]" /> {t('inspectorQuickCaseGuide') || 'Guía Rápida de Casos'}
                </span>

                <div className="space-y-2.5 text-xs">
                  <div className="p-4 bg-white rounded-[20px] border border-slate-200/80 hover:border-[#0072CE]/35 transition-all shadow-xs text-left">
                    <span className="text-slate-900 font-bold block font-sans">Nimetav (Nominativo)</span>
                    <span className="text-slate-500 font-sans leading-relaxed block mt-0.5 text-[11px]">Sujeto principal. Sin terminación. (ej. *kala*)</span>
                  </div>
                  <div className="p-4 bg-white rounded-[20px] border border-slate-200/80 hover:border-[#0072CE]/35 transition-all shadow-xs text-left">
                    <span className="text-slate-900 font-bold block font-sans">Omastav (Genitivo)</span>
                    <span className="text-slate-500 font-sans leading-relaxed block mt-0.5 text-[11px]">Posesión. Termina en vocal. (ej. *kala*)</span>
                  </div>
                  <div className="p-4 bg-white rounded-[20px] border border-slate-200/80 hover:border-[#0072CE]/35 transition-all shadow-xs text-left">
                    <span className="text-slate-900 font-bold block font-sans">Osastav (Partitivo)</span>
                    <span className="text-slate-500 font-sans leading-relaxed block mt-0.5 text-[11px]">Cantidades / Acción incompleta. (ej. *kala-d / tuba-t*)</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default RightPanel;
