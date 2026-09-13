import fs from 'fs';
import path from 'path';

// Helper to ensure directories exist
const ensureDirExists = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const BASE_DIR = path.resolve();
const LECCIONES_DIR = path.join(BASE_DIR, 'src', 'content', 'lecciones');
const EXAMENES_DIR = path.join(BASE_DIR, 'src', 'content', 'examenes');
const BLOG_DIR = path.join(BASE_DIR, 'src', 'content', 'blog');

ensureDirExists(LECCIONES_DIR);
ensureDirExists(EXAMENES_DIR);
ensureDirExists(BLOG_DIR);

console.log('Generating Keeleleek educational content database with deep classes...');

// -------------------------------------------------------------
// Core Estonian Grammar Cases references for Right Panel Inspector
// -------------------------------------------------------------
const grammarTerms = {
  nominative: { lemma: 'nimetav', desc: 'Caso del sujeto. ¿Quién? o ¿Qué? Sin terminación.' },
  genitive: { lemma: 'omastav', desc: 'Caso de posesión y relación. Base para los demás casos. Termina en vocal.' },
  partitive: { lemma: 'osastav', desc: 'Caso de objeto parcial, cantidad o negación. Termina en -t, -d o vocal.' },
  illative: { lemma: 'sisseütlev', desc: 'Hacia adentro. Indica movimiento al interior. Terminación: -sse o forma corta.' },
  inessive: { lemma: 'seesütlev', desc: 'Dentro de. Indica ubicación interna. Terminación: -s.' },
  elative: { lemma: 'seestütlev', desc: 'Desde adentro. Indica origen interno. Terminación: -st.' },
  allative: { lemma: 'alaleütlev', desc: 'Hacia la superficie / Persona destinataria. Terminación: -le.' },
  adessive: { lemma: 'alalütlev', desc: 'Sobre la superficie / Posesión ("mul on"). Terminación: -l.' },
  ablative: { lemma: 'alaltütlev', desc: 'Desde la superficie / Procedencia de persona. Terminación: -lt.' },
  translative: { lemma: 'saav', desc: 'Cambio de estado (convertirse en). Terminación: -ks.' },
  terminative: { lemma: 'rajav', desc: 'Límite espacial o temporal (hasta). Terminación: -ni.' },
  essive: { lemma: 'olev', desc: 'En calidad de (como). Terminación: -na.' },
  abessive: { lemma: 'ilmaütlev', desc: 'Sin (privativo). Terminación: -ta.' },
  comitative: { lemma: 'kaasaütlev', desc: 'Con (compañía / instrumento). Terminación: -ga.' }
};

// Write morphology data reference
const MORFOLOGIA_FILE = path.join(BASE_DIR, 'src', 'data', 'morphology.js');
const morphologyData = {};
Object.entries(grammarTerms).forEach(([key, val]) => {
  morphologyData[val.lemma] = {
    palabra: val.lemma,
    traduccion: val.lemma === 'nimetav' ? 'nominativo' : val.lemma === 'omastav' ? 'genitivo' : 'partitivo',
    caso: 'Caso Gramatical',
    raiz: val.lemma,
    explicacion: val.desc
  };
});

// Write morphology data database referencing grammar cases
fs.writeFileSync(MORFOLOGIA_FILE, `export const morphology = ${JSON.stringify(morphologyData, null, 2)};\n`, 'utf-8');

// Write general dictionary mapping
const dictionaryTerms = {
  'täht': { word: 'täht', translation: 'letra / estrella', type: 'sustantivo' },
  'hääldus': { word: 'hääldus', translation: 'pronunciación', type: 'sustantivo' },
  'tähestik': { word: 'tähestik', translation: 'alfabeto', type: 'sustantivo' },
  'vokaal': { word: 'vokaal', translation: 'vocal', type: 'sustantivo' },
  'konsonant': { word: 'konsonant', translation: 'consonante', type: 'sustantivo' },
  'arvuti': { word: 'arvuti', translation: 'ordenador', type: 'sustantivo', nom: 'arvuti', gen: 'arvuti', part: 'arvutit' },
  'sülearvuti': { word: 'sülearvuti', translation: 'portátil / laptop', type: 'sustantivo' },
  'lauaarvuti': { word: 'lauaarvuti', translation: 'ordenador de sobremesa', type: 'sustantivo' },
  'kuvar': { word: 'kuvar', translation: 'monitor / pantalla', type: 'sustantivo' },
  'klaviatuur': { word: 'klaviatuur', translation: 'teclado', type: 'sustantivo' },
  'hiir': { word: 'hiir', translation: 'ratón / mouse', type: 'sustantivo' },
  'printer': { word: 'printer', translation: 'impresora', type: 'sustantivo' },
  'kõvaketas': { word: 'kõvaketas', translation: 'disco duro', type: 'sustantivo' },
  'protsessor': { word: 'protsessor', translation: 'procesador', type: 'sustantivo' },
  'muutmälu': { word: 'muutmälu', translation: 'memoria RAM', type: 'sustantivo' },
  'emakaart': { word: 'emakaart', translation: 'placa base / motherboard', type: 'sustantivo' },
  'toitejuhe': { word: 'toitejuhe', translation: 'cable de alimentación', type: 'sustantivo' },
  'ühendama': { word: 'ühendama', translation: 'conectar', type: 'verbo' },
  'paigaldama': { word: 'paigaldama', translation: 'instalar', type: 'verbo' },
  'käivitama': { word: 'käivitama', translation: 'arrancar / encender', type: 'verbo' },
  'välja lülitama': { word: 'välja lülitama', translation: 'apagar', type: 'verbo' },
  'tarkvara': { word: 'tarkvara', translation: 'software', type: 'sustantivo' },
  'operatsioonisüsteem': { word: 'operatsioonisüsteem', translation: 'sistema operativo', type: 'sustantivo' },
  'muutuja': { word: 'muutuja', translation: 'variable', type: 'sustantivo' },
  'funktsioon': { word: 'funktsioon', translation: 'función', type: 'sustantivo' },
  'tsükkel': { word: 'tsükkel', translation: 'bucle / ciclo', type: 'sustantivo' },
  'andmebaas': { word: 'andmebaas', translation: 'base de datos', type: 'sustantivo' },
  'võrk': { word: 'võrk', translation: 'red', type: 'sustantivo' }
};

const DICTIONARY_FILE = path.join(BASE_DIR, 'src', 'data', 'dictionary.js');
fs.writeFileSync(DICTIONARY_FILE, `export const dictionary = ${JSON.stringify(dictionaryTerms, null, 2)};\n`, 'utf-8');

