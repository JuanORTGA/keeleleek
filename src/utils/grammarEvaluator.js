/**
 * Motor de Autocorrección Inteligente y Diagnóstico Pedagógico (Keeleleek Smart Evaluator)
 * Especializado en la morfología, fonética y sistema de casos del idioma estonio.
 */

// Cálculo de la distancia de edición Levenshtein
export function levenshteinDistance(a = '', b = '') {
  const m = a.length;
  const n = b.length;
  const d = [];

  for (let i = 0; i <= m; i++) d[i] = [i];
  for (let j = 0; j <= n; j++) d[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(
        d[i - 1][j] + 1,      // borrado
        d[i][j - 1] + 1,      // inserción
        d[i - 1][j - 1] + cost // sustitución
      );
    }
  }
  return d[m][n];
}

// Limpieza y normalización de cadenas
export function cleanText(str = '') {
  return str
    .trim()
    .replace(/[.,!?;:"'«»()]/g, '')
    .replace(/\s+/g, ' ');
}

// Detección de omisión de vocales y caracteres diacríticos estonios (õ, ä, ö, ü, š, ž)
export function detectEstonianCharMismatch(userStr = '', targetStr = '') {
  const u = userStr.toLowerCase();
  const t = targetStr.toLowerCase();

  const mismatches = [];

  // Mapeo de vocales diacríticas y su correspondiente letra latina básica
  const diacriticMap = [
    { special: 'õ', basic: 'o', name: 'õ (vocal semicerrada posterior no redondeada)' },
    { special: 'ä', basic: 'a', name: 'ä (vocal abierta anterior)' },
    { special: 'ö', basic: 'o', name: 'ö (vocal media anterior redondeada)' },
    { special: 'ü', basic: 'u', name: 'ü (vocal cerrada anterior redondeada)' },
    { special: 'š', basic: 's', name: 'š (fricativa postalveolar sorda)' },
    { special: 'ž', basic: 'z', name: 'ž (fricativa postalveolar sonora)' }
  ];

  for (const { special, basic, name } of diacriticMap) {
    if (t.includes(special) && !u.includes(special) && u.includes(basic)) {
      // Reemplazo provisional para ver si coincide
      const substituted = u.split(basic).join(special);
      if (substituted === t || levenshteinDistance(substituted, t) <= 1) {
        mismatches.push(name);
      }
    }
  }

  return mismatches;
}

// Diagnóstico morfológico de terminaciones de casos erróneos
export function diagnoseGrammarEndingError(userStr = '', targetStr = '', exercise = {}) {
  const u = userStr.toLowerCase();
  const t = targetStr.toLowerCase();

  // 1. Confusión de Casos Locales Interiores vs Exteriores
  if (t.endsWith('s') && u.endsWith('st')) {
    return 'Has utilizado la terminación del caso Elativo (-st, salida/origen) en lugar del Inesivo (-s, estar dentro).';
  }
  if (t.endsWith('s') && u.endsWith('sse')) {
    return 'Has utilizado la terminación del caso Ilativo (-sse, movimiento hacia adentro) en lugar del Inesivo (-s, estar dentro).';
  }
  if (t.endsWith('st') && u.endsWith('s')) {
    return 'Has utilizado el caso Inesivo (-s, dentro) en lugar del Elativo (-st, saliendo de / origen).';
  }
  if (t.endsWith('l') && u.endsWith('s')) {
    return 'Has usado el caso interior (-s) en lugar del caso exterior Adesivo (-l, sobre superficies o eventos).';
  }
  if (t.endsWith('s') && u.endsWith('l')) {
    return 'Has usado el caso exterior Adesivo (-l) en lugar del caso interior Inesivo (-s).';
  }
  if (t.endsWith('le') && u.endsWith('l')) {
    return 'Has usado Adesivo (-l, ubicación) en lugar del Alativo (-le, dirección / destinatario).';
  }
  if (t.endsWith('l') && u.endsWith('le')) {
    return 'Has usado Alativo (-le, dirección) en lugar del Adesivo (-l, ubicación sobre la superficie).';
  }

  // 2. Confusión de Infinitivos -ma vs -da
  if (t.endsWith('ma') && (u.endsWith('da') || u.endsWith('ta') || u.endsWith('la') || u.endsWith('na') || u.endsWith('ra'))) {
    return 'El verbo principal de esta oración rige obligatoriamente el infinitivo en -ma, no en -da.';
  }
  if ((t.endsWith('da') || t.endsWith('ta') || t.endsWith('la') || t.endsWith('na') || t.endsWith('ra')) && u.endsWith('ma')) {
    return 'El verbo modal o de voluntad de esta oración rige el infinitivo en -da, no en -ma.';
  }

  // 3. Omisión de Gradación Consonántica (Astmevaheldus)
  if (t.includes('kotis') && u.includes('kottis')) {
    return '¡Cuidado con la gradación consonántica! La consonante doble "tt" debe debilitarse a "t" simple en el genitivo antes de añadir la terminación.';
  }
  if (t.includes('kapis') && u.includes('kappis')) {
    return '¡Cuidado con la gradación! "pp" se debilita a "p" simple (kapp → kapi → kapis).';
  }
  if (t.includes('laual') && u.includes('laudal')) {
    return '¡Cuidado con la gradación! La consonante "d" cae en el genitivo (laud → laua → laual).';
  }
  if (t.includes('teeb') && u.includes('tegeb')) {
    return 'El verbo "tegema" es irregular en presente: utiliza la raíz "tee-" (ta teeb, no tegeb).';
  }

  // 4. Posesivo reflexivo "oma"
  if (t.toLowerCase().includes('oma') && (u.includes('minu') || u.includes('tema'))) {
    return 'Recuerda la regla de oro: cuando el sujeto realiza la acción sobre su propio objeto, es obligatorio usar el reflexivo "oma" en lugar de minu/tema.';
  }

  return null;
}

// Generador de Pistas Progresivas en 3 Niveles
export function generateProgressiveHints(exercise = {}) {
  const hints = [];
  const target = exercise.respuesta_correcta || '';

  // Nivel 1: Pista pedagógica o contextual
  if (exercise.pista) {
    hints.push({
      nivel: 1,
      titulo: 'Pista Conceptual',
      texto: exercise.pista
    });
  } else {
    hints.push({
      nivel: 1,
      titulo: 'Pista Morfológica',
      texto: `Analiza la palabra base "${exercise.palabra_base || ''}" y determina el caso o terminación requerida por el contexto.`
    });
  }

  // Nivel 2: Terminación y Gradación
  if (target.length >= 3) {
    const sufijo = target.slice(-2);
    hints.push({
      nivel: 2,
      titulo: 'Terminación Gramatical',
      texto: `La forma correcta termina con el sufijo "-${sufijo}". ${exercise.palabra_base ? `Deriva de la base "${exercise.palabra_base}".` : ''}`
    });
  }

  // Nivel 3: Pista de longitud y letras
  if (target.length > 2) {
    const primera = target.charAt(0);
    const ultima = target.charAt(target.length - 1);
    hints.push({
      nivel: 3,
      titulo: 'Estructura Léxica',
      texto: `Comienza con "${primera}..." y finaliza con "...${ultima}". Consta exactamente de ${target.length} letras.`
    });
  }

  return hints;
}

// Evaluador principal de respuestas del estudiante
export function evaluateAnswer(userAnswer = '', exercise = {}) {
  const rawUser = userAnswer || '';
  const cleanUser = cleanText(rawUser);
  const userLower = cleanUser.toLowerCase();

  const correctTarget = exercise.respuesta_correcta || '';
  const cleanTarget = cleanText(correctTarget);
  const targetLower = cleanTarget.toLowerCase();

  const acceptedTargets = (exercise.respuestas_aceptables || []).map(a => cleanText(a).toLowerCase());
  const allAccepted = [targetLower, ...acceptedTargets].filter(Boolean);

  // 1. Comprobación de respuesta vacía
  if (!cleanUser) {
    return {
      isCorrect: false,
      isExactMatch: false,
      status: 'empty',
      message: 'Por favor, escribe una respuesta antes de comprobar.',
      pedagogicalTip: null
    };
  }

  // 2. Coincidencia exacta o aceptada directa
  if (allAccepted.includes(userLower)) {
    // Si la mayúscula inicial era esperada (ej. nombres propios como Tallinnas)
    const capitalizationAdvice = 
      /^[A-ZÕÄÖÜ]/.test(cleanTarget) && !/^[A-ZÕÄÖÜ]/.test(cleanUser)
        ? ' (Recuerda que los nombres de ciudades e islas se escriben con mayúscula inicial)'
        : '';

    return {
      isCorrect: true,
      isExactMatch: cleanUser === cleanTarget,
      status: 'correct',
      message: `¡Excelente! Respuesta correcta: "${correctTarget}".${capitalizationAdvice}`,
      pedagogicalTip: exercise.explicacion || '¡Väga hea! Has aplicado la regla de forma impecable.'
    };
  }

  // 3. Detección de caracteres estonios confusos (õ, ä, ö, ü)
  const charMismatches = detectEstonianCharMismatch(cleanUser, cleanTarget);
  if (charMismatches.length > 0) {
    return {
      isCorrect: false,
      isExactMatch: false,
      status: 'char_warning',
      message: `¡Casi lo tienes! Has omitido caracteres estonios: ${charMismatches.join(', ')}.`,
      pedagogicalTip: 'Usa la barra de caracteres estonios superior para insertar letras como õ, ä, ö o ü.'
    };
  }

  // 4. Diagnóstico morfológico de terminaciones de casos erróneos
  const grammarDiagnosis = diagnoseGrammarEndingError(cleanUser, cleanTarget, exercise);
  if (grammarDiagnosis) {
    return {
      isCorrect: false,
      isExactMatch: false,
      status: 'case_error',
      message: grammarDiagnosis,
      pedagogicalTip: exercise.explicacion || 'Revisa la tabla de terminaciones de casos.'
    };
  }

  // 5. Detección de Erratas Tipográficas Menores (Levenshtein <= 2)
  const distance = levenshteinDistance(userLower, targetLower);
  if (distance <= 2 && targetLower.length >= 4) {
    return {
      isCorrect: false,
      isExactMatch: false,
      status: 'typo',
      message: `¡Muy cerca! Tienes una pequeña errata tipográfica (${distance} letra${distance > 1 ? 's' : ''} de diferencia).`,
      pedagogicalTip: `Revisa la ortografía de "${cleanUser}". La palabra correcta se asemeja mucho.`
    };
  }

  // 6. Respuesta incorrecta estándar
  return {
    isCorrect: false,
    isExactMatch: false,
    status: 'incorrect',
    message: `Incorrecto. Respuesta esperada: "${correctTarget}".`,
    pedagogicalTip: exercise.explicacion || exercise.pista || 'Revisa la teoría de la lección correspondiente.'
  };
}

export default {
  evaluateAnswer,
  generateProgressiveHints,
  diagnoseGrammarEndingError,
  detectEstonianCharMismatch,
  levenshteinDistance,
  cleanText
};
