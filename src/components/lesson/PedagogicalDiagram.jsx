import React from 'react';
import { Columns, AlertCircle, Volume2 } from 'lucide-react';
import GrammarTable from './GrammarTable';

/**
 * Intelligent parser for ASCII diagrams and comparative tables.
 * Transforms ASCII-art terminal boxes into clean, responsive Nordic didactic cards.
 */
export function parseAsciiDiagram(raw) {
  if (!raw || typeof raw !== 'string') return null;

  const lines = raw
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 0);

  // Group text lines between separator lines (┌, ├, └, +, |---)
  const blocks = [];
  let currentBlock = [];

  for (const line of lines) {
    if (line.match(/^[┌├└\+\|][─\-\=\+┬┴┼]+/)) {
      if (currentBlock.length > 0) {
        blocks.push(currentBlock);
        currentBlock = [];
      }
    } else if (line.startsWith('│') || line.startsWith('|')) {
      currentBlock.push(line);
    }
  }
  if (currentBlock.length > 0) blocks.push(currentBlock);

  if (blocks.length === 0) return null;

  // Extract title (usually the first block if it has 1 single cell)
  let title = '';
  let bIdx = 0;

  const firstBlockCells = blocks[0]
    .join(' ')
    .split(/[│|]/)
    .map(c => c.trim())
    .filter(Boolean);

  if (firstBlockCells.length === 1 && blocks.length > 1) {
    title = firstBlockCells[0];
    bIdx = 1;
  }

  // Next block is the headers
  let headers = [];
  if (bIdx < blocks.length) {
    const rawHeaders = blocks[bIdx].map(l => {
      const parts = l.split(/[│|]/);
      return parts.length >= 2 ? parts.slice(1, -1).map(c => c.trim()) : parts.map(c => c.trim()).filter(Boolean);
    });

    const maxCols = Math.max(...rawHeaders.map(r => r.length), 1);
    const mergedHeaders = Array(maxCols).fill('');
    rawHeaders.forEach(r => {
      r.forEach((c, idx) => {
        mergedHeaders[idx] = (mergedHeaders[idx] + ' ' + c).trim();
      });
    });
    headers = mergedHeaders;
    bIdx++;
  }

  const numCols = headers.length || 2;

  // Check if this is a 2-column comparative diagram (like El Semáforo del Objeto Directo)
  if (numCols === 2 && blocks.length <= bIdx + 2) {
    const colItems = [[], []];
    for (let b = bIdx; b < blocks.length; b++) {
      for (const line of blocks[b]) {
        const parts = line.split(/[│|]/);
        const cells = parts.length >= 2 ? parts.slice(1, -1).map(c => c.trim()) : parts.map(c => c.trim()).filter(Boolean);
        if (cells[0]) colItems[0].push(cells[0]);
        if (cells[1]) colItems[1].push(cells[1]);
      }
    }

    return {
      type: 'comparison',
      title: title || 'Comparativa Pedagógica',
      headers: headers.length === 2 ? headers : ['Opción A', 'Opción B'],
      colItems
    };
  }

  // Standard multi-row data table
  const rows = [];
  for (let b = bIdx; b < blocks.length; b++) {
    const block = blocks[b];
    const parsedLines = block.map(l => {
      const parts = l.split(/[│|]/);
      return parts.length >= 2 ? parts.slice(1, -1).map(c => c.trim()) : parts.map(c => c.trim()).filter(Boolean);
    });

    const linesAreSeparate = parsedLines.length > 1 && parsedLines.every(pl => pl.length === numCols && pl[0].length > 0);

    if (linesAreSeparate) {
      parsedLines.forEach(pl => rows.push(pl));
    } else {
      const colTexts = Array(numCols).fill('');
      parsedLines.forEach(cols => {
        cols.forEach((cell, idx) => {
          if (idx < numCols) {
            colTexts[idx] = (colTexts[idx] + ' ' + cell).trim();
          }
        });
      });
      rows.push(colTexts);
    }
  }

  return {
    type: 'table',
    title: title || 'Tabla Didáctica',
    headers,
    rows
  };
}

/**
 * Native Estonian Speech Synthesis helper
 */
function speak(text) {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const clean = text.replace(/^[•\-\*]\s*/, '').replace(/\(.*?\)/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = 'et-EE';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }
}

/**
 * Clean didactic comparison board (e.g. Semáforo Partitivo vs Genitivo).
 * Clean typography with simple text, NO circular dots, NO pulsing elements.
 */