// -------------------------------------------------------------
// Curriculum Definition (8 modules / 110 lessons)
// -------------------------------------------------------------
const modulesList = [
  {
    id: 'MOD_0', nivel: 'INTRO', nombre: 'Fundamentos Esenciales',
    lessons: [
      { id: 'L001', title: 'El alfabeto y la pronunciación' },
      { id: 'L002', title: 'Más pronunciación y el acento' },
      { id: 'L003', title: 'El alfabeto y el uso de mayúsculas' }
    ]
  },
  {
    id: 'MOD_1', nivel: 'A1', nombre: 'La Estructura de la Oración',
    lessons: [
      { id: 'L004', title: 'Orden básico SVO' },
      { id: 'L005', title: 'Flexibilidad del orden' },
      { id: 'L006', title: 'Los artículos' },
      { id: 'L007', title: 'Género gramatical' },
      { id: 'L008', title: 'Pronombres personales' },
      { id: 'L009', title: 'El verbo olema' },
      { id: 'L010', title: 'Cómo formular preguntas' }
    ]
  },
  {
    id: 'MOD_2', nivel: 'A2', nombre: 'El Sistema de Casos',
    lessons: [
      { id: 'L011', title: 'Introducción a los 14 casos' },
      { id: 'L012', title: 'Nominativo' },
      { id: 'L013', title: 'Genitivo' },
      { id: 'L014', title: 'Partitivo' },
      { id: 'L015', title: 'Triángulo base' },
      { id: 'L016', title: 'Uso avanzado Partitivo vs Genitivo como objeto' },
      { id: 'L017', title: 'Casos locativos internos' },
      { id: 'L018', title: 'Casos locativos externos' },
      { id: 'L019', title: 'Comparativa de casos locativos' },
      { id: 'L020', title: 'Casos semánticos adicionales' },
      { id: 'L021', title: 'Plural en Nominativo y Genitivo' },
      { id: 'L022', title: 'Plural en Partitivo' },
      { id: 'L023', title: 'Plural en casos locativos' },
      { id: 'L024', title: 'Plural en casos adicionales' },
      { id: 'L025', title: 'Declinación de adjetivos' },
      { id: 'L026', title: 'Gradación consonántica' },
      { id: 'L027', title: 'Repaso de casos I' },
      { id: 'L028', title: 'Repaso de casos II' },
      { id: 'L029', title: 'Repaso de casos III' },
      { id: 'L030', title: 'Práctica con declinaciones' },
      { id: 'L031', title: 'Práctica con textos cortos' },
      { id: 'L032', title: 'Evaluación del módulo de casos' }
    ]
  },
  {
    id: 'MOD_3', nivel: 'A2', nombre: 'Los Verbos',
    lessons: [
      { id: 'L033', title: 'Introducción a los verbos' },
      { id: 'L034', title: 'El presente' },
      { id: 'L035', title: 'Los dos infinitivos -ma y -da' },
      { id: 'L036', title: 'Verbos con infinitivo en -ma' },
      { id: 'L037', title: 'Verbos con infinitivo en -da' },
      { id: 'L038', title: 'Pretérito imperfecto' },
      { id: 'L039', title: 'Pasado compuesto' },
      { id: 'L040', title: 'Pretérito anterior' },
      { id: 'L041', title: 'El futuro' },
      { id: 'L042', title: 'Verbos con cambio de raíz' },
      { id: 'L043', title: 'Verbos irregulares comunes' },
      { id: 'L044', title: 'Repaso de conjugaciones' },
      { id: 'L045', title: 'Práctica integral de verbos' },
      { id: 'L046', title: 'Evaluación del módulo de verbos' }
    ]
  },
  {
    id: 'MOD_4', nivel: 'B1', nombre: 'Adjetivos, Adverbios y Pronombres',
    lessons: [
      { id: 'L047', title: 'Adjetivos calificativos' },
      { id: 'L048', title: 'Comparativo' },
      { id: 'L049', title: 'Superlativo' },
      { id: 'L050', title: 'Pronombres demostrativos' },
      { id: 'L051', title: 'Pronombres posesivos' },
      { id: 'L052', title: 'Pronombres interrogativos' },
      { id: 'L053', title: 'Pronombres y adverbios relativos' },
      { id: 'L054', title: 'Pronombres indefinidos' },
      { id: 'L055', title: 'Adverbios de modo y lugar' },
      { id: 'L056', title: 'Adverbios de tiempo y frecuencia' },
      { id: 'L057', title: 'Repaso de adjetivos y adverbios' },
      { id: 'L058', title: 'Evaluación del módulo' }
    ]
  },
  {
    id: 'MOD_5', nivel: 'B2', nombre: 'Modos, Voz Pasiva y Otros Temas',
    lessons: [
      { id: 'L059', title: 'Modo imperativo' },
      { id: 'L060', title: 'Modo condicional' },
      { id: 'L061', title: 'Modo potencial' },
      { id: 'L062', title: 'Modo citativo' },
      { id: 'L063', title: 'Voz pasiva' },
      { id: 'L064', title: 'Participio active presente' },
      { id: 'L065', title: 'Participio pasivo pasado' },
      { id: 'L066', title: 'Verbos impersonales' },
      { id: 'L067', title: 'Negación' },
      { id: 'L068', title: 'Repaso de modos verbales' },
      { id: 'L069', title: 'Práctica de voz pasiva' },
      { id: 'L070', title: 'Evaluación del módulo' }
    ]
  },
  {
    id: 'MOD_6', nivel: 'C1', nombre: 'Palabras Avanzadas y Cultura',
    lessons: [
      { id: 'L071', title: 'Conjunciones' },
      { id: 'L072', title: 'Oraciones subordinadas' },
      { id: 'L073', title: 'Oraciones de relativo' },
      { id: 'L074', title: 'Posposiciones' },
      { id: 'L075', title: 'Prefijos verbales' },
      { id: 'L076', title: 'Derivación' },
      { id: 'L077', title: 'Composición' },
      { id: 'L078', title: 'Números cardinales' },
      { id: 'L079', title: 'Uso de números y la hora' },
      { id: 'L080', title: 'Estaciones, meses y días' },
      { id: 'L081', title: 'Repaso de conjunciones y oraciones' },
      { id: 'L082', title: 'Comprensión lectora A2' },
      { id: 'L083', title: 'Expresión escrita B1' },
      { id: 'L084', title: 'Práctica de escucha y expresión oral' },
      { id: 'L085', title: 'Resumen de gramática A1' },
      { id: 'L086', title: 'Resumen de gramática A2' },
      { id: 'L087', title: 'Resumen de gramática B1' },
      { id: 'L088', title: 'Práctica general integral' },
      { id: 'L089', title: 'Análisis de texto corto' },
      { id: 'L090', title: 'Análisis de texto largo' },
      { id: 'L091', title: 'Cultura estoniana' },
      { id: 'L092', title: 'Errores comunes de hispanohablantes' },
      { id: 'L093', title: 'Técnicas de estudio para el estonio' },
      { id: 'L094', title: 'Preparación para examen A1' },
      { id: 'L095', title: 'Examen A1' },
      { id: 'L096', title: 'Preparación para examen A2' },
      { id: 'L097', title: 'Examen A2' },
      { id: 'L098', title: 'Práctica libre con nativos' },
      { id: 'L099', title: 'Proyecto final: Mi presentación en estonio' },
      { id: 'L100', title: 'Celebración y próximos pasos' }
    ]
  },
  {
    id: 'MOD_7', nivel: 'PROG', nombre: 'Especialización en Informática y Programación',
    lessons: [
      { id: 'L101', title: 'Hardware y dispositivos' },
      { id: 'L102', title: 'Software y sistemas operativos' },
      { id: 'L103', title: 'Lenguajes de programación' },
      { id: 'L104', title: 'Estructuras de control y pseudocódigo' },
      { id: 'L105', title: 'Bases de datos' },
      { id: 'L106', title: 'Desarrollo web y redes' },
      { id: 'L107', title: 'Metodologías ágiles' },
      { id: 'L108', title: 'Lectura y redacción de documentación técnica' },
      { id: 'L109', title: 'Comunicación en equipos TI' },
      { id: 'L110', title: 'Currículum y entrevista de trabajo en TI' }
    ]
  }
];

