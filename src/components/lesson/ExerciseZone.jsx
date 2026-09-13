import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Flashcards from '../exercises/Flashcards';
import MatchingGame from '../exercises/MatchingGame';
import FillInTheBlanks from '../exercises/FillInTheBlanks';

export const ExerciseZone = ({ lesson, onComplete }) => {
  const [currentPhase, setCurrentPhase] = useState(0); 
  // 0: Flashcards, 1: Matching, 2: Fill in the Blanks

  const hasVocab = lesson.vocabulario && lesson.vocabulario.length > 0;
  const hasExercises = lesson.ejercicios && lesson.ejercicios.length > 0;

  // We determine what phases to show based on available data
  const phases = [];
  if (hasVocab) {
    phases.push('flashcards');
    phases.push('matching');
  }
  if (hasExercises) {
    phases.push('blanks');
  }

  if (phases.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        No hay ejercicios interactivos disponibles para esta lección todavía.
      </div>
    );
  }

  const handlePhaseComplete = () => {
    if (currentPhase < phases.length - 1) {
      setCurrentPhase(prev => prev + 1);
    } else {
      // 100% score for completing the sequence
      onComplete(100);
    }
  };

  const currentType = phases[currentPhase];

  return (
    <div className="my-6">
      <div className="flex items-center justify-center gap-2 mb-8">
        {phases.map((p, i) => (
          <div 
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === currentPhase ? 'w-12 bg-[#0072CE]' : 
              i < currentPhase ? 'w-8 bg-emerald-400' : 'w-8 bg-slate-200'
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPhase}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {currentType === 'flashcards' && (
            <div className="bg-white border border-slate-200 shadow-sm rounded-[28px] p-4 md:p-8">
               <div className="text-center mb-8">
                <h3 className="text-2xl font-extrabold text-slate-900">Repaso de Vocabulario</h3>
                <p className="text-slate-500">Voltea las tarjetas para aprender las palabras clave.</p>
              </div>
              <Flashcards words={lesson.vocabulario} onComplete={handlePhaseComplete} />
            </div>
          )}

          {currentType === 'matching' && (
            <div className="bg-white border border-slate-200 shadow-sm rounded-[28px] p-4 md:p-8">
              <MatchingGame words={lesson.vocabulario} onComplete={handlePhaseComplete} />
            </div>
          )}

          {currentType === 'blanks' && (
            <div className="bg-white border border-slate-200 shadow-sm rounded-[28px] p-4 md:p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-extrabold text-slate-900">Pon a prueba tu conocimiento</h3>
                <p className="text-slate-500">Usa las palabras correctas para completar la frase.</p>
              </div>
              <FillInTheBlanks exercises={lesson.ejercicios} onComplete={handlePhaseComplete} />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ExerciseZone;
