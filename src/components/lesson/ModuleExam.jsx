import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ShieldCheck, ShieldAlert, ArrowLeft, RefreshCw, CheckCircle2, XCircle, GraduationCap, AlertTriangle, Lightbulb } from 'lucide-react';
import Button from '../ui/Button';
import confetti from 'canvas-confetti';
import { useTranslation } from '../../stores/useLanguageStore';

export const ModuleExam = ({ exam, onComplete, onExit }) => {
  const { t } = useTranslation();
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  // Safety guard: if exam or preguntas is missing/empty
  if (!exam) {
    return (
      <div className="p-6 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-xs text-center">
        Error: Examen no disponible.
      </div>
    );
  }

  const questions = Array.isArray(exam.preguntas) ? exam.preguntas : [];

  if (questions.length === 0) {
    return (
      <div className="p-6 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 font-mono text-xs text-center space-y-3">
        <p className="flex items-center justify-center gap-1.5">
          <AlertTriangle size={15} className="inline text-amber-500" strokeWidth={1.5} />
          <span>Este examen no tiene preguntas configuradas aún.</span>
        </p>
        <button
          onClick={onExit}
          className="px-4 py-2 bg-yellow-500/20 border border-yellow-500/40 rounded text-yellow-200 text-xs font-mono"
        >
          Volver al panel
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIdx] || {};
  const questionType = currentQuestion.tipo || 'opcion_multiple';
  const opciones = Array.isArray(currentQuestion.opciones) ? currentQuestion.opciones : [];
  const isChoiceType = questionType === 'opcion_multiple' || questionType === 'verdadero_falso';
  const isTextType = questionType === 'rellenar_hueco' || questionType === 'transformacion';

  // If it's a choice type but has no options, treat as text
  const effectivelyTextType = isTextType || (isChoiceType && opciones.length === 0);
  const effectivelyChoiceType = isChoiceType && opciones.length > 0;

  // --- Countdown Timer ---
  const [timeLeft, setTimeLeft] = useState((exam.duracion_min || 10) * 60);

  React.useEffect(() => {
    if (isFinished || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleForceFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished, timeLeft]);

  const handleForceFinish = () => {
    // Grade whatever is answered so far
    let correctCount = 0;
    questions.forEach((q, idx) => {
      const uAns = answers[idx];
      const qType = q.tipo || '';
      if (qType === 'opcion_multiple' || qType === 'verdadero_falso') {
        if (uAns === q.respuesta_correcta) correctCount++;
      } else if (qType === 'rellenar_hueco' || qType === 'transformacion') {
        if (uAns && q.respuesta_correcta &&
          uAns.trim().toLowerCase() === q.respuesta_correcta.toLowerCase()) {
          correctCount++;
        }
      }
    });

    const finalGrade = Math.round((correctCount / questions.length) * 100);
    setScore(finalGrade);
    setIsFinished(true);

    const minScore = exam.puntuacion_minima_aprobar || 80;
    const isApproved = finalGrade >= minScore;

    onComplete(finalGrade, isApproved);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };
  // ----------------------

  const handleNext = () => {
    // Record current answer
    const currentVal = effectivelyChoiceType ? selectedOption : typedAnswer;

    const newAnswers = { ...answers, [currentQuestionIdx]: currentVal };
    setAnswers(newAnswers);

    setSelectedOption(null);
    setTypedAnswer('');

    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      // Calculate final grade
      let correctCount = 0;
      questions.forEach((q, idx) => {
        const uAns = newAnswers[idx];
        const qType = q.tipo || '';
        if (qType === 'opcion_multiple' || qType === 'verdadero_falso') {
          if (uAns === q.respuesta_correcta) correctCount++;
        } else if (qType === 'rellenar_hueco' || qType === 'transformacion') {
          if (uAns && q.respuesta_correcta &&
            uAns.trim().toLowerCase() === q.respuesta_correcta.toLowerCase()) {
            correctCount++;
          }
        }
      });

      const finalGrade = Math.round((correctCount / questions.length) * 100);
      setScore(finalGrade);
      setIsFinished(true);

      const minScore = exam.puntuacion_minima_aprobar || 80;
      const isApproved = finalGrade >= minScore;

      // Confetti effect
      if (isApproved) {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#22d3ee', '#fbbf24', '#818cf8', '#10b981']
        });
      }

      onComplete(finalGrade, isApproved);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setTypedAnswer('');
    setAnswers({});
    setIsFinished(false);
    setScore(0);
    setTimeLeft((exam.duracion_min || 10) * 60);
  };

  const minScore = exam.puntuacion_minima_aprobar || 80;

  // Determine if Next button is disabled
  const isNextDisabled = effectivelyChoiceType
    ? !selectedOption
    : !typedAnswer.trim();

  return (
    <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm max-w-3xl mx-auto my-6 font-sans relative">
      <AnimatePresence mode="wait">
        {!isFinished ? (
          // Exam in progress
          <motion.div
            key="exam-running"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {/* Header info */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-4 gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[#0072CE] uppercase tracking-widest flex items-center gap-2">
                  <GraduationCap size={15} className="text-[#0072CE] shrink-0" /> EXAMEN: {exam.modulo || 'Módulo'}
                </span>
                <span className="font-mono text-[11px] text-slate-500 font-bold bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
                  {currentQuestionIdx + 1} / {questions.length}
                </span>
              </div>

              {/* Timer Display */}
              <div className={`font-mono font-bold px-3 py-1.5 rounded-xl border flex items-center gap-2 ${timeLeft <= 60 ? 'bg-red-50 border-red-200 text-red-600 animate-pulse' : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}>
                ⏳ {formatTime(timeLeft)}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0072CE] transition-all duration-500 ease-out"
                style={{ width: `${((currentQuestionIdx + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            {/* Instruction */}
            <div>
              <span className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-widest block mb-2">{t('examInstruction')}</span>
              <h3 className="text-slate-800 font-bold text-lg md:text-xl leading-snug">
                {currentQuestion.instruccion || (effectivelyChoiceType ? t('examSelectCorrect') : t('examTypeCorrect'))}
              </h3>
            </div>

            {/* Question Text */}
            <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-100 text-slate-800 font-bold text-lg text-center shadow-inner">
              {currentQuestion.pregunta || '(pregunta no disponible)'}
            </div>

            {/* Answer Input/Select Grid */}
            <div className="space-y-3">
              {effectivelyChoiceType && (
                <div className="grid grid-cols-1 gap-3">
                  {opciones.map((option, idx) => {
                    const isSelected = selectedOption === option;
                    return (
                      <button
                        key={idx}
                        onClick={() => setSelectedOption(option)}
                        className={`w-full p-4 rounded-xl border text-left font-sans text-base transition-all duration-200 flex items-center gap-3 ${isSelected
                            ? 'border-[#0072CE] bg-[#E3F5F7]/50 text-[#0072CE] font-bold shadow-md ring-2 ring-[#0072CE]/20'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-[#0072CE]/40 hover:bg-slate-50 shadow-sm'
                          }`}
                      >
                        <div className={`w-5 h-5 rounded-full border flex flex-shrink-0 items-center justify-center transition-colors ${isSelected ? 'border-[#0072CE] bg-[#0072CE]' : 'border-slate-300'
                          }`}>
                          {isSelected && <div className="w-2 h-2 rounded-full bg-white"></div>}
                        </div>
                        {option}
                      </button>
                    );
                  })}
                </div>
              )}

              {effectivelyTextType && (
                <input
                  type="text"
                  value={typedAnswer}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && typedAnswer.trim() && handleNext()}
                  placeholder={t('examTypeWordPlaceholder')}
                  className="w-full px-5 py-4 bg-white border border-slate-300 rounded-xl font-sans text-base text-slate-800 placeholder-slate-400 outline-none focus:border-[#0072CE] focus:ring-2 focus:ring-[#0072CE]/20 hover:border-slate-400 transition-all shadow-sm"
                />
              )}
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-6">
              <button
                onClick={onExit}
                className="font-sans font-bold text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft size={14} /> {t('examCancel')}
              </button>
              <button
                onClick={handleNext}
                disabled={isNextDisabled}
                className="px-8 py-3.5 bg-[#0072CE] hover:bg-[#005ba4] text-white rounded-full font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-2xs border border-slate-200/70 hover:-translate-y-0.5"
              >
                <span>{currentQuestionIdx < questions.length - 1 ? t('examNextQuestion') : t('examFinish')}</span>
              </button>
            </div>
          </motion.div>
        ) : (
          // Exam Result Summary screen
          <motion.div
            key="exam-result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-8 py-6"
          >
            {score >= minScore ? (
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner">
                  <ShieldCheck size={40} />
                </div>
                <h3 className="text-3xl font-extrabold text-emerald-600 tracking-tight">{t('examPassed')}</h3>
                <p className="text-slate-600 font-sans text-base max-w-md leading-relaxed font-medium">
                  {t('examPassedDesc').replace('{score}', score)}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shadow-inner">
                  <ShieldAlert size={40} />
                </div>
                <h3 className="text-3xl font-extrabold text-red-600 tracking-tight">{t('examFailed')}</h3>
                <p className="text-slate-600 font-sans text-base max-w-md leading-relaxed font-medium">
                  {t('examFailedDesc').replace('{score}', score).replace('{minScore}', minScore)}
                </p>
              </div>
            )}

            {/* Detailed questions review */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden text-left bg-slate-50 max-h-80 overflow-y-auto shadow-inner">
              <div className="px-5 py-3 bg-slate-100 border-b border-slate-200 font-mono text-[10px] text-slate-500 font-bold uppercase tracking-widest sticky top-0 z-10">
                {t('examReportTitle')}
              </div>
              <div className="p-5 space-y-4">
                {questions.map((q, idx) => {
                  const uAns = answers[idx];
                  const qType = q.tipo || '';
                  const isQCorrect = (qType === 'opcion_multiple' || qType === 'verdadero_falso')
                    ? uAns === q.respuesta_correcta
                    : (uAns && q.respuesta_correcta && uAns.trim().toLowerCase() === q.respuesta_correcta.toLowerCase());

                  return (
                    <div key={idx} className="flex gap-3 items-start text-sm font-sans bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                      <div className="mt-0.5">
                        {isQCorrect ? (
                          <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />
                        ) : (
                          <XCircle size={18} className="text-red-500 flex-shrink-0" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="text-slate-800 font-bold">{q.pregunta || '(pregunta)'}</p>
                        <p className="text-slate-500 text-xs mt-1">{t('examYourAnswer')} <span className="font-medium">{uAns || t('examEmpty')}</span></p>
                        {!isQCorrect && q.respuesta_correcta && (
                          <p className="text-emerald-600 text-xs mt-0.5 font-bold">{t('examCorrect')} {q.respuesta_correcta}</p>
                        )}
                        {q.feedback && (
                          <p className="text-slate-600 text-[11px] mt-1.5 italic bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-start gap-1">
                            <Lightbulb size={12} className="text-amber-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                            <span>{q.feedback}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4 justify-center border-t border-slate-100 pt-8">
              {score < minScore && (
                <button
                  onClick={handleRestart}
                  className="px-6 py-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-full font-bold transition-all shadow-sm flex items-center gap-2"
                >
                  <RefreshCw size={16} /> {t('examRetake')}
                </button>
              )}
              <button
                onClick={onExit}
                className="px-8 py-3 bg-[#0072CE] hover:bg-[#005ba4] text-white rounded-full font-bold transition-all shadow-md hover:shadow-2xs border border-slate-200/70"
              >
                {t('examReturnDashboard')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ModuleExam;