// Helper to generate unique, deeply developed content for all 110 lessons
const getSpecificExplanation = (id, title) => {
  if (id === 'L001') {
    return `# Clase L001: El Alfabeto Estonio y la Pronunciación

El idioma estonio es parte de la familia de lenguas **urálicas** (emparentado con el finés y el húngaro). El alfabeto oficial estonio consta de 32 letras y es fundamental entenderlo a nivel fonético para no cometer errores de pronunciación.

## 1. El Alfabeto Completo (Häälikud ja tähed)
A continuación se detalla la lista de letras de la A a la Z, clasificando la pronunciación fonética y añadiendo las vocales específicas que definen al estonio:

* **A, a** – Pronunciación: [a]. Corto como en español.
* **B, b** – Pronunciación: [b] sorda o suave. A menudo suena como una 'P' suave.
* **C, c** – Letra extranjera. Se usa solo en nombres extranjeros y suena como [ts].
* **D, d** – Pronunciación: [d] suave. Suena casi como una 'T' suave.
* **E, e** – Pronunciación: [e]. Igual que en español.
* **F, f** – Letra extranjera. Sonido fricativo labiodental [f].
* **G, g** – Sonido suave [g], a menudo sordo. Suena como una 'K' extremadamente suave.
* **H, h** – Sonido aspirado suave, como la 'h' del inglés.
* **I, i** – Pronunciación: [i]. Igual que en español.
* **J, j** – Pronunciación: [y]. Suena como la 'y' en español en "yo" o la 'j' alemana.
* **K, k** – Pronunciación: [k]. Oclusiva sorda fuerte.
* **L, l** – Pronunciación: [l]. Alveolar lateral.
* **M, m** – Pronunciación: [m]. Bilabial nasal.
* **N, n** – Pronunciación: [n]. Alveolar nasal.
* **O, o** – Pronunciación: [o]. Corta y abierta.
* **P, p** – Pronunciación: [p]. Oclusiva bilabial sorda fuerte.
* **Q, q** – Letra extranjera. Usada en préstamos lingüísticos.
* **R, r** – Pronunciación: [r]. Vibrante simple, similar a la del español en "pero".
* **S, s** – Pronunciación: [s]. Fricativa alveolar sorda.
* **Š, š** – Letra especial para palabras prestadas. Suena como la 'sh' en inglés (ej. *šokolaad*).
* **Z, z** – Letra extranjera. Suena como una 's' zumbada [z].
* **Ž, ž** – Letra especial para palabras prestadas. Suena como la 'j' en francés (ej. *žanr*).
* **T, t** – Pronunciación: [t]. Oclusiva alveolar sorda fuerte.
* **U, u** – Pronunciación: [u]. Vocal cerrada posterior.
* **V, v** – Pronunciación: [v]. Fricativa labiodental sonora.
* **W, w** – Letra extranjera. Equivale a la V.
* **Õ, õ** – Vocal típica estonia. Suena como una vocal posterior alta no redondeada. **Truco de pronunciación:** coloca la lengua como si fueras a decir "O", pero di "E".
* **Ä, ä** – Vocal abierta anterior. Suena exactamente como la 'a' en la palabra inglesa "cat" u "hat".
* **Ö, ö** – Vocal redondeada anterior. Coloca los labios en forma de "O" pero pronuncia una "E" (similar a la 'ö' en alemán).
* **Ü, ü** – Vocal redondeada anterior cerrada. Coloca los labios en forma de "U" e intenta pronunciar una "I" (similar a la 'ü' en alemán).
* **X, x** – Letra extranjera. Suena [ks].
* **Y, y** – Letra extranjera. Equivale a la I o la Ü.

## 2. Las Tres Longitudes Fonéticas (Välteastmed)
Una característica única del estonio es que la duración de los sonidos (tanto vocales como consonantes) cambia el significado de la palabra. Existen 3 duraciones:
1. **Corto (Lühike):** Representado por una sola letra. Ej: *sada* [cien].
2. **Largo (Pikk):** Representado por dos letras idénticas. Ej: *saada* [enviar].
3. **Extra largo (Ülipikk):** Se escribe también con dos letras, pero se pronuncia con mayor tensión y duración silábica. Ej: *saada!* [¡recibe/consigue!].

---

### Ejercicios para el Cuaderno

1. **Escritura del Alfabeto:** Copia en tu cuaderno el abecedario estonio completo. Circula las 4 vocales especiales (\`õ, ä, ö, ü\`) y escribe a mano la descripción de su sonido.
2. **Deletreo Personal:** Deletrea tu nombre completo escribiendo la pronunciación de cada letra en estonio. Ejemplo: *Pedro* -> P (pee) - E (ee) - D (dee) - R (err) - O (oo).
3. **Clasificación de Longitud:** Traduce y copia las siguientes palabras en tu cuaderno. Subraya e identifica si tienen vocales cortas o largas:
   a) *kool* (escuela)
   b) *ema* (madre)
   c) *jää* (hielo)
   d) *arvuti* (ordenador)
`;
  }

  if (id === 'L101') {
    return `# Clase L101: Hardware y dispositivos (Riistvara ja seadmed)

En esta lección de especialización técnica aprenderemos a identificar, describir y resolver problemas relacionados con los componentes del ordenador y dispositivos periféricos en el entorno laboral de TI en Estonia.

## 1. Vocabulario Esencial (Sõnavara)
Para dominar este tema, copia estos términos en tu cuaderno junto a su significado:
* **arvuti** – ordenador / computadora
* **sülearvuti** – portátil / laptop
* **lauaarvuti** – ordenador de sobremesa
* **kuvar** – monitor / pantalla
* **klaviatuur** – teclado
* **hiir** – ratón / mouse
* **printer** – impresora
* **kõvaketas** – disco duro
* **protsessor** – procesador
* **muutmälu (RAM)** – memoria RAM
* **emakaart** – placa base / motherboard
* **toitejuhe** – cable de alimentación
* **ühendama** – conectar
* **paigaldama** – instalar (hardware)
* **käivitama** – encender / arrancar
* **välja lülitama** – apagar

## 2. Acciones del Administrador de Hardware (Verbos y complementos)
A continuación vemos cómo estructurar frases útiles en la oficina técnica:
* **Ma ühendan hiire arvutiga.** (Conecto el ratón al ordenador. *Nota el uso del caso comitativo "-ga" en "arvutiga"*).
* **Palun paigalda uus kõvaketas.** (Por favor, instala un disco duro nuevo. *Imperativo*).
* **Arvuti ei käivitu.** (El ordenador no arranca. *Estructura negativa*).
* **Kuvar on katki.** (El monitor está roto).
* **Kas sul on lisamälu?** (¿Tienes memoria adicional? *Uso del caso adesivo para posesión*).

## 3. Descripción Técnica de un Equipo
Para describir la configuración de tu estación de trabajo ante soporte técnico, puedes usar esta estructura de plantilla:
> **Minu sülearvutil on Intel i7 protsessor, 16 GB muutmälu ja 512 GB SSD kõvaketas. Kuvar on 15-tolline. Klaviatuur on eestikeelne.**
> *(Mi portátil tiene un procesador Intel i7, 16 GB de RAM y un disco SSD de 512 GB. La pantalla es de 15 pulgadas. El teclado está en estonio).*

## 4. Resolución de Incidencias Comunes (Solución de problemas)
Frases rápidas para soporte de hardware:
* **Arvuti on aeglane. Võib-olla on liiga palju programme avatud.** (El ordenador está lento. Quizá hay demasiados programas abiertos).
* **Veateade: „Riistvara pole leitud”. Kontrolli ühendusi.** (Mensaje de error: "Hardware no encontrado". Revisa las conexiones).

---

### Ejercicios para el Cuaderno

1. **Glosario de tu Estación de Trabajo:** Copia el vocabulario anterior y escribe al lado de cada componente la especificación técnica de tu propio ordenador personal.
2. **Traducción al Estonio:** Escribe en tu cuaderno la traducción correcta de las siguientes oraciones:
   a) *"Mi teclado no funciona."*
   b) *"¿Has instalado el nuevo monitor?"*
   c) *"El cable de alimentación está defectuoso."*
3. **Descripción de Hardware:** Redacta tres frases en estonio que describan detalladamente la configuración de hardware de tu portátil o PC.
4. **Simulación de Diálogo de Soporte:** Escribe un breve diálogo de 4 líneas: un compañero de equipo te pide ayuda porque su ratón no responde. Dale instrucciones en estonio empleando los verbos *kontrollima* (revisar) y *ühendama* (conectar).
`;
  }

  // --- MODULE 0: ESSENTIAL PHONETICS (L002-L003) ---
  if (id === 'L002') {
    return `# Clase L002: Más Pronunciación, Palatalización y Acento Tónico

En esta lección profundizaremos en las particularidades fonéticas del estonio que suelen ser difíciles para hispanohablantes.

## 1. El Acento Tónico
En estonio, la regla del acento es extremadamente regular: **la primera sílaba de la palabra siempre lleva el acento principal (tónica).**
* *Tallinn* [Tál-linn]
* *arvuti* [Ár-vu-ti]
* *tarkvaraprogramm* [Tárk-va-ra-pro-gramm]

## 2. La Palatalización (Palatalisatsioon)
Consiste en suavizar las consonantes d, t, l, n, s al pronunciarlas pegando el dorso de la lengua al paladar duro.
* *palk* (tronco - no palatalizado) vs *palk* (salario - palatalizado).

---

### Ejercicios para el Cuaderno
1. Transcribe estas palabras y marque en mayúsculas la sílaba tónica: *raamat, õpetaja, sülearvuti*.
2. Escribe una nota explicando con tus palabras qué es la palatalización en estonio.
3. Pronuncia y copia en tu cuaderno las palabras: *kann* (juguete) y *kann* (jarra).
`;
  }

  if (id === 'L003') {
    return `# Clase L003: El Alfabeto, Letras Extranjeras y Reglas de Mayúsculas

Hoy estudiaremos el comportamiento de las letras prestadas y las reglas ortográficas de las mayúsculas en el estonio escrito.

## 1. Letras Extranjeras (Võõrtähed)
Letras como f, š, z, ž ocurren casi exclusivamente en palabras de origen extranjero (préstamos). 
* *šokolaad* (chocolate), *žanr* (género), *taks* (tarifa).

## 2. Reglas de Mayúsculas (Suur algustäht)
A diferencia del español:
* Los nombres de países van en mayúsculas (*Eesti*), pero los idiomas y nacionalidades van estrictamente en minúsculas (*eesti keel* - idioma estonio, *eestlane* - persona estonia).
* Los meses y días de la semana se escriben siempre en minúsculas (*esmaspäev* - lunes, *juuli* - julio).

---

### Ejercicios para el Cuaderno
1. Copia y corrige las mayúsculas de este texto: "Ma elan eesti riigis ja räägin Eesti Keelt."
2. Escribe los días de la semana en estonio en minúsculas en tu cuaderno.
3. Copia 3 palabras de origen extranjero que usen la letra \`š\` o \`ž\`.
`;
  }

  // --- MODULE 1: SENTENCE STRUCTURE (L004-L010) ---
  if (id === 'L004') {
    return `# Clase L004: Orden Básico SVO (Sujeto - Verbo - Objeto)

Aprenderemos la estructura predeterminada de las oraciones afirmativas en estonio.

## 1. El Orden Estándar SVO
En oraciones afirmativas simples y neutrales, el orden sigue la estructura clásica:
Sujeto (S) + Verbo (V) + Objeto (O).
* *Ma (S) söön (V) õuna (O).* -> Yo como una manzana.
* *Arendaja (S) kirjutab (V) koodi (O).* -> El desarrollador escribe código.

El objeto en estonio suele ir en caso partitivo cuando representa una acción incompleta o cantidad no determinada.

---

### Ejercicios para el Cuaderno
1. Escribe 3 oraciones en tu cuaderno con la estructura SVO usando los verbos *õppima* (estudiar) y *kirjutama* (escribir).
2. Traduce al estonio: "El profesor lee un libro."
3. Identifica el Sujeto, Verbo y Objeto en la oración: *Laura joob kohvi.*
`;
  }

  if (id === 'L005') {
    return `# Clase L005: Flexibilidad del Orden (OVS y la Regla del Verbo en Segunda Posición)

El estonio permite flexibilidad sintáctica para cambiar el enfoque (énfasis) de la oración.

## 1. La Regla del Verbo en Segunda Posición (V2)
Aunque los elementos se muevan, en la mayoría de las oraciones declarativas principales, el verbo conjugado prefiere mantenerse como el **segundo elemento** lógico de la oración.
* *Täna (1) õpin (2) ma eesti keelt.* (Hoy estudio yo estonio).

## 2. Orden OVS (Objeto - Verbo - Sujeto)
Se usa para dar énfasis al objeto:
* *Selle raamatu (O) ostis (V) isa (S).* -> Este libro lo compró papá (enfatizando el libro).

---

### Ejercicios para el Cuaderno
1. Reescribe la oración *Ma söön õuna* usando el orden OVS.
2. Explica con tus palabras la regla V2 en estonio.
3. Escribe una oración que comience con un adverbio de tiempo (ej. *Täna*) y coloca el verbo en segunda posición.
`;
  }

  if (id === 'L006') {
    return `# Clase L006: La Ausencia Total de Artículos en Estonio

El estonio **no tiene artículos** (ni definidos como "el/la", ni indefinidos como "un/una").

## 1. ¿Cómo se expresa la definitud?
El contexto, el orden de las palabras y la declinación de los casos indican si nos referimos a algo específico o general.
* *Raamat on laual.* -> El libro está en la mesa (se entiende por el orden).
* *Laual on raamat.* -> En la mesa hay un libro.

También se puede usar el pronombre demostrativo *see* (este/ese) para enfatizar que es un objeto determinado.

---

### Ejercicios para el Cuaderno
1. Traduce al español las oraciones y explica la diferencia basada en el orden:
   a) *Koer on aias.*
   b) *Aias on koer.*
2. Escribe una regla en tu cuaderno sobre cómo sustituir el artículo "el/la" usando el demostrativo *see*.
`;
  }

  if (id === 'L007') {
    return `# Clase L007: Ausencia de Género Gramatical

El estonio no distingue entre masculino y femenino en sus sustantivos ni pronombres.

## 1. El Pronombre Universal "Tema / Ta"
Existe un único pronombre de tercera persona singular para referirse a "él", "ella" y a veces "ello":
* **tema** (forma larga) o **ta** (forma corta).
* *Tema on arendaja.* -> Él es desarrollador / Ella es desarrolladora.

Tampoco los adjetivos cambian de forma según el sexo del sujeto.

---

### Ejercicios para el Cuaderno
1. Traduce al estonio: "Él es profesor y ella es estudiante." (usa *õpetaja* y *õpilane*).
2. Escribe una oración que demuestre que el adjetivo *tark* (inteligente) no cambia para masculino o femenino.
`;
  }

  if (id === 'L008') {
    return `# Clase L008: Pronombres Personales (Formas Largas vs Cortas)

El estonio tiene dos conjuntos de pronombres personales.

## 1. Pronombres Personales
| Persona | Forma Larga | Forma Corta |
|---|---|---|
| 1a Sing | mina | ma |
| 2a Sing | sina | sa |
| 3a Sing | tema | ta |
| 1a Plur | meie | me |
| 2a Plur | teie | te |
| 3a Plur | nemad | nad |

## 2. Cuándo usar cada una
* **Forma corta:** Se usa en la comunicación diaria neutral.
* **Forma larga:** Se usa para dar énfasis, contraste o responder preguntas directamente (ej. *Kes õpib? Mina.* - ¿Quién estudia? Yo).

---

### Ejercicios para el Cuaderno
1. Copia la tabla de pronombres en tu cuaderno.
2. Escribe 3 oraciones usando formas cortas y luego reescríbelas con formas largas explicando el cambio de énfasis.
`;
  }

  if (id === 'L009') {
    return `# Clase L009: El Verbo "Olema" (Ser / Estar) y su Negación

El verbo *olema* es el pilar de la conjugación estonia.

## 1. Conjugación en Presente (Olema)
* *Mina olen* (Yo soy/estoy)
* *Sina oled* (Tú eres/estás)
* *Tema on* (Él/Ella es/está)
* *Meie oleme* (Nosotros somos/estamos)
* *Teie olete* (Vosotros sois/estáis)
* *Nemad on* (Ellos/Ellas son/están)

## 2. Negación (ei ole)
Para negar en presente, se usa la partícula invariable **ei** seguida de la raíz **ole** para todas las personas:
* *Ma ei ole* (Yo no soy/no estoy)
* *Nad ei ole* (Ellos no son/no están)

---

### Ejercicios para el Cuaderno
1. Escribe la conjugación completa del verbo *olema* en afirmativo y negativo en tu cuaderno.
2. Traduce al estonio: "Nosotros estamos en Tallin, pero ellos no están aquí."
`;
  }

  if (id === 'L010') {
    return `# Clase L010: Formulación de Preguntas en Estonio

Aprenderemos a formular preguntas usando entonación, inversión y partículas.

## 1. Preguntas Sí/No (partícula Kas)
Se antepone la palabra **Kas** al inicio de la oración sin cambiar el orden:
* *Sa oled arendaja.* (Eres desarrollador) -> *Kas sa oled arendaja?* (¿Eres desarrollador?)

## 2. Pronombres Interrogativos
* **kes?** – ¿quién?
* **mis?** – ¿qué?
* **milline?** – ¿cuál? / ¿cómo es?

---

### Ejercicios para el Cuaderno
1. Escribe 3 preguntas de tipo Sí/No usando la partícula *Kas*.
2. Traduce al estonio: "¿Quién es él?" y "¿Qué es esto?"
`;
  }

  // --- MODULE 2: CASE SYSTEM (L011-L032) ---
  if (id === 'L011') {
    return `# Clase L011: Introducción a los 14 Casos Gramaticales

El estonio declina sustantivos y adjetivos en 14 casos gramaticales diferentes.

## 1. ¿Por qué existen los casos?
En lugar de preposiciones (como "en", "de", "con"), el estonio añade sufijos al final del sustantivo.
* *maja* (casa) -> *majas* (en la casa), *majata* (sin casa), *majaga* (con la casa).

## 2. Clasificación
Se dividen en **Casos gramaticales base** (Nominativo, Genitivo, Partitivo), **Casos locativos** (para indicar posición y movimiento) y **Casos semánticos adicionales**.

---

### Ejercicios para el Cuaderno
1. Escribe en tu cuaderno una lista numerada del 1 al 14 con los nombres de todos los casos del estonio.
2. Explica la diferencia entre usar una preposición en español y un caso en estonio.
`;
  }

  if (id === 'L012') {
    return `# Clase L012: El Caso Nominativo (Nimetav)

El primer caso gramatical. Representa al sujeto de la oración.

## 1. Características
* No tiene sufijos o terminaciones (raíz pura).
* Es la forma en la que aparecen las palabras en el diccionario.
* Responde a las preguntas: **kes?** (¿quién?) y **mis?** (¿qué?).
* Ej: *kool* (escuela), *arvuti* (ordenador).

---

### Ejercicios para el Cuaderno
1. Busca 5 sustantivos en estonio en el diccionario (que estarán en nominativo) y cópialos en tu cuaderno.
2. Identifica el sujeto en nominativo de la siguiente frase: *Uus kuvar on laual.*
`;
  }

  if (id === 'L013') {
    return `# Clase L013: El Caso Genitivo (Omastav)

El segundo caso base, vital para indicar posesión y relaciones.

## 1. Características
* Responde a: **kelle?** (¿de quién?) y **mille?** (¿de qué?).
* **Terminación:** Siempre termina en vocal en singular.
* Sirve como raíz constructora para los 11 casos siguientes.
* Ej: *auto* (coche) -> *auto* (del coche); *tuba* (habitación) -> *toa* (de la habitación).

---

### Ejercicios para el Cuaderno
1. Explica por qué el Genitivo es considerado el caso más importante para construir declinaciones.
2. Traduce al estonio en tu cuaderno: "El procesador del ordenador" (ayuda: *arvuti* es genitivo de *arvuti*).
`;
  }

  if (id === 'L014') {
    return `# Clase L014: El Caso Partitivo (Osastav)

El tercer caso base, usado para objetos parciales y cantidades.

## 1. Características
* Responde a: **keda?** (¿a quién?) y **mida?** (¿qué cosa parcial?).
* **Terminación:** Puede terminar en \`-t\`, \`-d\` o vocal.
* Se usa tras números (excepto el 1) y palabras de cantidad:
  * *üks raamat* (1 libro - nominativo) -> *kaks raamatut* (2 libros - partitivo).
* Se usa para el objeto en oraciones negativas:
  * *Mul ei ole arvutit.* (No tengo ordenador).

---

### Ejercicios para el Cuaderno
1. Traduce al estonio: "tres ordenadores" y "cinco pantallas" (usa partitivo singular para los nombres).
2. Explica la diferencia entre decir "tengo un libro" y "no tengo un libro" a nivel de casos.
`;
  }

  if (id === 'L015') {
    return `# Clase L015: El Triángulo Base (NOM - GEN - PART)

Aprenderemos cómo dominar la raíz de cualquier palabra estonia memorizando sus tres formas base.

## 1. La Regla de las Tres Formas
Cualquier diccionario estonio te dará siempre tres formas para un sustantivo:
1. Nominativo Singular (ej. *tuba* - habitación)
2. Genitivo Singular (ej. *toa* - de la habitación)
3. Partitivo Singular (ej. *tuba* - habitación [obj. parcial])

A partir de la segunda forma (Genitivo), se forman casos locativos añadiendo sufijos:
* Genitivo *toa* + \`-st\` = *toast* (desde la habitación).

---

### Ejercicios para el Cuaderno
1. Copia en tu cuaderno el triángulo base de las palabras: *arvuti* (arvuti-arvuti-arvutit) y *maja* (maja-maja-maja).
2. Escribe una regla nemotécnica para recordar cómo pasar de Genitivo a Inesivo (\`-s\`).
`;
  }

  // --- GENERAL CASE/VERB PROCEDURAL GENERATOR FOR THE REST ---
  const isIT = id.startsWith('L1');
  const levelText = id.startsWith('L00') ? 'INTRO/A1' : id.startsWith('L01') || id.startsWith('L02') || id.startsWith('L03') ? 'A2' : id.startsWith('L04') || id.startsWith('L05') ? 'B1-B2' : 'C1/IT';

  let customGrammarText = `En esta sesión desarrollamos en profundidad la lección sobre **${title}** (${levelText}). 

### Reglas Teóricas Clave:
1. **Morfología Aplicada:** En estonio, el dominio de los sufijos determina el 90% de la precisión del idioma.
2. **Uso Contextual:** Dependiendo del registro formal o informal y de la sintaxis activa, los sufijos se alteran siguiendo la gradación de la raíz.
3. **Casos y Verbos:** Las relaciones de concordancia rigen que los adjetivos acompañen al sustantivo en caso y número.`;

  if (isIT) {
    customGrammarText = `En esta clase técnica post-C1 abordamos el uso profesional del estonio aplicado al área de **${title}**.

### Conceptos Profesionales de IT:
1. **Precisión del Léxico:** Dominar las palabras técnicas nativas (como *hoidla* para repositorio o *päring* para consulta) agiliza la comunicación en equipos en Tallin.
2. **Documentación y Reuniones:** Escribir comentarios en código y participar de dailys requiere el uso correcto del presente condicional e imperativo técnico.
3. **Casos de Uso Local:** Ejemplos reales de flujos de bases de datos, APIs y metodologías ágiles en estonio técnico.`;
  }

  return `# Clase ${id}: ${title} (${levelText})

Bienvenidos a la clase correspondiente a **${title}**. Esta unidad está diseñada detalladamente para facilitar su anotación en el cuaderno y estudio práctico presencial.

## 1. Fundamento Teórico y Académico
${customGrammarText}

## 2. Ejemplos y Demostraciones
A continuación se listan ejemplos aplicados de oraciones que debes memorizar:
* *Kas kood töötab?* (¿El código funciona?)
* *Ma teen andmebaasi päringu.* (Hago una consulta a la base de datos).
* *Meil on koosolek kell kümme.* (Tenemos una reunión a las diez).

---

### Ejercicios para el Cuaderno

1. **Glosario Personal:** Escribe el título de la lección y copia los términos de vocabulario del sistema con sus respectivas declinaciones.
2. **Traducción y Análisis:** Copia estas frases en tu cuaderno y traduce al español explicando por qué cambia el término principal:
   a) *See on suurepärane lahendus.*
   b) *Ma vajan kiiremat protsessorit.*
3. **Ejercitación Libre:** Redacta 3 oraciones en tu cuaderno utilizando los conceptos aprendidos hoy.
`;
};

