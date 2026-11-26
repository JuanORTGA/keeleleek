import React from 'react';
import { motion } from 'framer-motion';

export const DROPS_OBJECT_CATALOG = [
  { value: 'color_blue', label: 'Azul (Sinine): Bandera Estonia + Pincel Azul' },
  { value: 'color_black', label: 'Negro (Must): Pan Negro Estonio + Café' },
  { value: 'color_white', label: 'Blanco (Valge): Bosque Nevado + Copo de Nieve' },
  { value: 'color_green', label: 'Verde (Roheline): Pinos Verdes + Hoja Natural' },
  { value: 'color_red', label: 'Rojo (Punane): Fresa Roja + Tejado de Tallin' },
  { value: 'color_yellow', label: 'Amarillo (Kollane): Sol Brillante + Mariposa' },
  { value: 'num_1', label: 'Número 1 (Üks): Billete a Tallin + Nº 1' },
  { value: 'num_2', label: 'Número 2 (Kaks): Dos Libros / Amigos + Nº 2' },
  { value: 'num_3', label: 'Número 3 (Kolm): Reloj a las 3:00 + Nº 3' },
  { value: 'num_10', label: 'Número 10 (Kümme): Billete de 10 Euros + Nº 10' },
  { value: 'num_100', label: 'Número 100 (Sada): Trofeo 100% + Nº 100' },
  { value: 'fam_mother', label: 'Madre (Ema): Ilustración Mamá' },
  { value: 'fam_father', label: 'Padre (Isa): Ilustración Papá con Periódico' },
  { value: 'fam_brother', label: 'Hermano (Vend): Ilustración Hermano Estudiante' },
  { value: 'fam_sister', label: 'Hermana (Õde): Ilustración Hermana Pintora' },
  { value: 'fam_grandma', label: 'Abuela (Vanaema): Ilustración Abuela + Pastel' },
  { value: 'kitchen_fridge', label: 'Refrigerador (Külmkapp): Nevera de 2 Puertas + Leche' },
  { value: 'kitchen_plate', label: 'Plato (Taldrik): Plato con Sopa Caliente' },
  { value: 'kitchen_spoon', label: 'Cuchara (Lusikas): Cuchara Sopera y Cubiertos' },
  { value: 'kitchen_cup', label: 'Taza de Café (Kohvitass): Taza Humeante y Plato' },
  { value: 'kitchen_knife', label: 'Cuchillo (Kööginuga): Cuchillo de Chef + Pan' },
  { value: 'kitchen_stove', label: 'Estufa / Horno (Pliit ja Ahi): Horno Caliente' },
  { value: 'verb_dance', label: 'Bailar (Tantsima): Bailarín + Notas Musicales' },
  { value: 'verb_wakeup', label: 'Despertar (Ärkama): Despertador 07:00 + Sol' },
  { value: 'verb_study', label: 'Estudiar (Õppima): Libro Abierto + Birrete' },
  { value: 'verb_travel', label: 'Viajar (Reisima): Tren Rápido a Tartu' }
];

