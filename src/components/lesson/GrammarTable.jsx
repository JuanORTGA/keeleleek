import React from 'react';

export const GrammarTable = ({ table }) => {
  if (!table) return null;

  // Derive title
  const titulo = table.titulo || table.title || 'Tabla Gramatical';

  // Normalize encabezados and filas
  let encabezados = Array.isArray(table.encabezados) 
    ? table.encabezados 
    : (Array.isArray(table.headers) ? table.headers : []);
  let filas = Array.isArray(table.filas) 
    ? table.filas 
    : (Array.isArray(table.rows) ? table.rows : []);

  // If filas contains objects rather than arrays of cells
  if (filas.length > 0 && typeof filas[0] === 'object' && !Array.isArray(filas[0])) {
    const rawKeys = Object.keys(filas[0]);
    if (encabezados.length === 0) {
      const KEY_LABELS = {
        letra: 'Letra',
        ipa: 'Pronunciación (IPA)',
        ejemplo: 'Ejemplo',
        estonio: 'Estonio',
        espanol: 'Español',
        nota: 'Nota',
        caso: 'Caso',
        singular: 'Singular',
        plural: 'Plural'
      };
      encabezados = rawKeys.map(k => KEY_LABELS[k] || (k.charAt(0).toUpperCase() + k.slice(1)));
    }
    filas = filas.map(row => rawKeys.map(k => row[k] ?? ''));
  }

  return (
    <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white font-sans text-xs my-6 p-5">
      {/* Clean Title Header */}
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-3 select-none">
        <span className="w-1 h-3.5 bg-[#0072CE] rounded-xs"></span>
        <span className="font-sans text-[11px] text-slate-700 font-bold uppercase tracking-wider">
          {titulo}
        </span>
      </div>

      {/* Table layout */}
      <div className="overflow-x-auto rounded-[20px] border border-slate-100">
        <table className="w-full text-left border-collapse">
          {encabezados.length > 0 && (
            <thead>
              <tr className="border-b border-slate-200 bg-[#E3F5F7]/30">
                {encabezados.map((h, i) => (
                  <th key={i} className="p-3.5 text-[#0072CE] font-sans font-bold text-[10px] uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {filas.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors"
              >
                {Array.isArray(row) ? (
                  row.map((cell, cIdx) => (
                    <td key={cIdx} className="p-3.5 text-slate-700 font-medium text-xs">
                      {cell}
                    </td>
                  ))
                ) : (
                  <td className="p-3.5 text-slate-700 font-medium text-xs">
                    {String(row)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GrammarTable;