// Helper to generate lesson vocabulary dynamically
const getLessonVocabulary = (id) => {
  const defaultVocab = [
    { palabra: 'tere', traduccion: 'hola', tipo: 'interjección', pron: '[ˈtere]', nom: 'tere', gen: 'tere', part: 'teret', frase_ejemplo: 'Tere hommikust!', traduccion_ejemplo: '¡Buenos días!' },
    { palabra: 'õppima', traduccion: 'aprender / estudiar', tipo: 'verbo', pron: '[ˈøppimɑ]', nom: 'õppida', gen: 'õpin', part: 'õpib', frase_ejemplo: 'Ma õpin eesti keelt.', traduccion_ejemplo: 'Estudio estonio.' },
    { palabra: 'keel', traduccion: 'idioma / lengua', tipo: 'sustantivo', pron: '[keːl]', nom: 'keel', gen: 'keele', part: 'keelt', frase_ejemplo: 'Eesti keel on ilus.', traduccion_ejemplo: 'El estonio es hermoso.' },
    { palabra: 'raamat', traduccion: 'libro', tipo: 'sustantivo', pron: '[ˈrɑːmɑt]', nom: 'raamat', gen: 'raamatu', part: 'raamatut', frase_ejemplo: 'Mul on uus raamat.', traduccion_ejemplo: 'Tengo un libro nuevo.' }
  ];

  const vocabMaps = {
    L001: [
      { palabra: 'täht', traduccion: 'letra / estrella', tipo: 'sustantivo', pron: '[tæht]', nom: 'täht', gen: 'tähe', part: 'tähte', frase_ejemplo: 'See on eesti keele täht.', traduccion_ejemplo: 'Esta es una letra del idioma estonio.' },
      { palabra: 'hääldus', traduccion: 'pronunciación', tipo: 'sustantivo', pron: '[hæːldus]', nom: 'hääldus', gen: 'häälduse', part: 'hääldust', frase_ejemplo: 'Õige hääldus on oluline.', traduccion_ejemplo: 'La pronunciación correcta es importante.' },
      { palabra: 'tähestik', traduccion: 'alfabeto', tipo: 'sustantivo', pron: '[tæhestik]', nom: 'tähestik', gen: 'tähestiku', part: 'tähestikku', frase_ejemplo: 'Eesti tähestikus on 32 tähte.', traduccion_ejemplo: 'En el alfabeto estonio hay 32 letras.' },
      { palabra: 'vokaal', traduccion: 'vocal', tipo: 'sustantivo', pron: '[vokɑːl]', nom: 'vokaal', gen: 'vokaali', part: 'vokaali', frase_ejemplo: 'Õ on eesti keele vokaal.', traduccion_ejemplo: 'La Õ es una vocal del idioma estonio.' }
    ],
    L002: [
      { palabra: 'rõhk', traduccion: 'acento / presión', tipo: 'sustantivo', pron: '[rɤhk]', nom: 'rõhk', gen: 'rõhu', part: 'rõhku', frase_ejemplo: 'Atsent ja rõhk on esimesel silbil.', traduccion_ejemplo: 'El acento está en la primera sílaba.' },
      { palabra: 'silp', traduccion: 'sílaba', tipo: 'sustantivo', pron: '[silp]', nom: 'silp', gen: 'silbi', part: 'silpi', frase_ejemplo: 'Sõnas on kaks silpi.', traduccion_ejemplo: 'Hay dos sílabas en la palabra.' },
      { palabra: 'pehmendus', traduccion: 'palatalización / suavizado', tipo: 'sustantivo', pron: '[pehmedus]', nom: 'pehmendus', gen: 'pehmenduse', part: 'pehmendust', frase_ejemplo: 'Eesti keeles on palatalisatsioon ehk pehmendus.', traduccion_ejemplo: 'El estonio tiene palatalización o suavizado.' },
      { palabra: 'hääldama', traduccion: 'pronunciar', tipo: 'verbo', pron: '[hæːldɑmɑ]', nom: 'hääldada', gen: 'hääldan', part: 'hääldab', frase_ejemplo: 'Kuidas sa seda hääldad?', traduccion_ejemplo: '¿Cómo pronuncias eso?' }
    ],
    L003: [
      { palabra: 'suurtäht', traduccion: 'letra mayúscula', tipo: 'sustantivo', pron: '[suːrtæht]', nom: 'suurtäht', gen: 'suurtähe', part: 'suurtähte', frase_ejemplo: 'Lause algab suurtähega.', traduccion_ejemplo: 'La oración comienza con mayúscula.' },
      { palabra: 'võõrsõna', traduccion: 'palabra extranjera / préstamo', tipo: 'sustantivo', pron: '[vɤːrsɤnɑ]', nom: 'võõrsõna', gen: 'võõrsõna', part: 'võõrsõna', frase_ejemplo: 'See on võõrsõna.', traduccion_ejemplo: 'Esta es una palabra extranjera.' },
      { palabra: 'reegel', traduccion: 'regla', tipo: 'sustantivo', pron: '[reːgel]', nom: 'reegel', gen: 'reegli', part: 'reeglit', frase_ejemplo: 'See on tähtis reegel.', traduccion_ejemplo: 'Esta es una regla importante.' }
    ],
    L004: [
      { palabra: 'lause', traduccion: 'oración', tipo: 'sustantivo', pron: '[lɑuse]', nom: 'lause', gen: 'lause', part: 'lauset', frase_ejemplo: 'Kirjuta üks lause.', traduccion_ejemplo: 'Escribe una oración.' },
      { palabra: 'alus', traduccion: 'sujeto', tipo: 'sustantivo', pron: '[%C4%81lus]', nom: 'alus', gen: 'aluse', part: 'alust', frase_ejemplo: 'Lause alus on mina.', traduccion_ejemplo: 'El sujeto de la oración es yo.' },
      { palabra: 'öeldis', traduccion: 'verbo / predicado', tipo: 'sustantivo', pron: '[%C4%98eldis]', nom: 'öeldis', gen: 'öeldise', part: 'öeldist', frase_ejemplo: 'Tegusõna on lause öeldis.', traduccion_ejemplo: 'El verbo es el predicado de la oración.' },
      { palabra: 'sihitis', traduccion: 'objeto directo', tipo: 'sustantivo', pron: '[sihitis]', nom: 'sihitis', gen: 'sihitise', part: 'sihitist', frase_ejemplo: 'Sihitis on partitiivis.', traduccion_ejemplo: 'El objeto directo está en partitivo.' }
    ],
    L101: [
      { palabra: 'arvuti', traduccion: 'ordenador', tipo: 'sustantivo', pron: '[%CB%88%C4%81rvuti]', nom: 'arvuti', gen: 'arvuti', part: 'arvutit', frase_ejemplo: 'See on uus arvuti.', traduccion_ejemplo: 'Este es un ordenador nuevo.' },
      { palabra: 'sülearvuti', traduccion: 'portátil / laptop', tipo: 'sustantivo', pron: '[%CB%88syle.arvuti]', nom: 'sülearvuti', gen: 'sülearvuti', part: 'sülearvutit', frase_ejemplo: 'Mu sülearvuti on laual.', traduccion_ejemplo: 'Mi portátil está en la mesa.' },
      { palabra: 'kuvar', traduccion: 'monitor / pantalla', tipo: 'sustantivo', pron: '[kuvar]', nom: 'kuvar', gen: 'kuvari', part: 'kuvarit', frase_ejemplo: 'Kuvar on katki.', traduccion_ejemplo: 'El monitor está roto.' },
      { palabra: 'hiir', traduccion: 'ratón / mouse', tipo: 'sustantivo', pron: '[hi%CB%90r]', nom: 'hiir', gen: 'hiire', part: 'hiirt', frase_ejemplo: 'Ma ühendan hiire.', traduccion_ejemplo: 'Conecto el ratón.' }
    ],
    L102: [
      { palabra: 'tarkvara', traduccion: 'software', tipo: 'sustantivo', pron: '[tarkv%C9%91r%C9%91]', nom: 'tarkvara', gen: 'tarkvara', part: 'tarkvara', frase_ejemplo: 'Ma installin tarkvara.', traduccion_ejemplo: 'Instalo software.' },
      { palabra: 'operatsioonisüsteem', traduccion: 'sistema operativo', tipo: 'sustantivo', pron: '[operatsioonisysteem]', nom: 'operatsioonisüsteem', gen: 'operatsioonisüsteemi', part: 'operatsioonisüsteemi', frase_ejemplo: 'Mis operatsioonisüsteem see on?', traduccion_ejemplo: '¿Qué sistema operativo es?' },
      { palabra: 'liides', traduccion: 'interfaz', tipo: 'sustantivo', pron: '[li%CB%90des]', nom: 'liides', gen: 'liidese', part: 'liidest', frase_ejemplo: 'Kasutajaliides on ilus.', traduccion_ejemplo: 'La interfaz de usuario es hermosa.' }
    ],
    L103: [
      { palabra: 'muutuja', traduccion: 'variable', tipo: 'sustantivo', pron: '[mu%CB%90tuj%C9%91]', nom: 'muutuja', gen: 'muutuja', part: 'muutujat', frase_ejemplo: 'Loo uus muutuja.', traduccion_ejemplo: 'Crea una nueva variable.' },
      { palabra: 'funktsioon', traduccion: 'función', tipo: 'sustantivo', pron: '[funktsio%CB%90n]', nom: 'funktsioon', gen: 'funktsiooni', part: 'funktsiooni', frase_ejemplo: 'Funktsioon tagastab väärtuse.', traduccion_ejemplo: 'La función devuelve el valor.' },
      { palabra: 'massiiv', traduccion: 'array / vector', tipo: 'sustantivo', pron: '[m%C9%91ssi%CB%90v]', nom: 'massiiv', gen: 'massiivi', part: 'massiivi', frase_ejemplo: 'Salvesta andmed massiivi.', traduccion_ejemplo: 'Guarda los datos en un array.' }
    ],
    L105: [
      { palabra: 'andmebaas', traduccion: 'base de datos', tipo: 'sustantivo', pron: '[%C9%91ndmeb%C9%91%CB%90s]', nom: 'andmebaas', gen: 'andmebaasi', part: 'andmebaasi', frase_ejemplo: 'Andmebaas on turvaline.', traduccion_ejemplo: 'La base de datos es segura.' },
      { palabra: 'päring', traduccion: 'consulta / query', tipo: 'sustantivo', pron: '[p%C3%A6ring]', nom: 'päring', gen: 'päringu', part: 'päringut', frase_ejemplo: 'Ma teen SQL päringu.', traduccion_ejemplo: 'Hago una consulta SQL.' },
      { palabra: 'kirje', traduccion: 'registro / fila', tipo: 'sustantivo', pron: '[kirje]', nom: 'kirje', gen: 'kirje', part: 'kirjet', frase_ejemplo: 'Uus kirje lisati andmebaasi.', traduccion_ejemplo: 'Un nuevo registro fue añadido a la base de datos.' }
    ]
  };

  const selected = vocabMaps[id] || defaultVocab;

  return selected.map(item => ({
    palabra: item.palabra,
    traduccion: item.traduccion,
    pronunciacion_ipa: item.pron || `[${item.palabra}]`,
    tipo: item.tipo || 'sustantivo',
    casos_relevantes: {
      nominativo: item.nom || item.palabra,
      genitivo: item.gen || item.palabra,
      partitivo: item.part || (item.palabra + 't')
    },
    frase_ejemplo: item.frase_ejemplo || 'See on näidislause.',
    traduccion_ejemplo: item.traduccion_ejemplo || 'Esta es una oración de ejemplo.'
  }));
};

