import fs from 'fs';
import path from 'path';

const BASE_DIR = path.resolve();
const LECCIONES_DIR = path.join(BASE_DIR, 'src', 'content', 'lecciones');
const DICTIONARY_FILE = path.join(BASE_DIR, 'src', 'data', 'dictionary.js');
const MORPHOLOGY_FILE = path.join(BASE_DIR, 'src', 'data', 'morphology.js');

// Ensure src/data exists
if (!fs.existsSync(path.join(BASE_DIR, 'src', 'data'))) {
  fs.mkdirSync(path.join(BASE_DIR, 'src', 'data'), { recursive: true });
}

console.log('Compiling dictionary from lesson vocabulary files...');

const dictionary = {};
const morphology = {};

// Core Estonian grammar terms to populate default explanations
const defaultCasesExplanation = {
  nimetav: 'Nominativo - Sujeto de la oración. Sin terminación.',
  omastav: 'Genitivo - Indica posesión o relación. Sirve de base para otros casos.',
  osastav: 'Partitivo - Indica cantidad parcial, acción incompleta o negación.',
  sisseütlev: 'Ilativo - Dirección hacia el interior (¿hacia dónde?). Sufijo -sse o forma corta.',
  seesütlev: 'Inesivo - Ubicación dentro de un lugar (¿dónde?). Sufijo -s.',
  seestütlev: 'Elativo - Procedencia desde el interior (¿de dónde?). Sufijo -st.',
  alaleütlev: 'Alativo - Dirección hacia una superficie. Sufijo -le.',
  alalütlev: 'Adesivo - Ubicación sobre una superficie o posesión ("mul on"). Sufijo -l.',
  alaltütlev: 'Ablativo - Procedencia desde una superficie. Sufijo -lt.',
  saav: 'Translativo - Cambio de estado o rol (convertirse en). Sufijo -ks.',
  rajav: 'Terminativo - Límite de espacio o tiempo (hasta). Sufijo -ni.',
  olev: 'Esivo - En calidad de / como. Sufijo -na.',
  ilmaütlev: 'Abesivo - Privación o ausencia (sin). Sufijo -ta.',
  kaasaütlev: 'Comitativo - Compañía o instrumento (con). Sufijo -ga.'
};

// 1. Seed some standard pronouns and common words that might not be in lesson vocabs
const seeds = [
  { word: 'mina', translation: 'yo', type: 'pronombre', root: 'mina', case: 'Nominativo' },
  { word: 'ma', translation: 'yo (corto)', type: 'pronombre', root: 'mina', case: 'Nominativo' },
  { word: 'sina', translation: 'tú', type: 'pronombre', root: 'sina', case: 'Nominativo' },
  { word: 'sa', translation: 'tú (corto)', type: 'pronombre', root: 'sina', case: 'Nominativo' },
  { word: 'tema', translation: 'él / ella', type: 'pronombre', root: 'tema', case: 'Nominativo' },
  { word: 'ta', translation: 'él / ella (corto)', type: 'pronombre', root: 'tema', case: 'Nominativo' },
  { word: 'meie', translation: 'nosotros', type: 'pronombre', root: 'meie', case: 'Nominativo' },
  { word: 'me', translation: 'nosotros (corto)', type: 'pronombre', root: 'meie', case: 'Nominativo' },
  { word: 'teie', translation: 'vosotros / ustedes', type: 'pronombre', root: 'teie', case: 'Nominativo' },
  { word: 'te', translation: 'vosotros / ustedes (corto)', type: 'pronombre', root: 'teie', case: 'Nominativo' },
  { word: 'nemad', translation: 'ellos / ellas', type: 'pronombre', root: 'nemad', case: 'Nominativo' },
  { word: 'nad', translation: 'ellos / ellas (corto)', type: 'pronombre', root: 'nemad', case: 'Nominativo' },
  { word: 'see', translation: 'este / esta / eso / ello', type: 'pronombre', root: 'see', case: 'Nominativo' },
  { word: 'need', translation: 'estos / estas / esos', type: 'pronombre', root: 'see', case: 'Nominativo Plural' },
  { word: 'mis', translation: 'qué / cuál', type: 'pronombre', root: 'mis', case: 'Nominativo' },
  { word: 'kes', translation: 'quién', type: 'pronombre', root: 'kes', case: 'Nominativo' },
  { word: 'jah', translation: 'sí', type: 'adverbio', root: 'jah', case: 'N/A' },
  { word: 'ei', translation: 'no / verbo de negación', type: 'adverbio / verbo', root: 'ei', case: 'N/A' },
  { word: 'tere', translation: 'hola', type: 'interjección', root: 'tere', case: 'Nominativo' },
  { word: 'palun', translation: 'por favor', type: 'interjección', root: 'palun', case: 'N/A' },
  { word: 'tänan', translation: 'gracias', type: 'verbo (agradecer)', root: 'tänama', case: '1a Pers. Sing.' },
  { word: 'aitäh', translation: 'gracias (coloquial)', type: 'interjección', root: 'aitäh', case: 'N/A' },
  { word: 'head', translation: 'buen / buenos', type: 'adjetivo', root: 'hea', case: 'Partitivo' },
  { word: 'aega', translation: 'tiempo', type: 'sustantivo', root: 'aeg', case: 'Partitivo' },
  { word: 'nägemist', translation: 'adiós / hasta la vista', type: 'interjección', root: 'nägemine', case: 'Partitivo' },
  { word: 'ja', translation: 'y', type: 'conjunción', root: 'ja', case: 'N/A' },
  { word: 'aga', translation: 'pero', type: 'conjunción', root: 'aga', case: 'N/A' },
  { word: 'või', translation: 'o', type: 'conjunción', root: 'või', case: 'N/A' },
  { word: 'arenda', translation: 'desarrolla', type: 'verbo (imperativo)', root: 'arendama', case: 'Imperativo' },
  { word: 'arendaja', translation: 'desarrollador / programador', type: 'sustantivo', root: 'arendaja', case: 'Nominativo' },
  { word: 'kood', translation: 'código', type: 'sustantivo', root: 'kood', case: 'Nominativo' },
  { word: 'koodi', translation: 'del código', type: 'sustantivo', root: 'kood', case: 'Genitivo' },
  { word: 'koodiist', translation: 'del código (elativo - error común, de koodist)', type: 'sustantivo', root: 'kood', case: 'Elativo' }
];

