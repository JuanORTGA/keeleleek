import React from 'react';
import { useUIStore } from '../../stores/useUIStore';

export const ClickableWord = ({ text }) => {
  const inspectWord = useUIStore((state) => state.inspectWord);

  if (!text) return null;

  // Split by whitespace while preserving it
  const parts = text.split(/(\s+)/);

  return (
    <>
      {parts.map((part, index) => {
        // If it's just whitespace, render it directly
        if (/^\s+$/.test(part)) {
          return <React.Fragment key={index}>{part}</React.Fragment>;
        }

        // Clean punctuation for inspection lookup
        // We clean dots, commas, exclamation/question marks, quotes, brackets, and colons
        const cleanWord = part.replace(/[.,/#!$%^&*;:{}=\-_`~()?¿¡"']/g, '').trim();

        // If the word is empty after cleaning (e.g. it was just a punctuation mark like "...")
        if (!cleanWord) {
          return <React.Fragment key={index}>{part}</React.Fragment>;
        }

        return (
          <span
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              inspectWord(cleanWord);
            }}
            className="cursor-pointer hover:bg-cyan-500/10 hover:text-cyan-400 border-b border-dashed border-transparent hover:border-cyan-500/30 transition-all rounded-sm px-0.5"
            title={`Haga clic para inspeccionar "${cleanWord}"`}
          >
            {part}
          </span>
        );
      })}
    </>
  );
};

export default ClickableWord;
