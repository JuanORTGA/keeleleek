import React, { useState, useEffect } from 'react';
import { CheckCircle, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';

export const FillInTheBlanks = ({ exercises, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // { 0: "word" }
  const [isCorrect, setIsCorrect] = useState(null); // null, true, false
  const [options, setOptions] = useState([]);

  useEffect(() => {
    if (exercises && exercises.length > 0) {
      initExercise(currentIndex);
    }
  }, [exercises, currentIndex]);

  const initExercise = (index) => {
    const ex = exercises[index];
    if (!ex) return;

    // ex.contenido = { oracion: "Tallinn es la ___ de Estonia", opciones: ["capital"], respuestas: ["capital"] }
    // If there's only one option, we should add distractors or assume it's multiple blanks
    
    // For now, let's just shuffle the options provided
    let allOptions = [...(ex.contenido?.opciones || [])];
    
    // Add fake distractors if array is too small
    if (allOptions.length === 1) {
      allOptions.push('linn', 'riik', 'koer');
    }

    // Shuffle options
    allOptions = allOptions.sort(() => Math.random() - 0.5);
    
    setOptions(allOptions);
    setSelectedAnswers({});
    setIsCorrect(null);
  };

  if (!exercises || exercises.length === 0) return null;

  const currentEx = exercises[currentIndex];
  const isLast = currentIndex === exercises.length - 1;

  // Render the sentence with gaps
  const renderSentence = () => {
    if (!currentEx || !currentEx.contenido?.oracion) return null;

    const parts = currentEx.contenido.oracion.split('___');
    
    return parts.map((part, i) => {
      if (i === parts.length - 1) return <span key={i}>{part}</span>;
      
      const answer = selectedAnswers[i];
      
      return (
        <span key={i}>
          {part}
          <span 
            className={`inline-block min-w-[100px] text-center mx-2 px-3 py-1 border-b-2 font-bold cursor-pointer transition-all ${
              answer 
                ? 'text-[#0072CE] border-[#0072CE] bg-[#0072CE]/5' 
                : 'border-slate-300 text-slate-300 hover:border-slate-400'
            }`}
            onClick={() => {
              if (!isCorrect) {
                // Remove answer
                const newAnswers = { ...selectedAnswers };
                delete newAnswers[i];
                setSelectedAnswers(newAnswers);
              }
            }}
          >
            {answer || '______'}
          </span>
        </span>
      );
    });
  };

  const handleOptionClick = (opt) => {
    if (isCorrect) return; // Prevent clicking if already solved
    
    // Find first empty gap
    const parts = currentEx.contenido.oracion.split('___');
    const totalGaps = parts.length - 1;
    
    for (let i = 0; i < totalGaps; i++) {
      if (!selectedAnswers[i]) {
        setSelectedAnswers(prev => ({ ...prev, [i]: opt }));
        break;
      }
    }
  };

  const checkAnswers = () => {
    const parts = currentEx.contenido.oracion.split('___');
    const totalGaps = parts.length - 1;
    
    let allCorrect = true;
    for (let i = 0; i < totalGaps; i++) {
      // In a real app we'd map options to specific gaps, 
      // but for simplicity we check if the selected answers match the correct answers array
      if (selectedAnswers[i] !== currentEx.contenido.respuestas[i]) {
        allCorrect = false;
        break;
      }
    }

    setIsCorrect(allCorrect);

    if (allCorrect) {
      setTimeout(() => {
        if (isLast && onComplete) {
          onComplete();
        } else {
          setCurrentIndex(prev => prev + 1);
        }
      }, 1500);
    } else {
      setTimeout(() => setIsCorrect(null), 1500);
    }
  };

  // Determine if all gaps are filled
  const parts = currentEx.contenido?.oracion?.split('___') || [];
  const totalGaps = parts.length - 1;
  const isFilled = Object.keys(selectedAnswers).length === totalGaps;

  return (
    <div className="w-full max-w-3xl mx-auto">
      
      {/* Progress */}
      <div className="w-full flex items-center justify-between mb-8 px-4">
        <span className="text-sm font-bold text-slate-400">
          Ejercicio {currentIndex + 1} <span className="font-medium">/ {exercises.length}</span>
        </span>
        <div className="flex-1 mx-6 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#0072CE] transition-all duration-300 ease-out"
            style={{ width: `${((currentIndex + 1) / exercises.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12">
        <h3 className="text-xl font-bold text-slate-900 mb-8 text-center">
          {currentEx.instrucciones || 'Completa los espacios en blanco'}
        </h3>
        
        <div className="text-xl md:text-2xl text-slate-700 leading-loose text-center mb-12">
          {renderSentence()}
        </div>

        {/* Options */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {options.map((opt, i) => {
            const isUsed = Object.values(selectedAnswers).includes(opt);
            return (
              <button
                key={i}
                onClick={() => handleOptionClick(opt)}
                disabled={isUsed || isCorrect}
                className={`px-4 py-2 rounded-xl border-2 font-bold transition-all ${
                  isUsed 
                    ? 'bg-slate-50 border-slate-100 text-slate-300 opacity-50 cursor-default'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-[#0072CE] hover:text-[#0072CE] shadow-sm hover:shadow-md hover:-translate-y-0.5'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* Status & Actions */}
        <div className="flex flex-col items-center justify-center h-16">
          {isCorrect === true && (
            <div className="text-emerald-500 font-bold flex items-center gap-2 animate-bounce">
              <CheckCircle size={20} />
              ¡Excelente!
            </div>
          )}
          
          {isCorrect === false && (
            <div className="text-red-500 font-bold animate-shake">
              Hay un error, inténtalo de nuevo.
            </div>
          )}

          {isCorrect === null && (
            <Button 
              variant="primary" 
              className="px-12"
              disabled={!isFilled}
              onClick={checkAnswers}
            >
              Comprobar
            </Button>
          )}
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

export default FillInTheBlanks;
