import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';

export const Flashcards = ({ words, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownWords, setKnownWords] = useState(new Set());

  if (!words || words.length === 0) return null;

  const currentWord = words[currentIndex];
  const isLast = currentIndex === words.length - 1;

  const handleNext = () => {
    if (!isLast) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev + 1), 150);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev - 1), 150);
    }
  };

  const markAsKnown = (e) => {
    e.stopPropagation();
    const newSet = new Set(knownWords);
    newSet.add(currentWord.id || currentWord.palabra);
    setKnownWords(newSet);
    
    if (isLast && onComplete) {
      setTimeout(onComplete, 500);
    } else {
      handleNext();
    }
  };

  const reset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnownWords(new Set());
  };

  const isCompleted = knownWords.size === words.length;

  if (isCompleted) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl shadow-sm border border-slate-100 min-h-[400px]">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-6">
          <CheckCircle size={32} />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">¡Excelente memoria!</h3>
        <p className="text-slate-500 mb-8 text-center max-w-sm">
          Has repasado todo el vocabulario de esta lección con éxito.
        </p>
        <div className="flex items-center gap-4">
          <Button variant="secondary" onClick={reset}>
            <RotateCcw size={16} className="mr-2" />
            Repasar de nuevo
          </Button>
          <Button variant="primary" onClick={onComplete}>
            Continuar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto w-full">
      {/* Progress */}
      <div className="w-full flex items-center justify-between mb-6 px-4">
        <span className="text-sm font-bold text-slate-400">
          {currentIndex + 1} <span className="font-medium">/ {words.length}</span>
        </span>
        <div className="flex-1 mx-6 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#0072CE] transition-all duration-300 ease-out"
            style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
          />
        </div>
        <span className="text-sm font-bold text-emerald-500 flex items-center gap-1">
          <CheckCircle size={14} /> {knownWords.size}
        </span>
      </div>

      {/* Card Container */}
      <div 
        className="relative w-full aspect-[4/3] max-w-lg cursor-pointer group perspective-1000 mb-8"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div 
          className={`w-full h-full transition-all duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
        >
          {/* Front (Estonian) */}
          <div className="absolute inset-0 backface-hidden w-full h-full">
            <div className="w-full h-full bg-white rounded-3xl shadow-2xs border border-slate-200/70 shadow-slate-200/50 border-2 border-slate-100 flex flex-col items-center justify-center p-8 transition-transform group-hover:-translate-y-1 group-hover:shadow-xs border border-slate-200/80 group-hover:shadow-[#0072CE]/10">
              <span className="text-xs font-bold text-slate-400 tracking-widest uppercase mb-6 flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded-md bg-[#0072CE]/10 text-[#0072CE] font-mono text-[10px] font-bold">ET</span>
                Estonio
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 text-center">
                {currentWord.palabra}
              </h2>
              {currentWord.pronunciacion && (
                <p className="mt-4 text-slate-400 font-mono text-sm tracking-wider">
                  [{currentWord.pronunciacion}]
                </p>
              )}
              <div className="absolute bottom-6 text-sm text-slate-300 font-medium animate-pulse">
                Haz clic para voltear
              </div>
            </div>
          </div>

          {/* Back (Spanish) */}
          <div className="absolute inset-0 backface-hidden w-full h-full rotate-y-180">
            <div className="w-full h-full bg-[#0072CE] text-white rounded-3xl shadow-2xs border border-slate-200/70 shadow-[#0072CE]/30 border-2 border-[#0072CE] flex flex-col items-center justify-center p-8">
              <span className="text-xs font-bold text-blue-200 tracking-widest uppercase mb-6 flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded-md bg-white/20 text-white font-mono text-[10px] font-bold">ES</span>
                Español
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-center leading-tight">
                {currentWord.traduccion}
              </h2>
              {currentWord.nota && (
                <p className="mt-6 px-4 py-2 bg-white/10 rounded-xl text-blue-100 text-sm max-w-sm text-center">
                  {currentWord.nota}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 w-full max-w-lg justify-between px-4">
        <button 
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="p-3 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <ChevronLeft size={24} />
        </button>

        {isFlipped ? (
          <Button variant="primary" onClick={markAsKnown} className="px-8 shadow-md shadow-[#0072CE]/20 hover:-translate-y-0.5">
            ¡Me la sé!
          </Button>
        ) : (
          <div className="text-sm font-medium text-slate-400">
            Intenta recordar el significado
          </div>
        )}

        <button 
          onClick={handleNext}
          disabled={isLast}
          className="p-3 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

export default Flashcards;
