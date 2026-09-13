import fs from 'fs';
import path from 'path';

const examDir = 'src/content/examenes';

const exams = [
  {
    file: 'EXAM_MOD_0.json',
    id_examen: 'EXAM_MOD_0',
    nivel: 'INTRO',
    modulo: 'Fundamentos Esenciales',
    puntuacion_minima_aprobar: 80,
    tiempo_estimado: '10 minutos',
    lecciones_incluidas: ['L001', 'L002', 'L003'],
    preguntas: [
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona la vocal especial propia del alfabeto estonio:',
        pregunta: 'Cuál de estas letras es exclusiva del alfabeto estonio y no existe en español?',
        opciones: ['Õ', 'X', 'Q', 'W'],
        respuesta_correcta: 'Õ',
        feedback: 'La Õ es una vocal media central no redondeada, característica del estonio.'
      },
      {
        tipo: 'verdadero_falso',
        instruccion: 'Indica si la afirmación sobre el estonio es verdadera o falsa:',
        pregunta: 'El estonio carece de género gramatical y de artículos definidos o indefinidos.',
        opciones: ['Verdadero', 'Falso'],
        respuesta_correcta: 'Verdadero',
        feedback: 'Correcto. El estonio no tiene géneros ni artículos.'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Elige la transcripción fonética correcta de la palabra:',
        pregunta: 'Como se pronuncia la palabra tere (hola) en estonio?',
        opciones: ['[tɛrɛ]', '[teɾe]', '[tiːrɛ]', '[teɹe]'],
        respuesta_correcta: '[tɛrɛ]',
        feedback: 'En estonio la E siempre suena como vocal media anterior [ɛ], similar a la E española.'
      },
      {
        tipo: 'verdadero_falso',
        instruccion: 'Indica si la afirmación sobre el acento es verdadera o falsa:',
        pregunta: 'En estonio, el acento cae siempre en la primera sílaba de la palabra.',
        opciones: ['Verdadero', 'Falso'],
        respuesta_correcta: 'Verdadero',
        feedback: 'El estonio tiene acento fijo en la primera sílaba, como el finlandés.'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Escribe la palabra que falta en estonio:',
        pregunta: 'La forma de saludar más común en estonio es: ________ (hola/buen día)',
        respuesta_correcta: 'tere',
        feedback: 'Tere es el saludo estándar en estonio, equivalente a hola.'
      }
    ]
  },
  {
    file: 'EXAM_MOD_1.json',
    id_examen: 'EXAM_MOD_1',
    nivel: 'A1',
    modulo: 'La Estructura de la Oración',
    puntuacion_minima_aprobar: 80,
    tiempo_estimado: '10 minutos',
    lecciones_incluidas: ['L004', 'L005', 'L006', 'L007', 'L008', 'L009', 'L010'],
    preguntas: [
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona el orden correcto de palabras en una oración en estonio:',
        pregunta: 'Cuál es el orden básico de una oración afirmativa en estonio?',
        opciones: ['Sujeto-Verbo-Objeto (SVO)', 'Verbo-Sujeto-Objeto (VSO)', 'Objeto-Sujeto-Verbo (OSV)', 'No tiene orden fijo'],
        respuesta_correcta: 'Sujeto-Verbo-Objeto (SVO)',
        feedback: 'El orden básico en estonio es SVO, igual que en español, aunque es flexible.'
      },
      {
        tipo: 'verdadero_falso',
        instruccion: 'Es verdadera o falsa esta afirmación sobre el verbo olema?',
        pregunta: 'El verbo olema (ser/estar) se puede omitir en el presente en estonio coloquial.',
        opciones: ['Verdadero', 'Falso'],
        respuesta_correcta: 'Verdadero',
        feedback: 'En estonio coloquial, on (es/está) puede omitirse en frases nominales.'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Elige la conjugación correcta del verbo olema para primera persona:',
        pregunta: 'Como se dice Yo soy programador en estonio?',
        opciones: ['Ma olen programmeerija', 'Ma oleme programmeerija', 'Sina oled programmeerija', 'Tema on programmeerija'],
        respuesta_correcta: 'Ma olen programmeerija',
        feedback: 'Ma olen = Yo soy. Ma = yo, olen = 1a persona singular de olema.'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Completa con el pronombre personal correcto en estonio:',
        pregunta: '________ oled arendaja. (Tú eres desarrollador)',
        respuesta_correcta: 'sina',
        feedback: 'Sina (o sa en forma corta) es el pronombre de segunda persona singular en estonio.'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona como se forma una pregunta de si/no en estonio:',
        pregunta: 'Como se transforma Sa oled arendaja en una pregunta de si/no?',
        opciones: ['Kas sa oled arendaja?', 'Sa oled arendaja?', 'Oled sa arendaja?', 'Mis sa oled?'],
        respuesta_correcta: 'Kas sa oled arendaja?',
        feedback: 'Kas es la partícula interrogativa para preguntas de si/no.'
      }
    ]
  },
  {
    file: 'EXAM_MOD_2.json',
    id_examen: 'EXAM_MOD_2',
    nivel: 'A2',
    modulo: 'El Sistema de Casos',
    puntuacion_minima_aprobar: 80,
    tiempo_estimado: '15 minutos',
    lecciones_incluidas: ['L011','L012','L013','L014','L015','L016','L017','L018','L019','L020','L021','L022','L023','L024','L025','L026','L027','L028','L029','L030','L031','L032'],
    preguntas: [
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona el caso correcto para el objeto de la frase:',
        pregunta: 'Cual de las siguientes formas es el Partitivo singular de arvuti (ordenador)?',
        opciones: ['arvuti', 'arvutiga', 'arvutit', 'arvutis'],
        respuesta_correcta: 'arvutit',
        feedback: 'El Partitivo singular de arvuti es arvutit. Añade el sufijo -t al genitivo.'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Escribe el caso Nominativo para completar la frase:',
        pregunta: 'Mis on ________ (arvuti - ordenador, Nominativo)? Que es el ordenador?',
        respuesta_correcta: 'arvuti',
        feedback: 'El Nominativo es la forma base del diccionario, sin sufijo.'
      },
      {
        tipo: 'verdadero_falso',
        instruccion: 'Es correcta esta afirmación sobre la gradación consonántica?',
        pregunta: 'En la gradación consonántica, kott (bolsa) pasa a koti en Genitivo por el debilitamiento tt → t.',
        opciones: ['Verdadero', 'Falso'],
        respuesta_correcta: 'Verdadero',
        feedback: 'La gradación directa debilita la consonante doble: kott (Nom.) → koti (Gen.).'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Elige el caso locativo correcto para indicar posición DENTRO de un lugar:',
        pregunta: 'Trabajo en la oficina. Que caso usa kontor (oficina)?',
        opciones: ['Inesivo: kontoris', 'Elativo: kontorist', 'Ilativo: kontorisse', 'Genitivo: kontori'],
        respuesta_correcta: 'Inesivo: kontoris',
        feedback: 'El Inesivo (-s) indica posición dentro de un lugar: kontoris = en la oficina.'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Escribe la forma correcta del caso Genitivo plural:',
        pregunta: 'Cual es el Genitivo plural de maja (casa)? Ej: ________ uksed = las puertas de las casas',
        respuesta_correcta: 'majade',
        feedback: 'El Genitivo plural de maja es majade (Gen. sg: maja → Gen. pl: majade).'
      }
    ]
  },
  {
    file: 'EXAM_MOD_3.json',
    id_examen: 'EXAM_MOD_3',
    nivel: 'B1',
    modulo: 'Sistema Verbal',
    puntuacion_minima_aprobar: 80,
    tiempo_estimado: '15 minutos',
    lecciones_incluidas: ['L033','L034','L035','L036','L037','L038','L039','L040','L041','L042','L043','L044','L045','L046'],
    preguntas: [
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona la conjugación correcta en presente:',
        pregunta: 'Como se conjuga el verbo tegema (hacer) en primera persona singular del presente?',
        opciones: ['teen', 'teeb', 'teeme', 'teed'],
        respuesta_correcta: 'teen',
        feedback: 'Teen = yo hago. La 1a persona singular de tegema es irregular: teen.'
      },
      {
        tipo: 'verdadero_falso',
        instruccion: 'Es verdadera esta afirmación sobre el lihtminevik (pasado simple)?',
        pregunta: 'El pasado simple en estonio se forma añadiendo el sufijo -si- al radical del verbo.',
        opciones: ['Verdadero', 'Falso'],
        respuesta_correcta: 'Verdadero',
        feedback: 'Correcto. Ej: kirjuta + si + n = kirjutasin (yo escribí).'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Elige la frase en taisminevik (pasado compuesto) correcta:',
        pregunta: 'Cual de estas frases usa el taisminevik correctamente?',
        opciones: ['Ma olen kirjutanud', 'Ma kirjutasin', 'Ma kirjutan', 'Ma kirjutan homme'],
        respuesta_correcta: 'Ma olen kirjutanud',
        feedback: 'El taisminevik usa olema + participio en -nud: olen kirjutanud = he escrito.'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Escribe la partícula negativa correcta del verbo:',
        pregunta: 'La negación de Ma toottan (Yo trabajo) es: Ma ________ toota.',
        respuesta_correcta: 'ei',
        feedback: 'Ei es la partícula negativa en estonio. El verbo toma su forma negativa sin la terminación -n.'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona la forma imperativa singular correcta:',
        pregunta: 'Cual es la forma imperativa para tu del verbo kirjutama (escribir)?',
        opciones: ['kirjuta', 'kirjutage', 'kirjutame', 'kirjutasin'],
        respuesta_correcta: 'kirjuta',
        feedback: 'El imperativo singular de kirjutama es kirjuta. Para plural/formal: kirjutage.'
      }
    ]
  },
  {
    file: 'EXAM_MOD_4.json',
    id_examen: 'EXAM_MOD_4',
    nivel: 'B1',
    modulo: 'Adjetivos, Adverbios y Pronombres',
    puntuacion_minima_aprobar: 80,
    tiempo_estimado: '15 minutos',
    lecciones_incluidas: ['L047','L048','L049','L050','L051','L052','L053','L054','L055','L056','L057','L058'],
    preguntas: [
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona el demostrativo en caso Inesivo:',
        pregunta: 'En este ordenador. Que forma toma see (este) en caso Inesivo?',
        opciones: ['selles', 'selle', 'seda', 'sellest'],
        respuesta_correcta: 'selles',
        feedback: 'Selles es el Inesivo de see. Ej: selles arvutis = en este ordenador.'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Escribe el comparativo del adjetivo:',
        pregunta: 'El comparativo de kiire (rápido) es: ________ (más rápido)',
        respuesta_correcta: 'kiirem',
        feedback: 'El comparativo en estonio añade el sufijo -m al adjetivo: kiire → kiirem.'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Elige el adverbio de modo correcto:',
        pregunta: 'Como se dice bien (adverbio de modo) en estonio?',
        opciones: ['hästi', 'hea', 'parim', 'parem'],
        respuesta_correcta: 'hästi',
        feedback: 'Hästi es el adverbio de modo (bien). Hea es el adjetivo (bueno).'
      },
      {
        tipo: 'verdadero_falso',
        instruccion: 'Es correcta esta afirmación sobre el superlativo en estonio?',
        pregunta: 'El superlativo en estonio se forma con koige + comparativo. Ej: koige kiirem = el más rápido.',
        opciones: ['Verdadero', 'Falso'],
        respuesta_correcta: 'Verdadero',
        feedback: 'Exacto. Koige equivale a el más del superlativo español.'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona el pronombre posesivo de primera persona singular:',
        pregunta: 'Como se dice mi ordenador en estonio?',
        opciones: ['minu arvuti', 'sinu arvuti', 'tema arvuti', 'meie arvuti'],
        respuesta_correcta: 'minu arvuti',
        feedback: 'Minu es el pronombre posesivo de 1a persona singular (mi/mío).'
      }
    ]
  },
  {
    file: 'EXAM_MOD_5.json',
    id_examen: 'EXAM_MOD_5',
    nivel: 'B2',
    modulo: 'Modos Verbales y Voz Pasiva',
    puntuacion_minima_aprobar: 80,
    tiempo_estimado: '15 minutos',
    lecciones_incluidas: ['L059','L060','L061','L062','L063','L064','L065','L066','L067','L068','L069','L070'],
    preguntas: [
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona la forma correcta de la voz pasiva presente:',
        pregunta: 'Cual es la voz pasiva presente (umbisikuline) de kirjutama (escribir)?',
        opciones: ['kirjutatakse', 'kirjutataks', 'kirjutati', 'kirjutatav'],
        respuesta_correcta: 'kirjutatakse',
        feedback: 'La pasiva presente termina en -takse/-dakse: kirjutatakse = se escribe.'
      },
      {
        tipo: 'verdadero_falso',
        instruccion: 'Es correcta esta afirmación sobre el modo condicional?',
        pregunta: 'El modo condicional en estonio usa el sufijo -ksin para la 1a persona singular. Ej: kirjutaksin = yo escribiría.',
        opciones: ['Verdadero', 'Falso'],
        respuesta_correcta: 'Verdadero',
        feedback: 'Correcto. kirjuta + ksin = kirjutaksin (yo escribiría).'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Escribe el sufijo del participio pasivo pasado:',
        pregunta: 'El participio pasivo pasado de testima (testear) es: testi + ________ = testitud',
        respuesta_correcta: 'tud',
        feedback: 'El sufijo del participio pasivo pasado es -tud o -dud: testitud = testeado.'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Elige la forma del modo citativo (kvotatiiv):',
        pregunta: 'Dicen que el trabaja. Que forma citativa usa el verbo tootama?',
        opciones: ['töötavat', 'töötaks', 'töötagu', 'töötanud'],
        respuesta_correcta: 'töötavat',
        feedback: 'El kvotatiiv añade -vat al verbo: töötavat = que (supuestamente) trabaja.'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona el participio activo presente (-v) correcto:',
        pregunta: 'El participio activo presente de arendama (desarrollar) es:',
        opciones: ['arendav', 'arendanud', 'arendatav', 'arendaks'],
        respuesta_correcta: 'arendav',
        feedback: 'Arendav = que desarrolla. Ej: arendav tarkvara = software en desarrollo.'
      }
    ]
  },
  {
    file: 'EXAM_MOD_6.json',
    id_examen: 'EXAM_MOD_6',
    nivel: 'C1',
    modulo: 'Gramática Avanzada y Vocabulario',
    puntuacion_minima_aprobar: 80,
    tiempo_estimado: '15 minutos',
    lecciones_incluidas: ['L071','L072','L073','L074','L075','L076','L077','L078','L079','L080','L081','L082'],
    preguntas: [
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona la conjunción adversativa correcta:',
        pregunta: 'Trabajo mucho, PERO no estoy cansado. Que conjunción adversativa se usa en estonio?',
        opciones: ['aga', 'ja', 'sest', 'et'],
        respuesta_correcta: 'aga',
        feedback: 'Aga es la conjunción adversativa (pero). Ja = y, sest = porque, et = que.'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Escribe el sufijo para crear sustantivos verbales:',
        pregunta: 'El sustantivo de arendama (desarrollar) se forma con: arendam + ________',
        respuesta_correcta: 'mine',
        feedback: 'El sufijo -mine crea sustantivos verbales: arendamine = el acto de desarrollar.'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Elige la posposición correcta con Genitivo:',
        pregunta: 'Detras del servidor. Como se dice con la posposicion correcta?',
        opciones: ['serveri taga', 'serveris', 'serverile', 'serverist'],
        respuesta_correcta: 'serveri taga',
        feedback: 'Taga (detrás de) es una posposición que requiere el Genitivo: serveri + taga.'
      },
      {
        tipo: 'verdadero_falso',
        instruccion: 'Es correcta esta afirmación sobre las oraciones relativas en estonio?',
        pregunta: 'En estonio, las oraciones relativas usan kes para personas y mis para cosas.',
        opciones: ['Verdadero', 'Falso'],
        respuesta_correcta: 'Verdadero',
        feedback: 'Correcto. Ej: programmeerija, kes tootab = el programador que trabaja.'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Escribe el prefijo verbal que indica acción completada hacia afuera:',
        pregunta: 'El prefijo ________ + lülitama = apagar completamente (välja lülitama)',
        respuesta_correcta: 'välja',
        feedback: 'Välja (hacia fuera) cambia el significado del verbo: välja lülitama = apagar.'
      }
    ]
  },
  {
    file: 'EXAM_MOD_7.json',
    id_examen: 'EXAM_MOD_7',
    nivel: 'C1',
    modulo: 'Especialización IT y Certificación C1',
    puntuacion_minima_aprobar: 80,
    tiempo_estimado: '20 minutos',
    lecciones_incluidas: ['L083','L084','L085','L086','L087','L088','L089','L090','L091','L092','L093','L094','L095','L096','L097','L098','L099','L100','L101','L102','L103','L104','L105','L106','L107','L108','L109','L110'],
    preguntas: [
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona el término técnico correcto en estonio:',
        pregunta: 'Como se dice balanceador de carga en estonio?',
        opciones: ['koormusjaotur', 'virtuaalmasin', 'salvestusruum', 'tulemüür'],
        respuesta_correcta: 'koormusjaotur',
        feedback: 'Koormusjaotur = balanceador de carga (koormus = carga, jaotur = distribuidor).'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Escribe el término estonio para la profesión:',
        pregunta: 'Desarrollador de software en estonio es: tarkvara ________',
        respuesta_correcta: 'arendaja',
        feedback: 'Arendaja = desarrollador. Tarkvara arendaja = desarrollador de software.'
      },
      {
        tipo: 'opcion_multiple',
        instruccion: 'Selecciona la voz pasiva impersonal correcta:',
        pregunta: 'El código se prueba automáticamente. Cual es la forma pasiva de testima?',
        opciones: ['kood testitakse automaatselt', 'kood testib automaatselt', 'koodi testida', 'kood testitud'],
        respuesta_correcta: 'kood testitakse automaatselt',
        feedback: 'Testitakse es la pasiva impersonal de testima. kood testitakse = el código se prueba.'
      },
      {
        tipo: 'verdadero_falso',
        instruccion: 'Es correcta esta afirmación sobre el vocabulario técnico estonio?',
        pregunta: 'En estonio tecnológico, küberturvalisus significa ciberseguridad y andmebaas significa base de datos.',
        opciones: ['Verdadero', 'Falso'],
        respuesta_correcta: 'Verdadero',
        feedback: 'Correcto. andme (dato) + baas (base) = andmebaas = base de datos.'
      },
      {
        tipo: 'rellenar_hueco',
        instruccion: 'Completa el término de infraestructura en estonio:',
        pregunta: 'Máquina virtual en estonio es: virtuaal + ________ (máquina)',
        respuesta_correcta: 'masin',
        feedback: 'Virtuaalmasin = máquina virtual. Masin = máquina en estonio.'
      }
    ]
  }
];

for (const exam of exams) {
  const filePath = path.join(examDir, exam.file);
  fs.writeFileSync(filePath, JSON.stringify(exam, null, 2), 'utf-8');
  console.log(`Updated: ${exam.file} (${exam.preguntas.length} preguntas)`);
}

console.log('\nDone! All exam files updated successfully.');
