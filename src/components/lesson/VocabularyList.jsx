import React from 'react';
import { useUIStore } from '../../stores/useUIStore';
import { useLesson } from '../../hooks/useLesson';
import { useTranslation } from '../../stores/useLanguageStore';
import { Info, Bookmark, BookmarkCheck, Lightbulb } from 'lucide-react';

export const VocabularyList = ({ vocabulary }) => {
  const { inspectWord } = useUIStore();
  const { isWordSaved, saveWord, removeWord } = useLesson();
  const { t } = useTranslation();

  if (!vocabulary || !Array.isArray(vocabulary) || vocabulary.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
      {vocabulary.map((vocab, index) => {
        const palabra = vocab.palabra || vocab.estonio || '';
        const traduccion = vocab.traduccion || vocab.espanol || '';
        const tipo = vocab.tipo || vocab.categoria || 'palabra';
        const isSaved = palabra ? isWordSaved(palabra) : false;
        const cleanIpa = vocab.pronunciacion_ipa
          ? vocab.pronunciacion_ipa.replace(/[\[\]]/g, '')
          : (vocab.ipa ? vocab.ipa.replace(/[\[\]]/g, '') : '');

        const handleSaveToggle = async (e) => {
          e.stopPropagation(); // Avoid inspecting when clicking save bookmark
          if (!palabra) return;
          if (isSaved) {
            await removeWord(palabra);
          } else {
            await saveWord(palabra);
          }
        };

        return (
          <div
            key={index}
            onClick={() => palabra && inspectWord(palabra)}
            className="p-5 rounded-[24px] bg-white border border-slate-200/85 hover:border-[#0072CE] hover:shadow-md cursor-pointer transition-all flex flex-col justify-between group text-slate-800 text-left"
          >
            <div>
              {/* Word Header */}
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-base font-extrabold text-slate-900 font-sans tracking-wide">
                  {palabra}
                </h4>

                <div className="flex items-center gap-2">
                  <span className="font-sans text-[9px] uppercase tracking-wider text-[#0072CE] px-2.5 py-0.5 bg-[#0072CE]/10 rounded-full font-bold">
                    {tipo}
                  </span>

                  {/* Save Word icon button */}
                  <button
                    onClick={handleSaveToggle}
                    className={`p-1 rounded-lg hover:bg-slate-50 transition-colors ${isSaved ? 'text-emerald-500' : 'text-slate-400 hover:text-slate-700'
                      }`}
                  >
                    {isSaved ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                  </button>
                </div>
              </div>

              {/* Translation */}
              <p className="text-slate-700 text-sm font-sans font-semibold mb-1 lowercase">
                {traduccion}
              </p>

              {/* IPA Pronunciation */}
              {cleanIpa && (
                <span className="font-sans text-[10px] text-teal-650 font-semibold block mb-3 tracking-wide">
                  IPA: [{cleanIpa}]
                </span>
              )}

              {/* Cases info */}
              {vocab.casos_relevantes && Object.keys(vocab.casos_relevantes).length > 0 && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {Object.entries(vocab.casos_relevantes).map(([cKey, cVal]) => (
                    <span
                      key={cKey}
                      className="font-sans text-[10px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium border border-slate-200/60"
                    >
                      <span className="text-slate-400 uppercase font-bold mr-1">{cKey.substring(0, 3)}:</span> {cVal}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Example sentence or note */}
            {(vocab.frase_ejemplo || vocab.ejemplo || vocab.nota) && (
              <div className="border-t border-slate-100 pt-3 mt-1 font-sans text-xs">
                {(vocab.frase_ejemplo || vocab.ejemplo) && (
                  <p className="text-slate-700 italic font-medium">
                    "{vocab.frase_ejemplo || vocab.ejemplo}"
                  </p>
                )}
                {(vocab.traduccion_ejemplo || vocab.ejemplo_espanol) && (
                  <p className="text-slate-450 italic mt-0.5">
                    {vocab.traduccion_ejemplo || vocab.ejemplo_espanol}
                  </p>
                )}
                {vocab.nota && (
                  <p className="text-slate-500 font-sans text-[11px] mt-1 flex items-start gap-1">
                    <Lightbulb size={12} className="text-amber-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>{vocab.nota}</span>
                  </p>
                )}
              </div>
            )}

            {/* Click to inspect tip */}
            <div className="flex items-center gap-1 text-[8px] text-[#0072CE] font-sans mt-3 opacity-0 group-hover:opacity-100 transition-opacity font-bold uppercase tracking-wider">
              <Info size={10} />
              <span>{t('lessonClickInspectTip')}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default VocabularyList;
