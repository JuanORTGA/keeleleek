import fs from 'fs';
import path from 'path';

const targetFile = path.resolve('src/data/workbookData.js');
let code = fs.readFileSync(targetFile, 'utf8');

// Cuaderno 1: Descripción pedagógica detallada
const oldDesc1 = "descripcion: 'Domina las tres direcciones del espacio interior: Kus? (¿Dónde? dentro), Kust? (¿De dónde? saliendo) y Kuhu? (¿Adónde? entrando).',";
const newDesc1 = "descripcion: 'Estudio morfológico integral de los 3 casos locales interiores estonios: Inesiiv (-s, ¿Dónde?), Elatiiv (-st, ¿De dónde?) e Illatiiv (-sse / forma corta, ¿Adónde?). Aprende las fórmulas sobre la raíz genitiva, las reglas de concordancia obligatoria en adjetivos y el régimen preposicional con verbos de movimiento y conversación.',";

// Cuaderno 2: Descripción pedagógica detallada
const oldDesc2 = "descripcion: 'Aprende a indicar ubicación sobre superficies abiertas, islas estonias, medios de transporte, eventos y la estructura fundamental de posesión \"Mul on\".',";
const newDesc2 = "descripcion: 'Tratado completo de relaciones espaciales abiertas y posesión: Adessiiv (-l, ¿Dónde sobre la superficie?), Ablatiiv (-lt, ¿De dónde saliendo de un evento o superficie?) y Allatiiv (-le, ¿Hacia qué persona o destino?). Incluye el dominio de la estructura existencial y posesiva de posesión estonia \"Kellel on?\" (Mul on, Sul on).',";

// Cuaderno 3: Descripción pedagógica detallada
const oldDesc3 = "descripcion: 'Aprende a diferenciar cuándo un verbo rige -ma o -da, conjuga el presente y domina la negación universal con ei y pole.',";
const newDesc3 = "descripcion: 'Morfología verbal y sintaxis oracional: Diferenciación del doble infinitivo estonio (-ma para obligación/movimiento con pidama vs -da para intención/preferencia con tahtma/meeldima), conjugación de las 6 personas del presente de indicativo y el principio de negación invariable con la partícula \"ei\" y contracción \"pole\".',";

// Cuaderno 4: Descripción pedagógica detallada
const oldDesc4 = "descripcion: 'Domina las formas cortas (ma, sa, ta), la declinación en casos y la regla de oro para no confundir minu/tema con el posesivo reflexivo oma.',";
const newDesc4 = "descripcion: 'Sistema pronominal y posesión reflexiva: Paradigma completo de pronombres personales (formas largas y cortas de uso coloquial: mina/ma, sina/sa, tema/ta), su declinación en los 14 casos y la regla de oro del pronombre reflexivo posesivo \"oma\" para evitar confusiones de propiedad con la 3ra persona.',";

// Cuaderno 5: Descripción pedagógica detallada
const oldDesc5 = "descripcion: 'Aplica el árbol de decisión de 4 pasos: determina con exactitud si el objeto requiere Partitivo (negación, proceso, verbos de emoción) o Genitivo/Nominativo (totalidad completada).',";
const newDesc5 = "descripcion: 'La regla más importante de la sintaxis estonia: Algoritmo de 4 pasos para la selección del Objeto Total (Täisobjekt: genitivo en singular / nominativo en plural y modo imperativo) versus Objeto Parcial (Osaobjekt: partitivo obligatorio tras negación, procesos inconclusos, cantidades y verbos de emoción/sensación).',";

code = code.replace(oldDesc1, newDesc1);
code = code.replace(oldDesc2, newDesc2);
code = code.replace(oldDesc3, newDesc3);
code = code.replace(oldDesc4, newDesc4);
code = code.replace(oldDesc5, newDesc5);

fs.writeFileSync(targetFile, code, 'utf8');
console.log('Successfully updated workbook descriptions with detailed grammar!');