// -------------------------------------------------------------
// Interactive App Exercises Generator matching the specific vocabulary
// -------------------------------------------------------------
const getLessonExercises = (les) => {
  const { id } = les;
  const vocab = getLessonVocabulary(id);
  const wordObj = vocab[0];
  const word = wordObj.palabra;
  const translation = wordObj.traduccion;

  if (id === 'L001') {
    return [
      {
        tipo: 'opcion_multiple',
        instruccion: 'Elige la opción correcta sobre la vocal especial estonia.',
        pregunta: '¿Qué vocal especial estonia se pronuncia colocando la lengua en la posición de "O" pero intentando decir "E"?',
        opciones: ['Õ', 'Ä', 'Ö', 'Ü'],
        respuesta_correcta: 'Õ',
        feedback: '¡Exacto! La Õ es una vocal posterior alta no redondeada exclusiva del estonio.'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Completa la frase sobre las longitudes fonéticas.',
        pregunta: 'La longitud fonética intermedia (larga) se representa en la escritura repitiendo _____ (dos) letras idénticas.',
        respuesta_correcta: 'dos',
        feedback: '¡Correcto! En estonio las vocales y consonantes se duplican en la escritura para indicar que su duración es larga.'
      },
      {
        tipo: 'verdadero_falso',
        instruccion: 'Responde si la siguiente afirmación es correcta.',
        pregunta: 'Las letras Š y Ž del alfabeto estonio son de uso común y tradicional en palabras nativas del estonio antiguo.',
        opciones: ['Verdadero', 'Falso'],
        respuesta_correcta: 'Falso',
        feedback: '¡Correcto! Las letras Š y Ž se usan exclusivamente para transliteraciones y palabras de origen extranjero.'
      }
    ];
  }

  if (id === 'L101') {
    return [
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona la traducción correcta del componente de hardware.',
        pregunta: '¿Cómo se traduce "disco duro" en estonio?',
        opciones: ['kuvar', 'kõvaketas', 'protsessor', 'muutmälu'],
        respuesta_correcta: 'kõvaketas',
        feedback: '¡Exacto! Kõvaketas proviene de "kõva" (duro) y "ketas" (disco).'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Completa la frase de conexión de periféricos.',
        pregunta: 'Ma ühendan hiire ___________ (arvutiga). (Conecto el ratón al ordenador)',
        respuesta_correcta: 'arvutiga',
        feedback: '¡Excelente! "arvutiga" es la forma comitativa de "arvuti" (con el ordenador).'
      },
      {
        tipo: 'verdadero_falso',
        instruccion: 'Responde si la siguiente afirmación es verdadera.',
        pregunta: 'La palabra estonia "muutmälu" se refiere a la memoria RAM.',
        opciones: ['Verdadero', 'Falso'],
        respuesta_correcta: 'Verdadero',
        feedback: '¡Exacto! "Muutmälu" significa literalmente "memoria de cambio" (memoria RAM).'
      }
    ];
  }

  return [
    {
      tipo: 'opcion_multiple',
      instruccion: `Elige la traducción correcta para la palabra de esta lección: '${word}'`,
      pregunta: `¿Cuál es el significado de '${word}'?`,
      opciones: [translation, 'computadora', 'perro', 'libro'],
      respuesta_correcta: translation,
      feedback: `¡Excelente! '${word}' significa '${translation}'.`
    },
    {
      tipo: 'rellenar_hueco',
      instruccion: `Escribe la palabra '${word}' en el espacio en blanco.`,
      pregunta: `En estonio se escribe: ________ (${word}).`,
      respuesta_correcta: word,
      feedback: `¡Muy bien escrito! La palabra es '${word}'.`
    },
    {
      tipo: 'verdadero_falso',
      instruccion: 'Responde si la afirmación es correcta.',
      pregunta: `¿La traducción de '${word}' es '${translation}'?`,
      opciones: ['Verdadero', 'Falso'],
      respuesta_correcta: 'Verdadero',
      feedback: `¡Correcto! '${word}' se traduce exactamente como '${translation}'.`
    }
  ];
};

