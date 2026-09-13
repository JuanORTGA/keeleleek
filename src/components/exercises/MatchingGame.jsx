import React, { useState, useEffect } from 'react';
import { CheckCircle, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';

export const MatchingGame = ({ words, onComplete }) => {
  const [estonianWords, setEstonianWords] = useState([]);
  const [spanishWords, setSpanishWords] = useState([]);
  
  const [selectedEstonian, setSelectedEstonian] = useState(null);
  const [selectedSpanish, setSelectedSpanish] = useState(null);
  
  const [matchedPairs, setMatchedPairs] = useState(new Set());
  const [errorPair, setErrorPair] = useState({ est: null, spa: null });

  // Shuffle array utility
  const shuffle = (array) => {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
  };

  useEffect(() => {
    if (words && words.length > 0) {
      initGame();
    }
  }, [words]);

  const initGame = () => {
    const est = words.map(w => ({ id: w.id || w.palabra, text: w.palabra }));
    const spa = words.map(w => ({ id: w.id || w.palabra, text: w.traduccion }));
    
    setEstonianWords(shuffle([...est]));
    setSpanishWords(shuffle([...spa]));
    setMatchedPairs(new Set());
    setSelectedEstonian(null);
    setSelectedSpanish(null);
  };

  const handleEstonianClick = (id) => {
    if (matchedPairs.has(id)) return;
    setSelectedEstonian(id);
    checkMatch(id, selectedSpanish);
  };

  const handleSpanishClick = (id) => {
    if (matchedPairs.has(id)) return;
    setSelectedSpanish(id);
    checkMatch(selectedEstonian, id);
  };

  const checkMatch = (estId, spaId) => {
    if (estId && spaId) {
      if (estId === spaId) {
        // Match!
        setTimeout(() => {
          setMatchedPairs(prev => new Set(prev).add(estId));
          setSelectedEstonian(null);
          setSelectedSpanish(null);
        }, 300);
      } else {
        // Mismatch
        setErrorPair({ est: estId, spa: spaId });
        setTimeout(() => {
          setErrorPair({ est: null, spa: null });
          setSelectedEstonian(null);
          setSelectedSpanish(null);
        }, 800);
      }
    }
  };

  const isCompleted = matchedPairs.size === words?.length && words?.length > 0;

  if (isCompleted) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl shadow-sm border border-slate-100 min-h-[400px]">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-6">
          <CheckCircle size={32} />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">¡Todo emparejado!</h3>
        <p className="text-slate-500 mb-8 text-center max-w-sm">
          Has demostrado que dominas el vocabulario conectando cada concepto correctamente.
        </p>
        <div className="flex items-center gap-4">
          <Button variant="secondary" onClick={initGame}>
            <RotateCcw size={16} className="mr-2" />
            Jugar de nuevo
          </Button>
          <Button variant="primary" onClick={onComplete}>
            Continuar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-xl font-bold text-slate-900">Relaciona los pares</h3>
        <p className="text-sm text-slate-500 mt-1">Conecta la palabra en estonio con su traducción.</p>
      </div>

      <div className="grid grid-cols-2 gap-8 md:gap-16">
        
        {/* Columna Estonio */}
        <div className="space-y-4">
          <div className="text-xs font-bold text-[#0072CE] uppercase tracking-widest text-center mb-4 border-b border-slate-100 pb-2">
            Estonio
          </div>
          {estonianWords.map((word) => {
            const isMatched = matchedPairs.has(word.id);
            const isSelected = selectedEstonian === word.id;
            const isError = errorPair.est === word.id;

            let btnClass = "w-full text-left px-5 py-4 rounded-2xl border-2 transition-all duration-200 shadow-sm font-medium ";
            
            if (isMatched) {
              btnClass += "bg-slate-50 border-slate-100 text-slate-300 opacity-50 cursor-default scale-95";
            } else if (isError) {
              btnClass += "bg-red-50 border-red-300 text-red-600 animate-shake";
            } else if (isSelected) {
              btnClass += "bg-[#0072CE]/10 border-[#0072CE] text-[#0072CE] scale-105 shadow-md";
            } else {
              btnClass += "bg-white border-slate-200 text-slate-700 hover:border-[#0072CE]/30 hover:bg-slate-50 hover:shadow-md hover:-translate-y-0.5 cursor-pointer";
            }

            return (
              <button
                key={`est-${word.id}`}
                onClick={() => handleEstonianClick(word.id)}
                disabled={isMatched}
                className={btnClass}
              >
                {word.text}
              </button>
            );
          })}
        </div>

        {/* Columna Español */}
        <div className="space-y-4">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-4 border-b border-slate-100 pb-2">
            Español
          </div>
          {spanishWords.map((word) => {
            const isMatched = matchedPairs.has(word.id);
            const isSelected = selectedSpanish === word.id;
            const isError = errorPair.spa === word.id;

            let btnClass = "w-full text-left px-5 py-4 rounded-2xl border-2 transition-all duration-200 shadow-sm font-medium ";
            
            if (isMatched) {
              btnClass += "bg-slate-50 border-slate-100 text-slate-300 opacity-50 cursor-default scale-95";
            } else if (isError) {
              btnClass += "bg-red-50 border-red-300 text-red-600 animate-shake";
            } else if (isSelected) {
              btnClass += "bg-[#0072CE]/10 border-[#0072CE] text-[#0072CE] scale-105 shadow-md";
            } else {
              btnClass += "bg-white border-slate-200 text-slate-700 hover:border-[#0072CE]/30 hover:bg-slate-50 hover:shadow-md hover:-translate-y-0.5 cursor-pointer";
            }

            return (
              <button
                key={`spa-${word.id}`}
                onClick={() => handleSpanishClick(word.id)}
                disabled={isMatched}
                className={btnClass}
              >
                {word.text}
              </button>
            );
          })}
        </div>

      </div>

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          50% { transform: translateX(5px); }
          75% { transform: translateX(-5px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default MatchingGame;
