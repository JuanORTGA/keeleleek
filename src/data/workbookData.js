// Cuadernos de Práctica Gramatical (Grammar Workbooks / Töövihik) Canónicos para Keeleleek
// Estructura para ejercicios interactivos, validación en tiempo real y modo imprimible

export const WORKBOOKS_CATALOG = [
  {
    id: 'f1000000-0000-0000-0000-000000000001',
    slug: 'casos-locales-interiores-a1',
    titulo: 'Cuaderno: Casos Locales Interiores',
    subtitulo: 'Inesivo (-s), Elativo (-st) e Ilativo (-sse / corta)',
    nivel: 'A1',
    categoria: 'casos',
    tiempo_estimado: 25,
    descripcion: 'Estudio morfológico integral de los 3 casos locales interiores estonios: Inesiiv (-s, ¿Dónde?), Elatiiv (-st, ¿De dónde?) e Illatiiv (-sse / forma corta, ¿Adónde?). Aprende las fórmulas sobre la raíz genitiva, las reglas de concordancia obligatoria en adjetivos y el régimen preposicional con verbos de movimiento y conversación.',
    icono: 'MapPin',
    color: '#0072CE',
    tags: ['casos', 'locales', 'interior', 'A1', 'tallinn'],
    lectura_teorica: {
      titulo_lectura: 'Grammatika Reeglid: Sisekohakäänded (Reglas: Casos Locales Interiores)',
      subtitulo: 'Manual teórico y morfológico: Seesütlev (-s), Seestütlev (-st) ja Sisseütlev (-sse / lühike vorm)',
      texto_estonio: `Sisekohakäänded väljendavad ruumisuhteid suletud ruumis, hoones, asulas või riigis. Eesti keeles on kolm peamist sisekohakäänet: seesütlev (kus?), seestütlev (kust?) ja sisseütlev (kuhu?). Kõik need käänded moodustatakse ainsuse omastava käände tüvest. Kui nimisõna ees on omadussõna, siis peab ka omadussõna samas käändes ühilduma.

1. Seesütlev kääne (Inesiiv, lõpp -s). Küsimused on: Kus? Milles? Kelles? Reegel: omastav tüvi pluss "-s". Näited: Tallinn -> Tallinna -> Tallinnas; ilus maja -> ilusas majas; kaasaegne kontor -> kaasaegses kontoris. See kääne väljendab staatilist olekut või tegevust millegi sees.

2. Seestütlev kääne (Elatiiv, lõpp -st). Küsimused on: Kust? Millest? Kellest? Reegel: omastav tüvi pluss "-st". Näited: kool -> kooli -> koolist; vana maja -> vanast majast; uus projekt -> uuest projektist. Elatiiv väljendab liikumist seest välja või alguspunkti. Tähtis reegel: tegusõna "rääkima" nõuab alati seestütlevat käänet (räägime elust, räägime tööst).

3. Sisseütlev kääne (Illatiiv, lõpp -sse või lühike vorm). Küsimused on: Kuhu? Millesse? Kellesse? Reegel: omastav tüvi pluss "-sse" või spetsiaalne lühike vorm tugevas astmes. Näited: maja -> majasse või majja; kool -> kooli; pood -> poodi; kabinet -> kabinetti. See kääne väljendab suunatud liikumist ruumi või objekti sisse.`,
      traduccion_espanol: `Los casos locales interiores expresan relaciones espaciales dentro de un espacio cerrado, edificio, localidad o país. En la lengua estonia existen tres casos interiores principales: el inesivo (¿dónde?), el elativo (¿de dónde?) y el ilativo (¿adónde?). Todos estos casos se construyen sobre la raíz del genitivo singular. Si el sustantivo va precedido de un adjetivo, el adjetivo debe concordar obligatoriamente en el mismo caso.

1. Caso Inesivo (Inesiiv, sufijo -s). Preguntas clave: ¿Dónde? ¿En qué? ¿En quién? (Kus? Milles? Kelles?). Regla morfológica: Raíz del genitivo singular + sufijo "-s". Ejemplos: Tallinn -> genitivo Tallinna -> Tallinnas (en Tallin); ilus maja -> ilusas majas (en la casa bonita); kaasaegne kontor -> kaasaegses kontoris (en la oficina moderna). Expresa estado estático o actividad en el interior.

2. Caso Elativo (Elatiiv, sufijo -st). Preguntas clave: ¿De dónde? ¿De qué tema? ¿De parte de quién? (Kust? Millest? Kellest?). Regla morfológica: Raíz del genitivo singular + sufijo "-st". Ejemplos: kool -> genitivo kooli -> koolist (de la escuela); vana maja -> vanast majast (de la casa vieja); uus projekt -> uuest projektist (del nuevo proyecto). Expresa salida o punto de origen interior. Regla fundamental de régimen: el verbo "rääkima" (hablar de) exige obligatoriamente caso elativo (räägime tööst = hablamos del trabajo).

3. Caso Ilativo (Illatiiv, sufijo -sse o forma corta). Preguntas clave: ¿Adónde? ¿Hacia qué interior? (Kuhu? Millesse? Kellesse?). Regla morfológica: Raíz del genitivo + "-sse" o la forma corta especial en grado fuerte. Ejemplos: maja -> majasse o majja (a la casa); kool -> kooli (a la escuela); pood -> poodi (a la tienda); kabinet -> kabinetti (al despacho). Expresa movimiento direccional de ingreso hacia el interior.`,
      notas_gramaticales: [
        {
          frase_estonia: 'ainsuse omastava käände tüvest',
          caso: 'Regla de Oro: Raíz Genitiva (Omastav)',
          explicacion: 'En estonio, los casos del 4 al 14 toman como base obligatoria la forma del genitivo singular (omastav), a la que se le añade el sufijo correspondiente (-s, -st, -sse).'
        },
        {
          frase_estonia: 'ka omadussõna samas käändes ühilduma',
          caso: 'Concordancia Total de Adjetivos',
          explicacion: 'En estonio el adjetivo que califica al sustantivo se declina de forma idéntica en número y caso: ilus maja -> ilusas majas -> vanast majast.'
        },
        {
          frase_estonia: 'tegusõna "rääkima" nõuab alati seestütlevat käänet',
          caso: 'Régimen Verbal de Rääkima (-st)',
          explicacion: 'El verbo hablar en estonio no utiliza preposiciones como "sobre" o "de"; rige directamente el caso elativo (-st): räägime uuest projektist (hablamos del nuevo proyecto).'
        },
        {
          frase_estonia: 'lühike vorm tugevas astmes',
          caso: 'Forma Corta del Ilativo (Lühike sisseütlev)',
          explicacion: 'Muchas palabras de uso cotidiano poseen una forma corta monosilábica o disilábica con grado fuerte (majja, kooli, poodi) que reemplaza al sufijo largo -sse.'
        }
      ]
    },
    modulo_oral_audio: {
      titulo: 'Kuulamine ja Kõnelemine: Casos Locales Interiores',
      instrucciones: 'Escucha con atención la pronunciación estonia nativa de cada frase y luego presiona el micrófono para hablar y evaluar tu precisión oral.',
      ejemplos: [
        {
          frase_estonio: 'Ma elan ja töötan ilusas Tallinnas.',
          traduccion_espanol: 'Vivo y trabajo en la hermosa Tallin.',
          caso_o_enfoque: 'Inesivo (-s / Kus?)',
          fonetica_guia: 'Acentúa siempre la primera sílaba "TA-llinnas" y alarga la l.',
          nivel_dificultad: 'A1'
        },
        {
          frase_estonio: 'Me läheme täna õhtul uude kontorisse.',
          traduccion_espanol: 'Vamos esta tarde a la nueva oficina.',
          caso_o_enfoque: 'Illativo (-sse / Kuhu?)',
          fonetica_guia: 'La terminación "-sse" debe sonar nítida y breve.',
          nivel_dificultad: 'A1'
        },
        {
          frase_estonio: 'Martin tuleb praegu vanast koolist.',
          traduccion_espanol: 'Martin viene ahora de la escuela antigua.',
          caso_o_enfoque: 'Elativo (-st / Kust?)',
          fonetica_guia: 'Une "vanast" y "koolist" con un flujo continuo de voz.',
          nivel_dificultad: 'A1'
        },
        {
          frase_estonio: 'Ma räägin oma sõbraga uuest projektist.',
          traduccion_espanol: 'Hablo con mi amigo sobre el nuevo proyecto.',
          caso_o_enfoque: 'Elativo (-st) con rääkima',
          fonetica_guia: 'La ä en "räägin" suena abierta como en el inglés "cat".',
          nivel_dificultad: 'A1'
        }
      ]
    },
    secciones: [
      {
        id: 'sec-101',
        slug: 'inesivo-ubicacion-interior',
        titulo: 'Parte 1: Ubicación dentro de un lugar (Inesivo -s)',
        instrucciones: 'Añade la terminación adecuada a la palabra entre paréntesis para indicar que te encuentras dentro del lugar.',
        ejercicios: [
          {
            id: 'ex-101',
            tipo: 'completar',
            instruccion: 'Ma elan ja töötan ________ (Tallinn).',
            palabra_base: 'Tallinn',
            contexto_oracion: 'Ma elan ja töötan ___ (Tallinn).',
            respuesta_correcta: 'Tallinnas',
            respuestas_aceptables: ['Tallinnas'],
            pista: 'Añade la vocal temática -a en genitivo antes del sufijo -s.',
            explicacion: 'Tallinn forma su caso inesivo añadiendo -as: Tallinnas (en Tallin).',
            puntos_xp: 10
          },
          {
            id: 'ex-102',
            tipo: 'completar',
            instruccion: 'Minu sülearvuti on mustas ________ (kott).',
            palabra_base: 'kott',
            contexto_oracion: 'Minu sülearvuti on mustas ___ (kott).',
            respuesta_correcta: 'kotis',
            respuestas_aceptables: ['kotis'],
            pista: 'Gradación consonántica: tt se debilita a t en genitivo (kott → koti + s).',
            explicacion: 'Kott (fuerte) → koti (débil) → kotis (en la bolsa/mochila).',
            puntos_xp: 10
          },
          {
            id: 'ex-103',
            tipo: 'opcion_multiple',
            instruccion: 'Selecciona la opción correcta para: "Los desarrolladores están trabajando en la oficina."',
            opciones: [
              'Arendajad töötavad kontor.',
              'Arendajad töötavad kontoris.',
              'Arendajad töötavad kontorist.',
              'Arendajad töötavad kontorisse.'
            ],
            respuesta_correcta: 'Arendajad töötavad kontoris.',
            respuestas_aceptables: ['Arendajad töötavad kontoris.'],
            pista: 'Buscamos responder a la pregunta "Kus?" (¿Dónde? dentro de cuatro paredes).',
            explicacion: 'Kontoris (en la oficina) usa el inesivo (-s) porque el trabajo se ejecuta dentro del recinto.',
            puntos_xp: 15
          }
        ]
      },
      {
        id: 'sec-102',
        slug: 'elativo-origen-interior',
        titulo: 'Parte 2: Procedencia o salida (Elativo -st)',
        instrucciones: 'Expresa origen, extracción o salida desde el interior de un lugar.',
        ejercicios: [
          {
            id: 'ex-201',
            tipo: 'completar',
            instruccion: 'Martin tuleb praegu ________ (kool).',
            palabra_base: 'kool',
            contexto_oracion: 'Martin tuleb praegu ___ (kool).',
            respuesta_correcta: 'koolist',
            respuestas_aceptables: ['koolist'],
            pista: 'El genitivo de kool es kooli. Añade -st.',
            explicacion: 'Kool → kooli → koolist (desde la escuela / saliendo de la escuela).',
            puntos_xp: 10
          },
          {
            id: 'ex-202',
            tipo: 'corregir',
            instruccion: 'Corrige la frase: "Ma räägin minu uus projekt."',
            palabra_base: 'projekt',
            contexto_oracion: 'Ma räägin minu uus projekt.',
            respuesta_correcta: 'Ma räägin oma uuest projektist.',
            respuestas_aceptables: [
              'Ma räägin oma uuest projektist.',
              'Ma räägin uuest projektist.',
              'Ma räägin minu uuest projektist.'
            ],
            pista: 'El verbo rääkima (hablar) rige el caso elativo (-st) tanto en el adjetivo como en el sustantivo temático.',
            explicacion: 'El adjetivo concuerda con el sustantivo: uus → uuest, projekt → projektist.',
            puntos_xp: 15
          }
        ]
      },
      {
        id: 'sec-103',
        slug: 'ilativo-movimiento-interior',
        titulo: 'Parte 3: Movimiento hacia el interior (Illativo -sse / forma corta)',
        instrucciones: 'Expresa dirección o entrada hacia el interior del destino (¿Kuhu?).',
        ejercicios: [
          {
            id: 'ex-301',
            tipo: 'completar',
            instruccion: 'Me läheme täna õhtul uude ________ (maja).',
            palabra_base: 'maja',
            contexto_oracion: 'Me läheme täna õhtul uude ___ (maja).',
            respuesta_correcta: 'majja',
            respuestas_aceptables: ['majja', 'majasse'],
            pista: 'Maja cuenta con una forma corta muy frecuente con doble consonante j.',
            explicacion: 'Majja es la forma corta natural para decir "a la casa". Majasse es igualmente aceptada.',
            puntos_xp: 10
          },
          {
            id: 'ex-302',
            tipo: 'traducir',
            instruccion: 'Traduce al estonio: "Pongo los archivos en el servidor."',
            palabra_base: 'server',
            contexto_oracion: 'Pongo los archivos en el servidor.',
            respuesta_correcta: 'Ma panen failid serverisse.',
            respuestas_aceptables: [
              'Ma panen failid serverisse.',
              'Panen failid serverisse.',
              'Ma panen failid serverisse'
            ],
            pista: 'Verbo panna (presente: panen), archivo = failid (objeto total), servidor en illativo = serverisse.',
            explicacion: 'Serverisse expresa ingreso o guardado hacia el interior del sistema de almacenamiento.',
            puntos_xp: 20
          }
        ]
      }
    ]
  },
  {
    id: 'f1000000-0000-0000-0000-000000000002',
    slug: 'casos-locales-exteriores-a1',
    titulo: 'Cuaderno: Casos Locales Exteriores y Posesión',
    subtitulo: 'Adesivo (-l), Ablativo (-lt) y Alativo (-le)',
    nivel: 'A1',
    categoria: 'casos',
    tiempo_estimado: 25,
    descripcion: 'Tratado completo de relaciones espaciales abiertas y posesión: Adessiiv (-l, ¿Dónde sobre la superficie?), Ablatiiv (-lt, ¿De dónde saliendo de un evento o superficie?) y Allatiiv (-le, ¿Hacia qué persona o destino?). Incluye el dominio de la estructura existencial y posesiva de posesión estonia "Kellel on?" (Mul on, Sul on).',
    icono: 'Layers',
    color: '#00A3E0',
    tags: ['casos', 'exteriores', 'posesion', 'mul on', 'A1'],
    lectura_teorica: {
      titulo_lectura: 'Puhkus Saaremaal ja igapäevane töö (Vacaciones en Saaremaa y trabajo diario)',
      subtitulo: 'Texto de lectura e interpretación para los casos exteriores (-l, -lt, -le) y la posesión "Mul on"',
      texto_estonio: `Tere kõigile! Minu nimi on Laura ja mul on väga hea meel teile kirjutada. Suvel me sõidame perega puhkusele kaunile Saaremaale. Me sõidame laevaga üle mere ja naudime päikest rannal. Saaremaal on alati värske õhk ja ilus loodus. 
      
Minu töölaual seisab alati soe tee ja kohvitass. Mul on palju huvitavaid ülesandeid. Kell kaks saadan olulise e-kirja uuele kliendile ja helistan kolleegile. Pärast lõunat tulen koosolekult tagasi ja panen uued märkmed paberile. Õhtul jalutan mere ääres ja mõtlen homsele päevale.`,
      traduccion_espanol: `¡Hola a todos! Mi nombre es Laura y tengo mucho gusto en escribirles. En verano viajamos en familia de vacaciones a la hermosa Saaremaa. Viajamos en barco a través del mar y disfrutamos del sol en la playa. En Saaremaa siempre hay aire fresco y hermosa naturaleza.
      
En mi mesa de trabajo siempre hay té caliente y una taza de café. Tengo muchas tareas interesantes. A las dos en punto envío un correo electrónico importante al nuevo cliente y llamo a un colega. Después del almuerzo regreso de la reunión y pongo nuevas notas en el papel. Por la noche paseo junto al mar y pienso en el día de mañana.`,
      notas_gramaticales: [
        {
          frase_estonia: 'mul on väga hea meel ... mul on palju ülesandeid',
          caso: 'Estructura de Posesión (Mul on)',
          explicacion: 'En estonio no existe el verbo "tener". Se usa el pronombre en caso adesivo (Mina → Mul) seguido de "on" (literalmente: "En mí hay").'
        },
        {
          frase_estonia: 'kaunile Saaremaale ... rannal ... Saaremaal',
          caso: 'Casos Exteriores en Islas y Superficies (-l / -le)',
          explicacion: 'Todas las islas estonias (Saaremaa, Hiiumaa, Muhu) y superficies abiertas (rand → rannal) exigen casos exteriores (-l / -le), nunca interiores (-s / -sse).'
        },
        {
          frase_estonia: 'saadan e-kirja uuele kliendile',
          caso: 'Alativo (-le / Destinatario)',
          explicacion: 'El destinatario de un mensaje, llamada o acción lleva siempre la terminación -le (uuele kliendile = al nuevo cliente).'
        },
        {
          frase_estonia: 'tulen koosolekult tagasi',
          caso: 'Ablativo (-lt / Kust? Salida de evento)',
          explicacion: 'Las actividades o eventos (koosolek = reunión, töö = trabajo, kontsert = concierto) expresan procedencia con -lt (koosolekult).'
        }
      ]
    },
    modulo_oral_audio: {
      titulo: 'Kuulamine ja Kõnelemine: Casos Locales Exteriores y Posesión',
      instrucciones: 'Practica la pronunciación natural de las oraciones con "Mul on" y los sufijos de superficie exterior (-l, -lt, -le).',
      ejemplos: [
        {
          frase_estonio: 'Mul on uus ja kiire sülearvuti.',
          traduccion_espanol: 'Tengo una laptop nueva y rápida.',
          caso_o_enfoque: 'Posesión: Mul on',
          fonetica_guia: '"Mul" se pronuncia con la u redondeada y l clara.',
          nivel_dificultad: 'A1'
        },
        {
          frase_estonio: 'Me sõidame suvel kaunile Saaremaale.',
          traduccion_espanol: 'Viajamos en verano a la hermosa Saaremaa.',
          caso_o_enfoque: 'Alativo en Islas (-le)',
          fonetica_guia: 'Alarga la doble a en "Saaremaale".',
          nivel_dificultad: 'A1'
        },
        {
          frase_estonio: 'Arendaja saadab e-kirja uuele kliendile.',
          traduccion_espanol: 'El desarrollador envía un correo al nuevo cliente.',
          caso_o_enfoque: 'Alativo de Destinatario (-le)',
          fonetica_guia: 'Distingue kli-en-di-le con 4 sílabas limpias.',
          nivel_dificultad: 'A1'
        }
      ]
    },
    secciones: [
      {
        id: 'sec-201',
        slug: 'adesivo-superficie-posesion',
        titulo: 'Parte 1: Superficie y Posesión (Adesivo -l)',
        instrucciones: 'Expresa ubicación sobre una superficie o la estructura "Mul on" (Yo tengo).',
        ejercicios: [
          {
            id: 'ex-401',
            tipo: 'completar',
            instruccion: 'Kohvitass on suurel ________ (laud).',
            palabra_base: 'laud',
            contexto_oracion: 'Kohvitass on suurel ___ (laud).',
            respuesta_correcta: 'laual',
            respuestas_aceptables: ['laual'],
            pista: 'Gradación d desaparece en genitivo: laud → laua + l.',
            explicacion: 'Laual (sobre la mesa) usa adesivo porque la taza descansa sobre una superficie abierta.',
            puntos_xp: 10
          },
          {
            id: 'ex-402',
            tipo: 'completar',
            instruccion: '________ (mina) on uus sülearvuti.',
            palabra_base: 'mina',
            contexto_oracion: '___ (mina) on uus sülearvuti.',
            respuesta_correcta: 'Mul',
            respuestas_aceptables: ['Mul', 'Minul'],
            pista: 'Estructura de posesión estonia: pronombre en adesivo + on.',
            explicacion: 'Mul on / Minul on equivale literalmente a "En mí hay" = "Tengo".',
            puntos_xp: 10
          },
          {
            id: 'ex-403',
            tipo: 'completar',
            instruccion: 'Me veedame suvepuhkuse ilusal ________ (Saaremaa).',
            palabra_base: 'Saaremaa',
            contexto_oracion: 'Me veedame suvepuhkuse ilusal ___ (Saaremaa).',
            respuesta_correcta: 'Saaremaal',
            respuestas_aceptables: ['Saaremaal'],
            pista: 'Regla de oro: Las islas y zonas abiertas en Estonia exigen siempre casos exteriores (-l).',
            explicacion: 'Saaremaal (en Saaremaa). Nunca se dice Saaremaas.',
            puntos_xp: 15
          }
        ]
      },
      {
        id: 'sec-202',
        slug: 'alativo-destinatario-direccion',
        titulo: 'Parte 2: Destinatario y Dirección Exterior (Alativo -le)',
        instrucciones: 'Aprende a indicar la persona destinataria de una acción o movimiento hacia una superficie.',
        ejercicios: [
          {
            id: 'ex-501',
            tipo: 'completar',
            instruccion: 'Arendaja saadab e-kirja uuele ________ (klient).',
            palabra_base: 'klient',
            contexto_oracion: 'Arendaja saadab e-kirja uuele ___ (klient).',
            respuesta_correcta: 'kliendile',
            respuestas_aceptables: ['kliendile'],
            pista: 'Klient se debilita a kliendi en genitivo. Añade la terminación -le.',
            explicacion: 'El alativo (-le) funciona como el objeto indirecto ("para el cliente").',
            puntos_xp: 10
          },
          {
            id: 'ex-502',
            tipo: 'completar',
            instruccion: 'Me läheme homme hommikul ________ (töö).',
            palabra_base: 'töö',
            contexto_oracion: 'Me läheme homme hommikul ___ (töö).',
            respuesta_correcta: 'tööle',
            respuestas_aceptables: ['tööle'],
            pista: 'Eventos y actividades laborales usan caso exterior: töö → tööle (al trabajo).',
            explicacion: 'Ir al trabajo o asistir a un evento siempre toma la terminación -le.',
            puntos_xp: 10
          }
        ]
      }
    ]
  },
  {
    id: 'f1000000-0000-0000-0000-000000000003',
    slug: 'verbos-infinitivos-tiempos-a1',
    titulo: 'Cuaderno: Verbos, Infinitivos y Tiempos',
    subtitulo: 'Regla -ma vs -da, Presente y Negación Invariable',
    nivel: 'A1',
    categoria: 'verbos',
    tiempo_estimado: 30,
    descripcion: 'Morfología verbal y sintaxis oracional: Diferenciación del doble infinitivo estonio (-ma para obligación/movimiento con pidama vs -da para intención/preferencia con tahtma/meeldima), conjugación de las 6 personas del presente de indicativo y el principio de negación invariable con la partícula "ei" y contracción "pole".',
    icono: 'Zap',
    color: '#F59E0B',
    tags: ['verbos', 'ma-da', 'negacion', 'presente', 'olema'],
    lectura_teorica: {
      titulo_lectura: 'Kuidas me koodi kirjutame ja õpime? (¿Cómo escribimos código y aprendemos?)',
      subtitulo: 'Texto de lectura e interpretación para los infinitivos (-ma / -da) y la negación estonia',
      texto_estonio: `Tere! Mina olen Rasmus ja ma töötan programmeerijana. Mulle väga meeldib uusi tehnoloogiaid õppida ja huvitavaid programme luua. Iga päev ma pean palju koodi kirjutama ja vanu vigu parandama. 

Kui ma tahan uut projekti alustada, siis ma räägin kõigepealt oma tiimiga. Täna me ei tööta kontoris, sest meil on kaugtööpäev. Martin ei ole praegu koosolekul ja Katrin pole veel oma koodi saatnud. Me ei karda raskeid ülesandeid, sest me tahame koos areneda ja parimat tulemust saavutada.`,
      traduccion_espanol: `¡Hola! Soy Rasmus y trabajo como programador. Me gusta mucho aprender nuevas tecnologías y crear programas interesantes. Cada día debo escribir mucho código y corregir errores antiguos.
      
Cuando quiero comenzar un nuevo proyecto, primero hablo con mi equipo. Hoy no trabajamos en la oficina porque tenemos día de trabajo remoto. Martin no está ahora en la reunión y Katrin aún no ha enviado su código. No tememos a las tareas difíciles porque queremos desarrollarnos juntos y alcanzar el mejor resultado.`,
      notas_gramaticales: [
        {
          frase_estonia: 'meeldib õppida ... meeldib luua',
          caso: 'Infinitivo -da con verbos de gusto/deseo',
          explicacion: 'El verbo "meeldima" (gustar) rige invariablemente el infinitivo en -da (õppida, luua, programmeerida).'
        },
        {
          frase_estonia: 'pean kirjutama ... pean parandama',
          caso: 'Infinitivo -ma con verbos de obligación (pidama)',
          explicacion: 'El verbo "pidama" (deber, tener que) exige de forma estricta el infinitivo en -ma en cualquier tiempo o persona.'
        },
        {
          frase_estonia: 'ei tööta ... ei karda',
          caso: 'Negación Estándar Invariable (ei + raíz)',
          explicacion: 'En estonio, la negación del presente utiliza la partícula "ei" seguida de la raíz del verbo sin terminaciones de persona: "ei tööta" (no trabajamos), nunca "ei töötame".'
        },
        {
          frase_estonia: 'ei ole ... pole',
          caso: 'Negación del Verbo Olema (Ser/Estar)',
          explicacion: '"Pole" es la contracción estándar e idiomática de "ei ole". Ambas formas son correctas y naturales.'
        }
      ]
    },
    secciones: [
      {
        id: 'sec-301',
        slug: 'infinitivo-ma-vs-da',
        titulo: 'Parte 1: Infinitivo -ma vs -da',
        instrucciones: 'Elige la forma de infinitivo adecuada según el verbo principal de la cláusula.',
        ejercicios: [
          {
            id: 'ex-601',
            tipo: 'completar',
            instruccion: 'Ma pean täna õhtul koodi ________ (kirjutama / kirjutada).',
            palabra_base: 'kirjutama',
            contexto_oracion: 'Ma pean täna õhtul koodi ___ (kirjutama / kirjutada).',
            respuesta_correcta: 'kirjutama',
            respuestas_aceptables: ['kirjutama'],
            pista: 'El verbo de obligación "pidama" (deber/tener que) exige obligatoriamente -ma.',
            explicacion: 'Pead / pean rige infinitivo -ma.',
            puntos_xp: 10
          },
          {
            id: 'ex-602',
            tipo: 'completar',
            instruccion: 'Laura tahab uut projekti ________ (alustama / alustada).',
            palabra_base: 'alustada',
            contexto_oracion: 'Laura tahab uut projekti ___ (alustama / alustada).',
            respuesta_correcta: 'alustada',
            respuestas_aceptables: ['alustada'],
            pista: 'Los verbos de deseo o voluntad como "tahtma" (querer) rigen siempre -da.',
            explicacion: 'Tahab exige infinitivo -da (alustada).',
            puntos_xp: 10
          },
          {
            id: 'ex-603',
            tipo: 'opcion_multiple',
            instruccion: '¿Cuál es la forma correcta para decir: "Me gusta programar"?',
            opciones: [
              'Mulle meeldib programmeerima.',
              'Mulle meeldib programmeerida.',
              'Mulle meeldib programmeerin.',
              'Ma meeldin programmeerima.'
            ],
            respuesta_correcta: 'Mulle meeldib programmeerida.',
            respuestas_aceptables: ['Mulle meeldib programmeerida.'],
            pista: 'El verbo "meeldima" (gustar) rige infinitivo en -da para la acción que gusta.',
            explicacion: 'Mulle meeldib + da-infinitiiv (programmeerida).',
            puntos_xp: 15
          }
        ]
      },
      {
        id: 'sec-302',
        slug: 'negacion-con-ei-y-pole',
        titulo: 'Parte 2: La Negación Invariable',
        instrucciones: 'Aplica la partícula ei seguida de la raíz del presente invariable.',
        ejercicios: [
          {
            id: 'ex-701',
            tipo: 'completar',
            instruccion: 'Meie tiim ________ (mitte töötama / ei tööta) täna kontoris.',
            palabra_base: 'töötama',
            contexto_oracion: 'Meie tiim ___ täna kontoris.',
            respuesta_correcta: 'ei tööta',
            respuestas_aceptables: ['ei tööta'],
            pista: 'Partícula ei + raíz tööta (sin terminación personal).',
            explicacion: 'En estonio no se dice "ei töötavad"; la raíz permanece invariable: ei tööta.',
            puntos_xp: 10
          },
          {
            id: 'ex-702',
            tipo: 'completar',
            instruccion: 'Martin ________ (ei ole / pole) praegu kodus.',
            palabra_base: 'olema',
            contexto_oracion: 'Martin ___ praegu kodus.',
            respuesta_correcta: 'pole',
            respuestas_aceptables: ['pole', 'ei ole'],
            pista: 'La contracción de "ei ole" es una sola palabra muy común de 4 letras.',
            explicacion: 'Tanto "pole" como "ei ole" son 100% correctas en estonio.',
            puntos_xp: 10
          }
        ]
      }
    ]
  },
  {
    id: 'f1000000-0000-0000-0000-000000000004',
    slug: 'pronombres-posesivo-oma-a1',
    titulo: 'Cuaderno: Pronombres y el Posesivo "Oma"',
    subtitulo: 'Pronombres Personales y la Regla de Oro del Reflexivo',
    nivel: 'A1',
    categoria: 'pronombres',
    tiempo_estimado: 20,
    descripcion: 'Sistema pronominal y posesión reflexiva: Paradigma completo de pronombres personales (formas largas y cortas de uso coloquial: mina/ma, sina/sa, tema/ta), su declinación en los 14 casos y la regla de oro del pronombre reflexivo posesivo "oma" para evitar confusiones de propiedad con la 3ra persona.',
    icono: 'UserCheck',
    color: '#10B981',
    tags: ['pronombres', 'posesivos', 'oma', 'A1'],
    secciones: [
      {
        id: 'sec-401',
        slug: 'posesivo-oma-vs-minu',
        titulo: 'Parte 1: La Regla de Oro de "Oma"',
        instrucciones: 'Decide si el poseedor es el mismo sujeto de la oración (oma) o una persona externa.',
        ejercicios: [
          {
            id: 'ex-801',
            tipo: 'completar',
            instruccion: 'Jaan loeb ________ (oma / tema) uut raamatut.',
            palabra_base: 'oma',
            contexto_oracion: 'Jaan loeb ___ uut raamatut.',
            respuesta_correcta: 'oma',
            respuestas_aceptables: ['oma'],
            pista: 'Si el libro pertenece al mismo Jaan (sujeto), es obligatorio usar oma.',
            explicacion: 'Oma indica pertenencia al propio sujeto. "Tema raamatut" significaría el libro de otra persona.',
            puntos_xp: 10
          },
          {
            id: 'ex-802',
            tipo: 'completar',
            instruccion: 'Ma parandan ise ________ (minu / oma) koodi.',
            palabra_base: 'oma',
            contexto_oracion: 'Ma parandan ise ___ koodi.',
            respuesta_correcta: 'oma',
            respuestas_aceptables: ['oma', 'minu'],
            pista: 'Cuando el sujeto "Ma" realiza la acción sobre sus propias cosas, se prefiere "oma".',
            explicacion: 'Oma koodi = mi propio código.',
            puntos_xp: 10
          }
        ]
      }
    ]
  },
  {
    id: 'f1000000-0000-0000-0000-000000000005',
    slug: 'objeto-total-parcial-a2',
    titulo: 'Cuaderno: El Objeto Total vs Objeto Parcial',
    subtitulo: '¿Täisobjekt o Osaobjekt? Genitivo, Nominativo o Partitivo',
    nivel: 'A2',
    categoria: 'objeto',
    tiempo_estimado: 35,
    descripcion: 'La regla más importante de la sintaxis estonia: Algoritmo de 4 pasos para la selección del Objeto Total (Täisobjekt: genitivo en singular / nominativo en plural y modo imperativo) versus Objeto Parcial (Osaobjekt: partitivo obligatorio tras negación, procesos inconclusos, cantidades y verbos de emoción/sensación).',
    icono: 'Target',
    color: '#8B5CF6',
    tags: ['sintaxis', 'objeto', 'partitivo', 'genitivo', 'A2'],
    secciones: [
      {
        id: 'sec-501',
        slug: 'objeto-negativo-partitivo',
        titulo: 'Parte 1: Objeto tras Negación',
        instrucciones: 'Recuerda la regla universal: en oraciones negativas, el objeto SIEMPRE va en Partitivo.',
        ejercicios: [
          {
            id: 'ex-901',
            tipo: 'completar',
            instruccion: 'Ma ei osta täna uut ________ (arvuti).',
            palabra_base: 'arvuti',
            contexto_oracion: 'Ma ei osta täna uut ___ (arvuti).',
            respuesta_correcta: 'arvutit',
            respuestas_aceptables: ['arvutit'],
            pista: 'El partitivo singular de arvuti añade la consonante -t.',
            explicacion: 'Por haber negación ("ei osta"), tanto "uut" como "arvutit" van obligatoriamente en partitivo.',
            puntos_xp: 10
          },
          {
            id: 'ex-902',
            tipo: 'completar',
            instruccion: 'Meil ei ole vaba ________ (aeg).',
            palabra_base: 'aeg',
            contexto_oracion: 'Meil ei ole vaba ___ (aeg).',
            respuesta_correcta: 'aega',
            respuestas_aceptables: ['aega'],
            pista: 'El partitivo singular de aeg (tiempo) es aega.',
            explicacion: 'En construcciones de posesión negativa ("ei ole"), el objeto toma partitivo: aega.',
            puntos_xp: 10
          }
        ]
      },
      {
        id: 'sec-502',
        slug: 'accion-completa-vs-proceso',
        titulo: 'Parte 2: Acción Completa (Genitivo) vs Proceso (Partitivo)',
        instrucciones: 'Distingue entre un resultado terminado o una actividad en curso.',
        ejercicios: [
          {
            id: 'ex-903',
            tipo: 'completar',
            instruccion: 'Ma loen praegu huvitavat ________ (raamat).',
            palabra_base: 'raamat',
            contexto_oracion: 'Ma loen praegu huvitavat ___ (raamat).',
            respuesta_correcta: 'raamatut',
            respuestas_aceptables: ['raamatut'],
            pista: 'La acción está en progreso ("praegu" = ahora mismo), por lo que es un objeto parcial.',
            explicacion: 'Proceso continuo = Partitivo (raamatut).',
            puntos_xp: 15
          },
          {
            id: 'ex-904',
            tipo: 'completar',
            instruccion: 'Ma lugesin selle hea ________ (raamat) läbi.',
            palabra_base: 'raamat',
            contexto_oracion: 'Ma lugesin selle hea ___ (raamat) läbi.',
            respuesta_correcta: 'raamatu',
            respuestas_aceptables: ['raamatu'],
            pista: 'El adverbio verbal "läbi" indica que se leyó completamente de principio a fin.',
            explicacion: 'Resultado total completado = Genitivo (raamatu).',
            puntos_xp: 15
          }
        ]
      }
    ]
  }
,
  // ──────────────────────────────────────────────────────────────────────────
  // CUADERNOS DE CONSOLIDACIÓN Y REPASO PRÁCTICO (LECCIONES 27-31, 44-46, 57-58, 68-70, 81-90)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f1000000-0000-0000-0000-000000000006',
    slug: 'repaso-casos-taller-a1',
    titulo: 'Töövihik: Taller Integral de Casos (Lec 27-31)',
    subtitulo: 'Consolidación de Nominativo, Genitivo, Partitivo y Locativos',
    nivel: 'A1',
    categoria: 'repaso',
    tiempo_estimado: 35,
    descripcion: 'Ejercicios prácticos de declinación sobre textos breves y frases de la vida diaria en Tallin. Pone a prueba tu dominio del triángulo de oro y los casos de ubicación sin teoría redundante.',
    icono: 'ListChecks',
    color: '#0072CE',
    tags: ['repaso', 'casos', 'A1', 'toovihik'],
    lectura_teorica: {
      titulo_lectura: 'Guía Rápida de Repaso: El Triángulo de Oro y los Locativos',
      subtitulo: 'Reglas mnemotécnicas para no dudar en tus respuestas',
      texto_estonio: 'See töövihik sisaldab praktilisi harjutusi põhikäänete ja kohakäänete kordamiseks. Vali alati õige kääne konteksti järgi: ainsuse omastav väljendab kuuluvust ja sisekohakäänded näitavad asukohta.',
      traduccion_espanol: 'Este cuaderno contiene ejercicios prácticos para consolidar los casos base y locativos. Selecciona siempre el caso correcto según el contexto: el genitivo singular expresa pertenencia y los casos locales indican ubicación exacta.',
      notas_gramaticales: [
        { frase_estonia: 'Nimetav / Omastav / Osastav', caso: 'Mnemotecnia', explicacion: 'Recuerda: el sujeto va en nominativo; la posesión va en genitivo; la cantidad o proceso continuo va en partitivo.' }
      ]
    },
    secciones: [
      {
        id: 'sec-rep1-1',
        slug: 'casos-base-frases',
        titulo: 'Parte 1: El Trío Base en Contexto',
        instrucciones: 'Escribe la forma correcta de la palabra entre paréntesis.',
        ejercicios: [
          {
            id: 'ex-rep-101',
            tipo: 'completar',
            instruccion: 'See on minu sõbra ________ (auto).',
            palabra_base: 'auto',
            contexto_oracion: 'See on minu sõbra ___ (auto).',
            respuesta_correcta: 'auto',
            respuestas_aceptables: ['auto'],
            pista: 'Auto termina en vocal en nominativo y genitivo.',
            explicacion: 'Genitivo singular de auto es auto.',
            puntos_xp: 15
          },
          {
            id: 'ex-rep-102',
            tipo: 'completar',
            instruccion: 'Palun anna mulle klaas ________ (vesi).',
            palabra_base: 'vesi',
            contexto_oracion: 'Palun anna mulle klaas ___ (vesi).',
            respuesta_correcta: 'vett',
            respuestas_aceptables: ['vett'],
            pista: 'Después de cantidades se usa el partitivo de vesi.',
            explicacion: 'Partitivo singular de vesi es vett (un vaso de agua).',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-103',
            tipo: 'completar',
            instruccion: 'Laual on kolm uut ________ (raamat).',
            palabra_base: 'raamat',
            contexto_oracion: 'Laual on kolm uut ___ (raamat).',
            respuesta_correcta: 'raamatut',
            respuestas_aceptables: ['raamatut'],
            pista: 'Tras cualquier número mayor que 1 (kolm = 3), el sustantivo va en Partitivo singular.',
            explicacion: 'Kolm uut raamatut = Tres libros nuevos (Partitivo singular en -t).',
            puntos_xp: 15
          },
          {
            id: 'ex-rep-104',
            tipo: 'completar',
            instruccion: 'Kahjuks mul ei ole täna vaba ________ (aeg).',
            palabra_base: 'aeg',
            contexto_oracion: 'Kahjuks mul ei ole täna vaba ___ (aeg).',
            respuesta_correcta: 'aega',
            respuestas_aceptables: ['aega'],
            pista: 'Toda oración negativa con "ei ole / pole" exige el caso Partitivo.',
            explicacion: 'Aeg (Nom.) → aja (Gen.) → aega (Partitivo tras negación).',
            puntos_xp: 20
          }
        ]
      },
      {
        id: 'sec-rep1-2',
        slug: 'casos-locativos-y-funcionales',
        titulo: 'Parte 2: Locativos y Casos Funcionales (-s, -st, -le, -l, -lt, -ks, -na, -ta, -ga)',
        instrucciones: 'Declina la palabra entre paréntesis en el caso espacial o funcional que exige el verbo.',
        ejercicios: [
          {
            id: 'ex-rep-105',
            tipo: 'completar',
            instruccion: 'Ma ostsin selle sooja leiva vanalinna ________ (pood).',
            palabra_base: 'pood',
            contexto_oracion: 'Ma ostsin selle sooja leiva vanalinna ___ (pood).',
            respuesta_correcta: 'poest',
            respuestas_aceptables: ['poest'],
            pista: 'El verbo "ostma" (comprar en una tienda) exige el caso Elativo (-st) sobre el genitivo débil "poe".',
            explicacion: 'Pood → poe (Genitivo sin d) + -st = poest (de/en la tienda).',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-106',
            tipo: 'completar',
            instruccion: 'Ma töötan selles Eesti ettevõttes ________ (arendaja).',
            palabra_base: 'arendaja',
            contexto_oracion: 'Ma töötan selles Eesti ettevõttes ___ (arendaja).',
            respuesta_correcta: 'arendajana',
            respuestas_aceptables: ['arendajana'],
            pista: 'Para indicar la profesión actual con "töötama" ("como desarrollador"), usa el caso Esivo (-na).',
            explicacion: 'Arendaja + -na = arendajana (en calidad de desarrollador).',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-107',
            tipo: 'completar',
            instruccion: 'Ma joon hommikul kohvi ilma ________ (suhkur) ja sõidan tööle ________ (tramm).',
            palabra_base: 'suhkur / tramm',
            contexto_oracion: 'Ma joon kohvi ilma ___ (suhkur) ja sõidan tööle ___ (tramm).',
            respuesta_correcta: 'suhkruta, trammiga',
            respuestas_aceptables: ['suhkruta, trammiga', 'suhkruta trammiga', 'suhkruta'],
            pista: '"Sin azúcar" lleva Abesivo (-ta sobre genitivo suhkru) y "en tranvía" lleva Comitativo (-ga).',
            explicacion: 'Ilma suhkruta (sin azúcar) y trammiga (en tranvía).',
            puntos_xp: 25
          },
          {
            id: 'ex-rep-108',
            tipo: 'completar',
            instruccion: 'See projekt peab olema valmis ________ (reede) kella ________ (viis).',
            palabra_base: 'reede / viis',
            contexto_oracion: 'See projekt peab olema valmis ___ (reede) kella ___ (viis).',
            respuesta_correcta: 'reedeks, viieks',
            respuestas_aceptables: ['reedeks, viieks', 'reedeks', 'reedeks viieks'],
            pista: 'Para indicar plazo límite o deadline ("para el viernes a las cinco") se usa el caso Translativo (-ks).',
            explicacion: 'Reedeks (para el viernes) kella viieks (para las cinco).',
            puntos_xp: 25
          }
        ]
      }
    ]
  },
  {
    id: 'f1000000-0000-0000-0000-000000000007',
    slug: 'repaso-verbos-tiempos-a2',
    titulo: 'Töövihik: Laboratorio de Verbos y Tiempos (Lec 44-46)',
    subtitulo: 'Práctica Intensiva de Presente, Pasado y Doble Infinitivo',
    nivel: 'A2',
    categoria: 'repaso',
    tiempo_estimado: 30,
    descripcion: 'Entrenamiento de conjugación en pretérito simple (-sin, -sid, -s), pasado compuesto (-nud) y la regla de oro de los infinitivos -ma vs -da.',
    icono: 'Play',
    color: '#E07A5F',
    tags: ['repaso', 'verbos', 'pasado', 'A2'],
    lectura_teorica: {
      titulo_lectura: 'Resumen Clave: Conjugaciones en Acción',
      subtitulo: 'Fórmulas directas para resolver los ejercicios',
      texto_estonio: 'Lihtminevik näitab lõppenud tegevust minevikus. Täisminevik seob mineviku olevikuga. Pea meeles: -ma näitab suunda või eesmärki, -da näitab soovi või luba.',
      traduccion_espanol: 'El pretérito simple expresa acción terminada en el pasado. El pasado compuesto vincula el pasado con el presente. Recuerda: -ma indica dirección o propósito, -da expresa deseo o permiso.',
      notas_gramaticales: [
        { frase_estonia: 'Tahtma + DA / Minema + MA', caso: 'Regla Mnemotécnica', explicacion: 'Verbos de deseo piden infinitivo -da; verbos de movimiento piden infinitivo -ma.' }
      ]
    },
    secciones: [
      {
        id: 'sec-rep2-1',
        slug: 'conjugacion-pasado',
        titulo: 'Parte 1: Pasado Simple, Negación con -nud y Pretérito Perfecto',
        instrucciones: 'Conjuga el verbo en el tiempo pasado o infinitivo que exige la oración.',
        ejercicios: [
          {
            id: 'ex-rep-201',
            tipo: 'completar',
            instruccion: 'Eile ma ________ (töötama) terve päeva.',
            palabra_base: 'töötama',
            contexto_oracion: 'Eile ma ___ (töötama) terve päeva.',
            respuesta_correcta: 'töötasin',
            respuestas_aceptables: ['töötasin'],
            pista: 'Primera persona singular del pretérito (-sin).',
            explicacion: 'Ma töötasin = Yo trabajé / trabajaba.',
            puntos_xp: 15
          },
          {
            id: 'ex-rep-202',
            tipo: 'completar',
            instruccion: 'Me tahame täna kohvikus kohvi ________ (jooma).',
            palabra_base: 'jooma',
            contexto_oracion: 'Me tahame täna kohvikus kohvi ___ (jooma).',
            respuesta_correcta: 'juua',
            respuestas_aceptables: ['juua'],
            pista: 'Tahame requiere infinitivo en -da de jooma.',
            explicacion: 'El infinitivo -da de jooma es juua.',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-203',
            tipo: 'completar',
            instruccion: 'Kahjuks ta ei ________ (käima) eile koosolekul.',
            palabra_base: 'käima',
            contexto_oracion: 'Kahjuks ta ei ___ (käima) eile koosolekul.',
            respuesta_correcta: 'käinud',
            respuestas_aceptables: ['käinud'],
            pista: 'En pasado negativo, después de "ei" se usa siempre el participio en "-nud".',
            explicacion: 'Ta ei käinud = Él/ella no fue / no asistió.',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-204',
            tipo: 'completar',
            instruccion: 'Kas sa oled kunagi Saaremaal ________ (käima)?',
            palabra_base: 'käima',
            contexto_oracion: 'Kas sa oled kunagi Saaremaal ___ (käima)?',
            respuesta_correcta: 'käinud',
            respuestas_aceptables: ['käinud'],
            pista: 'El Pretérito Perfecto (Täisminevik) se forma con "oled" + participio "-nud".',
            explicacion: 'Kas sa oled käinud? = ¿Has estado / ido?',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-205',
            tipo: 'completar',
            instruccion: 'Ma pean nüüd koju ________ (minema), sest mul on vaja ________ (puhkama).',
            palabra_base: 'minema / puhkama',
            contexto_oracion: 'Ma pean nüüd koju ___ (minema), sest mul on vaja ___ (puhkama).',
            respuesta_correcta: 'minema, puhata',
            respuestas_aceptables: ['minema, puhata', 'minema puhata', 'minema'],
            pista: '"Pean" exige infinitivo -MA (minema) y "on vaja" exige infinitivo -DA (puhata).',
            explicacion: 'Pean minema (tengo que ir) + on vaja puhata (hace falta descansar).',
            puntos_xp: 25
          }
        ]
      }
    ]
  },
  {
    id: 'f1000000-0000-0000-0000-000000000008',
    slug: 'repaso-adjetivos-adverbios-a2',
    titulo: 'Töövihik: Adjetivos, Comparativos y Grados (Lec 57-58)',
    subtitulo: 'Concordancia Total, Comparativo (-m) y Superlativo (Kõige)',
    nivel: 'A2',
    categoria: 'repaso',
    tiempo_estimado: 25,
    descripcion: 'Pule tu capacidad descriptiva combinando adjetivos concordados con sustantivos y formando comparaciones elegantes.',
    icono: 'SlidersHorizontal',
    color: '#A3B899',
    tags: ['repaso', 'adjetivos', 'comparativo', 'A2'],
    lectura_teorica: {
      titulo_lectura: 'Resumen: Comparación y Concordancia',
      subtitulo: 'Reglas para el comparativo y superlativo',
      texto_estonio: 'Omadussõna võrdlusastmed on algvõre, keskvõre (-m) ja ülivõre (kõige + keskvõre). Omadussõna käändub koos nimisõnaga samas käändes.',
      traduccion_espanol: 'Los grados del adjetivo son positivo, comparativo (-m) y superlativo (kõige + comparativo). El adjetivo declina junto con el sustantivo en el mismo caso.',
      notas_gramaticales: [
        { frase_estonia: 'kõige suurem / ilusam', caso: 'Superlativo', explicacion: 'Usa kõige seguido del comparativo para expresar el más grande o el más bonito.' }
      ]
    },
    secciones: [
      {
        id: 'sec-rep3-1',
        slug: 'comparativos-ejercicios',
        titulo: 'Parte 1: Comparativos, Superlativos y Concordancia en Casos',
        instrucciones: 'Forma el comparativo, superlativo o la concordancia de caso según se indique.',
        ejercicios: [
          {
            id: 'ex-rep-301',
            tipo: 'completar',
            instruccion: 'See maja on palju ________ (ilus) kui too.',
            palabra_base: 'ilus',
            contexto_oracion: 'See maja on palju ___ (ilus) kui too.',
            respuesta_correcta: 'ilusam',
            respuestas_aceptables: ['ilusam'],
            pista: 'Añade -m a la raíz genitiva ilusa.',
            explicacion: 'Ilus -> ilusam (más bonito).',
            puntos_xp: 15
          },
          {
            id: 'ex-rep-302',
            tipo: 'completar',
            instruccion: 'See lahendus on veel ________ (hea) kui eelmine.',
            palabra_base: 'hea',
            contexto_oracion: 'See lahendus on veel ___ (hea) kui eelmine.',
            respuesta_correcta: 'parem',
            respuestas_aceptables: ['parem'],
            pista: 'El comparativo de "hea" (bueno) es irregular (como "mejor" en español).',
            explicacion: 'Hea (bueno) → parem (mejor) → kõige parem / parim (el mejor).',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-303',
            tipo: 'completar',
            instruccion: 'Me kolisime sel kuul ________ (uus) korterisse.',
            palabra_base: 'uus',
            contexto_oracion: 'Me kolisime sel kuul ___ (uus) korterisse.',
            respuesta_correcta: 'uude',
            respuestas_aceptables: ['uude', 'uuesse'],
            pista: 'El adjetivo "uus" concuerda en Illativo mediante su forma corta "uude".',
            explicacion: 'Uus korter → uude korterisse (al nuevo apartamento).',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-304',
            tipo: 'completar',
            instruccion: 'Ma rääkisin eile oma ________ (hea) kolleegiga.',
            palabra_base: 'hea',
            contexto_oracion: 'Ma rääkisin eile oma ___ (hea) kolleegiga.',
            respuesta_correcta: 'hea',
            respuestas_aceptables: ['hea'],
            pista: 'En los 4 últimos casos (-ni, -na, -ta, -ga), el adjetivo permanece en Genitivo ("hea") sin tomar "-ga".',
            explicacion: 'Semiconcordancia en Comitativo: hea kolleegiga (con un buen colega).',
            puntos_xp: 25
          }
        ]
      }
    ]
  },
  {
    id: 'f1000000-0000-0000-0000-000000000009',
    slug: 'repaso-modos-pasiva-b1',
    titulo: 'Töövihik: Modos Verbales y Voz Pasiva (Lec 68-70)',
    subtitulo: 'Condicional (-ks), Imperativo y Pasiva Impersonal (-takse)',
    nivel: 'B1',
    categoria: 'repaso',
    tiempo_estimado: 30,
    descripcion: 'Ejercicios de nivel intermedio para afianzar el lenguaje formal, peticiones de cortesía y construcciones impersonales.',
    icono: 'Award',
    color: '#F6BD60',
    tags: ['repaso', 'modos', 'pasiva', 'B1'],
    lectura_teorica: {
      titulo_lectura: 'Resumen: Condicional e Impersonal',
      subtitulo: 'Cómo sonar educado y profesional en estonio',
      texto_estonio: 'Tingiv kõneviis moodustatakse tunnusega -ks. Umbisikuline tegumood väljendab tegevust ilma kindla tegijata: -takse või -dakse.',
      traduccion_espanol: 'El condicional se forma con el sufijo -ks. La voz pasiva impersonal expresa acciones sin un sujeto específico con -takse o -dakse.',
      notas_gramaticales: [
        { frase_estonia: 'Eestis tehakse...', caso: 'Pasiva', explicacion: 'Equivalente al "se hace" en español.' }
      ]
    },
    secciones: [
      {
        id: 'sec-rep4-1',
        slug: 'condicional-pasiva',
        titulo: 'Parte 1: Condicional, Imperativo y Voz Impersonal',
        instrucciones: 'Completa con la forma adecuada del condicional, imperativo o voz impersonal.',
        ejercicios: [
          {
            id: 'ex-rep-401',
            tipo: 'completar',
            instruccion: 'Kui mul oleks aega, siis ma ________ (tulema) peole.',
            palabra_base: 'tulema',
            contexto_oracion: 'Kui mul oleks aega, siis ma ___ (tulema) peole.',
            respuesta_correcta: 'tuleksin',
            respuestas_aceptables: ['tuleksin', 'tuleks'],
            pista: 'Condicional de primera persona: tule + ks + in.',
            explicacion: 'Ma tuleksin = Yo vendría.',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-402',
            tipo: 'completar',
            instruccion: 'Eestis ________ (rääkima) eesti keelt.',
            palabra_base: 'rääkima',
            contexto_oracion: 'Eestis ___ (rääkima) eesti keelt.',
            respuesta_correcta: 'räägitakse',
            respuestas_aceptables: ['räägitakse'],
            pista: 'Presente impersonal (-takse) sobre la raíz débil "räägi-" (4.ª forma: räägitud).',
            explicacion: 'Eestis räägitakse = En Estonia se habla.',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-403',
            tipo: 'completar',
            instruccion: 'Siin ruumis ei ________ (suitsetama)!',
            palabra_base: 'suitsetama',
            contexto_oracion: 'Siin ruumis ei ___ (suitsetama)!',
            respuesta_correcta: 'suitsetata',
            respuestas_aceptables: ['suitsetata'],
            pista: 'En el presente impersonal negativo con "ei", la terminación "-takse" se acorta a "-ta".',
            explicacion: 'Suitsetatakse (se fuma) → ei suitsetata (no se fuma).',
            puntos_xp: 25
          },
          {
            id: 'ex-rep-404',
            tipo: 'completar',
            instruccion: 'Palun ________ (avama, 2pl/Teie) see dokument, aga ärge ________ (kustutama, 2pl/Teie) midagi!',
            palabra_base: 'avama / kustutama',
            contexto_oracion: 'Palun ___ (avama) see dokument, aga ärge ___ (kustutama) midagi!',
            respuesta_correcta: 'avage, kustutage',
            respuestas_aceptables: ['avage, kustutage', 'avage kustutage', 'avage'],
            pista: 'El imperativo formal (Teie) añade "-ge" a la raíz del infinitivo -da.',
            explicacion: 'Avage! (¡Abra/Abran!) y Ärge kustutage! (¡No borre/borren!).',
            puntos_xp: 25
          }
        ]
      }
    ]
  },
  {
    id: 'f1000000-0000-0000-0000-000000000010',
    slug: 'repaso-textos-b1-harno',
    titulo: 'Töövihik: Taller de Lectura y Textos Complejos (Lec 81-90)',
    subtitulo: 'Comprensión Escrita, Posposiciones y Conectores de Examen',
    nivel: 'B1',
    categoria: 'repaso',
    tiempo_estimado: 40,
    descripcion: 'Análisis de textos auténticos de medios de comunicación estonios (ERR, Postimees) y resolución de preguntas tipo examen HARNO.',
    icono: 'BookOpen',
    color: '#0072CE',
    tags: ['repaso', 'textos', 'harno', 'B1'],
    lectura_teorica: {
      titulo_lectura: 'Estrategias de Comprensión Lectora B1',
      subtitulo: 'Técnicas para identificar la idea principal y detalles específicos',
      texto_estonio: 'B1 taseme lugemistekstides pööra tähelepanu sidesõnadele (kuigi, sellepärast et, vaatamata sellele) ja tagasõnadele. Need määravad lause loogilise struktuuri.',
      traduccion_espanol: 'En textos de nivel B1 presta atención a los conectores y posposiciones, ya que definen la estructura lógica del mensaje.',
      notas_gramaticales: [
        { frase_estonia: 'vaatamata sellele et...', caso: 'Conectores Complejos', explicacion: 'Significa "a pesar de que..." y suele introducir una oración subordinada.' }
      ]
    },
    secciones: [
      {
        id: 'sec-rep5-1',
        slug: 'comprension-textos',
        titulo: 'Parte 1: Conectores, Posposiciones y Objeto Directo B1',
        instrucciones: 'Elige la posposición, conector o caso adecuado según el contexto.',
        ejercicios: [
          {
            id: 'ex-rep-501',
            tipo: 'completar',
            instruccion: 'Me kohtume vana teatri ________ (ees).',
            palabra_base: 'ees',
            contexto_oracion: 'Me kohtume vana teatri ___ (ees).',
            respuesta_correcta: 'ees',
            respuestas_aceptables: ['ees'],
            pista: 'Posposición que significa "delante de".',
            explicacion: 'Teatri ees = Delante del teatro (rige genitivo teatri).',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-502',
            tipo: 'completar',
            instruccion: 'Peeter parandas eile ________ (oma) autot, mitte ________ (tema) autot.',
            palabra_base: 'oma / tema',
            contexto_oracion: 'Peeter parandas eile ___ (propio) autot, mitte ___ (de otro) autot.',
            respuesta_correcta: 'oma, tema',
            respuestas_aceptables: ['oma, tema', 'oma tema', 'oma'],
            pista: 'Cuando el sujeto (Peeter) es el dueño, es obligatorio "oma"; cuando el dueño es otro hombre, se usa "tema".',
            explicacion: 'Oma autot (su propio coche) vs tema autot (el coche de él).',
            puntos_xp: 20
          },
          {
            id: 'ex-rep-503',
            tipo: 'completar',
            instruccion: 'Eile allkirjastati koosolekul uus ________ (leping).',
            palabra_base: 'leping',
            contexto_oracion: 'Eile allkirjastati koosolekul uus ___ (leping).',
            respuesta_correcta: 'leping',
            respuestas_aceptables: ['leping'],
            pista: 'Con un verbo en voz impersonal afirmativa ("allkirjastati"), el Objeto Total singular va en Nominativo.',
            explicacion: 'Allkirjastati uus leping = Se firmó el nuevo contrato (Objeto Total en Nominativo).',
            puntos_xp: 25
          },
          {
            id: 'ex-rep-504',
            tipo: 'completar',
            instruccion: 'See on tarkvaraarendaja, ________ (kes, Comitativo -ga) ma töötan iga päev.',
            palabra_base: 'kes',
            contexto_oracion: 'See on tarkvaraarendaja, ___ (con quien) ma töötan iga päev.',
            respuesta_correcta: 'kellega',
            respuestas_aceptables: ['kellega'],
            pista: 'El pronombre relativo para personas ("kes") declinado en Comitativo (-ga) es "kellega".',
            explicacion: 'Arendaja, kellega ma töötan = El desarrollador con quien trabajo.',
            puntos_xp: 25
          }
        ]
      }
    ]
  },
  // ──────────────────────────────────────────────────────────────────────────
  // CUADERNO 11: ARQUETIPOS DE DECLINACIÓN Y GRADACIÓN CONSONÁNTICA (ASTMEVAHELDUS)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f1000000-0000-0000-0000-000000000011',
    slug: 'patrones-declinacion-gradacion-a2',
    titulo: 'Cuaderno: Patrones de Declinación y Gradación (Tüüpsõnad)',
    subtitulo: 'Las 3 Formas Base, Gradación Debilitante (kott), Cualitativa (tuba/pood), Inversa (mõte) y -si (vesi/uus)',
    nivel: 'A2',
    categoria: 'casos',
    tiempo_estimado: 35,
    descripcion: 'Domina el sistema morfológico que permite declinar cualquier palabra estonia en los 14 casos: aprende a identificar las 3 formas base (Nimetav, Omastav, Osastav) y aplica la gradación consonántica cuantitativa y cualitativa sin errores.',
    icono: 'Table',
    color: '#0072CE',
    tags: ['declinacion', 'gradacion', 'astmevaheldus', 'tuupsonad', 'A2'],
    lectura_teorica: {
      titulo_lectura: 'Grammatika Reeglid: Käändkonnad ja Astmevaheldus (Familias de Declinación y Gradación)',
      subtitulo: 'Cómo deducir los 14 casos a partir del Nominativo, Genitivo y Partitivo',
      texto_estonio: `Eesti keele nimisõnade ja omadussõnade käänamiseks on vaja teada kolme põhivormi: ainsuse nimetav (kes? mis?), ainsuse omastav (kelle? mille?) ja ainsuse osastav (keda? mida?). Kõik käänded alates neljandast käändest (sisseütlev -sse, seesütlev -s, seestütlev -st jne) ja ka mitmuse nimetav (-d) moodustatakse alati ainsuse omastava käände tüvest.

1. Nõrgenev astmevaheldus (kott -> koti -> kotti; tuba -> toa -> tuba). Nimetav ja osastav on tugevas astmes, aga omastav (ja käänded 4–14) on nõrgas astmes: kott -> kotis, pood -> poes, laud -> laual, tuba -> toas (aga lühike sisseütlev on tugev: tuppa, kotti, poodi).

2. Tugevnev astmevaheldus (mõte -> mõtte -> mõtet; ettevõte -> ettevõtte -> ettevõtet; ratas -> ratta -> ratast). Nimetav ja osastav on nõrgas astmes, aga omastav ja käänded 4–14 on tugevas astmes: hea mõte -> räägime sellest mõttest; uus toode -> uued tooted.

3. Sõnad lõpuga -si ja omadussõna "uus" (vesi -> vee -> vett -> vette; käsi -> käe -> kätt -> kätte; uus -> uue -> uut -> uude).`,
      traduccion_espanol: `Para declinar los sustantivos y adjetivos del idioma estonio es necesario conocer sus tres formas base: el nominativo singular (¿quién? ¿qué?), el genitivo singular (¿de quién? ¿de qué?) y el partitivo singular (¿a quién? ¿qué?). Todos los casos a partir del cuarto caso (ilativo -sse, inesivo -s, elativo -st, etc.) y también el nominativo plural (-d) se construyen siempre sobre la raíz del genitivo singular.

1. Gradación debilitante (kott -> koti -> kotti; tuba -> toa -> tuba). El nominativo y el partitivo están en grado fuerte, pero el genitivo (y los casos 4 al 14) están en grado débil: kott -> kotis (en la bolsa), pood -> poes (en la tienda), laud -> laual (en la mesa), tuba -> toas (en la habitación; aunque el ilativo corto es fuerte: tuppa, kotti, poodi).

2. Gradación fortalecedora o inversa (mõte -> mõtte -> mõtet; ettevõte -> ettevõtte -> ettevõtet; ratas -> ratta -> ratast). El nominativo y el partitivo están en grado débil, pero el genitivo y los casos 4 al 14 están en grado fuerte: hea mõte -> räägime sellest mõttest (hablamos de esta idea); uus toode -> uued tooted (nuevos productos).

3. Palabras terminadas en -si y el adjetivo "uus" (vesi -> vee -> vett -> vette; käsi -> käe -> kätt -> kätte; uus -> uue -> uut -> uude).`,
      notas_gramaticales: [
        {
          frase_estonia: 'kott -> koti -> kotis (Nõrgenev)',
          caso: 'Gradación Cuantitativa (pp/tt/kk → p/t/k)',
          explicacion: 'En palabras con doble oclusiva como kott, kapp, pakk, lukk, el Genitivo pierde una consonante (koti, kapi, paki) y sobre esa raíz débil se forman todos los casos 4–14 y el plural -d.'
        },
        {
          frase_estonia: 'tuba -> toa -> toas / tuppa (Laadivaheldus)',
          caso: 'Gradación Cualitativa (b/d/g → ∅)',
          explicacion: 'La oclusiva intervocálica desaparece en el Genitivo (tuba → toa, pood → poe, viga → vea, aeg → aja).'
        },
        {
          frase_estonia: 'mõte -> mõtte -> mõttes (Tugevnev)',
          caso: 'Gradación Inversa (t → tt)',
          explicacion: 'En sustantivos terminados en -e (mõte, ettevõte, toode) y -as (ratas, hammas), el Genitivo se fortalece duplicando la consonante.'
        }
      ]
    },
    modulo_oral_audio: {
      titulo: 'Kuulamine ja Kõnelemine: Gradación y Patrones de Declinación',
      instrucciones: 'Escucha el contraste acústico entre el grado fuerte y el grado débil en cada oración.',
      ejemplos: [
        {
          frase_estonio: 'Minu sülearvuti on mustas kotis, aga ma panen raamatu suurde kotti.',
          traduccion_espanol: 'Mi portátil está en la mochila negra, pero pongo el libro en la mochila grande.',
          caso_o_enfoque: 'Contraste kotis (débil) vs kotti (fuerte)',
          fonetica_guia: 'Pronuncia "kotis" con una t breve y "kotti" reteniendo la doble tt.',
          nivel_dificultad: 'A2'
        },
        {
          frase_estonio: 'See on meie ettevõtte uus digitaalne toode.',
          traduccion_espanol: 'Este es el nuevo producto digital de nuestra empresa.',
          caso_o_enfoque: 'Gradación inversa (ettevõte → ettevõtte)',
          fonetica_guia: 'Marca con claridad la doble tt en "ettevõtte".',
          nivel_dificultad: 'A2'
        }
      ]
    },
    secciones: [
      {
        id: 'sec-decl-1',
        slug: 'gradacion-debilitante-cualitativa',
        titulo: 'Parte 1: Gradación Debilitante y Cualitativa (kott, kapp, tuba, pood, viga)',
        instrucciones: 'Declina la palabra entre paréntesis aplicando el grado débil o fuerte según el caso requerido.',
        ejercicios: [
          {
            id: 'ex-decl-101',
            tipo: 'completar',
            instruccion: 'Minu võtmed on selles suures ________ (kapp, Inesivo -s).',
            palabra_base: 'kapp',
            contexto_oracion: 'Minu võtmed on selles suures ___ (kapp).',
            respuesta_correcta: 'kapis',
            respuestas_aceptables: ['kapis'],
            pista: 'El Inesivo (-s) toma la raíz del Genitivo débil (pp → p: kapi-).',
            explicacion: 'Kapp (Nom.) → kapi (Gen. débil) → kapis (en el armario).',
            puntos_xp: 15
          },
          {
            id: 'ex-decl-102',
            tipo: 'completar',
            instruccion: 'Me ootame praegu kuuma ________ (tuba, Inesivo -s) ja viime kohvrid ________ (tuba, Illativo corto).',
            palabra_base: 'tuba',
            contexto_oracion: 'Me ootame ___ (en la habitación) ja viime kohvrid ___ (a la habitación).',
            respuesta_correcta: 'toas, tuppa',
            respuestas_aceptables: ['toas, tuppa', 'toas tuppa', 'toas'],
            pista: 'El Inesivo usa el Genitivo sin "b" (toas) y el Illativo corto duplica en "pp" (tuppa).',
            explicacion: 'Toas (en la habitación, Kus?) vs tuppa (hacia la habitación, Kuhu?).',
            puntos_xp: 20
          },
          {
            id: 'ex-decl-103',
            tipo: 'completar',
            instruccion: 'Arendaja parandas koodis kõik ________ (viga, Nominativo plural -d).',
            palabra_base: 'viga',
            contexto_oracion: 'Arendaja parandas koodis kõik ___ (viga).',
            respuesta_correcta: 'vead',
            respuestas_aceptables: ['vead'],
            pista: 'El Nominativo plural se forma desde el Genitivo singular de "viga", que es "vea".',
            explicacion: 'Viga → vea (Gen.) + -d = vead (los errores).',
            puntos_xp: 20
          },
          {
            id: 'ex-decl-104',
            tipo: 'completar',
            instruccion: 'Ma seisan vana ________ (sild, Genitivo: ld → ll) peal.',
            palabra_base: 'sild',
            contexto_oracion: 'Ma seisan vana ___ (sild) peal.',
            respuesta_correcta: 'silla',
            respuestas_aceptables: ['silla'],
            pista: 'La posposición "peal" exige Genitivo, donde "ld" se asimila a "ll".',
            explicacion: 'Sild (Nom.) → silla (Gen.) → silla peal (sobre el puente).',
            puntos_xp: 20
          }
        ]
      },
      {
        id: 'sec-decl-2',
        slug: 'gradacion-inversa-y-cambio-raiz',
        titulo: 'Parte 2: Gradación Inversa (mõte, ettevõte, ratas) y Raíz -si (vesi, käsi, uus)',
        instrucciones: 'Completa con la forma declinada correcta prestando atención al fortalecimiento consonántico o cambio de raíz.',
        ejercicios: [
          {
            id: 'ex-decl-201',
            tipo: 'completar',
            instruccion: 'Ma töötan ühes rahvusvahelises Eesti ________ (ettevõte, Inesivo -s).',
            palabra_base: 'ettevõte',
            contexto_oracion: 'Ma töötan ühes rahvusvahelises Eesti ___ (ettevõte).',
            respuesta_correcta: 'ettevõttes',
            respuestas_aceptables: ['ettevõttes'],
            pista: 'Gradación inversa: "ettevõte" fortalece la "t" a doble "tt" en Genitivo e Inesivo.',
            explicacion: 'Ettevõte (Nom.) → ettevõtte (Gen.) → ettevõttes (en la empresa).',
            puntos_xp: 20
          },
          {
            id: 'ex-decl-202',
            tipo: 'completar',
            instruccion: 'Suvel ma sõidan iga päev tööle ________ (jalgratas, Comitativo -ga).',
            palabra_base: 'jalgratas',
            contexto_oracion: 'Suvel ma sõidan iga päev tööle ___ (jalgratas).',
            respuesta_correcta: 'jalgrattaga',
            respuestas_aceptables: ['jalgrattaga'],
            pista: 'El Genitivo de "ratas" es "ratta" (con doble tt). Añade el sufijo de transporte "-ga".',
            explicacion: 'Jalgratas → jalgratta + -ga = jalgrattaga (en bicicleta).',
            puntos_xp: 20
          },
          {
            id: 'ex-decl-203',
            tipo: 'completar',
            instruccion: 'Palun anna mulle pudel külma ________ (vesi, Partitivo) ja soovime kõigile head ________ (uus, Partitivo) aastat!',
            palabra_base: 'vesi / uus',
            contexto_oracion: 'Palun anna mulle pudel külma ___ (vesi) ja soovime head ___ (uus) aastat!',
            respuesta_correcta: 'vett, uut',
            respuestas_aceptables: ['vett, uut', 'vett uut', 'vett'],
            pista: 'El Partitivo de "vesi" es "vett" y el Partitivo de "uus" es "uut".',
            explicacion: 'Külma vett (agua fría) y Head uut aastat! (¡Feliz Año Nuevo!).',
            puntos_xp: 25
          },
          {
            id: 'ex-decl-204',
            tipo: 'completar',
            instruccion: 'Meie meeskond haldab kümneid ________ (server, Partitivo plural).',
            palabra_base: 'server',
            contexto_oracion: 'Meie meeskond haldab kümneid ___ (server).',
            respuesta_correcta: 'servereid',
            respuestas_aceptables: ['servereid'],
            pista: 'Los préstamos técnicos con Genitivo en "-i" (serveri) forman su Partitivo plural en "-eid".',
            explicacion: 'Server → serveri → servereid (Partitivo plural).',
            puntos_xp: 25
          }
        ]
      }
    ]
  },
  {
    id: 'f1000000-0000-0000-0000-000000000012',
    slug: 'estructura-oracion-sintaxis-a2',
    titulo: 'Cuaderno: Estructura de la Oración, Posesión y Sintaxis',
    subtitulo: 'Orden SVO, Regla V2, posesión Mul on, números con partitivo, adjetivos y conectores',
    nivel: 'A2',
    categoria: 'sintaxis',
    tiempo_estimado: 35,
    descripcion: 'Cuaderno pedagógico de sintaxis estonia práctica. Domina el orden canónico SVO, las preguntas con Kas, la negación en presente y pasado, la inversión V2 cuando un adverbio abre la oración (Täna lähen ma), la construcción de posesión (Mul on + Nom vs Mul ei ole + Part), la regla cardinal con partitivo singular (kaks autot) con verbo singular, la concordancia y comparación de adjetivos, el marco verbal (verbiraam) con infinitivos y partículas al final, y los conectores subordinados con uso obligatorio de la coma (, et / , sest / , aga vs , vaid).',
    icono: 'GitBranch',
    color: '#0072CE',
    tags: ['sintaxis', 'oracion', 'V2', 'mul-on', 'A2', 'B1', 'verbiraam'],
    lectura_teorica: {
      titulo_lectura: 'Grammatika Reeglid: Lauseehitus, omamine ja sõnajärg (Reglas de Sintaxis y Estructura)',
      subtitulo: 'Guía práctica: SVO, Regla V2, Construcción Posesiva, Numerales, Marco Verbal y Conectores con Coma',
      texto_estonio: `Eesti keele lauseehituse vundament toetub kindlatele põhireeglitele, mis tagavad kõne selguse ja grammatilise korrektsuse:

1. Neutraalne sõnajärg (SVO) ja küsimused: Tavalises jaatavas lauses on järjestus Alus + Öeldis + Sihitis/Määrus (nt "Jaan loeb raamatut"). Üldküsimus algab partikliga "Kas" ja säilitab aluse ja öeldise järjestuse ("Kas Jaan loeb raamatut?"). Eitus moodustatakse partikliga "ei" koos tüvevormiga olevikus ("Jaan ei loe") või nud-kesksõnaga lihtminevikus ("Jaan ei lugenud").

2. V2-reegel (Tegusõna teisel kohal): Kui lause algab määrsõna, aja- või kohamäärusega, liigub pöördeline tegusõna kohustuslikult teisele positsioonile ja alus jääb selle taha (nt "Täna lähen ma arsti juurde", mitte *"Täna ma lähen...").

3. Omamistarind ("Mul on" / "Mul ei ole"): Eesti keeles puudub tegusõna "omama" igapäevases kasutuses. Posesiooni väljendab Adessiiv (-l) + "on" + Nimetav jaatavas lauses ("Mul on uus auto"). Eitavas lauses nõuab "ei ole" kohustuslikult Osastavat (Partitiiv) käänet ("Mul ei ole uut autot").

4. Arvsõna ja osastava reegel: Arvsõnad alates kahest (2, 3, 4...) nõuavad nimisõna ainsuse osastavas käändes ("üks pilet" -> "kaks piletit", "kolm suurt maja"). Tähtis: lause alusena nõuab selline fraas alati ainsuse 3. isiku tegusõna ("Laual on viis raamatut", mitte *"on-vad").

5. Verbiraam (Lause raamkonstruktsioon): Liitöeldise puhul paikneb pöördeline abitegusõna lause alguses (teisel kohal), samas kui pöördumatu põhivorm (da-infinitiiv, nud/tud kesksõna või ühendverbi partikkel) liigub lause absoluutsesse lõppu (nt "Ma pean selle pika raporti täna õhtuks valmis kirjutama").

6. Sidesõnad ja kohustuslik koma: Eesti keeles eraldatakse kõrvallause pealausest alati komaga enne siduvat sõna (, et, , sest, , kui, , kuigi, , miks). Vastandavate sidesõnade puhul: "aga" väljendab piirangut ("Ta õpib palju, aga ei sooritanud eksamit"), samas kui "vaid" parandab eituse järel kehtiva tõe ("See pole viga, vaid teadlik otsus").`,
      traduccion_espanol: `Los cimientos de la arquitectura oracional estonia se apoyan en reglas estrictas que garantizan naturalidad y precisión:

1. Orden Canónico SVO y Preguntas: La oración afirmativa neutra sigue Sujeto + Verbo + Objeto ("Jaan loeb raamatut"). La pregunta de confirmación (sí/no) se inicia con la partícula "Kas" sin alterar el orden ("Kas Jaan loeb raamatut?"). La negación une la partícula "ei" con la raíz sin sufijo en presente ("Jaan ei loe") o el participio en "-nud" en pretérito ("Jaan ei lugenud").

2. Regla V2 (Verbo en Segunda Posición): Si un adverbio, circunstancial de tiempo o lugar encabeza la oración, el verbo conjugado pasa obligatoriamente a la segunda posición sintáctica, desplazando al sujeto detrás de él ("Täna lähen ma arsti juurde" = Hoy voy yo al médico; nunca *"Täna ma lähen...").

3. Estructura de Posesión ("Mul on" vs "Mul ei ole"): En estonio no se usa el verbo "tener". Se expresa con Adesivo (-l) + "on" + Nominativo en afirmativo ("Mul on uus auto" = Tengo un coche nuevo). En negativo, la ausencia absoluta de "ei ole" exige obligatoriamente Partitivo ("Mul ei ole uut autot" = No tengo coche nuevo).

4. Regla Numeral + Partitivo Singular: A partir del número 2 (2, 3, 4...), el sustantivo va obligatoriamente en Partitivo singular ("üks pilet" -> "kaks piletit"). Si esta frase funciona como sujeto, el verbo permanece siempre en 3ª persona singular ("Laual on viis raamatut").

5. Marco Verbal (Verbiraam): En perífrasis y tiempos compuestos, el verbo auxiliar conjugado ocupa la 2ª posición, mientras que el infinitivo en -da, participio o partícula separable se desplaza hasta el final absoluto de la cláusula ("Ma pean selle pika raporti täna õhtuks valmis kirjutama").

6. Conectores Subordinados y Coma Obligatoria: Es obligatoria la coma antes de conjunciones subordinadas (, et, , sest, , kui, , kuigi). En el contraste: "aga" significa "pero/sin embargo" ("Ta õpib palju, aga ei sooritanud eksamit"), mientras que "vaid" corrige una afirmación tras una negación previa ("See pole viga, vaid teadlik otsus" = No es un error, sino una decisión consciente).`,
      notas_gramaticales: [
        {
          frase_estonia: 'Täna lähen ma (V2-reegel)',
          caso: 'Inversión Sintáctica V2',
          explicacion: 'Al adelantar "Täna" (elemento 1), el verbo conjugado "lähen" debe ocupar el elemento 2, obligando al pronombre "ma" a pasar al tercer lugar.'
        },
        {
          frase_estonia: 'Mul on (Nom) vs Mul ei ole (Part)',
          caso: 'Contraste de Posesión y Negación',
          explicacion: 'En afirmativa el objeto poseído es sujeto gramatical en Nominativo (ilus koer). Al negar con "ei ole", se disuelve la existencia y el objeto pasa a Partitivo obligatorio (ilusat koera).'
        },
        {
          frase_estonia: 'kaks tundi / viis eurot + ainsuse pöördevorm',
          caso: 'Numeral Cardinal + Partitivo Singular',
          explicacion: 'Los números ≥ 2 siempre exigen Partitivo Singular y el verbo se conjuga en 3ª persona singular, nunca en plural.'
        },
        {
          frase_estonia: 'mitte aga, vaid vaid (mitte X, vaid Y)',
          caso: 'Diferencia entre "aga" (pero) y "vaid" (sino)',
          explicacion: '"Aga" añade una restricción tras afirmativa o negativa. "Vaid" se utiliza exclusivamente tras una negación para sustituir lo negado por la realidad verdadera (no esto, sino aquello).'
        }
      ]
    },
    secciones: [
      {
        id: 'sec-sint-1',
        slug: 'orden-svo-pregunta-kas-y-regla-v2',
        titulo: 'Parte 1: Orden de la Oración, Pregunta Kas y Regla V2',
        instrucciones: 'Aplica las reglas de posición del verbo, formulación de preguntas con Kas e inversión obligatoria V2.',
        ejercicios: [
          {
            id: 'ex-sint-101',
            tipo: 'completar',
            instruccion: 'Si la frase empieza con "Hommikul" (Por la mañana), ¿cómo se ordena el verbo "jooma" (presente: ma joon) y el pronombre "ma"?: Hommikul ________ (juua, ma) maitsvat kohvi.',
            palabra_base: 'joon ma',
            contexto_oracion: 'Hommikul ___ maitsvat kohvi.',
            respuesta_correcta: 'joon ma',
            respuestas_aceptables: ['joon ma', 'joon'],
            pista: 'Regla V2: después del circunstancial "Hommikul", el verbo conjugado ocupa el segundo lugar (joon) seguido del sujeto (ma).',
            explicacion: 'Regla V2: Hommikul (1) joon (2) ma (3) kohvi.',
            puntos_xp: 20
          },
          {
            id: 'ex-sint-102',
            tipo: 'completar',
            instruccion: 'Transforma la afirmación "Laura elab Tartus" en pregunta de confirmación estándar agregando la partícula interrogativa al inicio: ________ Laura Tartus?',
            palabra_base: 'elab',
            contexto_oracion: '___ Laura elab Tartus?',
            respuesta_correcta: 'Kas',
            respuestas_aceptables: ['kas', 'Kas'],
            pista: 'En estonio, las preguntas generales de sí/no comienzan con la partícula "Kas".',
            explicacion: 'Kas Laura elab Tartus? = ¿Laura vive en Tartu?',
            puntos_xp: 20
          },
          {
            id: 'ex-sint-103',
            tipo: 'completar',
            instruccion: 'Nega la acción en tiempo presente con el verbo "saama" (comprender): Ma ei ________ (aru saama) sellest reeglist.',
            palabra_base: 'aru saa',
            contexto_oracion: 'Ma ei ___ sellest reeglist.',
            respuesta_correcta: 'saa aru',
            respuestas_aceptables: ['saa aru', 'saa'],
            pista: 'La negación presente usa "ei" + raíz presente sin sufijo (-a/-b). En el verbo "aru saama", el orden es "ei saa aru".',
            explicacion: 'Ma ei saa aru = No entiendo (presente negativo).',
            puntos_xp: 20
          },
          {
            id: 'ex-sint-104',
            tipo: 'completar',
            instruccion: 'Aplica la regla V2 con "Eile" (ayer) y el pretérito del verbo "ostma" (yo compré = ostsin): Eile ________ (ostma, ma) uue sülearvuti.',
            palabra_base: 'ostsin ma',
            contexto_oracion: 'Eile ___ uue sülearvuti.',
            respuesta_correcta: 'ostsin ma',
            respuestas_aceptables: ['ostsin ma', 'ostsin'],
            pista: 'Eile ocupa la posición 1. El verbo conjugado "ostsin" debe ir en posición 2, seguido por "ma".',
            explicacion: 'Eile (1) ostsin (2) ma (3) uue sülearvuti.',
            puntos_xp: 25
          }
        ]
      },
      {
        id: 'sec-sint-2',
        slug: 'posesion-mul-on-y-numerales-con-partitivo',
        titulo: 'Parte 2: Posesión (Mul on / Mul ei ole) y Numerales Cardinales',
        instrucciones: 'Domina el caso del poseedor (Adessiv -l), el cambio a Partitivo en la negación y la regla con números ≥ 2.',
        ejercicios: [
          {
            id: 'ex-sint-201',
            tipo: 'completar',
            instruccion: 'Indica que Martin tiene una hermana (õde): Martin________ on noor õde.',
            palabra_base: 'Martinil',
            contexto_oracion: 'Martin___ on noor õde.',
            respuesta_correcta: 'il',
            respuestas_aceptables: ['il', 'Martinil'],
            pista: 'El poseedor toma el caso Adesivo (-l o -il). Martin termina en consonante -> Martinil.',
            explicacion: 'Martinil on noor õde = Martin tiene una hermana menor.',
            puntos_xp: 20
          },
          {
            id: 'ex-sint-202',
            tipo: 'completar',
            instruccion: 'En afirmativo: "Mul on vaba aeg" (Tengo tiempo libre). Al negar con "ei ole", declina "vaba aeg" en Partitivo: Mul ei ole ________ (vaba aeg).',
            palabra_base: 'vaba aega',
            contexto_oracion: 'Mul ei ole ___ (vaba aeg).',
            respuesta_correcta: 'vaba aega',
            respuestas_aceptables: ['vaba aega', 'aega'],
            pista: '"Vaba" no cambia o permanece en forma base, pero "aeg" en Partitivo añade "-a" (aega).',
            explicacion: 'Mul ei ole vaba aega = No tengo tiempo libre (Partitivo por negación de posesión).',
            puntos_xp: 25
          },
          {
            id: 'ex-sint-203',
            tipo: 'completar',
            instruccion: 'Aplica la regla numérica para "tres gatos" (kass -> Partitivo singular): Minu naabril on kolm ________ (kass).',
            palabra_base: 'kassi',
            contexto_oracion: 'Minu naabril on kolm ___ (kass).',
            respuesta_correcta: 'kassi',
            respuestas_aceptables: ['kassi'],
            pista: 'A partir de 2, el sustantivo va en Partitivo Singular. El Partitivo de "kass" es "kassi".',
            explicacion: 'Kolm kassi (tres gatos, Partitivo Singular).',
            puntos_xp: 20
          },
          {
            id: 'ex-sint-204',
            tipo: 'completar',
            instruccion: 'Completa el verbo adecuado (on / on-vad): Riiulil ________ (olema, 3. p) seitse huvitavat raamatut.',
            palabra_base: 'on',
            contexto_oracion: 'Riiulil ___ seitse huvitavat raamatut.',
            respuesta_correcta: 'on',
            respuestas_aceptables: ['on'],
            pista: 'Con numerales que rigen Partitivo singular, el verbo permanece siempre en 3ª persona del singular (on).',
            explicacion: 'Riiulil on seitse raamatut = En el estante hay siete libros.',
            puntos_xp: 20
          }
        ]
      },
      {
        id: 'sec-sint-3',
        slug: 'verbiraam-comparativos-y-conectores-con-coma',
        titulo: 'Parte 3: Marco Verbal (Verbiraam), Comparación y Conectores con Coma',
        instrucciones: 'Organiza oraciones con verbos en el extremo final, usa grados de adjetivos y distingue "aga" de "vaid".',
        ejercicios: [
          {
            id: 'ex-sint-301',
            tipo: 'completar',
            instruccion: 'En el marco verbal, el infinitivo da se coloca al final: "Ma tahan täna õhtul kindlasti kinno ________ (minema, da-infinitivo)".',
            palabra_base: 'minna',
            contexto_oracion: 'Ma tahan täna õhtul kindlasti kinno ___ (minema).',
            respuesta_correcta: 'minna',
            respuestas_aceptables: ['minna'],
            pista: 'El da-infinitivo de "minema" es "minna" y cierra la estructura oracional al final.',
            explicacion: 'Verbiraam: Tahan (2º lugar) ... minna (cierre final).',
            puntos_xp: 20
          },
          {
            id: 'ex-sint-302',
            tipo: 'completar',
            instruccion: 'Forma el comparativo del adjetivo "kiire" (rápido): See uus rong on palju ________ (kiire) kui vana buss.',
            palabra_base: 'kiirem',
            contexto_oracion: 'See uus rong on palju ___ (kiire) kui vana buss.',
            respuesta_correcta: 'kiirem',
            respuestas_aceptables: ['kiirem'],
            pista: 'El comparativo se forma agregando "-m" a la raíz del Genitivo singular (kiire + m).',
            explicacion: 'Kiire -> kiirem (más rápido). Kui introduce el segundo término de comparación.',
            puntos_xp: 20
          },
          {
            id: 'ex-sint-303',
            tipo: 'completar',
            instruccion: 'Elige la conjunción correcta ("aga" o "vaid"): See ei ole minu telefon, ________ (sino) minu kolleegi oma.',
            palabra_base: 'vaid',
            contexto_oracion: 'See ei ole minu telefon, ___ minu kolleegi oma.',
            respuesta_correcta: 'vaid',
            respuestas_aceptables: ['vaid'],
            pista: 'Después de una negación ("ei ole"), para corregir diciendo "no esto, SINO aquello", se usa "vaid".',
            explicacion: '"Vaid" = sino (corrección tras negación). "Aga" = pero (contraste restrictivo).',
            puntos_xp: 25
          },
          {
            id: 'ex-sint-304',
            tipo: 'completar',
            instruccion: 'Subordinación causal con coma obligatoria: Me jääme täna koju, ________ (porque) väljas sajab tugevat vihma.',
            palabra_base: 'sest',
            contexto_oracion: 'Me jääme täna koju, ___ väljas sajab tugevat vihma.',
            respuesta_correcta: 'sest',
            respuestas_aceptables: ['sest'],
            pista: 'La conjunción subordinante estonia para "porque / ya que" que lleva coma previa obligatoria es "sest".',
            explicacion: '..., sest väljas sajab vihma = ..., porque afuera llueve fuerte.',
            puntos_xp: 20
          }
        ]
      }
    ]
  }
];

export default WORKBOOKS_CATALOG;