// Detecta automáticamente el dibujo exacto según el campo `icono` o la palabra en estonio/español
export function resolveObjectKey(item) {
  if (!item) return 'color_blue';
  const rawIcon = (item.icono || '').toLowerCase();
  const et = (item.palabra_et || '').toLowerCase();
  const es = (item.palabra_es || '').toLowerCase();

  // Si ya tiene una clave específica del catálogo
  if (DROPS_OBJECT_CATALOG.some(o => o.value === rawIcon)) {
    return rawIcon;
  }

  // Detección semántica por palabra en estonio o español
  if (et.includes('sinine') || es.includes('azul')) return 'color_blue';
  if (et.includes('must') || es.includes('negro')) return 'color_black';
  if (et.includes('valge') || es.includes('blanco')) return 'color_white';
  if (et.includes('roheline') || es.includes('verde')) return 'color_green';
  if (et.includes('punane') || es.includes('rojo')) return 'color_red';
  if (et.includes('kollane') || es.includes('amarillo')) return 'color_yellow';

  if (et.includes('üks') || es.includes('uno') || es.includes('(1)')) return 'num_1';
  if (et.includes('kaks') || es.includes('dos') || es.includes('(2)')) return 'num_2';
  if (et.includes('kolm') || es.includes('tres') || es.includes('(3)')) return 'num_3';
  if (et.includes('kümme') || es.includes('diez') || es.includes('(10)')) return 'num_10';
  if (et.includes('sada') || es.includes('cien') || es.includes('(100)')) return 'num_100';

  if (et.includes('vanaema') || et.includes('vanaisa') || es.includes('abuel')) return 'fam_grandma';
  if (et.includes('ema') || es.includes('madre') || es.includes('mamá')) return 'fam_mother';
  if (et.includes('isa') || es.includes('padre') || es.includes('papá')) return 'fam_father';
  if (et.includes('vend') || es.includes('hermano')) return 'fam_brother';
  if (et.includes('õde') || es.includes('hermana')) return 'fam_sister';

  if (et.includes('külmkapp') || es.includes('refrigerador') || es.includes('nevera')) return 'kitchen_fridge';
  if (et.includes('taldrik') || es.includes('plato')) return 'kitchen_plate';
  if (et.includes('lusikas') || et.includes('kahvel') || es.includes('cuchara') || es.includes('tenedor')) return 'kitchen_spoon';
  if (et.includes('tass') || et.includes('klaas') || es.includes('taza') || es.includes('vaso')) return 'kitchen_cup';
  if (et.includes('nuga') || es.includes('cuchillo')) return 'kitchen_knife';
  if (et.includes('pliit') || et.includes('ahi') || es.includes('estufa') || es.includes('horno')) return 'kitchen_stove';

  if (et.includes('tants') || es.includes('bailar')) return 'verb_dance';
  if (et.includes('ärka') || et.includes('tõus') || es.includes('despertar')) return 'verb_wakeup';
  if (et.includes('õppi') || et.includes('tööta') || es.includes('estudiar') || es.includes('aprender')) return 'verb_study';
  if (et.includes('reisi') || et.includes('sõit') || es.includes('viajar') || es.includes('tren')) return 'verb_travel';

  // Compatibilidad con claves anteriores
  if (rawIcon === 'dance') return 'verb_dance';
  if (rawIcon === 'friends') return 'fam_brother';
  if (rawIcon === 'coffee') return 'kitchen_cup';
  if (rawIcon === 'fridge') return 'kitchen_fridge';
  if (rawIcon === 'plate') return 'kitchen_plate';
  if (rawIcon === 'utensils') return 'kitchen_spoon';
  if (rawIcon === 'sun') return 'color_yellow';
  if (rawIcon === 'snowflake') return 'color_white';
  if (rawIcon === 'tree') return 'color_green';
  if (rawIcon === 'heart') return 'color_red';
  if (rawIcon === 'train') return 'verb_travel';

  return 'color_blue';
}

