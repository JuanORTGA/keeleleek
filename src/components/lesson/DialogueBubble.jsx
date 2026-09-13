import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import ClickableWord from './ClickableWord';

export const DialogueBubble = ({ line }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const speak = () => {
    if (!('speechSynthesis' in window)) {
      alert('La síntesis de voz no está soportada en este navegador.');
      return;
    }

    // Cancel current speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(line.estonio);
    
    // Find Estonian voice
    const voices = window.speechSynthesis.getVoices();
    const estonianVoice = voices.find(voice => voice.lang.includes('et') || voice.lang.includes('fi'));
    
    if (estonianVoice) {
      utterance.voice = estonianVoice;
    }
    
    utterance.lang = 'et-EE';
    utterance.rate = 0.85; // slightly slower for language learners

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col gap-1.5 p-4 rounded-[22px] bg-[#F8F9FA] border border-slate-200/60 my-2 max-w-xl text-left hover:border-slate-350 transition-all shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
        <span className="font-sans text-[10px] font-bold text-[#0072CE] uppercase tracking-wider">
          Personaje: {line.personaje}
        </span>
        
        <button
          onClick={speak}
          className={`p-1 rounded-lg transition-colors ${
            isPlaying ? 'bg-[#E3F5F7] text-[#0072CE]' : 'hover:bg-slate-100 text-slate-400 hover:text-slate-700'
          }`}
          title="Escuchar pronunciación"
        >
          <Volume2 size={13} className={isPlaying ? 'animate-bounce text-[#0072CE]' : ''} />
        </button>
      </div>
      
      <div className="space-y-1 font-sans">
        <p className="text-slate-800 font-extrabold text-sm leading-relaxed tracking-wide">
          <ClickableWord text={line.estonio} />
        </p>
        <p className="text-slate-450 text-xs italic font-medium leading-relaxed">
          {line.traduccion}
        </p>
      </div>
    </div>
  );
};

export default DialogueBubble;