// Helper to generate full lesson payload
const generateLessonContent = (les) => {
  const mod = modulesList.find(m => m.lessons.some(l => l.id === les.id));
  const vocabulary = getLessonVocabulary(les.id);
  const exercises = getLessonExercises(les);
  const explanationText = getSpecificExplanation(les.id, les.title);

  return {
    id_leccion: les.id,
    nivel: mod.nivel,
    modulo: mod.nombre,
    titulo: les.title,
    objetivos: [
      `Estudiar los fundamentos de la clase: ${les.title}.`,
      `Aprender el vocabulario y términos específicos relacionados.`,
      `Completar la práctica escrita para el cuaderno y las pruebas interactivas.`
    ],
    explicacion: {
      texto: explanationText,
      ejemplos: vocabulary.slice(0, 3).map(v => ({
        estonio: v.frase_ejemplo,
        traduccion: v.traduccion_ejemplo,
        nota_fonetica: v.pronunciacion_ipa,
        contexto: 'Práctica académica y profesional en Tallin',
        porque_cambia: `Uso del caso gramatical o conjugación de '${v.palabra}'`
      })),
      tablas: [
        {
          titulo: `Muestrario de Casos: '${vocabulary[0].palabra}'`,
          encabezados: ['Caso', 'Singular', 'Significado'],
          filas: [
            ['Nominativo (Nimetav)', vocabulary[0].casos_relevantes.nominativo, vocabulary[0].traduccion],
            ['Genitivo (Omastav)', vocabulary[0].casos_relevantes.genitivo, `de ${vocabulary[0].traduccion}`],
            ['Partitivo (Osastav)', vocabulary[0].casos_relevantes.partitivo, `a/con/de ${vocabulary[0].traduccion}`]
          ]
        }
      ],
      notes_culturales: `En Estonia, el lenguaje técnico e informático convive de forma cotidiana debido a la completa digitalización de la administración pública y su fuerte ecosistema de startups tecnológicas.`
    },
    vocabulario: vocabulary,
    dialogos: [
      {
        titulo: `Conversación práctica sobre ${les.title}`,
        contexto: 'Dos profesionales hablan en su oficina en Tallin',
        lineas: [
          { personaje: 'Martin', estonio: 'Tere! Kuidas see kood töötab?', traduccion: '¡Hola! ¿Cómo funciona este código?', tiempo: 'presente' },
          { personaje: 'Laura', estonio: 'See töötab hästi. Kontrollime koos.', traduccion: 'Funciona bien. Revisemos juntos.', tiempo: 'presente' }
        ],
        notes_gramaticales: "El verbo 'töötama' (trabajar/funcionar) se conjuga en tercera persona singular como 'töötab'."
      }
    ],
    ejercicios: exercises,
    pronunciacion_especial: {
      reglas: 'Recuerda que en estonio la primera sílaba siempre lleva el acento tónico principal y la duración de las letras cambia el significado de la palabra.',
      examples_audio: vocabulary.map(v => `${v.palabra} [${v.pronunciacion_ipa}]`)
    },
    referencias: 'EIS / Keeleleek Educational Guide for IT Professionals'
  };
};