export const DropsObjectIllustration = ({ item, size = 'lg', animateFloat = true }) => {
  const dim =
    size === 'xs'
      ? 'w-9 h-9'
      : size === 'sm'
      ? 'w-14 h-14'
      : size === 'md'
      ? 'w-22 h-22'
      : 'w-28 h-28 sm:w-34 sm:h-34';

  // Si el Admin subió o pegó una URL de imagen propia para la palabra, se muestra directamente
  if (item?.imagenPalabra && item.imagenPalabra.trim() !== '') {
    return (
      <div className={`${dim} rounded-3xl overflow-hidden border-2 border-white/60 shadow-2xs border border-slate-200/70 mx-auto bg-white/20 flex items-center justify-center shrink-0`}>
        <img
          src={item.imagenPalabra}
          alt={item.palabra_et || 'Ilustración'}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const key = resolveObjectKey(item);

  const renderSvg = () => {
    switch (key) {
      /* ═══════════════════════════════════════════════════════════════
         1. COLORES ESTONIOS (Con objetos reales: bandera, pan, nieve, bosque, fresa, sol)
         ═══════════════════════════════════════════════════════════════ */
      case 'color_blue':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            {/* Círculo de fondo translúcido */}
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Bandera de Estonia ondeando con franja superior azul intensa */}
            <rect x="26" y="24" width="6" height="74" rx="3" fill="#FFFFFF" />
            <g transform="translate(32, 26)">
              <rect x="0" y="0" width="58" height="14" rx="2" fill="#0072CE" stroke="#FFFFFF" strokeWidth="1.5" />
              <rect x="0" y="14" width="58" height="14" fill="#1E293B" />
              <rect x="0" y="28" width="58" height="14" rx="2" fill="#FFFFFF" />
            </g>
            {/* Gota de pintura azul brillante */}
            <path d="M78 66 C78 66, 62 84, 62 94 C62 103, 69 109, 78 109 C87 109, 94 103, 94 94 C94 84, 78 66, 78 66 Z" fill="#0072CE" stroke="#FFFFFF" strokeWidth="3" />
          </svg>
        );

      case 'color_black':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Hogaza de pan negro de centeno estonio (Must leib) */}
            <path d="M18 76 C18 56, 32 48, 54 48 C76 48, 86 56, 86 76 L86 84 C86 88, 82 90, 78 90 L26 90 C22 90, 18 88, 18 84 Z" fill="#1E293B" stroke="#FFFFFF" strokeWidth="3" />
            <line x1="36" y1="53" x2="42" y2="66" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="52" y1="51" x2="58" y2="65" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="68" y1="53" x2="74" y2="66" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            {/* Taza de café negro al lado */}
            <rect x="66" y="64" width="32" height="28" rx="6" fill="#0F172A" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M98 70 L104 70 C108 70, 108 82, 104 82 L98 82" fill="none" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M76 56 Q80 48 76 40 M88 56 Q92 48 88 40" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );

      case 'color_white':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.22)" />
            {/* Colina y pino cubierto de nieve blanca */}
            <polygon points="46,24 22,58 70,58" fill="#FFFFFF" />
            <polygon points="46,42 18,80 74,80" fill="#FFFFFF" />
            <rect x="40" y="80" width="12" height="16" rx="2" fill="#E2E8F0" />
            {/* Copo de nieve brillante a la derecha */}
            <g transform="translate(84, 42)" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round">
              <line x1="0" y1="-16" x2="0" y2="16" />
              <line x1="-16" y1="0" x2="16" y2="0" />
              <line x1="-11" y1="-11" x2="11" y2="11" />
              <line x1="11" y1="-11" x2="-11" y2="11" />
            </g>
            <path d="M20 96 Q60 86 100 96" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          </svg>
        );

      case 'color_green':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Bosque verde de Estonia (Roheline mets) */}
            <polygon points="44,22 20,58 68,58" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />
            <polygon points="44,42 16,82 72,82" fill="#059669" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="39" y="82" width="10" height="16" fill="#FFFFFF" />
            {/* Segundo pino y hoja verde */}
            <polygon points="80,34 62,64 98,64" fill="#34D399" stroke="#FFFFFF" strokeWidth="2.5" />
            <polygon points="80,50 58,86 102,86" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="76" y="86" width="8" height="12" fill="#FFFFFF" />
          </svg>
        );

      case 'color_red':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Fresa roja madura (Punane maasikas) */}
            <path d="M60 34 C44 34, 32 46, 36 68 C40 88, 52 100, 60 100 C68 100, 80 88, 84 68 C88 46, 76 34, 60 34 Z" fill="#EF4444" stroke="#FFFFFF" strokeWidth="3" />
            {/* Hojas superiores de la fresa */}
            <path d="M60 36 L44 22 L56 30 L60 18 L64 30 L76 22 Z" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
            {/* Semillas blancas */}
            <circle cx="50" cy="54" r="2.2" fill="#FFFFFF" />
            <circle cx="68" cy="54" r="2.2" fill="#FFFFFF" />
            <circle cx="60" cy="66" r="2.2" fill="#FFFFFF" />
            <circle cx="48" cy="74" r="2.2" fill="#FFFFFF" />
            <circle cx="70" cy="74" r="2.2" fill="#FFFFFF" />
            <circle cx="60" cy="86" r="2.2" fill="#FFFFFF" />
          </svg>
        );

      case 'color_yellow':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Sol amarillo radiante (Kollane päike) */}
            <circle cx="60" cy="60" r="24" fill="#FACC15" stroke="#FFFFFF" strokeWidth="3" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={deg}
                x="57"
                y="14"
                width="6"
                height="14"
                rx="3"
                fill="#FDE047"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                transform={`rotate(${deg} 60 60)`}
              />
            ))}
          </svg>
        );

      /* ═══════════════════════════════════════════════════════════════
         2. NÚMEROS Y CANTIDADES (1, 2, 3, 10, 100 con objetos reales)
         ═══════════════════════════════════════════════════════════════ */
      case 'num_1':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Billete de tren a Tallin + Número 1 gigante */}
            <rect x="22" y="34" width="76" height="52" rx="8" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" strokeWidth="3" />
            <line x1="42" y1="34" x2="42" y2="86" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" />
            <text x="68" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="900" fontFamily="monospace">
              1
            </text>
          </svg>
        );

      case 'num_2':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Dos libros + Número 2 */}
            <rect x="24" y="64" width="46" height="12" rx="3" fill="#FFFFFF" />
            <rect x="28" y="48" width="46" height="12" rx="3" fill="rgba(255,255,255,0.75)" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="84" cy="58" r="22" fill="#FFFFFF" />
            <text x="84" y="69" textAnchor="middle" fill="#0D8A3E" fontSize="30" fontWeight="900" fontFamily="monospace">
              2
            </text>
          </svg>
        );

      case 'num_3':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            {/* Reloj marcando las 3:00 en punto (Kell on kolm) */}
            <circle cx="60" cy="60" r="44" fill="rgba(255,255,255,0.2)" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="60" y1="60" x2="60" y2="30" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="60" y1="60" x2="84" y2="60" stroke="#FDE047" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="60" cy="60" r="4.5" fill="#FFFFFF" />
            <text x="60" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="monospace">
              03:00
            </text>
          </svg>
        );

      case 'num_10':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Billete y moneda de 10 Euros */}
            <rect x="18" y="34" width="84" height="52" rx="8" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" strokeWidth="3" />
            <text x="60" y="71" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900" fontFamily="monospace">
              10€
            </text>
          </svg>
        );

      case 'num_100':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Insignia 100% */}
            <polygon points="60,16 73,38 98,42 80,60 84,86 60,74 36,86 40,60 22,42 47,38" fill="rgba(255,255,255,0.25)" stroke="#FFFFFF" strokeWidth="3" />
            <text x="60" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900" fontFamily="monospace">
              100
            </text>
          </svg>
        );

      /* ═══════════════════════════════════════════════════════════════
         3. MIEMBROS DE LA FAMILIA (Ema, Isa, Vend, Õde, Vanaema)
         ═══════════════════════════════════════════════════════════════ */
      case 'fam_mother':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Cabello femenino y rostro de Mamá (Ema) */}
            <path d="M36 52 C36 28, 84 28, 84 52 C84 64, 88 72, 88 76 L32 76 C32 72, 36 64, 36 52 Z" fill="rgba(255,255,255,0.45)" />
            <circle cx="60" cy="46" r="15" fill="#FFFFFF" />
            <path d="M34 96 C34 74, 46 66, 60 66 C74 66, 86 74, 86 96 Z" fill="#FFFFFF" />
            {/* Corazón maternal en el pecho */}
            <path d="M60 88 C60 88, 50 80, 50 75 C50 72, 53 70, 56 70 C58 70, 60 72, 60 73 C60 72, 62 70, 64 70 C67 70, 70 72, 70 75 C70 80, 60 88, 60 88 Z" fill="#F43F5E" />
          </svg>
        );

      case 'fam_father':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Papá (Isa) con gafas y corbata/periódico */}
            <circle cx="60" cy="42" r="15" fill="#FFFFFF" />
            {/* Gafas */}
            <rect x="49" y="38" width="9" height="6" rx="1.5" fill="none" stroke="#002848" strokeWidth="2" />
            <rect x="62" y="38" width="9" height="6" rx="1.5" fill="none" stroke="#002848" strokeWidth="2" />
            <line x1="58" y1="41" x2="62" y2="41" stroke="#002848" strokeWidth="2" />
            {/* Hombros y camisa */}
            <path d="M30 96 C30 72, 44 64, 60 64 C76 64, 90 72, 90 96 Z" fill="#FFFFFF" />
            <polygon points="60,66 55,78 60,92 65,78" fill="#0072CE" />
          </svg>
        );

      case 'fam_brother':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Hermano (Vend) universitario con birrete */}
            <polygon points="60,18 34,28 60,38 86,28" fill="#FFFFFF" />
            <circle cx="60" cy="46" r="14" fill="#FFFFFF" />
            <path d="M34 96 C34 74, 46 66, 60 66 C74 66, 86 74, 86 96 Z" fill="#FFFFFF" />
          </svg>
        );

      case 'fam_sister':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Hermana (Õde) con paleta de pintura artística */}
            <path d="M36 50 C36 28, 84 28, 84 50 L88 74 L32 74 Z" fill="rgba(255,255,255,0.5)" />
            <circle cx="60" cy="46" r="14" fill="#FFFFFF" />
            <path d="M36 96 C36 74, 46 66, 60 66 C74 66, 84 74, 84 96 Z" fill="#FFFFFF" />
            {/* Paleta de artista */}
            <circle cx="84" cy="80" r="12" fill="#FDE047" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="81" cy="76" r="2.5" fill="#EF4444" />
            <circle cx="88" cy="78" r="2.5" fill="#0072CE" />
          </svg>
        );

      case 'fam_grandma':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Abuela (Vanaema) con moño alto y gafas redondas */}
            <circle cx="60" cy="24" r="9" fill="#FFFFFF" />
            <circle cx="60" cy="46" r="15" fill="#FFFFFF" />
            <circle cx="54" cy="45" r="4.5" fill="none" stroke="#002848" strokeWidth="2" />
            <circle cx="66" cy="45" r="4.5" fill="none" stroke="#002848" strokeWidth="2" />
            <line x1="58.5" y1="45" x2="61.5" y2="45" stroke="#002848" strokeWidth="2" />
            <path d="M34 96 C34 74, 46 66, 60 66 C74 66, 86 74, 86 96 Z" fill="#FFFFFF" />
          </svg>
        );

      /* ═══════════════════════════════════════════════════════════════
         4. OBJETOS DE LA COCINA (Külmkapp, Taldrik, Lusikas, Kohvitass, Kööginuga, Pliit)
         ═══════════════════════════════════════════════════════════════ */
      case 'kitchen_fridge':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Refrigerador / Nevera de dos puertas (Külmkapp) */}
            <rect x="34" y="16" width="52" height="32" rx="6" fill="#FFFFFF" />
            <rect x="34" y="52" width="52" height="52" rx="6" fill="#FFFFFF" />
            {/* Tiradores de las puertas */}
            <rect x="42" y="24" width="4.5" height="16" rx="2" fill="#0072CE" />
            <rect x="42" y="60" width="4.5" height="24" rx="2" fill="#0072CE" />
            {/* Copo de frío y botella de leche */}
            <circle cx="68" cy="32" r="6" fill="#38BDF8" />
            <path d="M64 88 L64 72 L67 66 L73 66 L76 72 L76 88 Z" fill="#0072CE" />
          </svg>
        );

      case 'kitchen_plate':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            {/* Plato de cerámica con sopa caliente humeante (Taldrik) */}
            <circle cx="60" cy="64" r="40" fill="#FFFFFF" />
            <circle cx="60" cy="64" r="27" fill="none" stroke="#0072CE" strokeWidth="3" strokeDasharray="6 4" />
            <circle cx="60" cy="64" r="20" fill="#F59E0B" />
            {/* Vapor de la sopa */}
            <path d="M48 30 Q52 20 48 12" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M60 28 Q64 18 60 10" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M72 30 Q76 20 72 12" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        );

      case 'kitchen_spoon':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Cuchara sopera grande (Lusikas) + Tenedor al lado */}
            <g transform="rotate(-25 60 60)">
              <ellipse cx="60" cy="34" rx="15" ry="20" fill="#FFFFFF" />
              <ellipse cx="60" cy="34" rx="10" ry="14" fill="rgba(0,114,206,0.2)" />
              <rect x="56" y="52" width="8" height="50" rx="4" fill="#FFFFFF" />
            </g>
          </svg>
        );

      case 'kitchen_cup':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Taza de café humeante sobre plato (Kohvitass) */}
            <path d="M28 48 L80 48 L75 84 C74 92, 66 96, 54 96 C42 96, 34 92, 33 84 Z" fill="#FFFFFF" />
            <path d="M78 54 L88 54 C95 54, 98 60, 98 66 C98 72, 94 78, 86 78 L76 78" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <rect x="20" y="98" width="68" height="7" rx="3.5" fill="#FFFFFF" />
            {/* Vapor aromático */}
            <path d="M44 38 Q48 26 44 16" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            <path d="M62 36 Q66 24 62 14" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          </svg>
        );

      case 'kitchen_knife':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Cuchillo de chef de cocina (Kööginuga) */}
            <g transform="rotate(-35 60 60)">
              {/* Hoja afilada del cuchillo */}
              <path d="M52 14 C68 24, 72 48, 72 68 L52 68 Z" fill="#FFFFFF" />
              {/* Mango con remaches */}
              <rect x="52" y="68" width="11" height="36" rx="4" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="57.5" cy="77" r="2" fill="#FFFFFF" />
              <circle cx="57.5" cy="88" r="2" fill="#FFFFFF" />
            </g>
          </svg>
        );

      case 'kitchen_stove':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Estufa y horno (Pliit ja Ahi) */}
            <rect x="26" y="26" width="68" height="72" rx="6" fill="#FFFFFF" />
            <circle cx="42" cy="36" r="3" fill="#002848" />
            <circle cx="60" cy="36" r="3" fill="#002848" />
            <circle cx="78" cy="36" r="3" fill="#002848" />
            <rect x="36" y="48" width="48" height="38" rx="4" fill="#1E293B" />
            <path d="M46 72 Q60 56 74 72" fill="#F59E0B" />
          </svg>
        );

      /* ═══════════════════════════════════════════════════════════════
         5. VERBOS Y RUTINAS COTIDIANAS (Tantsima, Ärkama, Õppima, Reisima)
         ═══════════════════════════════════════════════════════════════ */
      case 'verb_dance':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full fill-white drop-shadow-md">
            <circle cx="58" cy="24" r="10" />
            <path d="M42 14 C38 28, 45 40, 56 42 L68 42 C78 36, 86 24, 90 16 C92 12, 86 9, 83 14 C79 21, 73 29, 65 33 L53 33 C47 28, 44 20, 47 13 C48 9, 43 9, 42 14 Z" />
            <path d="M51 40 L67 40 L64 70 L49 70 Z" rx="6" />
            <path d="M50 68 L38 98 L46 102 L58 74 Z" />
            <path d="M62 68 L76 86 L64 104 L57 99 L65 86 L54 73 Z" />
            <text x="16" y="64" fontSize="18" fill="white">♪</text>
            <text x="26" y="50" fontSize="14" fill="white">♫</text>
            <text x="86" y="46" fontSize="18" fill="white">♬</text>
          </svg>
        );

      case 'verb_wakeup':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            {/* Reloj despertador sonando a las 7:00 (Ärkama) */}
            <path d="M26 32 C20 24, 32 14, 42 22 Z" fill="#FFFFFF" />
            <path d="M94 32 C100 24, 88 14, 78 22 Z" fill="#FFFFFF" />
            <circle cx="60" cy="62" r="34" fill="#FFFFFF" />
            <circle cx="60" cy="62" r="26" fill="none" stroke="#002848" strokeWidth="3" />
            <line x1="60" y1="62" x2="60" y2="42" stroke="#002848" strokeWidth="4" strokeLinecap="round" />
            <line x1="60" y1="62" x2="48" y2="72" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            <line x1="38" y1="92" x2="30" y2="104" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
            <line x1="82" y1="92" x2="90" y2="104" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          </svg>
        );

      case 'verb_study':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Libro abierto de estudio (Õppima) */}
            <path d="M20 36 Q40 30 60 38 Q80 30 100 36 L100 88 Q80 82 60 90 Q40 82 20 88 Z" fill="#FFFFFF" />
            <line x1="60" y1="38" x2="60" y2="90" stroke="#0072CE" strokeWidth="3" />
            <line x1="28" y1="50" x2="52" y2="52" stroke="#002848" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="28" y1="62" x2="52" y2="64" stroke="#002848" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="68" y1="52" x2="92" y2="50" stroke="#0072CE" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="68" y1="64" x2="92" y2="62" stroke="#0072CE" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );

      case 'verb_travel':
      default:
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
            <circle cx="60" cy="60" r="48" fill="rgba(255,255,255,0.18)" />
            {/* Tren de pasajeros hacia Tartu (Reisima) */}
            <rect x="30" y="20" width="60" height="68" rx="14" fill="#FFFFFF" />
            <rect x="38" y="30" width="44" height="22" rx="4" fill="#0072CE" />
            <circle cx="44" cy="72" r="6" fill="#F59E0B" />
            <circle cx="76" cy="72" r="6" fill="#F59E0B" />
            <path d="M36 90 L24 106 M84 90 L96 106" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <line x1="28" y1="98" x2="92" y2="98" stroke="#FFFFFF" strokeWidth="4" />
          </svg>
        );
    }
  };

  if (!animateFloat) {
    return (
      <div className={`${dim} mx-auto flex items-center justify-center relative select-none shrink-0`}>
        {renderSvg()}
      </div>
    );
  }

  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
      className={`${dim} mx-auto flex items-center justify-center relative select-none shrink-0`}
    >
      {renderSvg()}
    </motion.div>
  );
};

export default DropsObjectIllustration;