seeds.forEach(s => {
  const cleanWord = s.word.toLowerCase().trim();
  dictionary[cleanWord] = {
    word: s.word,
    translation: s.translation,
    type: s.type,
    example: s.example || '',
    exampleTranslation: s.exampleTranslation || ''
  };
  morphology[cleanWord] = {
    palabra: s.word,
    traduccion: s.translation,
    caso: s.case,
    raiz: s.root,
    explicacion: `Término común en el aprendizaje de estonio. Tipo: ${s.type}.`
  };
});

// 2. Read lessons directory
if (fs.existsSync(LECCIONES_DIR)) {
  const files = fs.readdirSync(LECCIONES_DIR).filter(file => file.endsWith('.json'));
  console.log(`Found ${files.length} lesson files.`);

  files.forEach(file => {
    try {
      const filePath = path.join(LECCIONES_DIR, file);
      const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      
      if (content.vocabulario && Array.isArray(content.vocabulario)) {
        content.vocabulario.forEach(item => {
          if (!item.palabra) return;
          const cleanWord = item.palabra.toLowerCase().trim().replace(/[.,!?;:]/g, '');
          
          // Add to dictionary
          dictionary[cleanWord] = {
            word: item.palabra,
            translation: item.traduccion,
            type: item.tipo || 'sustantivo',
            example: item.frase_ejemplo || '',
            exampleTranslation: item.traduccion_ejemplo || ''
          };

          // Generate cases explanation
          let casesDesc = '';
          if (item.casos_relevantes) {
            casesDesc = Object.entries(item.casos_relevantes)
              .map(([k, v]) => {
                const title = defaultCasesExplanation[k.toLowerCase()] || k;
                return `* **${k}**: ${v} (${title})`;
              })
              .join('\n');
          }

          // Add to morphology mapping
          morphology[cleanWord] = {
            palabra: item.palabra,
            traduccion: item.traduccion,
            caso: `${item.tipo || 'Palabra'} de la lección ${content.id_leccion}`,
            raiz: item.casos_relevantes?.nominativo || item.palabra,
            explicacion: `Palabra clave de la lección "${content.titulo}". \n\n**Casos relevantes:**\n${casesDesc || 'No se especifican declinaciones complejas en la lección.'}`
          };

          // Also index cases (e.g. if the genitive form is "toa", we want to index "toa" as well!)
          if (item.casos_relevantes) {
            Object.entries(item.casos_relevantes).forEach(([caseName, caseWord]) => {
              if (caseWord && caseWord !== item.palabra) {
                const cleanCaseWord = caseWord.toLowerCase().trim().replace(/[.,!?;:]/g, '');
                
                // Index the case inflected word too!
                if (!dictionary[cleanCaseWord]) {
                  dictionary[cleanCaseWord] = {
                    word: caseWord,
                    translation: `${item.traduccion} (${caseName})`,
                    type: item.tipo || 'sustantivo',
                    example: item.frase_ejemplo || '',
                    exampleTranslation: item.traduccion_ejemplo || ''
                  };
                }
                
                if (!morphology[cleanCaseWord]) {
                  morphology[cleanCaseWord] = {
                    palabra: caseWord,
                    traduccion: item.traduccion,
                    caso: `${caseName.toUpperCase()} (Declinación de "${item.palabra}")`,
                    raiz: item.palabra,
                    explicacion: `Forma declinada en caso **${caseName}** para la palabra principal "${item.palabra}" (${item.traduccion}).\n\nExplicación del caso: ${defaultCasesExplanation[caseName.toLowerCase()] || 'Declinación de caso.'}`
                  };
                }
              }
            });
          }
        });
      }
    } catch (e) {
      console.error(`Error reading ${file}:`, e.message);
    }
  });
} else {
  console.warn('Lessons directory not found. Using default seeded dictionary entries.');
}

// 3. Write outputs as ES modules
const dictContent = `// Automatically compiled dictionary from lessons vocabulary
export const dictionary = ${JSON.stringify(dictionary, null, 2)};
`;

const morphContent = `// Automatically compiled morphology explanations from lessons
export const morphology = ${JSON.stringify(morphology, null, 2)};
`;

fs.writeFileSync(DICTIONARY_FILE, dictContent, 'utf-8');
fs.writeFileSync(MORPHOLOGY_FILE, morphContent, 'utf-8');

console.log(`Success! Dictionary compiled with ${Object.keys(dictionary).length} entries.`);
console.log(`Success! Morphology database compiled with ${Object.keys(morphology).length} entries.`);