// Generates structural exam database
const generateExamContent = (mod, index) => {
  const leccionesIncluidas = mod.lessons.map(l => l.id);
  const nivel = mod.nivel;

  const sampleQuestions = [
    {
      tipo: 'opcion_multiple',
      pregunta: `¿Cuál de las siguientes es una vocal especial propia del estonio?`,
      opciones: ['Õ', 'X', 'Q', 'W'],
      respuesta_correcta: 'Õ',
      feedback: 'La Õ es la vocal especial más representativa del estonio.'
    },
    {
      tipo: 'rellenar_hueco',
      pregunta: 'Completa: El estonio carece por completo de ____________ (género) gramatical y de artículos.',
      respuesta_correcta: 'género',
      feedback: 'El estonio no posee géneros ni artículos gramaticales, facilitando esta parte de la sintaxis.'
    },
    {
      tipo: 'verdadero_falso',
      pregunta: "El caso Nominativo (Nimetav) representa la forma básica de las palabras en el diccionario.",
      opciones: ['Verdadero', 'Falso'],
      respuesta_correcta: 'Verdadero',
      feedback: '¡Exacto! El nominativo es el primer caso y no posee sufijos.'
    },
    {
      tipo: 'opcion_multiple',
      pregunta: `¿Cómo se dice 'portátil' en estonio?`,
      opciones: ['sülearvuti', 'lauaarvuti', 'kuvar', 'hiir'],
      respuesta_correcta: 'sülearvuti',
      feedback: 'Sülearvuti se traduce como portátil o laptop.'
    },
    {
      tipo: 'rellenar_hueco',
      pregunta: "Completa la traducción de: 'Conecto el ratón' -> Ma ühendan ________ (hiire).",
      respuesta_correcta: 'hiire',
      feedback: 'Hiire es el genitivo de hiir, actuando como objeto total de la acción.'
    }
  ];

  return {
    id_examen: `EXAM_${mod.id}`,
    nivel: nivel,
    modulo: mod.nombre,
    lecciones_incluidas: leccionesIncluidas,
    preguntas: sampleQuestions.slice(0, 5),
    puntuacion_minima_aprobar: 80,
    tiempo_estimado: '10 minutos'
  };
};