function ComparisonBoard({ data }) {
  const { title, headers, colItems } = data;

  return (
    <div className="my-6 rounded-2xl border border-[#D0E2FF] bg-white overflow-hidden not-prose">
      {/* Clean Top Header Banner */}
      <div className="bg-[#F0F7FF] border-b border-[#D0E2FF] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 select-none">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#0072CE] text-white flex items-center justify-center font-bold">
            <Columns size={15} />
          </div>
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-[#0072CE] block">
              Regla de Oro
            </span>
            <h4 className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
              {title}
            </h4>
          </div>
        </div>
        <span className="text-xs font-bold text-[#0072CE] bg-white px-3 py-1 rounded-lg border border-[#D0E2FF] self-start sm:self-auto">
          Matriz Didáctica
        </span>
      </div>

      {/* Comparison Grid (Clean 2-Column Cards) */}
      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Column 1: Left Option (e.g., Partitivo) */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
              <span className="px-3 py-1 rounded-lg bg-[#F0F7FF] text-[#0072CE] text-xs font-black tracking-wide border border-[#D0E2FF]">
                {headers[0] || 'Caso Partitivo'}
              </span>
              <span className="text-[11px] font-semibold text-slate-500">
                En desarrollo / Parcial
              </span>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {colItems[0]?.map((item, idx) => {
                const isNegative = item.includes('NEGATIVA') || item.includes('¡') || item.includes('ei');
                const isExample = item.startsWith('Ej:') || item.startsWith('(');

                if (isExample) return null; // Rendered in dedicated footer below

                if (isNegative) {
                  return (
                    <li
                      key={idx}
                      className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 font-bold text-xs flex items-center gap-2 mt-1"
                    >
                      <AlertCircle size={15} className="text-amber-700 shrink-0" />
                      <span>{item.replace(/^[•\-\*]\s*/, '')}</span>
                    </li>
                  );
                }

                return (
                  <li key={idx} className="flex items-start text-slate-700">
                    <span className="text-slate-400 font-bold mr-2 select-none">–</span>
                    <span className="leading-relaxed font-medium">
                      {item.replace(/^[•\-\*]\s*/, '')}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Example Footer */}
          {colItems[0]?.some(i => i.startsWith('Ej:')) && (
            <div className="pt-3 border-t border-slate-200 bg-white p-3.5 rounded-lg border border-slate-200/80">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center justify-between">
                <span>Ejemplo en Contexto:</span>
                <button
                  type="button"
                  onClick={() => {
                    const ex = colItems[0].find(i => i.startsWith('Ej:')) || '';
                    speak(ex.replace('Ej:', ''));
                  }}
                  className="text-[#0072CE] hover:text-[#005A9C] p-1 rounded-md hover:bg-slate-100 transition-colors"
                  title="Escuchar pronunciación"
                >
                  <Volume2 size={13} />
                </button>
              </div>
              <p className="text-sm font-extrabold text-slate-900">
                {colItems[0].find(i => i.startsWith('Ej:'))?.replace('Ej:', '').trim()}
              </p>
              {colItems[0].find(i => i.startsWith('(')) && (
                <p className="text-xs text-slate-500 font-normal mt-0.5">
                  {colItems[0].find(i => i.startsWith('('))}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Column 2: Right Option (e.g., Genitivo) */}
        <div className="rounded-xl border border-[#D0E2FF] bg-[#F0F7FF]/30 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-[#D0E2FF]/80">
              <span className="px-3 py-1 rounded-lg bg-[#0072CE] text-white text-xs font-black tracking-wide">
                {headers[1] || 'Caso Genitivo'}
              </span>
              <span className="text-[11px] font-semibold text-[#0072CE]">
                Resultado Total / Completado
              </span>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {colItems[1]?.map((item, idx) => {
                const isExample = item.startsWith('Ej:') || item.startsWith('(');
                if (isExample) return null;

                return (
                  <li key={idx} className="flex items-start text-slate-700">
                    <span className="text-slate-400 font-bold mr-2 select-none">–</span>
                    <span className="leading-relaxed font-medium">
                      {item.replace(/^[•\-\*]\s*/, '')}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Example Footer */}
          {colItems[1]?.some(i => i.startsWith('Ej:')) && (
            <div className="pt-3 border-t border-[#D0E2FF] bg-white p-3.5 rounded-lg border border-[#D0E2FF]">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center justify-between">
                <span>Ejemplo en Contexto:</span>
                <button
                  type="button"
                  onClick={() => {
                    const ex = colItems[1].find(i => i.startsWith('Ej:')) || '';
                    speak(ex.replace('Ej:', ''));
                  }}
                  className="text-[#0072CE] hover:text-[#005A9C] p-1 rounded-md hover:bg-slate-100 transition-colors"
                  title="Escuchar pronunciación"
                >
                  <Volume2 size={13} />
                </button>
              </div>
              <p className="text-sm font-extrabold text-slate-900">
                {colItems[1].find(i => i.startsWith('Ej:'))?.replace('Ej:', '').trim()}
              </p>
              {colItems[1].find(i => i.startsWith('(')) && (
                <p className="text-xs text-slate-500 font-normal mt-0.5">
                  {colItems[1].find(i => i.startsWith('('))}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Main PedagogicalDiagram component.
 * Can be passed `raw` (string) or `data` (structured object).
 * For table diagrams, delegates directly to the unified GrammarTable component.
 */
export default function PedagogicalDiagram({ raw, data }) {
  const parsed = data || (raw ? parseAsciiDiagram(raw) : null);

  if (!parsed) {
    if (raw) {
      return (
        <pre className="bg-slate-50 border border-slate-200 p-4 rounded-xl overflow-x-auto text-xs font-mono text-slate-800">
          <code>{raw}</code>
        </pre>
      );
    }
    return null;
  }

  if (parsed.type === 'comparison') {
    return <ComparisonBoard data={parsed} />;
  }

  // Unified table rendering: uses standard GrammarTable for clean consistency across all lessons
  return <GrammarTable table={parsed} />;
}
