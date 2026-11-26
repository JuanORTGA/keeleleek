import React, { useState, useEffect } from 'react';
import { 
  Volume2, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Sparkles, 
  Trophy, 
  Clock, 
  HelpCircle,
  X
} from 'lucide-react';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';

export const ListeningQuizGame = ({ game, onClose, onComplete }) => {
  const { speak, isPlaying } = useSpeechSynthesis();

  // Preguntas dinámicas del juego o preguntas por defecto
  const questions = (game?.preguntas && game.preguntas.length > 0) ? game.preguntas : [
    {
      id: 1,
      audioText: "Tere hommikust! Kuidas läheb?",
      translationEs: "¡Buenos días! ¿Cómo estás?",
      promptQuestion: "¿Qué escuchaste en el audio?",
      correctAnswer: "Tere hommikust! Kuidas läheb?",
      options: [
        "Tere õhtust! Kuidas elad?",
        "Tere hommikust! Kuidas läheb?",
        "Head aega! Nägemist!",
        "Palun vabandust, ma ei tea."
      ],
      explanation: "'Tere hommikust' significa 'Buenos días' y 'Kuidas läheb?' es el saludo clásico para '¿Cómo estás?'."
    },
    {
      id: 2,
      audioText: "Üks kohv ja vesi, palun.",
      translationEs: "Un café y agua, por favor.",
      promptQuestion: "¿Qué está pidiendo la persona en la cafetería?",
      correctAnswer: "Un café y agua",
      options: [
        "Un té con leche",
        "Dos panes con mantequilla",
        "Un café y agua",
        "Una sopa del día"
      ],
      explanation: "'Kohv' es café, 'vesi' es agua, y 'palun' es por favor en estonio."
    },
    {
      id: 3,
      audioText: "Kus on bussipeatus?",
      translationEs: "¿Dónde está la parada de autobús?",
      promptQuestion: "¿Qué significa esta pregunta?",
      correctAnswer: "¿Dónde está la parada de autobús?",
      options: [
        "¿A qué hora pasa el tren?",
        "¿Dónde está la parada de autobús?",
        "¿Cuánto cuesta el billete?",
        "¿Dónde está la estación de tren?"
      ],
      explanation: "'Kus on' = ¿Dónde está?, 'bussipeatus' = parada de autobús."
    },
    {
      id: 4,
      audioText: "Ma õpin eesti keelt.",
      translationEs: "Yo aprendo idioma estonio.",
      promptQuestion: "Selecciona la frase exacta pronunciada:",
      correctAnswer: "Ma õpin eesti keelt.",
      options: [
        "Ma räägin inglise keelt.",
        "Ma elan Tallinnas.",
        "Ma õpin eesti keelt.",
        "Ma töötan kontoris."
      ],
      explanation: "'Õpima' es el verbo aprender. 'Ma õpin' = Yo aprendo."
    },
    {
      id: 5,
      audioText: "Aitäh ja kena päeva!",
      translationEs: "¡Gracias y que tengas un buen día!",
      promptQuestion: "¿Qué despedida cordial se escuchó?",
      correctAnswer: "Aitäh ja kena päeva!",
      options: [
        "Head ööd ja magusat und!",
        "Aitäh ja kena päeva!",
        "Kohtumiseni homme hommikul!",
        "Palun võta istet!"
      ],
      explanation: "'Aitäh' = Gracias, 'kena päeva' = que tengas un buen día."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);

  const currentQ = questions[currentIndex];

  // Reproducir audio automáticamente al cargar una nueva pregunta
  useEffect(() => {
    if (!showSummary && currentQ?.audioText) {
      const timer = setTimeout(() => {
        speak(currentQ.audioText, 'et');
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, showSummary]);

  const handleSelectOption = (option) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    const isCorrect = option === currentQ.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
      setXpEarned(prev => prev + 10);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowSummary(true);
      if (onComplete) {
        onComplete({ score, total: questions.length, xp: xpEarned + (score === questions.length ? 15 : 0) });
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setXpEarned(0);
    setShowSummary(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-none border border-slate-300 w-full max-w-2xl shadow-xs border border-slate-200/80 overflow-hidden flex flex-col text-left">
        {/* Barra Superior */}
        <div className="bg-[#002848] text-white px-6 py-4 flex items-center justify-between border-b border-[#003865]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-none bg-[#0072CE] flex items-center justify-center text-white font-mono text-xs font-bold">
              HQ
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#CCE7EB] uppercase block">
                MINIJUEGO DE AUDIO • ESTONIAN LISTENING
              </span>
              <h2 className="text-base font-bold text-white">Kuulamisviktoriin</h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-bold text-amber-300">
              +{xpEarned} XP
            </span>
            <button
              onClick={onClose}
              className="text-slate-300 hover:text-white p-1 rounded-none hover:bg-white/10 transition-colors"
              title="Cerrar juego"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Barra de Progreso */}
        <div className="w-full bg-slate-100 h-1.5 overflow-hidden">
          <div 
            className="bg-[#0072CE] h-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* Contenido Principal */}
        {!showSummary ? (
          <div className="p-6 md:p-8 space-y-6">
            {/* Header de Pregunta */}
            <div className="flex items-center justify-between text-xs font-mono text-slate-500">
              <span>PREGUNTA {currentIndex + 1} DE {questions.length}</span>
              <span className="text-[#0072CE] font-bold">Aciertos: {score}</span>
            </div>

            {/* Caja de Reproducción de Audio Central (Estilo App Móvil) */}
            <div className="bg-slate-50 border border-slate-200 p-6 flex flex-col items-center justify-center text-center space-y-3">
              <button
                onClick={() => speak(currentQ.audioText, 'et')}
                disabled={isPlaying}
                className={`w-16 h-16 rounded-none flex items-center justify-center text-white shadow-md transition-all active:scale-95 ${
                  isPlaying 
                    ? 'bg-amber-500 ring-4 ring-amber-100 animate-pulse' 
                    : 'bg-[#0072CE] hover:bg-[#005bb5]'
                }`}
                title="Volver a escuchar en estonio nativo"
              >
                <Volume2 size={28} />
              </button>
              
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                {isPlaying ? 'Reproduciendo audio nativo...' : 'Toca para volver a escuchar'}
              </span>

              <p className="text-sm font-semibold text-[#002244] mt-1">
                {currentQ.promptQuestion}
              </p>
            </div>

            {/* Opciones de Respuesta */}
            <div className="grid grid-cols-1 gap-2.5">
              {currentQ.options.map((opt, i) => {
                let btnStyle = "bg-white border-slate-200 text-slate-700 hover:border-[#0072CE] hover:bg-slate-50";

                if (isAnswered) {
                  if (opt === currentQ.correctAnswer) {
                    btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-800 font-bold";
                  } else if (selectedOption === opt) {
                    btnStyle = "bg-rose-50 border-rose-500 text-rose-800 font-bold";
                  } else {
                    btnStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                  }
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleSelectOption(opt)}
                    disabled={isAnswered}
                    className={`w-full text-left p-3.5 border rounded-none text-sm transition-all flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && opt === currentQ.correctAnswer && (
                      <CheckCircle2 size={18} className="text-emerald-600 flex-shrink-0 ml-2" />
                    )}
                    {isAnswered && selectedOption === opt && opt !== currentQ.correctAnswer && (
                      <XCircle size={18} className="text-rose-600 flex-shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explicación y Botón Continuar */}
            {isAnswered && (
              <div className="bg-slate-50 border-t border-slate-200 pt-4 mt-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-600 leading-relaxed text-left w-full md:w-auto">
                  <span className="font-bold text-[#002848] block">💡 Explicación pedagógica:</span>
                  {currentQ.explanation}
                </div>

                <button
                  onClick={handleNext}
                  className="w-full md:w-auto px-6 py-2.5 bg-[#002848] hover:bg-[#0072CE] text-white text-xs font-bold rounded-none flex items-center justify-center gap-2 transition-all flex-shrink-0"
                >
                  <span>{currentIndex < questions.length - 1 ? 'Siguiente pregunta' : 'Ver resultados'}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Pantalla de Resumen / Fin de Juego */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto rounded-none shadow-sm">
              <Trophy size={32} />
            </div>

            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1">
                SESIÓN COMPLETADA
              </span>
              <h3 className="text-2xl font-extrabold text-[#002244]">
                ¡Excelente entrenamiento de escucha!
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Has completado la ronda de audio y fijación auditiva en estonio.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-none text-center">
                <span className="text-[11px] font-mono text-slate-400 uppercase block">Aciertos</span>
                <span className="text-2xl font-extrabold text-[#002848]">
                  {score} / {questions.length}
                </span>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-none text-center">
                <span className="text-[11px] font-mono text-slate-400 uppercase block">Recompensa</span>
                <span className="text-2xl font-extrabold text-[#0072CE]">
                  +{xpEarned} XP
                </span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={handleRestart}
                className="px-5 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold rounded-none flex items-center gap-2 transition-all"
              >
                <RotateCcw size={14} />
                <span>Jugar otra vez</span>
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-[#002848] hover:bg-[#0072CE] text-white text-xs font-bold rounded-none flex items-center gap-2 transition-all"
              >
                <span>Volver a Minijuegos</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListeningQuizGame;