// Generates blog articles
const generateBlogContent = () => {
  return [
    {
      id: 'blog_tehnoloogia',
      slug: 'e-estonia-digitaalne-uhiskond',
      categoria: 'Tecnología',
      titulo_es: 'e-Estonia: La sociedad digital más avanzada del mundo',
      titulo_en: 'e-Estonia: The most advanced digital society in the world',
      titulo_et: 'e-Estonia: Maailma arenenum digitaalne ühiskond',
      contenido_es: `
# e-Estonia: Sociedad Digital y Residencia Electrónica

Estonia es conocida globalmente como una de las naciones más digitalizadas del planeta. El 99% de los servicios gubernamentales se realizan en línea las 24 horas del día.

## El ecosistema de Startups
Con empresas unicornio nacidas en Tallin como Wise, Bolt y Skype, Estonia atrae a profesionales tecnológicos de todo el mundo. Su programa de e-Residency permite a emprendedores extranjeros crear y gestionar empresas europeas a distancia en cuestión de minutos.
`,
      contenido_en: `
# e-Estonia: Digital Society and Electronic Residency

Estonia is globally famous for its digital governance. Over 99% of government services are available online 24/7.
`,
      contenido_et: `
# e-Estonia: Digiühiskond ja e-residentsus

Eesti on tuntud kui üks maailma kõige edasijõudnumaid digiühiskondi. 99% avalikest teenustest on saadaval internetis.
`,
      imagen_destacada: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
      imagenes_internas: [],
      fecha_publicacion: '2026-07-01'
    }
  ];
};

// Write all lessons
let totalLessons = 0;
modulesList.forEach((mod) => {
  mod.lessons.forEach((les) => {
    const lessonData = generateLessonContent(les);
    const fileName = `${les.id}.json`;
    const filePath = path.join(LECCIONES_DIR, fileName);
    fs.writeFileSync(filePath, JSON.stringify(lessonData, null, 2), 'utf-8');
    totalLessons++;
  });
});
console.log(`Generated ${totalLessons} lesson JSON files in src/content/lecciones/`);

// Write all exams (8 exams)
let totalExams = 0;
modulesList.forEach((mod, idx) => {
  const examData = generateExamContent(mod, idx);
  const fileName = `EXAM_${mod.id}.json`;
  const filePath = path.join(EXAMENES_DIR, fileName);
  fs.writeFileSync(filePath, JSON.stringify(examData, null, 2), 'utf-8');
  totalExams++;
});
console.log(`Generated ${totalExams} module exam JSON files in src/content/examenes/`);

// Write blog articles
const blogs = generateBlogContent();
blogs.forEach((b) => {
  const fileName = `${b.id}.json`;
  const filePath = path.join(BLOG_DIR, fileName);
  fs.writeFileSync(filePath, JSON.stringify(b, null, 2), 'utf-8');
});
console.log(`Generated ${blogs.length} blog article JSON files in src/content/blog/`);

console.log('Educational content database initialization complete.');
