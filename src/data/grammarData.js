// Datos canónicos y pedagógicos completos de los 14 Casos del Estonio y Reglas Gramaticales
// Fuente maestra para la Academia de Gramática y Cuaderno de Ejercicios de Keeleleek

export const ESTONIAN_CASES = [
  {
    id: 1,
    numero: 1,
    slug: 'nimetav',
    nombre_estonio: 'Nimetav',
    nombre_espanol: 'Nominativo',
    pregunta: 'Kes? Mis? (¿Quién? ¿Qué?)',
    terminacion: 'Forma base (sin sufijo)',
    categoria: 'gramatical',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Bookmark',
    descripcion: 'Es la forma del diccionario y el sujeto de la oración. Expresa quién realiza la acción o identifica a la persona/objeto.',
    regla: 'Para sustantivos en singular, es la forma básica. En plural siempre termina en "-d".',
    ejemplo_singular: {
      estonio: 'See on ilus maja.',
      espanol: 'Esta es una casa bonita.',
      palabra_base: 'maja',
      forma: 'maja'
    },
    ejemplo_plural: {
      estonio: 'Need on ilusad majad.',
      espanol: 'Estas son casas bonitas.',
      palabra_base: 'maja',
      forma: 'majad'
    },
    ejemplo_profesional: {
      estonio: 'Uus server töötab hästi.',
      espanol: 'El nuevo servidor funciona bien.',
      palabra_base: 'server',
      forma: 'server'
    },
    errores_frecuentes: 'Usar nominativo para el objeto cuando la acción está incompleta o después de negación (en esos casos se debe usar partitivo).'
  },
  {
    id: 2,
    numero: 2,
    slug: 'omastav',
    nombre_estonio: 'Omastav',
    nombre_espanol: 'Genitivo',
    pregunta: 'Kelle? Mille? (¿De quién? ¿De qué?)',
    terminacion: 'Termina en vocal (base para los demás casos)',
    categoria: 'gramatical',
    nivel: 'A1',
    color: '#0284C7',
    icono: 'Key',
    descripcion: 'Expresa posesión ("de...") y es el caso fundamental del estonio: la raíz del genitivo singular se utiliza para construir los casos del 4 al 14.',
    regla: 'La forma singular siempre termina en vocal. El plural de posesión suele terminar en "-de" o "-te". También se usa para el objeto total en singular.',
    ejemplo_singular: {
      estonio: 'See on minu sõbra auto.',
      espanol: 'Este es el coche de mi amigo.',
      palabra_base: 'sõber',
      forma: 'sõbra'
    },
    ejemplo_plural: {
      estonio: 'See on õpilaste klassiruum.',
      espanol: 'Esta es el aula de los estudiantes.',
      palabra_base: 'õpilane',
      forma: 'õpilaste'
    },
    ejemplo_profesional: {
      estonio: 'Ettevõtte koodibaas on turvaline.',
      espanol: 'La base de código de la empresa es segura.',
      palabra_base: 'ettevõte',
      forma: 'ettevõtte'
    },
    errores_frecuentes: 'Olvidar que las posposiciones (ees, taga, peal, all) siempre rigen caso genitivo.'
  },
  {
    id: 3,
    numero: 3,
    slug: 'osastav',
    nombre_estonio: 'Osastav',
    nombre_espanol: 'Partitivo',
    pregunta: 'Keda? Mida? (¿A quién? ¿Qué cantidad de qué?)',
    terminacion: '-t, -d o vocal alargada',
    categoria: 'gramatical',
    nivel: 'A1',
    color: '#0EA5E9',
    icono: 'PieChart',
    descripcion: 'Indica cantidad indefinida, objeto parcial (acción no terminada), negación o el caso que sigue después de los números superiores a uno.',
    regla: 'Se usa obligatoriamente: 1) Después de números (kaks raamatut), 2) Con negación (mul ei ole aega), 3) Objeto incompleto (ma loen raamatut).',
    ejemplo_singular: {
      estonio: 'Ma joon kuuma kohvi.',
      espanol: 'Bebo café caliente (cantidad parcial).',
      palabra_base: 'kohv',
      forma: 'kohvi'
    },
    ejemplo_plural: {
      estonio: 'Laual on palju raamatuid.',
      espanol: 'En la mesa hay muchos libros.',
      palabra_base: 'raamat',
      forma: 'raamatuid'
    },
    ejemplo_profesional: {
      estonio: 'Me vajame rohkem aega testimiseks.',
      espanol: 'Necesitamos más tiempo para las pruebas.',
      palabra_base: 'aeg',
      forma: 'aega'
    },
    errores_frecuentes: 'No usar partitivo después de negación (ej. decir *"mul ei ole auto"* en vez de *"mul ei ole autot"*).'
  },
  {
    id: 4,
    numero: 4,
    slug: 'sisseytlev',
    nombre_estonio: 'Sisseütlev',
    nombre_espanol: 'Illativo',
    pregunta: 'Kellesse? Millesse? Kuhu? (¿Hacia el interior de qué? ¿Adónde?)',
    terminacion: '-sse (o forma corta irregular)',
    categoria: 'interior',
    nivel: 'A1',
    color: '#10B981',
    icono: 'ArrowDownRight',
    descripcion: 'Indica movimiento hacia el interior de un espacio cerrado o estado.',
    regla: 'Sufijo estándar "-sse" añadido a la raíz genitiva. Muchas palabras cotidianas tienen forma corta (kool → kooli, maja → majja, linn → linna).',
    ejemplo_singular: {
      estonio: 'Ma lähen uude majja / majasse.',
      espanol: 'Voy a entrar a la nueva casa.',
      palabra_base: 'maja',
      forma: 'majja'
    },
    ejemplo_plural: {
      estonio: 'Me paneme andmed serveritesse.',
      espanol: 'Ponemos los datos en los servidores.',
      palabra_base: 'server',
      forma: 'serveritesse'
    },
    ejemplo_profesional: {
      estonio: 'Logi sisse süsteemi.',
      espanol: 'Inicia sesión en el sistema.',
      palabra_base: 'süsteem',
      forma: 'süsteemi'
    },
    errores_frecuentes: 'Confundir illativo (entrar a) con alativo (ir hacia una superficie o persona).'
  },
  {
    id: 5,
    numero: 5,
    slug: 'seesytlev',
    nombre_estonio: 'Seesütlev',
    nombre_espanol: 'Inesivo',
    pregunta: 'Kelles? Milles? Kus? (¿En el interior de qué? ¿Dónde?)',
    terminacion: '-s',
    categoria: 'interior',
    nivel: 'A1',
    color: '#059669',
    icono: 'Box',
    descripcion: 'Indica ubicación estática dentro de un lugar cerrado o recipiente.',
    regla: 'Se forma añadiendo "-s" a la raíz del genitivo singular. En plural se añade a la raíz plural.',
    ejemplo_singular: {
      estonio: 'Ma elan ja töötan Tallinnas.',
      espanol: 'Vivo y trabajo en Tallin.',
      palabra_base: 'Tallinn',
      forma: 'Tallinnas'
    },
    ejemplo_plural: {
      estonio: 'Failid asuvad nendes kaustades.',
      espanol: 'Los archivos se encuentran en esas carpetas.',
      palabra_base: 'kaust',
      forma: 'kaustades'
    },
    ejemplo_profesional: {
      estonio: 'Viga on selles koodireas.',
      espanol: 'El error está en esta línea de código.',
      palabra_base: 'koodirida',
      forma: 'koodireas'
    },
    errores_frecuentes: 'Olvidar que algunas ciudades estonias usan el caso adesivo (-l) en vez de inesivo (-s), por ejemplo Tartu → Tartus pero Pärnu → Pärnus, mientras Tapa → Tapal.'
  },
  {
    id: 6,
    numero: 6,
    slug: 'seestytlev',
    nombre_estonio: 'Seestütlev',
    nombre_espanol: 'Elativo',
    pregunta: 'Kellest? Millest? Kust? (¿De/desde el interior de qué? ¿De qué tema?)',
    terminacion: '-st',
    categoria: 'interior',
    nivel: 'A1',
    color: '#047857',
    icono: 'ArrowUpRight',
    descripcion: 'Expresa origen o salida desde el interior de un lugar. También se usa para indicar de qué tema se habla o de qué material está hecho algo.',
    regla: 'Se forma añadiendo "-st" al genitivo singular.',
    ejemplo_singular: {
      estonio: 'Ma tulen praegu kontorist.',
      espanol: 'Vengo ahora mismo de la oficina.',
      palabra_base: 'kontor',
      forma: 'kontorist'
    },
    ejemplo_plural: {
      estonio: 'Maja on tehtud vanadest kividest.',
      espanol: 'La casa está hecha de piedras antiguas.',
      palabra_base: 'kivi',
      forma: 'kividest'
    },
    ejemplo_profesional: {
      estonio: 'Me räägime uuest projektist.',
      espanol: 'Estamos hablando del nuevo proyecto.',
      palabra_base: 'projekt',
      forma: 'projektist'
    },
    errores_frecuentes: 'No usar elativo con el verbo "rääkima" (hablar de algo: räägime Eestist).'
  },
  {
    id: 7,
    numero: 7,
    slug: 'alaleutlev',
    nombre_estonio: 'Alaleütlev',
    nombre_espanol: 'Alativo',
    pregunta: 'Kellele? Millele? Kuhu? (¿Hacia qué superficie? ¿A quién?)',
    terminacion: '-le',
    categoria: 'exterior',
    nivel: 'A2',
    color: '#F59E0B',
    icono: 'CornerDownRight',
    descripcion: 'Movimiento hacia una superficie abierta o hacia una persona (objeto indirecto / destinatario).',
    regla: 'Se añade "-le" al genitivo. Equivale al "a" o "hacia" del español cuando se da algo a alguien.',
    ejemplo_singular: {
      estonio: 'Pane raamat lauale.',
      espanol: 'Pon el libro sobre la mesa.',
      palabra_base: 'laud',
      forma: 'lauale'
    },
    ejemplo_plural: {
      estonio: 'Ma saatsin kirja kolleegidele.',
      espanol: 'Envié una carta a los colegas.',
      palabra_base: 'kolleeg',
      forma: 'kolleegidele'
    },
    ejemplo_profesional: {
      estonio: 'Anna see ülesanne arendajale.',
      espanol: 'Asigna esta tarea al desarrollador.',
      palabra_base: 'arendaja',
      forma: 'arendajale'
    },
    errores_frecuentes: 'Usar -sse con personas en vez de -le (decir a un amigo es "sõbrale", nunca "sõbrasse").'
  },
  {
    id: 8,
    numero: 8,
    slug: 'alalytlev',
    nombre_estonio: 'Alalütlev',
    nombre_espanol: 'Adesivo',
    pregunta: 'Kellel? Millel? Kus? (¿Sobre qué superficie? ¿Quién tiene?)',
    terminacion: '-l',
    categoria: 'exterior',
    nivel: 'A2',
    color: '#D97706',
    icono: 'Layers',
    descripcion: 'Ubicación sobre una superficie abierta y estructura de posesión "Mul on..." (Tengo...).',
    regla: 'Se forma con "-l" sobre el genitivo. Esencial para expresar tener: "Mul on" (yo tengo), "Sul on" (tú tienes).',
    ejemplo_singular: {
      estonio: 'Mul on täna palju tööd.',
      espanol: 'Tengo mucho trabajo hoy.',
      palabra_base: 'mina',
      forma: 'mul'
    },
    ejemplo_plural: {
      estonio: 'Tänavatel on palju lund.',
      espanol: 'En las calles hay mucha nieve.',
      palabra_base: 'tänav',
      forma: 'tänavatel'
    },
    ejemplo_profesional: {
      estonio: 'Meil on serveris uus funktsioon.',
      espanol: 'Tenemos una nueva función en el servidor.',
      palabra_base: 'meie',
      forma: 'meil'
    },
    errores_frecuentes: 'Buscar el verbo "tener" como en español. En estonio NO existe el verbo tener; se usa la estructura con adesivo: [Persona en adesivo] + on + [Objeto].'
  },
  {
    id: 9,
    numero: 9,
    slug: 'alaltutlev',
    nombre_estonio: 'Alaltütlev',
    nombre_espanol: 'Ablativo',
    pregunta: 'Kellelt? Millelt? Kust? (¿Desde la superficie de qué? ¿De parte de quién?)',
    terminacion: '-lt',
    categoria: 'exterior',
    nivel: 'A2',
    color: '#B45309',
    icono: 'ArrowUpLeft',
    descripcion: 'Movimiento de alejamiento desde una superficie o recibido de parte de una persona.',
    regla: 'Se añade "-lt" al genitivo singular o plural.',
    ejemplo_singular: {
      estonio: 'Võta tass laualt ära.',
      espanol: 'Quita la taza de la mesa.',
      palabra_base: 'laud',
      forma: 'laualt'
    },
    ejemplo_plural: {
      estonio: 'Sain kirja vanematelt.',
      espanol: 'Recibí una carta de mis padres.',
      palabra_base: 'vanemad',
      forma: 'vanematelt'
    },
    ejemplo_profesional: {
      estonio: 'Küsi luba tiimijuhilt.',
      espanol: 'Pide permiso al líder de equipo.',
      palabra_base: 'tiimijuht',
      forma: 'tiimijuhilt'
    },
    errores_frecuentes: 'Usar -st cuando se recibe algo de una persona (debe ser -lt).'
  },
  {
    id: 10,
    numero: 10,
    slug: 'saav',
    nombre_estonio: 'Saav',
    nombre_espanol: 'Translativo',
    pregunta: 'Kelleks? Milleks? (¿En qué se convierte? ¿Para qué fin?)',
    terminacion: '-ks',
    categoria: 'funcional',
    nivel: 'B1',
    color: '#8B5CF6',
    icono: 'RefreshCw',
    descripcion: 'Indica transformación, cambio de estado, resultado ("convertirse en...") o destino temporal.',
    regla: 'Se añade "-ks" al genitivo. Frecuente con verbos como "saama" (hacerse/llegar a ser) o "muutuma" (cambiar).',
    ejemplo_singular: {
      estonio: 'Ta tahab saada tarkvarainseneriks.',
      espanol: 'Él/Ella quiere convertirse en ingeniero de software.',
      palabra_base: 'tarkvarainsener',
      forma: 'tarkvarainseneriks'
    },
    ejemplo_plural: {
      estonio: 'Nad said headeks sõpradeks.',
      espanol: 'Se convirtieron en buenos amigos.',
      palabra_base: 'hea sõber',
      forma: 'headeks sõpradeks'
    },
    ejemplo_profesional: {
      estonio: 'See muutus suureks probleemiks.',
      espanol: 'Esto se convirtió en un gran problema.',
      palabra_base: 'suur probleem',
      forma: 'suureks probleemiks'
    },
    errores_frecuentes: 'Traducir literalmente "convertirse en" con inesivo (-s) en vez de usar el sufijo translativo (-ks).'
  },
  {
    id: 11,
    numero: 11,
    slug: 'rajav',
    nombre_estonio: 'Rajav',
    nombre_espanol: 'Terminativo',
    pregunta: 'Kellele? Milleni? (¿Hasta dónde? ¿Hasta cuándo?)',
    terminacion: '-ni',
    categoria: 'funcional',
    nivel: 'B1',
    color: '#7C3AED',
    icono: 'Flag',
    descripcion: 'Indica un límite espacial, temporal o numérico ("hasta...").',
    regla: 'Se añade "-ni" al genitivo singular o plural.',
    ejemplo_singular: {
      estonio: 'Me töötasime kella viieni.',
      espanol: 'Trabajamos hasta las cinco en punto.',
      palabra_base: 'kell viis',
      forma: 'kella viieni'
    },
    ejemplo_plural: {
      estonio: 'Me jooksime esimeste majadeni.',
      espanol: 'Corrimos hasta las primeras casas.',
      palabra_base: 'maja',
      forma: 'majadeni'
    },
    ejemplo_profesional: {
      estonio: 'Projekt kestab aasta lõpuni.',
      espanol: 'El proyecto dura hasta el fin de año.',
      palabra_base: 'aasta lõpp',
      forma: 'aasta lõpuni'
    },
    errores_frecuentes: 'Buscar una preposición española tipo "hasta". En estonio el sufijo "-ni" absorbe todo el significado.'
  },
  {
    id: 12,
    numero: 12,
    slug: 'olev',
    nombre_estonio: 'Olev',
    nombre_espanol: 'Esivo',
    pregunta: 'Kellena? Millena? (¿En calidad de qué? ¿Como qué?)',
    terminacion: '-na',
    categoria: 'funcional',
    nivel: 'B1',
    color: '#6D28D9',
    icono: 'UserCheck',
    descripcion: 'Expresa un estado temporal, rol o profesión mientras se realiza una acción ("como...", "en condición de...").',
    regla: 'Se añade "-na" al genitivo singular.',
    ejemplo_singular: {
      estonio: 'Ma töötan siin arendajana.',
      espanol: 'Trabajo aquí como desarrollador.',
      palabra_base: 'arendaja',
      forma: 'arendajana'
    },
    ejemplo_plural: {
      estonio: 'Noortena reisisime palju.',
      espanol: 'De jóvenes (como jóvenes) viajábamos mucho.',
      palabra_base: 'noor',
      forma: 'noortena'
    },
    ejemplo_profesional: {
      estonio: 'Konsultandina soovitan seda lahendust.',
      espanol: 'Como consultor, recomiendo esta solución.',
      palabra_base: 'konsultant',
      forma: 'konsultandina'
    },
    errores_frecuentes: 'Usar "nagu" (como comparación) para indicar profesión en lugar del sufijo esivo "-na".'
  },
  {
    id: 13,
    numero: 13,
    slug: 'ilmautlev',
    nombre_estonio: 'Ilmaütlev',
    nombre_espanol: 'Abesivo',
    pregunta: 'Kelleta? Milleta? (¿Sin quién? ¿Sin qué?)',
    terminacion: '-ta',
    categoria: 'funcional',
    nivel: 'A2',
    color: '#EC4899',
    icono: 'MinusCircle',
    descripcion: 'Expresa la falta, carencia o ausencia de algo ("sin...").',
    regla: 'Se añade "-ta" al genitivo. A veces se refuerza con la palabra previa "ilma" (ilma rahata = sin dinero).',
    ejemplo_singular: {
      estonio: 'Ma tulin tööle autota.',
      espanol: 'Vine al trabajo sin coche.',
      palabra_base: 'auto',
      forma: 'autota'
    },
    ejemplo_plural: {
      estonio: 'Raske on elada sõpradeta.',
      espanol: 'Es difícil vivir sin amigos.',
      palabra_base: 'sõber',
      forma: 'sõpradeta'
    },
    ejemplo_profesional: {
      estonio: 'Kood ei tööta ilma selle teegita.',
      espanol: 'El código no funciona sin esta librería.',
      palabra_base: 'teek',
      forma: 'teegita'
    },
    errores_frecuentes: 'Creer que "ilma" es suficiente por sí solo; incluso con "ilma", el sustantivo debe llevar "-ta".'
  },
  {
    id: 14,
    numero: 14,
    slug: 'kaasaütlev',
    nombre_estonio: 'Kaasaütlev',
    nombre_espanol: 'Comitativo',
    pregunta: 'Kellega? Millega? (¿Con quién? ¿Con qué instrumento/medio?)',
    terminacion: '-ga',
    categoria: 'funcional',
    nivel: 'A1',
    color: '#06B6D4',
    icono: 'Users',
    descripcion: 'Expresa compañía ("con alguien") o instrumento/medio ("con/en coche, con cuchara").',
    regla: 'Se añade "-ga" a la raíz del genitivo. Se usa tanto para personas (sõbraga = con un amigo) como para transporte (bussiga = en autobús) o herramientas.',
    ejemplo_singular: {
      estonio: 'Ma rääkisin eile oma juhiga.',
      espanol: 'Ayer hablé con mi jefe.',
      palabra_base: 'juht',
      forma: 'juhiga'
    },
    ejemplo_plural: {
      estonio: 'Läheme lastega loomaaeda.',
      espanol: 'Vamos con los niños al zoológico.',
      palabra_base: 'laps',
      forma: 'lastega'
    },
    ejemplo_profesional: {
      estonio: 'Me lahendame probleemi uue skriptiga.',
      espanol: 'Resolvemos el problema con un nuevo script.',
      palabra_base: 'skript',
      forma: 'skriptiga'
    },
    errores_frecuentes: 'Intentar usar la preposición "koos" sola. Si se usa "koos", el sustantivo igualmente debe terminar en "-ga" (koos sõbraga).'
  }
];

export const GRAMMAR_THEMES = [
  {
    id: 'fundamentos',
    title: 'Fundamentos y Sonidos',
    level: 'A1',
    description: 'Alfabeto de 27 letras, vocales únicas (ä, ö, ü, õ), consonantes dobles y los 3 grados de cantidad sonora.',
    topics: ['El Alfabeto', 'Vocales y Consonantes Largas', 'El sonido Õ', 'Gradación Consonántica Básica']
  },
  {
    id: 'pronombres',
    title: 'Pronombres y Posesivos',
    level: 'A1',
    description: 'Pronombres personales en forma larga y corta (ma / mina), posesivos genitivos y el reflexivo oma.',
    topics: ['Personales (Mina, Sina, Tema...)', 'Formas cortas (Ma, Sa, Ta)', 'Posesivos', 'Diferencia Minu vs Oma']
  },
  {
    id: 'verbos-basicos',
    title: 'Sistema Verbal: Presente y Negación',
    level: 'A1',
    description: 'Infinitivos en -ma y -da, conjugación en presente y la regla de oro de la negación estonia con "ei".',
    topics: ['Infinitivo -ma vs -da', 'Presente de indicativo', 'Negación con "ei"', 'Estructura "Mul on / Mul ei ole"']
  },
  {
    id: 'casos-locales',
    title: 'Casos Locales (Lugar y Movimiento)',
    level: 'A2',
    description: 'Dominio de los casos interiores (Inesivo, Elativo, Illativo) y exteriores (Adesivo, Ablativo, Alativo).',
    topics: ['Trilogía interior (-s, -st, -sse)', 'Trilogía exterior (-l, -lt, -le)', 'Diferenciar Kus? Kust? Kuhu?']
  },
  {
    id: 'objeto-gramatical',
    title: 'El Objeto: Total vs Parcial',
    level: 'A2',
    description: 'Uno de los temas más cruciales: dominar el uso de Nominativo, Genitivo y Partitivo para objetos de la oración.',
    topics: ['Objeto completo (Genitivo/Nominativo)', 'Objeto incompleto (Partitivo)', 'Objeto tras negación obligatoria']
  },
  {
    id: 'verbos-avanzados',
    title: 'Pasado, Modales y Modos',
    level: 'B1',
    description: 'Pasado simple, condicional para cortesía, verbos modales de necesidad y la voz impersonal.',
    topics: ['Pasado simple (-i / -si)', 'Condicional (-ks)', 'Verbos modales (saama, pidama)', 'Voz impersonal (-takse)']
  }
];

export const DECLENSION_PATTERNS = [
  {
    id: 'decl-maja',
    palabra_base: 'maja',
    traduccion_espanol: 'casa',
    tipo_palabra: 'sustantivo',
    nivel: 'A1',
    notas: 'Palabra regular terminada en vocal. No tiene alternancia de gradación (astmevaheldus).',
    declinaciones: [
      { caso: 'Nimetav', numero: 1, pregunta: 'Mis?', singular: 'maja', plural: 'majad', sufijo_sg: '—', sufijo_pl: '-d' },
      { caso: 'Omastav', numero: 2, pregunta: 'Mille?', singular: 'maja', plural: 'majade', sufijo_sg: '-a', sufijo_pl: '-de' },
      { caso: 'Osastav', numero: 3, pregunta: 'Mida?', singular: 'maja', plural: 'maju (majisid)', sufijo_sg: '—', sufijo_pl: '-u' },
      { caso: 'Sisseütlev', numero: 4, pregunta: 'Kuhu?', singular: 'majasse (majja)', plural: 'majadesse', sufijo_sg: '-sse / lühike', sufijo_pl: '-desse' },
      { caso: 'Seesütlev', numero: 5, pregunta: 'Kus?', singular: 'majas', plural: 'majades', sufijo_sg: '-s', sufijo_pl: '-des' },
      { caso: 'Seestütlev', numero: 6, pregunta: 'Kust?', singular: 'majast', plural: 'majadest', sufijo_sg: '-st', sufijo_pl: '-dest' },
      { caso: 'Alaleütlev', numero: 7, pregunta: 'Kuhu?', singular: 'majale', plural: 'majadele', sufijo_sg: '-le', sufijo_pl: '-dele' },
      { caso: 'Alalütlev', numero: 8, pregunta: 'Kus?', singular: 'majal', plural: 'majadel', sufijo_sg: '-l', sufijo_pl: '-del' },
      { caso: 'Alaltütlev', numero: 9, pregunta: 'Kust?', singular: 'majalt', plural: 'majadelt', sufijo_sg: '-lt', sufijo_pl: '-delt' },
      { caso: 'Saav', numero: 10, pregunta: 'Kelleks?', singular: 'majaks', plural: 'majadeks', sufijo_sg: '-ks', sufijo_pl: '-deks' },
      { caso: 'Rajav', numero: 11, pregunta: 'Kuni?', singular: 'majani', plural: 'majadeni', sufijo_sg: '-ni', sufijo_pl: '-deni' },
      { caso: 'Olev', numero: 12, pregunta: 'Kellen?', singular: 'majana', plural: 'majadena', sufijo_sg: '-na', sufijo_pl: '-dena' },
      { caso: 'Ilmaütlev', numero: 13, pregunta: 'Kelleta?', singular: 'majata', plural: 'majadeta', sufijo_sg: '-ta', sufijo_pl: '-deta' },
      { caso: 'Kaasaütlev', numero: 14, pregunta: 'Kellega?', singular: 'majaga', plural: 'majadega', sufijo_sg: '-ga', sufijo_pl: '-dega' }
    ]
  },
  {
    id: 'decl-linn',
    palabra_base: 'linn',
    traduccion_espanol: 'ciudad',
    tipo_palabra: 'sustantivo',
    nivel: 'A1',
    notas: 'Palabra terminada en consonante fuerte. Genitivo añade vocal "a" (linn -> linna).',
    declinaciones: [
      { caso: 'Nimetav', numero: 1, pregunta: 'Mis?', singular: 'linn', plural: 'linnad', sufijo_sg: '—', sufijo_pl: '-d' },
      { caso: 'Omastav', numero: 2, pregunta: 'Mille?', singular: 'linna', plural: 'linnade', sufijo_sg: '-a', sufijo_pl: '-de' },
      { caso: 'Osastav', numero: 3, pregunta: 'Mida?', singular: 'linna', plural: 'linnu', sufijo_sg: '-a', sufijo_pl: '-u' },
      { caso: 'Sisseütlev', numero: 4, pregunta: 'Kuhu?', singular: 'linnasse (linna)', plural: 'linnadesse', sufijo_sg: '-sse', sufijo_pl: '-desse' },
      { caso: 'Seesütlev', numero: 5, pregunta: 'Kus?', singular: 'linnas', plural: 'linnades', sufijo_sg: '-s', sufijo_pl: '-des' },
      { caso: 'Seestütlev', numero: 6, pregunta: 'Kust?', singular: 'linnast', plural: 'linnadest', sufijo_sg: '-st', sufijo_pl: '-dest' },
      { caso: 'Alaleütlev', numero: 7, pregunta: 'Kuhu?', singular: 'linnale', plural: 'linnadele', sufijo_sg: '-le', sufijo_pl: '-dele' },
      { caso: 'Alalütlev', numero: 8, pregunta: 'Kus?', singular: 'linnal', plural: 'linnadel', sufijo_sg: '-l', sufijo_pl: '-del' },
      { caso: 'Alaltütlev', numero: 9, pregunta: 'Kust?', singular: 'linnalt', plural: 'linnadelt', sufijo_sg: '-lt', sufijo_pl: '-delt' },
      { caso: 'Saav', numero: 10, pregunta: 'Kelleks?', singular: 'linnaks', plural: 'linnadeks', sufijo_sg: '-ks', sufijo_pl: '-deks' },
      { caso: 'Rajav', numero: 11, pregunta: 'Kuni?', singular: 'linnani', plural: 'linnadeni', sufijo_sg: '-ni', sufijo_pl: '-deni' },
      { caso: 'Olev', numero: 12, pregunta: 'Kellen?', singular: 'linnana', plural: 'linnadena', sufijo_sg: '-na', sufijo_pl: '-dena' },
      { caso: 'Ilmaütlev', numero: 13, pregunta: 'Kelleta?', singular: 'linnata', plural: 'linnadeta', sufijo_sg: '-ta', sufijo_pl: '-deta' },
      { caso: 'Kaasaütlev', numero: 14, pregunta: 'Kellega?', singular: 'linnaga', plural: 'linnadega', sufijo_sg: '-ga', sufijo_pl: '-dega' }
    ]
  },
  {
    id: 'decl-server',
    palabra_base: 'server',
    traduccion_espanol: 'servidor (IT)',
    tipo_palabra: 'sustantivo IT',
    nivel: 'A2',
    notas: 'Préstamo internacional técnico. Genitivo termina en -i (serveri).',
    declinaciones: [
      { caso: 'Nimetav', numero: 1, pregunta: 'Mis?', singular: 'server', plural: 'serverid', sufijo_sg: '—', sufijo_pl: '-id' },
      { caso: 'Omastav', numero: 2, pregunta: 'Mille?', singular: 'serveri', plural: 'serverite', sufijo_sg: '-i', sufijo_pl: '-te' },
      { caso: 'Osastav', numero: 3, pregunta: 'Mida?', singular: 'serverit', plural: 'servereid', sufijo_sg: '-t', sufijo_pl: '-eid' },
      { caso: 'Sisseütlev', numero: 4, pregunta: 'Kuhu?', singular: 'serverisse', plural: 'serveritesse', sufijo_sg: '-sse', sufijo_pl: '-tesse' },
      { caso: 'Seesütlev', numero: 5, pregunta: 'Kus?', singular: 'serveris', plural: 'serverites', sufijo_sg: '-s', sufijo_pl: '-tes' },
      { caso: 'Seestütlev', numero: 6, pregunta: 'Kust?', singular: 'serverist', plural: 'serveritest', sufijo_sg: '-st', sufijo_pl: '-test' },
      { caso: 'Alaleütlev', numero: 7, pregunta: 'Kuhu?', singular: 'serverile', plural: 'serveritele', sufijo_sg: '-le', sufijo_pl: '-tele' },
      { caso: 'Alalütlev', numero: 8, pregunta: 'Kus?', singular: 'serveril', plural: 'serveritel', sufijo_sg: '-l', sufijo_pl: '-tel' },
      { caso: 'Alaltütlev', numero: 9, pregunta: 'Kust?', singular: 'serverilt', plural: 'serveritelt', sufijo_sg: '-lt', sufijo_pl: '-telt' },
      { caso: 'Saav', numero: 10, pregunta: 'Kelleks?', singular: 'serveriks', plural: 'serveriteks', sufijo_sg: '-ks', sufijo_pl: '-teks' },
      { caso: 'Rajav', numero: 11, pregunta: 'Kuni?', singular: 'serverini', plural: 'serveriteni', sufijo_sg: '-ni', sufijo_pl: '-teni' },
      { caso: 'Olev', numero: 12, pregunta: 'Kellen?', singular: 'serverina', plural: 'serveritena', sufijo_sg: '-na', sufijo_pl: '-tena' },
      { caso: 'Ilmaütlev', numero: 13, pregunta: 'Kelleta?', singular: 'serverita', plural: 'serveriteta', sufijo_sg: '-ta', sufijo_pl: '-teta' },
      { caso: 'Kaasaütlev', numero: 14, pregunta: 'Kellega?', singular: 'serveriga', plural: 'serveritega', sufijo_sg: '-ga', sufijo_pl: '-tega' }
    ]
  },
  {
    id: 'decl-kott',
    palabra_base: 'kott',
    traduccion_espanol: 'bolsa / mochila',
    tipo_palabra: 'gradación debilitante (tt → t)',
    nivel: 'A1',
    notas: 'Gradación cuantitativa debilitante: Nominativo y Partitivo en grado fuerte (kott / kotti), Genitivo y casos 4–14 en grado débil (koti-).',
    declinaciones: [
      { caso: 'Nimetav', numero: 1, pregunta: 'Mis?', singular: 'kott', plural: 'kotid', sufijo_sg: '—', sufijo_pl: '-d' },
      { caso: 'Omastav', numero: 2, pregunta: 'Mille?', singular: 'koti', plural: 'kottide', sufijo_sg: '-i (tt→t)', sufijo_pl: '-de' },
      { caso: 'Osastav', numero: 3, pregunta: 'Mida?', singular: 'kotti', plural: 'kotte (kottisid)', sufijo_sg: '-i (Q3)', sufijo_pl: '-e' },
      { caso: 'Sisseütlev', numero: 4, pregunta: 'Kuhu?', singular: 'kotisse (kotti)', plural: 'kottidesse', sufijo_sg: '-sse / lühike', sufijo_pl: '-desse' },
      { caso: 'Seesütlev', numero: 5, pregunta: 'Kus?', singular: 'kotis', plural: 'kottides', sufijo_sg: '-s', sufijo_pl: '-des' },
      { caso: 'Seestütlev', numero: 6, pregunta: 'Kust?', singular: 'kotist', plural: 'kottidest', sufijo_sg: '-st', sufijo_pl: '-dest' },
      { caso: 'Alaleütlev', numero: 7, pregunta: 'Kuhu?', singular: 'kotile', plural: 'kottidele', sufijo_sg: '-le', sufijo_pl: '-dele' },
      { caso: 'Alalütlev', numero: 8, pregunta: 'Kus?', singular: 'kotil', plural: 'kottidel', sufijo_sg: '-l', sufijo_pl: '-del' },
      { caso: 'Alaltütlev', numero: 9, pregunta: 'Kust?', singular: 'kotilt', plural: 'kottidelt', sufijo_sg: '-lt', sufijo_pl: '-delt' },
      { caso: 'Saav', numero: 10, pregunta: 'Kelleks?', singular: 'kotiks', plural: 'kottideks', sufijo_sg: '-ks', sufijo_pl: '-deks' },
      { caso: 'Rajav', numero: 11, pregunta: 'Kuni?', singular: 'kotini', plural: 'kottideni', sufijo_sg: '-ni', sufijo_pl: '-deni' },
      { caso: 'Olev', numero: 12, pregunta: 'Kellen?', singular: 'kotina', plural: 'kottidena', sufijo_sg: '-na', sufijo_pl: '-dena' },
      { caso: 'Ilmaütlev', numero: 13, pregunta: 'Kelleta?', singular: 'kotita', plural: 'kottideta', sufijo_sg: '-ta', sufijo_pl: '-deta' },
      { caso: 'Kaasaütlev', numero: 14, pregunta: 'Kellega?', singular: 'kotiga', plural: 'kottidega', sufijo_sg: '-ga', sufijo_pl: '-dega' }
    ]
  },
  {
    id: 'decl-tuba',
    palabra_base: 'tuba',
    traduccion_espanol: 'habitación / cuarto',
    tipo_palabra: 'gradación cualitativa (b → ∅)',
    nivel: 'A2',
    notas: 'Gradación cualitativa: la consonante oclusiva "b" desaparece en el genitivo (tuba → toa) y se gemina en el ilativo corto (tuppa).',
    declinaciones: [
      { caso: 'Nimetav', numero: 1, pregunta: 'Mis?', singular: 'tuba', plural: 'toad', sufijo_sg: '—', sufijo_pl: '-d' },
      { caso: 'Omastav', numero: 2, pregunta: 'Mille?', singular: 'toa', plural: 'tubade', sufijo_sg: 'b→∅', sufijo_pl: '-de' },
      { caso: 'Osastav', numero: 3, pregunta: 'Mida?', singular: 'tuba', plural: 'tube (tubasid)', sufijo_sg: '—', sufijo_pl: '-e' },
      { caso: 'Sisseütlev', numero: 4, pregunta: 'Kuhu?', singular: 'toasse (tuppa)', plural: 'tubadesse', sufijo_sg: '-sse / tuppa', sufijo_pl: '-desse' },
      { caso: 'Seesütlev', numero: 5, pregunta: 'Kus?', singular: 'toas', plural: 'tubades', sufijo_sg: '-s', sufijo_pl: '-des' },
      { caso: 'Seestütlev', numero: 6, pregunta: 'Kust?', singular: 'toast', plural: 'tubadest', sufijo_sg: '-st', sufijo_pl: '-dest' },
      { caso: 'Alaleütlev', numero: 7, pregunta: 'Kuhu?', singular: 'toale', plural: 'tubadele', sufijo_sg: '-le', sufijo_pl: '-dele' },
      { caso: 'Alalütlev', numero: 8, pregunta: 'Kus?', singular: 'toal', plural: 'tubadel', sufijo_sg: '-l', sufijo_pl: '-del' },
      { caso: 'Alaltütlev', numero: 9, pregunta: 'Kust?', singular: 'toalt', plural: 'tubadelt', sufijo_sg: '-lt', sufijo_pl: '-delt' },
      { caso: 'Saav', numero: 10, pregunta: 'Kelleks?', singular: 'toaks', plural: 'tubadeks', sufijo_sg: '-ks', sufijo_pl: '-deks' },
      { caso: 'Rajav', numero: 11, pregunta: 'Kuni?', singular: 'toani', plural: 'tubadeni', sufijo_sg: '-ni', sufijo_pl: '-deni' },
      { caso: 'Olev', numero: 12, pregunta: 'Kellen?', singular: 'toana', plural: 'tubadena', sufijo_sg: '-na', sufijo_pl: '-dena' },
      { caso: 'Ilmaütlev', numero: 13, pregunta: 'Kelleta?', singular: 'toata', plural: 'tubadeta', sufijo_sg: '-ta', sufijo_pl: '-deta' },
      { caso: 'Kaasaütlev', numero: 14, pregunta: 'Kellega?', singular: 'toaga', plural: 'tubadega', sufijo_sg: '-ga', sufijo_pl: '-dega' }
    ]
  },
  {
    id: 'decl-vesi',
    palabra_base: 'vesi',
    traduccion_espanol: 'agua',
    tipo_palabra: 'cambio histórico de raíz (-si)',
    nivel: 'A2',
    notas: 'Sustantivo arcaico finougrio en -si: Nominativo vesi, Genitivo vee, Partitivo vett, Ilativo corto vette.',
    declinaciones: [
      { caso: 'Nimetav', numero: 1, pregunta: 'Mis?', singular: 'vesi', plural: 'veed', sufijo_sg: '—', sufijo_pl: '-d' },
      { caso: 'Omastav', numero: 2, pregunta: 'Mille?', singular: 'vee', plural: 'vete (veede)', sufijo_sg: 'si→e', sufijo_pl: '-te' },
      { caso: 'Osastav', numero: 3, pregunta: 'Mida?', singular: 'vett', plural: 'vesi', sufijo_sg: '-tt', sufijo_pl: '-i' },
      { caso: 'Sisseütlev', numero: 4, pregunta: 'Kuhu?', singular: 'veesse (vette)', plural: 'vetesse', sufijo_sg: 'vette', sufijo_pl: '-tesse' },
      { caso: 'Seesütlev', numero: 5, pregunta: 'Kus?', singular: 'vees', plural: 'vetes', sufijo_sg: '-s', sufijo_pl: '-tes' },
      { caso: 'Seestütlev', numero: 6, pregunta: 'Kust?', singular: 'veest', plural: 'vetest', sufijo_sg: '-st', sufijo_pl: '-test' },
      { caso: 'Alaleütlev', numero: 7, pregunta: 'Kuhu?', singular: 'veele', plural: 'vetele', sufijo_sg: '-le', sufijo_pl: '-tele' },
      { caso: 'Alalütlev', numero: 8, pregunta: 'Kus?', singular: 'veel', plural: 'vetel', sufijo_sg: '-l', sufijo_pl: '-tel' },
      { caso: 'Alaltütlev', numero: 9, pregunta: 'Kust?', singular: 'veelt', plural: 'vetelt', sufijo_sg: '-lt', sufijo_pl: '-telt' },
      { caso: 'Saav', numero: 10, pregunta: 'Kelleks?', singular: 'veeks', plural: 'veteks', sufijo_sg: '-ks', sufijo_pl: '-teks' },
      { caso: 'Rajav', numero: 11, pregunta: 'Kuni?', singular: 'veeni', plural: 'veteni', sufijo_sg: '-ni', sufijo_pl: '-teni' },
      { caso: 'Olev', numero: 12, pregunta: 'Kellen?', singular: 'veena', plural: 'vetena', sufijo_sg: '-na', sufijo_pl: '-tena' },
      { caso: 'Ilmaütlev', numero: 13, pregunta: 'Kelleta?', singular: 'veeta', plural: 'veteta', sufijo_sg: '-ta', sufijo_pl: '-teta' },
      { caso: 'Kaasaütlev', numero: 14, pregunta: 'Kellega?', singular: 'veega', plural: 'vetega', sufijo_sg: '-ga', sufijo_pl: '-tega' }
    ]
  },
  {
    id: 'decl-mote',
    palabra_base: 'mõte',
    traduccion_espanol: 'pensamiento / idea',
    tipo_palabra: 'gradación inversa (t → tt)',
    nivel: 'B1',
    notas: 'Gradación fortalecedora (inversa): Nominativo y Partitivo en grado débil (mõte / mõtet), Genitivo y casos 4–14 en grado fuerte (mõtte-).',
    declinaciones: [
      { caso: 'Nimetav', numero: 1, pregunta: 'Mis?', singular: 'mõte', plural: 'mõtted', sufijo_sg: '—', sufijo_pl: '-d (tt)' },
      { caso: 'Omastav', numero: 2, pregunta: 'Mille?', singular: 'mõtte', plural: 'mõtete', sufijo_sg: 't→tt', sufijo_pl: '-te' },
      { caso: 'Osastav', numero: 3, pregunta: 'Mida?', singular: 'mõtet', plural: 'mõtteid', sufijo_sg: '-t', sufijo_pl: '-id' },
      { caso: 'Sisseütlev', numero: 4, pregunta: 'Kuhu?', singular: 'mõttesse', plural: 'mõtetesse', sufijo_sg: '-sse', sufijo_pl: '-tesse' },
      { caso: 'Seesütlev', numero: 5, pregunta: 'Kus?', singular: 'mõttes', plural: 'mõtetes', sufijo_sg: '-s', sufijo_pl: '-tes' },
      { caso: 'Seestütlev', numero: 6, pregunta: 'Kust?', singular: 'mõttest', plural: 'mõtetest', sufijo_sg: '-st', sufijo_pl: '-test' },
      { caso: 'Alaleütlev', numero: 7, pregunta: 'Kuhu?', singular: 'mõttele', plural: 'mõtetele', sufijo_sg: '-le', sufijo_pl: '-tele' },
      { caso: 'Alalütlev', numero: 8, pregunta: 'Kus?', singular: 'mõttel', plural: 'mõtetel', sufijo_sg: '-l', sufijo_pl: '-tel' },
      { caso: 'Alaltütlev', numero: 9, pregunta: 'Kust?', singular: 'mõttelt', plural: 'mõtetelt', sufijo_sg: '-lt', sufijo_pl: '-telt' },
      { caso: 'Saav', numero: 10, pregunta: 'Kelleks?', singular: 'mõtteks', plural: 'mõteteks', sufijo_sg: '-ks', sufijo_pl: '-teks' },
      { caso: 'Rajav', numero: 11, pregunta: 'Kuni?', singular: 'mõtteni', plural: 'mõteteni', sufijo_sg: '-ni', sufijo_pl: '-teni' },
      { caso: 'Olev', numero: 12, pregunta: 'Kellen?', singular: 'mõttena', plural: 'mõtetena', sufijo_sg: '-na', sufijo_pl: '-tena' },
      { caso: 'Ilmaütlev', numero: 13, pregunta: 'Kelleta?', singular: 'mõtteta', plural: 'mõteteta', sufijo_sg: '-ta', sufijo_pl: '-teta' },
      { caso: 'Kaasaütlev', numero: 14, pregunta: 'Kellega?', singular: 'mõttega', plural: 'mõtetega', sufijo_sg: '-ga', sufijo_pl: '-tega' }
    ]
  },
  {
    id: 'decl-inimene',
    palabra_base: 'inimene',
    traduccion_espanol: 'persona / ser humano',
    tipo_palabra: 'derivados en -ne → -se / -s-',
    nivel: 'A1',
    notas: 'Patrón fundamental -ne → -se: Nominativo inimene, Genitivo inimese, Partitivo inimest, Plural inimesed / inimeste / inimesi.',
    declinaciones: [
      { caso: 'Nimetav', numero: 1, pregunta: 'Kes?', singular: 'inimene', plural: 'inimesed', sufijo_sg: '-ne', sufijo_pl: '-sed' },
      { caso: 'Omastav', numero: 2, pregunta: 'Kelle?', singular: 'inimese', plural: 'inimeste', sufijo_sg: '-se', sufijo_pl: '-ste' },
      { caso: 'Osastav', numero: 3, pregunta: 'Keda?', singular: 'inimest', plural: 'inimesi', sufijo_sg: '-st', sufijo_pl: '-si' },
      { caso: 'Sisseütlev', numero: 4, pregunta: 'Kellesse?', singular: 'inimesesse (inimesse)', plural: 'inimestesse', sufijo_sg: '-sse', sufijo_pl: '-stesse' },
      { caso: 'Seesütlev', numero: 5, pregunta: 'Kelles?', singular: 'inimeses', plural: 'inimestes', sufijo_sg: '-s', sufijo_pl: '-stes' },
      { caso: 'Seestütlev', numero: 6, pregunta: 'Kellest?', singular: 'inimesest', plural: 'inimestest', sufijo_sg: '-st', sufijo_pl: '-stest' },
      { caso: 'Alaleütlev', numero: 7, pregunta: 'Kellele?', singular: 'inimesele', plural: 'inimestele', sufijo_sg: '-le', sufijo_pl: '-stele' },
      { caso: 'Alalütlev', numero: 8, pregunta: 'Kellel?', singular: 'inimesel', plural: 'inimestel', sufijo_sg: '-l', sufijo_pl: '-stel' },
      { caso: 'Alaltütlev', numero: 9, pregunta: 'Kellelt?', singular: 'inimeselt', plural: 'inimestelt', sufijo_sg: '-lt', sufijo_pl: '-stelt' },
      { caso: 'Saav', numero: 10, pregunta: 'Kelleks?', singular: 'inimeseks', plural: 'inimesteks', sufijo_sg: '-ks', sufijo_pl: '-steks' },
      { caso: 'Rajav', numero: 11, pregunta: 'Kelleni?', singular: 'inimeseni', plural: 'inimesteni', sufijo_sg: '-ni', sufijo_pl: '-steni' },
      { caso: 'Olev', numero: 12, pregunta: 'Kellena?', singular: 'inimesena', plural: 'inimestena', sufijo_sg: '-na', sufijo_pl: '-stena' },
      { caso: 'Ilmaütlev', numero: 13, pregunta: 'Kelleta?', singular: 'inimeseta', plural: 'inimesteta', sufijo_sg: '-ta', sufijo_pl: '-steta' },
      { caso: 'Kaasaütlev', numero: 14, pregunta: 'Kellega?', singular: 'inimesega', plural: 'inimestega', sufijo_sg: '-ga', sufijo_pl: '-stega' }
    ]
  },
  {
    id: 'decl-kusimus',
    palabra_base: 'küsimus',
    traduccion_espanol: 'pregunta / cuestión',
    tipo_palabra: 'abstractos en -us → -use / -ust',
    nivel: 'A2',
    notas: 'Patrón de sustantivos abstractos derivados en -us: Nominativo küsimus, Genitivo küsimuse, Partitivo küsimust, Plural küsimused / küsimuste / küsimusi.',
    declinaciones: [
      { caso: 'Nimetav', numero: 1, pregunta: 'Mis?', singular: 'küsimus', plural: 'küsimused', sufijo_sg: '-us', sufijo_pl: '-used' },
      { caso: 'Omastav', numero: 2, pregunta: 'Mille?', singular: 'küsimuse', plural: 'küsimuste', sufijo_sg: '-use', sufijo_pl: '-uste' },
      { caso: 'Osastav', numero: 3, pregunta: 'Mida?', singular: 'küsimust', plural: 'küsimusi', sufijo_sg: '-ust', sufijo_pl: '-usi' },
      { caso: 'Sisseütlev', numero: 4, pregunta: 'Millesse?', singular: 'küsimusesse (küsimusse)', plural: 'küsimustesse', sufijo_sg: '-sse', sufijo_pl: '-ustesse' },
      { caso: 'Seesütlev', numero: 5, pregunta: 'Milles?', singular: 'küsimuses', plural: 'küsimustes', sufijo_sg: '-s', sufijo_pl: '-ustes' },
      { caso: 'Seestütlev', numero: 6, pregunta: 'Millest?', singular: 'küsimusest', plural: 'küsimustest', sufijo_sg: '-st', sufijo_pl: '-ustest' },
      { caso: 'Alaleütlev', numero: 7, pregunta: 'Millele?', singular: 'küsimusele', plural: 'küsimustele', sufijo_sg: '-le', sufijo_pl: '-ustele' },
      { caso: 'Alalütlev', numero: 8, pregunta: 'Millel?', singular: 'küsimusel', plural: 'küsimustel', sufijo_sg: '-l', sufijo_pl: '-ustel' },
      { caso: 'Alaltütlev', numero: 9, pregunta: 'Millelt?', singular: 'küsimuselt', plural: 'küsimustelt', sufijo_sg: '-lt', sufijo_pl: '-ustelt' },
      { caso: 'Saav', numero: 10, pregunta: 'Milleks?', singular: 'küsimuseks', plural: 'küsimusteks', sufijo_sg: '-ks', sufijo_pl: '-usteks' },
      { caso: 'Rajav', numero: 11, pregunta: 'Milleni?', singular: 'küsimuseni', plural: 'küsimusteni', sufijo_sg: '-ni', sufijo_pl: '-usteni' },
      { caso: 'Olev', numero: 12, pregunta: 'Millena?', singular: 'küsimusena', plural: 'küsimustena', sufijo_sg: '-na', sufijo_pl: '-ustena' },
      { caso: 'Ilmaütlev', numero: 13, pregunta: 'Milleta?', singular: 'küsimuseta', plural: 'küsimusteta', sufijo_sg: '-ta', sufijo_pl: '-usteta' },
      { caso: 'Kaasaütlev', numero: 14, pregunta: 'Millega?', singular: 'küsimusega', plural: 'küsimustega', sufijo_sg: '-ga', sufijo_pl: '-ustega' }
    ]
  }
];

export const LOCAL_CASES_CLASSIFIED_ELEMENTS = [
  {
    id: 4,
    numero: 4,
    codigo_display: 'LOC. #1',
    slug: 'sisseytlev',
    nombre_estonio: 'Sisseütlev',
    nombre_espanol: 'Illativo Interior',
    pregunta: 'Kuhu? Kellesse? Millesse? (¿Hacia el interior de qué? ¿Adónde?)',
    terminacion: '-sse (o forma corta / lühike)',
    categoria: 'interior',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'ArrowDownRight',
    imagen: 'https://images.unsplash.com/photo-1511497584788-87676104235f?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Indica movimiento hacia el interior de un espacio tridimensional cerrado, edificio, habitación, caja o la inmensa mayoría de ciudades y países.',
    regla: 'Sufijo regular "-sse" añadido a la raíz del genitivo singular. En palabras frecuentes de uso diario, se suele emplear la forma corta (majja, linna, kooli, poodi, koju).',
    ejemplo_singular: {
      estonio: 'Ma lähen uude majja ja kontorisse.',
      espanol: 'Voy a entrar a la nueva casa y a la oficina.',
      palabra_base: 'maja',
      forma: 'majja'
    },
    ejemplo_plural: {
      estonio: 'Failid laaditakse serveritesse.',
      espanol: 'Los archivos se descargan en los servidores.',
      palabra_base: 'server',
      forma: 'serveritesse'
    },
    ejemplo_profesional: {
      estonio: 'Logi sisse süsteemi.',
      espanol: 'Inicia sesión en el sistema.',
      palabra_base: 'süsteem',
      forma: 'süsteemi'
    },
    errores_frecuentes: 'Confundir illativo (entrar a un volumen cerrado) con alativo (ir hacia una superficie o hacia una persona).'
  },
  {
    id: 5,
    numero: 5,
    codigo_display: 'LOC. #2',
    slug: 'seesytlev',
    nombre_estonio: 'Seesütlev',
    nombre_espanol: 'Inesivo Interior',
    pregunta: 'Kus? Kelles? Milles? (¿En el interior de qué? ¿En dónde?)',
    terminacion: '-s',
    categoria: 'interior',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Box',
    imagen: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Expresa ubicación o permanencia estática dentro de un recinto tridimensional cerrado, habitación, contenedor, país o ciudad.',
    regla: 'Se forma añadiendo "-s" a la raíz del genitivo singular. En plural se añade a la raíz plural (Tallinnas, majas, autodes).',
    ejemplo_singular: {
      estonio: 'Ma elan ja töötan Tallinnas.',
      espanol: 'Vivo y trabajo en Tallin.',
      palabra_base: 'Tallinn',
      forma: 'Tallinnas'
    },
    ejemplo_plural: {
      estonio: 'Dokumendid on nendes kaustades.',
      espanol: 'Los documentos están en esas carpetas.',
      palabra_base: 'kaust',
      forma: 'kaustades'
    },
    ejemplo_profesional: {
      estonio: 'Viga asub selles koodireas.',
      espanol: 'El error se encuentra en esta línea de código.',
      palabra_base: 'koodirida',
      forma: 'koodireas'
    },
    errores_frecuentes: 'Intentar usar preposiciones como "en" o "in". En estonio solo se añade la desinencia "-s".'
  },
  {
    id: 6,
    numero: 6,
    codigo_display: 'LOC. #3',
    slug: 'seestytlev',
    nombre_estonio: 'Seestütlev',
    nombre_espanol: 'Elativo Interior',
    pregunta: 'Kust? Kellest? Millest? (¿Desde el interior de qué? ¿De qué tema?)',
    terminacion: '-st',
    categoria: 'interior',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'ArrowUpRight',
    imagen: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Expresa salida o movimiento desde el interior de un recinto, origen geográfico, material de elaboración o el tema del que se habla.',
    regla: 'Se añade "-st" al genitivo singular. El verbo "rääkima" (hablar) y "ostma" (comprar de una tienda) rigen obligatoriamente este caso.',
    ejemplo_singular: {
      estonio: 'Ma tulen praegu kontorist ja ostsin poest leiba.',
      espanol: 'Vengo ahora mismo de la oficina y compré pan de la tienda.',
      palabra_base: 'kontor',
      forma: 'kontorist'
    },
    ejemplo_plural: {
      estonio: 'Me räägime uutest projektidest.',
      espanol: 'Estamos hablando acerca de los nuevos proyectos.',
      palabra_base: 'projekt',
      forma: 'projektidest'
    },
    ejemplo_profesional: {
      estonio: 'Andmebaasist loetakse andmed kiiresti.',
      espanol: 'Desde la base de datos se leen los datos rápidamente.',
      palabra_base: 'andmebaas',
      forma: 'andmebaasist'
    },
    errores_frecuentes: 'No usar elativo con el verbo comprar (ostma): en estonio se dice "Ostan poest" (compro de la tienda).'
  },
  {
    id: 7,
    numero: 7,
    codigo_display: 'LOC. #4',
    slug: 'alaleutlev',
    nombre_estonio: 'Alaleütlev',
    nombre_espanol: 'Alativo Exterior',
    pregunta: 'Kuhu? Kellele? Millele? (¿Hacia qué superficie? ¿A qué evento? ¿A quién?)',
    terminacion: '-le',
    categoria: 'exterior',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'ArrowDownRight',
    imagen: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Movimiento de aproximación hacia una superficie plana abierta, hacia una isla estonia (-maa), un evento/trabajo o hacia una persona (destinatario).',
    regla: 'Se añade "-le" a la raíz del genitivo. Con personas equivale al "a" o "para" del español (sõbrale = al amigo).',
    ejemplo_singular: {
      estonio: 'Pane arvuti lauale ja tule tööle.',
      espanol: 'Pon el ordenador sobre la mesa y ven al trabajo.',
      palabra_base: 'laud',
      forma: 'lauale'
    },
    ejemplo_plural: {
      estonio: 'Saadan raporti kolleegidele.',
      espanol: 'Envío el informe a los colegas.',
      palabra_base: 'kolleeg',
      forma: 'kolleegidele'
    },
    ejemplo_profesional: {
      estonio: 'Anna see ülesanne arendajale.',
      espanol: 'Asigna esta tarea al desarrollador.',
      palabra_base: 'arendaja',
      forma: 'arendajale'
    },
    errores_frecuentes: 'Decir "lähen töösse" en vez de "lähen tööle" (el trabajo siempre rige la serie exterior).'
  },
  {
    id: 8,
    numero: 8,
    codigo_display: 'LOC. #5',
    slug: 'alalytlev',
    nombre_estonio: 'Alalütlev',
    nombre_espanol: 'Adesivo Exterior',
    pregunta: 'Kus? Kellel? Millel? (¿Sobre qué superficie? ¿En qué evento? ¿Quién tiene?)',
    terminacion: '-l',
    categoria: 'exterior',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Layers',
    imagen: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Ubicación estática sobre una superficie, permanencia en una isla, evento o empleo, y estructura de posesión "Mul on..." (Tengo...).',
    regla: 'Se forma con "-l" sobre el genitivo. Esencial para la posesión: Mul on auto (Tengo un coche), Sul on aega (Tienes tiempo).',
    ejemplo_singular: {
      estonio: 'Mul on täna tööl palju tegemist.',
      espanol: 'Tengo mucho que hacer hoy en el trabajo.',
      palabra_base: 'mina',
      forma: 'mul'
    },
    ejemplo_plural: {
      estonio: 'Tänavatel on palju lund ja rahvast.',
      espanol: 'En las calles hay mucha nieve y gente.',
      palabra_base: 'tänav',
      forma: 'tänavatel'
    },
    ejemplo_profesional: {
      estonio: 'Meil on serveris uus funktsioon.',
      espanol: 'Tenemos una nueva función en el servidor.',
      palabra_base: 'meie',
      forma: 'meil'
    },
    errores_frecuentes: 'Buscar el verbo "tener" como en español. En estonio NO existe; se usa: [Persona en -l] + on + [Objeto].'
  },
  {
    id: 9,
    numero: 9,
    codigo_display: 'LOC. #6',
    slug: 'alaltutlev',
    nombre_estonio: 'Alaltütlev',
    nombre_espanol: 'Ablativo Exterior',
    pregunta: 'Kust? Kellelt? Millelt? (¿Desde qué superficie? ¿De parte de quién?)',
    terminacion: '-lt',
    categoria: 'exterior',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'ArrowUpLeft',
    imagen: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Movimiento de alejamiento desde una superficie, salida del trabajo o de un evento, o algo recibido de parte de una persona.',
    regla: 'Se añade "-lt" al genitivo singular o plural (töö -> töölt; laud -> laualt; sõber -> sõbralt).',
    ejemplo_singular: {
      estonio: 'Tulen töölt ja võtan tassi laualt ära.',
      espanol: 'Vengo del trabajo y quito la taza de la mesa.',
      palabra_base: 'töö',
      forma: 'töölt'
    },
    ejemplo_plural: {
      estonio: 'Sain vanematelt hea kingituse.',
      espanol: 'Recibí un buen regalo de mis padres.',
      palabra_base: 'vanemad',
      forma: 'vanematelt'
    },
    ejemplo_profesional: {
      estonio: 'Kliendilt tuli uus tagasiside.',
      espanol: 'Del cliente llegó una nueva retroalimentación.',
      palabra_base: 'klient',
      forma: 'kliendilt'
    },
    errores_frecuentes: 'Confundir "tööst" (acerca del trabajo) con "töölt" (saliendo físicamente del trabajo).'
  },
  {
    id: 101,
    numero: 101,
    codigo_display: 'LOC. #7',
    slug: 'luhike-sisseytlev',
    nombre_estonio: 'Lühike Sisseütlev',
    nombre_espanol: 'El Illativo Corto Fonético',
    pregunta: 'Kuhu? (¿Hacia dónde? en el habla viva y textos naturales)',
    terminacion: 'Forma abreviada sin -sse (majja, kooli, poodi, linna, koju)',
    categoria: 'especiales',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Zap',
    imagen: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=900&auto=format&fit=crop',
    descripcion: 'En el habla real y exámenes de nivel A2-B1, los estonios casi nunca usan "-sse" para palabras cotidianas; usan formas abreviadas con alargamiento de vocal o duplicación de consonante.',
    regla: 'Geminación (maja -> majja), alargamiento vocal (kool -> kooli, pood -> poodi), gradación consonántica (tuba -> tuppa) y el irregular único histórico: kodu -> koju.',
    ejemplo_singular: {
      estonio: 'Ma lähen õhtul koju ja homme sõidan linna.',
      espanol: 'Por la tarde voy a casa y mañana viajo a la ciudad.',
      palabra_base: 'kodu',
      forma: 'koju'
    },
    ejemplo_plural: {
      estonio: 'Lapsed lähevad rõõmuga kooli.',
      espanol: 'Los niños van con alegría a la escuela.',
      palabra_base: 'kool',
      forma: 'kooli'
    },
    ejemplo_profesional: {
      estonio: 'Astu sisse minu tuppa, arutame koodi.',
      espanol: 'Entra a mi habitación, discutamos el código.',
      palabra_base: 'tuba',
      forma: 'tuppa'
    },
    errores_frecuentes: '¡"Kodusse" o "koduse" NO existe en estonio! La dirección hacia el hogar es exclusivamente "koju".'
  },
  {
    id: 103,
    numero: 103,
    codigo_display: 'LOC. #8',
    slug: 'tagasonad-ruumis-triad',
    nombre_estonio: 'Kohasuhete Tagasõnad (Alla / All / Alt)',
    nombre_espanol: 'Posposiciones Espaciales en Tríada (Debajo, Encima, Delante, Detrás, Junto a)',
    pregunta: 'Kuhu? Kus? Kust? + Genitivo (laua alla / laua all / laua alt)',
    terminacion: 'Genitivo + alla/all/alt | peale/peal/pealt | ette/ees/eest | taha/taga/tagant | juurde/juures/juurest',
    categoria: 'especiales',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Layers',
    imagen: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=900&auto=format&fit=crop',
    descripcion: 'A diferencia del español (que coloca preposiciones antes del sustantivo: "debajo de la mesa"), el estonio coloca posposiciones DESPUÉS del sustantivo en caso Genitivo. Además, cada posposición espacial tiene su propia tríada de movimiento: Dirección (Kuhu?), Ubicación (Kus?) y Origen (Kust?).',
    regla: '[Sustantivo en Genitivo] + Posposición declinada: 1) Debajo: laua alla (hacia abajo), laua all (debajo), laua alt (desde abajo). 2) Delante: maja ette / maja ees / maja eest. 3) Detrás: maja taha / maja taga / maja tagant. 4) Junto a / en casa de: arsti juurde / arsti juures / arsti juurest.',
    ejemplo_singular: {
      estonio: 'Kass jooksis laua alla, magab nüüd laua all ja tuleb laua alt välja.',
      espanol: 'El gato corrió debajo de la mesa (Kuhu?), duerme debajo de la mesa (Kus?) y sale de debajo de la mesa (Kust?).',
      palabra_base: 'laud + all',
      forma: 'laua alla / laua all / laua alt'
    },
    ejemplo_plural: {
      estonio: 'Takso ootab maja ees ja ma lähen täna õhtul sõbra juurde.',
      espanol: 'El taxi espera delante de la casa y esta tarde voy a casa de un amigo.',
      palabra_base: 'maja ees / sõbra juurde',
      forma: 'ees / juurde'
    },
    ejemplo_profesional: {
      estonio: 'Serveriruum asub peahoone taga, täpselt konverentsisaali kõrval.',
      espanol: 'La sala de servidores se ubica detrás del edificio principal, justo al lado de la sala de conferencias.',
      palabra_base: 'taga / kõrval',
      forma: 'peahoone taga / saali kõrval'
    },
    errores_frecuentes: 'Poner la posposición antes del sustantivo o dejar el sustantivo en nominativo (*"all laud"* en vez de lo único correcto: *"laua all"* en Genitivo).'
  },
  {
    id: 102,
    numero: 102,
    codigo_display: 'LOC. #9',
    slug: 'ruumi-susteem',
    nombre_estonio: 'Ruumi Süsteem',
    nombre_espanol: 'Criterios Ontológicos: Interior vs Exterior',
    pregunta: 'Kuhu? Kus? Kust? (El Algoritmo Espacial 3×2)',
    terminacion: 'Matriz 3×2 (-sse/-s/-st vs -le/-l/-lt)',
    categoria: 'especiales',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'Compass',
    imagen: 'https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Guía ontológica maestra: cómo clasifica el cerebro del nativo estonio los recintos cerrados (interior) frente a superficies, islas, actividades temporales, trabajo y ciudades de excepción (exterior).',
    regla: 'Islas de Estonia (-maa) = siempre exterior; eventos/trabajo = exterior; contenedores = interior; ciudades de excepción oral (Tapal, Keilal, Elval) = exterior.',
    ejemplo_singular: {
      estonio: 'Puhkame Saaremaal ja pärast oleme peol.',
      espanol: 'Descansamos en Saaremaa y después estamos en la fiesta.',
      palabra_base: 'Saaremaa',
      forma: 'Saaremaal'
    },
    ejemplo_plural: {
      estonio: 'Rongid peatuvad Keilal ja Tapal.',
      espanol: 'Los trenes hacen parada en Keila y en Tapa.',
      palabra_base: 'Tapa',
      forma: 'Tapal'
    },
    ejemplo_profesional: {
      estonio: 'Kohtume Telliskivi konverentsil.',
      espanol: 'Nos encontramos en la conferencia de Telliskivi.',
      palabra_base: 'konverents',
      forma: 'konverentsil'
    },
    errores_frecuentes: 'Decir "Saaremaas" o "Hiiumaas". Las islas estonias exigen siempre serie exterior sin excepción.'
  },
  {
    id: 104,
    numero: 104,
    codigo_display: 'LOC. #10',
    slug: 'kaassonad-rektsioon',
    nombre_estonio: 'Kaassõnade Rektsioon (Tagasõnad ja Eessõnad)',
    nombre_espanol: 'Preposiciones y Posposiciones de Régimen (Genitivo vs Partitivo vs Elativo)',
    pregunta: 'Mille jaoks? Mille pärast? Enne mida? Mööda mida?',
    terminacion: 'Genitivo + jaoks/pärast/jooksul/kaudu | Preposición enne/mööda/vastu + Partitivo',
    categoria: 'especiales',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'BookOpen',
    imagen: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Más allá del espacio físico, las relaciones de tiempo, causa, finalidad y recorrido ("para", "durante", "a través de", "antes de", "después de", "a pesar de") se expresan con adposiciones (kaassõnad). El secreto de nivel B1–C1 consiste en saber qué caso exige cada una.',
    regla: '1) Posposiciones con GENITIVO (van detrás): jaoks (para), pärast (por causa de), jooksul (durante), kaudu (a través de), asemel (en lugar de). 2) Preposiciones con PARTITIVO (van delante): enne (antes de: enne koosolekut), pärast (después de: pärast tööd), mööda (a lo largo de: mööda tänavat), keset (en medio de). 3) Con ELATIVO (-st): alates (a partir de), hoolimata / vaatamata (a pesar de).',
    ejemplo_singular: {
      estonio: 'See kingitus on sinu jaoks, ja me kohtume täna pärast tööd.',
      espanol: 'Este regalo es para ti (Genitivo + jaoks), y nos vemos hoy después del trabajo (pärast + Partitivo).',
      palabra_base: 'sina / töö',
      forma: 'sinu jaoks / pärast tööd'
    },
    ejemplo_plural: {
      estonio: 'Jalutasime mööda vanalinna tänavaid enne kontserdi algust.',
      espanol: 'Caminamos a lo largo de las calles del casco antiguo antes del inicio del concierto.',
      palabra_base: 'mööda / enne',
      forma: 'mööda tänavaid / enne algust'
    },
    ejemplo_profesional: {
      estonio: 'Andmed liiguvad turvalise tunneli kaudu ja teenus töötab alates esmaspäevast.',
      espanol: 'Los datos viajan a través de un túnel seguro (Gen. + kaudu) y el servicio opera a partir del lunes (alates + Elat.).',
      palabra_base: 'kaudu / alates',
      forma: 'tunneli kaudu / alates esmaspäevast'
    },
    errores_frecuentes: 'Confundir "pärast" antes y después del nombre: "pärast vihma" (Partitivo = después de la lluvia, temporal) vs "vihma pärast" (Genitivo = por culpa de la lluvia, causal).'
  }
];

export const LOCAL_CASES_DATA = {
  questions: [
    {
      id: 'kuhu',
      estonio: 'Kuhu?',
      espanol: '¿Hacia dónde? (Dirección / Destino / Entrada)',
      tipo: 'movimiento_entrada',
      concepto_visual: 'Vector hacia el interior o hacia la superficie [ → ]',
      interior_sufijo: '-sse (o forma corta / lühike)',
      exterior_sufijo: '-le',
      verbos_comunes: ['minema (ir)', 'sõitma (viajar/conducir)', 'panema (poner)', 'tulema (venir a)', 'astuma (entrar/pisar)', 'jääma (quedarse en)'],
      color: '#0072CE',
      nota_pedagogica: '¡Cuidado con "jääma"! En estonio quedarse en un lugar se concibe como dirigirse a él: "Ma jään koju" (Me quedo en casa).'
    },
    {
      id: 'kus',
      estonio: 'Kus?',
      espanol: '¿En dónde? (Ubicación estática / Permanencia)',
      tipo: 'estatico',
      concepto_visual: 'Punto fijo contenido o posado [ • ]',
      interior_sufijo: '-s',
      exterior_sufijo: '-l',
      verbos_comunes: ['olema (estar/haber)', 'elama (vivir)', 'töötama (trabajar)', 'istuma (estar sentado)', 'seisma (estar de pie)', 'õppima (estudiar)'],
      color: '#005A9C',
      nota_pedagogica: 'El caso Adesivo (-l) también es la base de la posesión estonia: "Mul on..." (Tengo...), "Kellel on?" (¿Quién tiene?).'
    },
    {
      id: 'kust',
      estonio: 'Kust?',
      espanol: '¿De dónde? (Origen / Salida / Procedencia)',
      tipo: 'movimiento_salida',
      concepto_visual: 'Vector alejándose desde dentro o desde la superficie [ ← ]',
      interior_sufijo: '-st',
      exterior_sufijo: '-lt',
      verbos_comunes: ['tulema (venir de)', 'lahkuma (marcharse de)', 'ostma (comprar de/en)', 'võtma (tomar de)', 'leidma (encontrar en)', 'saama (recibir de)'],
      color: '#0284C7',
      nota_pedagogica: 'Comprar o recibir algo de un lugar u origen usa Kust?: "Ostsin poest leiba" (Compré pan de la tienda).'
    }
  ],
  families: {
    interior: {
      nombre_estonio: 'Sisekohakäänded',
      nombre_espanol: 'Trilogía Interior (Volúmenes y Recintos)',
      concepto: 'Espacios tridimensionales cerrados, edificios, habitaciones, cajas, bosques, contenedores físicos y la gran mayoría de países y ciudades.',
      icono: 'Box',
      casos: [
        { caso: 'Sisseütlev (Illativo)', pregunta: 'Kuhu?', sufijo: '-sse / lühike', ejemplo: 'majja / kontorisse', significado: 'hacia dentro de la casa / oficina' },
        { caso: 'Seesütlev (Inesivo)', pregunta: 'Kus?', sufijo: '-s', ejemplo: 'majas / kontoris', significado: 'dentro de la casa / oficina' },
        { caso: 'Seestütlev (Elativo)', pregunta: 'Kust?', sufijo: '-st', ejemplo: 'majast / kontorist', significado: 'saliendo de la casa / oficina' }
      ]
    },
    exterior: {
      nombre_estonio: 'Väliskohakäänded',
      nombre_espanol: 'Trilogía Exterior (Superficies, Islas y Eventos)',
      concepto: 'Superficies planas abiertas, calles y vías públicas, todas las islas estonias (-maa), eventos sociales, trabajo, instituciones y estructuras de posesión.',
      icono: 'Layers',
      casos: [
        { caso: 'Alaleütlev (Alativo)', pregunta: 'Kuhu?', sufijo: '-le', ejemplo: 'lauale / Saaremaale / tööle', significado: 'hacia encima de la mesa / a Saaremaa / al trabajo' },
        { caso: 'Alalütlev (Adesivo)', pregunta: 'Kus?', sufijo: '-l', ejemplo: 'laual / Saaremaal / tööl', significado: 'encima de la mesa / en Saaremaa / en el trabajo' },
        { caso: 'Alaltütlev (Ablativo)', pregunta: 'Kust?', sufijo: '-lt', ejemplo: 'laualt / Saaremaalt / töölt', significado: 'desde encima de la mesa / desde Saaremaa / saliendo del trabajo' }
      ]
    }
  },
  selectionCriteria: [
    {
      id: 'hooned',
      categoria: '1. Edificios, Recintos y Volúmenes Cerrados',
      serie: 'interior',
      regla: 'Cualquier lugar con paredes, techo, límite físico interior o contenedor toma la serie interior (-sse/-s/-st).',
      ejemplos: [
        { palabra: 'korter (apartamento)', kuhu: 'korterisse', kus: 'korteris', kust: 'korterist' },
        { palabra: 'kontor (oficina)', kuhu: 'kontorisse', kus: 'kontoris', kust: 'kontorist' },
        { palabra: 'muuseum (museo)', kuhu: 'muuseumisse', kus: 'muuseumis', kust: 'muuseumist' },
        { palabra: 'mets (bosque)', kuhu: 'metsa', kus: 'metsas', kust: 'metsast' }
      ],
      nota: 'El bosque (mets) y el parque cerrado se consideran volúmenes envolventes, por eso son interiores.'
    },
    {
      id: 'pinnad',
      categoria: '2. Superficies Planas, Vías Públicas y Espacios Abiertos',
      serie: 'exterior',
      regla: 'Superficies sobre las que te sitúas o colocas algo, calles transitables, puentes y plazas rigen la serie exterior (-le/-l/-lt).',
      ejemplos: [
        { palabra: 'laud (mesa)', kuhu: 'lauale', kus: 'laual', kust: 'laualt' },
        { palabra: 'põrand (suelo)', kuhu: 'põrandale', kus: 'põrandal', kust: 'põrandalt' },
        { palabra: 'tänav (calle)', kuhu: 'tänavale', kus: 'tänaval', kust: 'tänavalt' },
        { palabra: 'väljak (plaza)', kuhu: 'väljakule', kus: 'väljakul', kust: 'väljakult' }
      ],
      nota: 'En una calle abierta siempre estás "tänaval" (exterior), nunca "tänavas".'
    },
    {
      id: 'uritused',
      categoria: '3. Eventos, Trabajo y Actividades Sociales',
      serie: 'exterior',
      regla: 'Las actividades delimitadas en el tiempo (reuniones, conciertos, cursos, bodas, fiestas y el empleo) son sistemáticamente exteriores.',
      ejemplos: [
        { palabra: 'töö (trabajo/empleo)', kuhu: 'tööle', kus: 'tööl', kust: 'töölt' },
        { palabra: 'koosolek (reunión)', kuhu: 'koosolekule', kus: 'koosolekul', kust: 'koosolekult' },
        { palabra: 'kontsert (concierto)', kuhu: 'kontserdile', kus: 'kontserdil', kust: 'kontserdilt' },
        { palabra: 'pidu (fiesta)', kuhu: 'peole', kus: 'peol', kust: 'peolt' }
      ],
      nota: 'Decir "lähen töösse" es un error grave. Siempre se dice "lähen tööle" y "olen tööl".'
    },
    {
      id: 'saared',
      categoria: '4. Islas Estonias y Cuerpos de Agua Abiertos',
      serie: 'exterior',
      regla: 'Todas las islas del territorio estonio (Saaremaa, Hiiumaa, Muhu, Kihnu, Ruhnu, Vormsi) y masas de agua rigen exterior (-le/-l/-lt).',
      ejemplos: [
        { palabra: 'Saaremaa (Isla)', kuhu: 'Saaremaale', kus: 'Saaremaal', kust: 'Saaremaalt' },
        { palabra: 'Hiiumaa (Isla)', kuhu: 'Hiiumaale', kus: 'Hiiumaal', kust: 'Hiiumaalt' },
        { palabra: 'meri (mar abierto)', kuhu: 'merele', kus: 'merel', kust: 'merelt' },
        { palabra: 'järv (lago)', kuhu: 'järvele', kus: 'järvel', kust: 'järvelt' }
      ],
      nota: 'Atención: si te sumerges dentro del agua del mar, sí es interior ("ujun meres"), pero estar navegando o en la costa es "merel".'
    },
    {
      id: 'linnad_riigid',
      categoria: '5. Países y Ciudades (Regla General vs Excepciones)',
      serie: 'mixta',
      regla: 'La inmensa mayoría de países y ciudades usan la serie interior. Sin embargo, un grupo histórico estonio rige exterior por tradición oral.',
      ejemplos: [
        { palabra: 'Tallinn (Interior general)', kuhu: 'Tallinnasse', kus: 'Tallinnas', kust: 'Tallinnast' },
        { palabra: 'Tartu (Interior general)', kuhu: 'Tartusse', kus: 'Tartus', kust: 'Tartust' },
        { palabra: 'Eesti / Hispaania (Países)', kuhu: 'Eestisse / Hispaaniasse', kus: 'Eestis / Hispaanias', kust: 'Eestist / Hispaaniast' },
        { palabra: 'Tapa (Excepción exterior)', kuhu: 'Tapale', kus: 'Tapal', kust: 'Tapalt' },
        { palabra: 'Keila (Excepción exterior)', kuhu: 'Keilale', kus: 'Keilal', kust: 'Keilalt' }
      ],
      nota: 'Ciudades exteriores clave en exámenes HARNO: Tapa, Keila, Elva, Nõmme, Põltsamaa, Kilingi-Nõmme.'
    },
    {
      id: 'omandus',
      categoria: '6. Estructura Especial de Posesión ("Mul on...")',
      serie: 'exterior',
      regla: 'El estonio no posee el verbo "tener". La posesión física y abstracta se expresa con el caso Adesivo (-l) de la persona + "on".',
      ejemplos: [
        { palabra: 'mina (yo) -> mul on', kuhu: 'mulle (para mí)', kus: 'mul / minul (en mí / tengo)', kust: 'mult / minult (de mí)' },
        { palabra: 'sina (tú) -> sul on', kuhu: 'sulle (para ti)', kus: 'sul / sinul (en ti / tienes)', kust: 'sult / sinult (de ti)' },
        { palabra: 'tema (él/ella) -> tal on', kuhu: 'talle (para él)', kus: 'tal / temal (en él / tiene)', kust: 'talt / temalt (de él)' },
        { palabra: 'Peeter -> Peetril on', kuhu: 'Peetrile (a Peeter)', kus: 'Peetril (Peeter tiene)', kust: 'Peetrilt (de Peeter)' }
      ],
      nota: 'La fórmula exacta es: [Poseedor en -l] + on + [Objeto en Nominativo o Partitivo]. Ej: "Mul on auto" / "Mul ei ole autot".'
    }
  ],
  shortIllatives: [
    {
      palabra_base: 'kodu',
      traduccion: 'hogar / casa',
      genitivo: 'kodu',
      forma_corta: 'koju',
      forma_regular: '— (forma exclusiva)',
      tipo_cambio: 'Irregular histórico único',
      ejemplo: 'Lähen õhtul koju.',
      traduccion_ejemplo: 'Voy a casa por la noche.',
      nota: '¡La forma "koduse" no existe! Siempre es "koju" para movimiento y "kodus" para permanencia.'
    },
    {
      palabra_base: 'maja',
      traduccion: 'casa / edificio',
      genitivo: 'maja',
      forma_corta: 'majja',
      forma_regular: 'majasse',
      tipo_cambio: 'Geminación de consonante (j -> jj)',
      ejemplo: 'Astu majja, väljas on külm.',
      traduccion_ejemplo: 'Entra a la casa, afuera hace frío.',
      nota: 'Ambas son correctas, pero en el habla viva los estonios prefieren "majja".'
    },
    {
      palabra_base: 'kool',
      traduccion: 'escuela',
      genitivo: 'kooli',
      forma_corta: 'kooli',
      forma_regular: 'koolisse',
      tipo_cambio: 'Vocal de raíz con grado de cantidad 3',
      ejemplo: 'Lapsed lähevad kooli.',
      traduccion_ejemplo: 'Los niños van a la escuela.',
      nota: 'La forma corta coincide en escritura con el genitivo, pero se pronuncia con vocal "o" ultra-larga.'
    },
    {
      palabra_base: 'pood',
      traduccion: 'tienda / supermercado',
      genitivo: 'poe',
      forma_corta: 'poodi',
      forma_regular: 'poesse',
      tipo_cambio: 'Retención de consonante y vocal "i"',
      ejemplo: 'Kas sa lähed poodi?',
      traduccion_ejemplo: '¿Vas a la tienda?',
      nota: '"Poodi" es inmensamente más común en la vida diaria que "poesse".'
    },
    {
      palabra_base: 'linn',
      traduccion: 'ciudad / centro urbano',
      genitivo: 'linna',
      forma_corta: 'linna',
      forma_regular: 'linnasse',
      tipo_cambio: 'Vocal idéntica al genitivo con grado largo',
      ejemplo: 'Sõidame täna linna.',
      traduccion_ejemplo: 'Hoy vamos a la ciudad (al centro).',
      nota: '"Sõidame linna" significa tanto ir a la urbe como ir al centro neurálgico.'
    },
    {
      palabra_base: 'tuba',
      traduccion: 'habitación / cuarto',
      genitivo: 'toa',
      forma_corta: 'tuppa',
      forma_regular: 'toasse',
      tipo_cambio: 'Gradación consonántica fuerte (b -> pp)',
      ejemplo: 'Tule minu tuppa.',
      traduccion_ejemplo: 'Ven a mi habitación.',
      nota: 'Muestra el salto fonético histórico estonio b -> pp.'
    },
    {
      palabra_base: 'jõgi',
      traduccion: 'río',
      genitivo: 'jõe',
      forma_corta: 'jõkke',
      forma_regular: 'jõesse',
      tipo_cambio: 'Gradación consonántica fuerte (g -> kk)',
      ejemplo: 'Poiss hüppas jõkke.',
      traduccion_ejemplo: 'El chico saltó al río.',
      nota: 'Salto consonántico g -> kk muy representativo.'
    },
    {
      palabra_base: 'meri',
      traduccion: 'mar',
      genitivo: 'mere',
      forma_corta: 'merre',
      forma_regular: 'meresse',
      tipo_cambio: 'Geminación líquida (r -> rr)',
      ejemplo: 'Päike loojub merre.',
      traduccion_ejemplo: 'El sol se pone en el mar.',
      nota: 'Frecuente en literatura, navegación y descripciones de paisajes bálticos.'
    },
    {
      palabra_base: 'mets',
      traduccion: 'bosque',
      genitivo: 'metsa',
      forma_corta: 'metsa',
      forma_regular: 'metsasse',
      tipo_cambio: 'Vocal de terminación genitiva en grado 3',
      ejemplo: 'Lähme metsa seeni korjama.',
      traduccion_ejemplo: 'Vamos al bosque a recoger setas.',
      nota: 'Actividad cultural estonia esencial: ir al bosque = minna metsa.'
    },
    {
      palabra_base: 'arvuti',
      traduccion: 'ordenador / portátil',
      genitivo: 'arvuti',
      forma_corta: 'arvutisse',
      forma_regular: 'arvutisse (Regular)',
      tipo_cambio: 'Palabras polisílabas modernas usan -sse',
      ejemplo: 'Laadin faili arvutisse.',
      traduccion_ejemplo: 'Descargo el archivo en el ordenador.',
      nota: 'Los neologismos tecnológicos modernos estonios prefieren siempre el sufijo regular -sse.'
    }
  ],
  modelWords: [
    {
      palabra_base: 'kodu',
      traduccion: 'hogar / casa propia',
      categoria: 'Hogar y Familia',
      tipo: 'interior_especial',
      kuhu: 'koju',
      kus: 'kodus',
      kust: 'kodust',
      ejemplo_oracion: 'Ma lähen koju (Voy a casa) · Olen kodus (Estoy en casa) · Tulen kodust (Vengo de casa).',
      nota: 'Es la palabra espacial más importante del idioma: "koju" es una forma histórica única sin -sse.'
    },
    {
      palabra_base: 'maja',
      traduccion: 'casa (inmueble / edificio)',
      categoria: 'Hogar y Familia',
      tipo: 'interior',
      kuhu: 'majja (majasse)',
      kus: 'majas',
      kust: 'majast',
      ejemplo_oracion: 'Astu majja (Entra a la casa) · Oleme majas (Estamos en la casa) · Väljun majast (Salgo de la casa).',
      nota: 'Forma corta majja muy frecuente.'
    },
    {
      palabra_base: 'kool',
      traduccion: 'escuela / colegio',
      categoria: 'Educación y Ciudad',
      tipo: 'interior',
      kuhu: 'kooli',
      kus: 'koolis',
      kust: 'koolist',
      ejemplo_oracion: 'Laps läheb kooli · Ta õpib koolis · Tuleb koolist koju.',
      nota: 'Usa forma corta "kooli" (con entonación larga).'
    },
    {
      palabra_base: 'pood',
      traduccion: 'tienda / supermercado',
      categoria: 'Comercio y Ocio',
      tipo: 'interior',
      kuhu: 'poodi',
      kus: 'poes',
      kust: 'poest',
      ejemplo_oracion: 'Lähen poodi piima ostma · Olen poes järjekorras · Tulen poest suure kotiga.',
      nota: 'El genitivo pierde la "d" (pood -> poe), por lo que "kus" es "poes" y "kust" es "poest".'
    },
    {
      palabra_base: 'kontor',
      traduccion: 'oficina / despacho IT',
      categoria: 'Trabajo y Tecnología',
      tipo: 'interior',
      kuhu: 'kontorisse',
      kus: 'kontoris',
      kust: 'kontorist',
      ejemplo_oracion: 'Sõidan hommikul kontorisse · Töötan Telliskivi kontoris · Lahkun kontorist kell kuus.',
      nota: 'Sufijos regulares limpios: -sse, -s, -st.'
    },
    {
      palabra_base: 'linn',
      traduccion: 'ciudad / centro urbano',
      categoria: 'Educación y Ciudad',
      tipo: 'interior',
      kuhu: 'linna',
      kus: 'linnas',
      kust: 'linnast',
      ejemplo_oracion: 'Sõidame nädalavahetusel linna · Elan ilusas linnas · Sõitsin linnast välja maale.',
      nota: 'La dirección "linna" es el illativo corto.'
    },
    {
      palabra_base: 'töö',
      traduccion: 'trabajo (actividad / empleo)',
      categoria: 'Trabajo y Tecnología',
      tipo: 'exterior',
      kuhu: 'tööle',
      kus: 'tööl',
      kust: 'töölt',
      ejemplo_oracion: 'Hakkame minema tööle · Olen praegu tööl · Saan töölt vabaks kell viis.',
      nota: 'Serie exterior estricta: ¡nunca decir "töösse" ni "töös"!'
    },
    {
      palabra_base: 'laud',
      traduccion: 'mesa / escritorio',
      categoria: 'Hogar y Familia',
      tipo: 'exterior',
      kuhu: 'lauale',
      kus: 'laual',
      kust: 'laualt',
      ejemplo_oracion: 'Pane arvuti lauale · Tass seisab laual · Võta paberid laualt ära.',
      nota: 'Superficie plana sobre la cual reposan objetos.'
    },
    {
      palabra_base: 'tänav',
      traduccion: 'calle / avenida',
      categoria: 'Educación y Ciudad',
      tipo: 'exterior',
      kuhu: 'tänavale',
      kus: 'tänaval',
      kust: 'tänavalt',
      ejemplo_oracion: 'Lapsed jooksevad tänavale · Jalutame Viru tänaval · Pöörasime tänavalt hoovi.',
      nota: 'Las calles estonias son abiertas y se declinan en exterior: tänaval.'
    },
    {
      palabra_base: 'Saaremaa',
      traduccion: 'Isla de Saaremaa',
      categoria: 'Naturaleza y Geografía',
      tipo: 'exterior',
      kuhu: 'Saaremaale',
      kus: 'Saaremaal',
      kust: 'Saaremaalt',
      ejemplo_oracion: 'Suvel reisime Saaremaale · Me puhkame Saaremaal · Praam tuleb Saaremaalt Mandrile.',
      nota: 'Todas las islas estonias toman obligatoriamente la serie exterior (-le, -l, -lt).'
    },
    {
      palabra_base: 'pidu',
      traduccion: 'fiesta / celebración',
      categoria: 'Comercio y Ocio',
      tipo: 'exterior',
      kuhu: 'peole',
      kus: 'peol',
      kust: 'peolt',
      ejemplo_oracion: 'Kas sa tuled täna peole? · Meil oli peol väga lõbus · Lahkusime peolt südaööl.',
      nota: 'Los eventos sociales se conceptualizan como exteriores: peole, peol, peolt.'
    },
    {
      palabra_base: 'bussipeatus',
      traduccion: 'parada de autobús',
      categoria: 'Educación y Ciudad',
      tipo: 'interior_mixto',
      kuhu: 'bussipeatusesse',
      kus: 'bussipeatuses',
      kust: 'bussipeatusest',
      ejemplo_oracion: 'Jooksin kiiresti bussipeatusesse · Ootan bussi bussipeatuses · Jalutan bussipeatusest koju.',
      nota: 'Aunque es un punto en la calle, la marquesina de la parada rige interior (-ses).'
    }
  ],
  goldenRules: [
    {
      titulo: '1. Regla de Oro de las Islas Estonias (-maa)',
      explicacion: 'Todas las islas del territorio de Estonia (Saaremaa, Hiiumaa, Muhu, Vormsi, Kihnu, Ruhnu) exigen sin excepción la trilogía exterior: Saaremaale (Kuhu?), Saaremaal (Kus?), Saaremaalt (Kust?).',
      ejemplo_correcto: 'Ma elan Saaremaal ja puhkan Hiiumaal.',
      ejemplo_incorrecto: 'Ma elan Saaremaas (Incorrecto)'
    },
    {
      titulo: '2. Regla de Actividades, Eventos y Trabajo',
      explicacion: 'Los eventos temporales (reuniones, cursos, conferencias, conciertos, bodas, fiestas) y el trabajo laboral son considerados exterioridades: tööle/tööl/töölt, koosolekule/koosolekul, peole/peol.',
      ejemplo_correcto: 'Ma lähen hommikul tööle ja õhtul olen peol.',
      ejemplo_incorrecto: 'Ma lähen töösse (Incorrecto)'
    },
    {
      titulo: '3. Excepción Histórica de Ciudades Exteriores',
      explicacion: 'Aunque la gran mayoría de ciudades estonias y del mundo rigen serie interior (Tallinnas, Tartus, Pärnus, Pariisis), un grupo tradicional e histórico exige exterior: Tapa (Tapal), Keila (Keilal), Kilingi-Nõmme (Nõmmel), Elva (Elval), Põltsamaa (Põltsamaal).',
      ejemplo_correcto: 'Rong peatub Tapal ja sõidab Keilale.',
      ejemplo_incorrecto: 'Rong peatub Tapas (Incorrecto tradicional)'
    },
    {
      titulo: '4. La Estructura de Posesión "Mul on" (Adesivo)',
      explicacion: 'En estonio no existe el verbo "tener". La posesión física o abstracta se formula con el caso Adesivo (-l) de la persona + el verbo "on" (literalmente: "En mí hay..."): Minul / Mul on auto = Tengo un coche.',
      ejemplo_correcto: 'Kellel on küsimusi? — Mul on küsimus.',
      ejemplo_incorrecto: 'Ma oman küsimus (Grave error sintáctico)'
    },
    {
      titulo: '5. La Pareja Especial "Koju" vs "Kodus"',
      explicacion: 'Para la palabra "kodu" (hogar), el movimiento hacia casa nunca lleva el sufijo -sse, sino la forma corta exclusiva e irregular "koju". La permanencia es "kodus" y el origen "kodust".',
      ejemplo_correcto: 'Kell on palju, ma lähen nüüd koju.',
      ejemplo_incorrecto: 'Ma lähen kodusse (No existe en estonio)'
    },
    {
      titulo: '6. El Verbo "Jääma" Rige Illativo (Kuhu?)',
      explicacion: 'A diferencia del español ("quedarse en un lugar" = estático), en estonio el verbo "jääma" (permanecer/quedarse) concibe la acción como dirigirse o anclarse hacia ese sitio, por lo que exige Kuhn?: illativo o alativo.',
      ejemplo_correcto: 'Ma jään täna koju (Me quedo en casa) / Jään tööle hiljaks.',
      ejemplo_incorrecto: 'Ma jään kodus (Error común de hispanohablantes)'
    }
  ],
  interactiveScenarios: [
    {
      situacion: 'Termina tu jornada en la oficina de Tallin y decides regresar a tu hogar a descansar.',
      pregunta: '¿Cuál es la forma correcta para decir "Voy a casa"? (kodu)',
      opciones: ['Ma lähen kodusse', 'Ma lähen koju', 'Ma lähen kodus'],
      correcta: 1,
      explicacion: '"Kodu" tiene una forma corta irregular única en estonio: "koju". "Kodusse" no existe en el idioma estándar.'
    },
    {
      situacion: 'Estás pasando las vacaciones de verano en la isla báltica de Hiiumaa.',
      pregunta: 'Un amigo te llama y te pregunta dónde estás. ¿Cómo respondes "Estoy en Hiiumaa"?',
      opciones: ['Ma olen Hiiumaas (Interior)', 'Ma olen Hiiumaal (Exterior)', 'Ma olen Hiiumaale (Dirección)'],
      correcta: 1,
      explicacion: 'Todas las islas estonias toman obligatoriamente la serie exterior. Para la ubicación estática (Kus?) se usa el Adesivo (-l): Hiiumaal.'
    },
    {
      situacion: 'Acaba de terminar tu jornada laboral y te encuentras con un conocido en la calle.',
      pregunta: '¿Cómo le dices "Vengo del trabajo"? (töö)',
      opciones: ['Ma tulen tööst', 'Ma tulen töölt', 'Ma tulen tööle'],
      correcta: 1,
      explicacion: '"Töö" representa una actividad y rige siempre la serie exterior. El origen o salida (Kust?) es Ablativo (-lt): töölt.'
    },
    {
      situacion: 'Estás en una cafetería en Tartu y dejas tu ordenador portátil sobre el escritorio.',
      pregunta: '¿Cómo dices "Pongo el portátil sobre la mesa"? (laud)',
      opciones: ['Panen sülearvuti lauda', 'Panen sülearvuti lauale', 'Panen sülearvuti lauas'],
      correcta: 1,
      explicacion: 'La mesa es una superficie exterior plana. La dirección hacia la superficie (Kuhu?) es Alativo (-le): lauale.'
    },
    {
      situacion: 'Tomas el tren de cercanías de Elron en Balti Jaam hacia la ciudad ferroviaria de Tapa.',
      pregunta: '¿Cómo dices "El tren viaja hacia Tapa"? (Tapa)',
      opciones: ['Rong sõidab Tapasse', 'Rong sõidab Tapale', 'Rong sõidab Tapast'],
      correcta: 1,
      explicacion: 'Tapa pertenece a la lista histórica de ciudades que por tradición oral estonia rigen exterior (-le): Tapale.'
    },
    {
      situacion: 'Quieres decir en una conversación cotidiana que necesitas comprar pan en el supermercado.',
      pregunta: '¿Cómo se dice "Compro pan en la tienda"? (pood)',
      opciones: ['Ostan poest leiba (Kust?)', 'Ostan poes leiba (Kus?)', 'Ostan poodi leiba (Kuhu?)'],
      correcta: 0,
      explicacion: 'En estonio, el verbo "ostma" (comprar) se concibe como obtener un objeto desde un origen, por lo que rige Kust? (Seestütlev): poest.'
    },
    {
      situacion: 'Es viernes por la noche y tus compañeros te invitan a un concierto en el Telliskivi Loomelinnak.',
      pregunta: '¿Cómo preguntas "¿A qué hora nos vemos en el concierto"? (kontsert)',
      opciones: ['Mis kell kohtume kontserdis?', 'Mis kell kohtume kontserdile?', 'Mis kell kohtume kontserdil?'],
      correcta: 2,
      explicacion: 'Los conciertos y eventos artísticos son actividades temporales y rigen exterior: en el concierto = kontserdil.'
    },
    {
      situacion: 'Estás enfermo con gripe y decides quedarte en casa hoy en lugar de ir a la oficina.',
      pregunta: '¿Cómo dices correctamente "Hoy me quedo en casa"? (verbo jääma + kodu)',
      opciones: ['Täna ma jään kodus (Kus?)', 'Täna ma jään koju (Kuhu?)', 'Täna ma jään kodust (Kust?)'],
      correcta: 1,
      explicacion: '¡Regla de oro de "jääma"! En estonio quedarse en un sitio se concibe sintácticamente como dirigirse hacia él (Kuhu?), por lo que exige "koju".'
    }
  ]
};

export const VERB_SYSTEM_CLASSIFIED_ELEMENTS = [
  {
    id: 201,
    numero: 201,
    codigo_display: 'VERBO #1',
    slug: 'ma-da-infinitivid',
    nombre_estonio: '-MA vs -DA Infinitivid',
    nombre_espanol: 'La Dualidad de Infinitivos',
    pregunta: 'Mida teha? (¿Qué hacer? Movimiento vs Deseo y Capacidad)',
    terminacion: '-ma (Supino) / -da, -ta, -a (Infinitivo)',
    categoria: 'infinitivos',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Zap',
    imagen: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El estonio distingue estrictamente entre dos infinitivos: el infinitivo en -MA expresa desplazamiento físico en el espacio (minema, tulema), comienzo (hakkama) u obligación (pidama); el infinitivo en -DA expresa deseo (tahtma), capacidad intelectual (oskama), posibilidad (saama) y acompaña a predicados evaluativos (on raske, on vaja).',
    regla: 'Tras verbos de movimiento/inicio/deber = SIEMPRE -MA (lähen sööma, pean töötama). Tras verbos de voluntad/habilidad/gusto = SIEMPRE -DA (tahan süüa, oskan rääkida).',
    ejemplo_singular: {
      estonio: 'Ma lähen poodi leiba ostma, sest ma tahan süüa teha.',
      espanol: 'Voy a la tienda a comprar pan (-MA), porque quiero cocinar (-DA).',
      palabra_base: 'ostma / tegema',
      forma: 'ostma / teha'
    },
    ejemplo_plural: {
      estonio: 'Me peame kohe minema, me ei saa kauem oodata.',
      espanol: 'Tenemos que irnos ya (-MA), no podemos esperar más (-DA).',
      palabra_base: 'minema / ootama',
      forma: 'minema / oodata'
    },
    ejemplo_profesional: {
      estonio: 'Arendaja hakkab koodi kirjutama ja tahab funktsiooni testida.',
      espanol: 'El desarrollador empieza a escribir código (-MA) y quiere probar la función (-DA).',
      palabra_base: 'kirjutama / testima',
      forma: 'kirjutama / testida'
    },
    errores_frecuentes: 'Usar -DA tras "minema" o "hakkama". Decir *"lähen süüa"* es un error grave; lo correcto es *"lähen sööma"*.'
  },
  {
    id: 202,
    numero: 202,
    codigo_display: 'VERBO #2',
    slug: 'neli-pohivormi',
    nombre_estonio: 'Neli Põhivormi',
    nombre_espanol: 'Las 4 Formas Básicas del Verbo',
    pregunta: '-ma, -da, olevik (ma), lihtminevik (ta)',
    terminacion: '4 pilares morfológicos de todo verbo estonio',
    categoria: 'infinitivos',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Layers',
    imagen: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Aprender un verbo en estonio requiere memorizar sus 4 formas maestras: 1) Infinitivo -MA, 2) Infinitivo -DA, 3) Presente 1ª persona (ma), y 4) Pasado 3ª persona (ta). Con estas 4 formas se genera de manera predecible el 100% de la conjugación del verbo.',
    regla: '1) elama (diccionario), 2) elada (deseo), 3) elan (raíz débil de presente), 4) elas (raíz de pasado). Sin estas 4 formas no es posible deducir las alternancias consonánticas.',
    ejemplo_singular: {
      estonio: 'Õppima, õppida, õpin, õppis.',
      espanol: 'Aprender: supino (-ma), infinitivo (-da), presente (yo aprendo), pasado (él aprendió).',
      palabra_base: 'õppima',
      forma: 'õppima / õppida / õpin / õppis'
    },
    ejemplo_plural: {
      estonio: 'Tegema, teha, teen, tegi.',
      espanol: 'Hacer: hacer (-ma), hacer (-da), yo hago, él hizo.',
      palabra_base: 'tegema',
      forma: 'tegema / teha / teen / tegi'
    },
    ejemplo_profesional: {
      estonio: 'Kirjutama, kirjutada, kirjutan, kirjutas.',
      espanol: 'Escribir / programar: cuatro formas base del verbo modelo.',
      palabra_base: 'kirjutama',
      forma: 'kirjutama / kirjutada / kirjutan / kirjutas'
    },
    errores_frecuentes: 'Memorizar únicamente el infinitivo en -MA. En estonio es imposible adivinar el presente o pasado a partir de -MA debido a la gradación de consonantes.'
  },
  {
    id: 203,
    numero: 203,
    codigo_display: 'VERBO #3',
    slug: 'olevik-ja-eitamine',
    nombre_estonio: 'Olevik ja Eitamine',
    nombre_espanol: 'Presente Indicativo y Ley de Negación',
    pregunta: 'Mida ma teen? (¿Qué hago? Presente afirmativo y negativo)',
    terminacion: '-n, -d, -b, -me, -te, -vad | Negación: ei + raíz pura',
    categoria: 'tiempos',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Clock',
    imagen: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El presente se forma añadiendo las desinencias personales a la raíz vocal débil (1ª persona singular). La negación en estonio es extraordinariamente elegante: la partícula "ei" jamás cambia y el verbo principal adopta su raíz pura sin sufijo alguno para todas las personas.',
    regla: 'Afirmativo: ma ela-n, sa ela-d, ta ela-b, me ela-me, te ela-te, nad ela-vad. Negativo universal: ma ei ela, sa ei ela, ta ei ela, me ei ela, te ei ela, nad ei ela.',
    ejemplo_singular: {
      estonio: 'Ma räägin eesti keelt, aga mu sõber ei räägi veel hästi.',
      espanol: 'Yo hablo estonio, pero mi amigo no habla bien todavía.',
      palabra_base: 'rääkima',
      forma: 'räägin / ei räägi'
    },
    ejemplo_plural: {
      estonio: 'Me töötame Tallinnas, nemad ei tööta siin.',
      espanol: 'Nosotros trabajamos en Tallin, ellos no trabajan aquí.',
      palabra_base: 'töötama',
      forma: 'töötame / ei tööta'
    },
    ejemplo_profesional: {
      estonio: 'Süsteem töötab stabiilselt ja ei tekita vigu.',
      espanol: 'El sistema funciona de forma estable y no genera errores.',
      palabra_base: 'töötama / tekitama',
      forma: 'töötab / ei tekita'
    },
    errores_frecuentes: 'Poner desinencia al verbo en frases negativas (ej. decir *"nad ei töötavad"* en lugar de *"nad ei tööta"*). La regla es estricta: ¡con "ei" el verbo pierde su desinencia!'
  },
  {
    id: 204,
    numero: 204,
    codigo_display: 'VERBO #4',
    slug: 'lihtminevik',
    nombre_estonio: 'Lihtminevik',
    nombre_espanol: 'Pasado Simple (Pretérito Indefinido)',
    pregunta: 'Mida sa tegid? (¿Qué hiciste? Acción concluida en el pasado)',
    terminacion: '-sin, -sid, -s, -sime, -site, -sid | Negación: ei + -nud',
    categoria: 'tiempos',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'RotateCcw',
    imagen: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Expresa acciones puntuales iniciadas y terminadas en un momento específico del pasado ("ayer", "el año pasado", "a las 5"). La 3ª persona del singular termina en "-s" (o "-i" tras consonante) sin sufijo personal. La negación obligatoria en pasado simple se forma con: ei + participio en -nud.',
    regla: 'Afirmativo: elasin, elasid, elas, elasime, elasite, elasid. Negativo: ma ei elanud, sa ei elanud, ta ei elanud, me ei elanud...',
    ejemplo_singular: {
      estonio: 'Eile ma töötasin hilja ja ostsin uue arvuti.',
      espanol: 'Ayer trabajé hasta tarde y compré un nuevo ordenador.',
      palabra_base: 'töötama / ostma',
      forma: 'töötasin / ostsin'
    },
    ejemplo_plural: {
      estonio: 'Me elasime eelmisel aastal Tartus, aga me ei käinud seal ülikoolis.',
      espanol: 'Vivimos el año pasado en Tartu, pero no fuimos allí a la universidad.',
      palabra_base: 'elama / käima',
      forma: 'elasime / ei käinud'
    },
    ejemplo_profesional: {
      estonio: 'Arendaja parandas vea ja laadis koodi serverisse.',
      espanol: 'El desarrollador corrigió el error y subió el código al servidor.',
      palabra_base: 'parandama / laadima',
      forma: 'parandas / laadis'
    },
    errores_frecuentes: 'Usar la negación de presente en pasado (ej. decir *"eile ma ei ela"* en vez de *"eile ma ei elanud"*).'
  },
  {
    id: 207,
    numero: 205,
    codigo_display: 'VERBO #5',
    slug: 'tulevik-aspekt',
    nombre_estonio: 'Tulevik ja Aspekt',
    nombre_espanol: 'Expresión del Futuro y Aspecto Verbal',
    pregunta: 'Kuidas väljendada tulevikku? (¿Cómo se expresa el futuro sin tiempo futuro?)',
    terminacion: 'Presente + Objeto Genitivo (Total) | hakkama / saama',
    categoria: 'tiempos',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'ArrowDownRight',
    imagen: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El estonio carece de una forma morfológica de futuro. El futuro se expresa con absoluta precisión mediante 3 mecanismos: 1) El Aspecto del Objeto (un objeto total en genitivo convierte la frase en acción completada en el futuro), 2) Adverbios temporales (homme, varsti, järgmisel nädalal), y 3) Las perífrasis incoatíva con "hakkama + -ma" (voy a empezar a) o modal con "saama + -ma" (llegaré a ser / resultará).',
    regla: 'Contraste aspectual: "Ma loen raamatut" (Partitivo = estoy leyendo ahora) vs "Ma loen raamatu läbi" (Genitivo total = leeré / terminaré de leer el libro en el futuro).',
    ejemplo_singular: {
      estonio: 'Homme ma kirjutan selle raporti valmis.',
      espanol: 'Mañana escribiré (dejaré listo) este informe.',
      palabra_base: 'kirjutama',
      forma: 'kirjutan valmis'
    },
    ejemplo_plural: {
      estonio: 'Me hakkame varsti uut rakendust looma.',
      espanol: 'Pronto empezaremos a crear la nueva aplicación.',
      palabra_base: 'hakkama / looma',
      forma: 'hakkame looma'
    },
    ejemplo_profesional: {
      estonio: 'Projekt saab järgmisel kuul valmis.',
      espanol: 'El proyecto estará listo (quedará completado) el próximo mes.',
      palabra_base: 'saama',
      forma: 'saab valmis'
    },
    errores_frecuentes: 'Inventar desinencias de futuro como en español o inglés ("will"). En estonio se usa el presente con objeto total o adverbio temporal.'
  },
  {
    id: 209,
    numero: 206,
    codigo_display: 'VERBO #6',
    slug: 'tingiv-ja-kaskiv',
    nombre_estonio: 'Tingiv ja Käskiv Kõneviis',
    nombre_espanol: 'Modos Condicional e Imperativo',
    pregunta: 'Kas sa teeksid? Tee seda! (Cortesía diplomática y mandatos)',
    terminacion: 'Condicional: -ks / -ksin | Imperativo: - (tú), -ge / -ke (vosotros/Usted)',
    categoria: 'modos_voces',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Award',
    imagen: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El modo condicional (-ks) es la herramienta clave de cortesía estonia ("quisiera", "¿podrías?"). El imperativo transmite instrucciones directas: en singular es la raíz pura del verbo (Tule!, Vaata!), mientras que en plural o trato formal añade "-ge" o "-ke" (Tulge!, Vaadake!, Olge head!).',
    regla: 'Condicional: raíz de -DA + -ks (oleks, teeks, tahaks). Imperativo singular: raíz pura (Võta!). Imperativo plural/formal: raíz de -MA + -ge / -ke (Võtke!, Oodake!).',
    ejemplo_singular: {
      estonio: 'Ma tahaksin ühe kohvi, palun. Ole hea ja aita mind!',
      espanol: 'Quisiera un café, por favor. ¡Sé tan amable y ayúdame!',
      palabra_base: 'tahtma / olema',
      forma: 'tahaksin / ole hea'
    },
    ejemplo_plural: {
      estonio: 'Palun tulge siia ja vaadake seda ekraani!',
      espanol: '¡Por favor vengan aquí y miren esta pantalla!',
      palabra_base: 'tulema / vaatama',
      forma: 'tulge / vaadake'
    },
    ejemplo_profesional: {
      estonio: 'Kui oleks rohkem aega, optimeeriksime selle algoritmi kohe.',
      espanol: 'Si hubiera más tiempo, optimizaríamos este algoritmo de inmediato.',
      palabra_base: 'olema / optimeerima',
      forma: 'oleks / optimeeriksime'
    },
    errores_frecuentes: 'Usar el imperativo informal "Tee!" para hablar con desconocidos o clientes. En atención profesional se debe usar la forma cortés: "Palun tehke!".'
  },
  {
    id: 212,
    numero: 207,
    codigo_display: 'VERBO #7',
    slug: 'uhendverbid-partiklid',
    nombre_estonio: 'Ühend- ja Väljendverbid (Ära, Välja, Üles, Aru saama)',
    nombre_espanol: 'Verbos Compuestos con Partículas Separables y Expresiones Idiomáticas',
    pregunta: 'Mida sa välja mõtlesid? Kas sa saad aru? (Phrasal Verbs estonios)',
    terminacion: 'Verbo + ära / välja / üles / sisse / kokku / ette | aru saama, osa võtma',
    categoria: 'infinitivos',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Zap',
    imagen: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Al igual que los phrasal verbs del inglés o los verbos separables del alemán, el estonio multiplica el significado de sus verbos básicos (minema, tulema, võtma, saama, panema) combinándolos con partículas adverbiales (ära, välja, üles, sisse, kokku, kinni, lahti) o sustantivos fijos (aru saama = entender, osa võtma = participar, tähele panema = notar).',
    regla: 'En infinitivo la partícula va DELANTE del verbo (ära minema = irse, aru saama = entender). Cuando el verbo se conjuga en una oración principal, el verbo va en 2.ª posición y la partícula se desplaza detrás del verbo o al final de la frase: "Ma saan sinust hästi aru" (Te entiendo bien), "Ta läks juba koju ära" (Ya se fue a casa).',
    ejemplo_singular: {
      estonio: 'Ma saan eesti keelest hästi aru ja ärkan hommikul kell seitse üles.',
      espanol: 'Entiendo bien el idioma estonio (aru saama) y me despierto a las siete de la mañana (üles ärkama).',
      palabra_base: 'aru saama / üles ärkama',
      forma: 'saan aru / ärkan üles'
    },
    ejemplo_plural: {
      estonio: 'Me võtame konverentsist osa ja lepime uue kohtumise kokku.',
      espanol: 'Participamos en la conferencia (osa võtma) y acordamos una nueva reunión (kokku leppima).',
      palabra_base: 'osa võtma / kokku leppima',
      forma: 'võtame osa / lepime kokku'
    },
    ejemplo_profesional: {
      estonio: 'Arendaja lülitas serveri sisse, laadis andmed alla ja logis süsteemist välja.',
      espanol: 'El desarrollador encendió el servidor (sisse lülitama), descargó los datos (alla laadima) y cerró sesión (välja logima).',
      palabra_base: 'sisse lülitama / alla laadima / välja logima',
      forma: 'lülitas sisse / laadis alla / logis välja'
    },
    errores_frecuentes: 'Dejar la partícula delante del verbo conjugado en una oración principal (*"Ma aru saan"* o *"Ma üles ärkan"* en vez del orden natural: *"Ma saan aru"*, *"Ma ärkan üles"*).'
  },
  {
    id: 205,
    numero: 208,
    codigo_display: 'VERBO #8',
    slug: 'taisminevik',
    nombre_estonio: 'Täisminevik',
    nombre_espanol: 'Pasado Perfecto Compuesto (Pretérito Perfecto)',
    pregunta: 'Kas sa oled teinud? (¿Has hecho? Experiencia o impacto presente)',
    terminacion: 'olema (olen, oled, on...) + participio en -nud / -tud',
    categoria: 'tiempos',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'CheckCircle',
    imagen: 'https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Equivale al pretérito perfecto del español ("he comido", "has visto"). Se utiliza para expresar experiencias de vida, resultados acumulados o acciones pasadas cuya consecuencia directa sigue vigente en el momento actual.',
    regla: 'Fórmula afirmativa: [olema en presente] + [verbo en -nud (activo)] o [-tud (impersonal)]. Fórmula negativa: ei ole (o pole) + [verbo en -nud].',
    ejemplo_singular: {
      estonio: 'Kas sa oled kunagi Eestis käinud? — Jah, ma olen seal olnud.',
      espanol: '¿Has estado alguna vez en Estonia? — Sí, he estado allí.',
      palabra_base: 'käima / olema',
      forma: 'oled käinud / olen olnud'
    },
    ejemplo_plural: {
      estonio: 'Me oleme selle projekti juba lõpetanud.',
      espanol: 'Ya hemos finalizado este proyecto.',
      palabra_base: 'lõpetama',
      forma: 'oleme lõpetanud'
    },
    ejemplo_profesional: {
      estonio: 'Tiim on andmebaasi uuendanud ja süsteem töötab veatult.',
      espanol: 'El equipo ha actualizado la base de datos y el sistema opera impecable.',
      palabra_base: 'uuendama',
      forma: 'on uuendanud'
    },
    errores_frecuentes: 'Olvidar el verbo auxiliar "olema". En estonio decir *"ma lõpetanud"* está incompleto; se debe decir *"ma olen lõpetanud"*.'
  },
  {
    id: 206,
    numero: 209,
    codigo_display: 'VERBO #9',
    slug: 'enneminevik',
    nombre_estonio: 'Enneminevik',
    nombre_espanol: 'Pasado Pluscuamperfecto',
    pregunta: 'Mida sa olid teinud enne seda? (Acción anterior a otro pasado)',
    terminacion: 'olin, olid, oli, olime... + participio en -nud / -tud',
    categoria: 'tiempos',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'Clock',
    imagen: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Expresa una acción pasada ocurrida antes de otra acción también pasada ("yo ya había comido cuando él llegó"). Fundamental para narraciones formales, exámenes B1-B2 y reportes técnicos cronológicos.',
    regla: 'Fórmula afirmativa: [olema en pasado simple: olin, olid, oli, olime, olite, olid] + [participio en -nud]. Fórmula negativa: ei olnud (o polnud) + [participio en -nud].',
    ejemplo_singular: {
      estonio: 'Kui ta helistas, olin ma juba kodust lahkunud.',
      espanol: 'Cuando él llamó, yo ya me había marchado de casa.',
      palabra_base: 'lahkuma',
      forma: 'olin lahkunud'
    },
    ejemplo_plural: {
      estonio: 'Me olime koodi üle vaadanud enne koosoleku algust.',
      espanol: 'Habíamos revisado el código antes del inicio de la reunión.',
      palabra_base: 'vaatama',
      forma: 'olime vaadanud'
    },
    ejemplo_profesional: {
      estonio: 'Server oli krahhinud, sest keegi polnud mälu vabastanud.',
      espanol: 'El servidor se había caído porque nadie había liberado la memoria.',
      palabra_base: 'krahhima / vabastama',
      forma: 'oli krahhinud / polnud vabastanud'
    },
    errores_frecuentes: 'Confundir el auxiliar: en Täisminevik se usa "olen/on", mientras que en Enneminevik se usa estrictamente "olin/oli".'
  },
  {
    id: 208,
    numero: 210,
    codigo_display: 'VERBO #10',
    slug: 'umbisikuline',
    nombre_estonio: 'Umbisikuline Tegumood',
    nombre_espanol: 'La Voz Impersonal Pasiva',
    pregunta: 'Mida tehakse? (¿Qué se hace? Sin sujeto personal explícito)',
    terminacion: '-takse / -dakse (presente), -ti / -di (pasado)',
    categoria: 'modos_voces',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'Users',
    imagen: 'https://images.unsplash.com/photo-1511497584788-87676104235f?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Es una de las características más singulares y utilizadas del estonio. Sustituye al sujeto por una acción general ("se dice", "se programa", "la gente vive"). Es el formato estándar de toda la documentación de software, señales de tráfico, instrucciones y leyes en Estonia.',
    regla: 'Presente: raíz de -DA + -kse (teha → tehakse, elada → elatakse). Pasado: raíz de -DA sin sufijo + -ti / -di (tehti, elati). Negación presente: ei + -ta / -da (ei tehta, ei elata). Negación pasado: ei + -tud / -dud (ei tehtud, ei elatud).',
    ejemplo_singular: {
      estonio: 'Eestis räägitakse palju inglise keelt, aga austatakse eesti keelt.',
      espanol: 'En Estonia se habla mucho inglés, pero se respeta el idioma estonio.',
      palabra_base: 'rääkima / austama',
      forma: 'räägitakse / austatakse'
    },
    ejemplo_plural: {
      estonio: 'Eile tehti kontoris olulisi muudatusi.',
      espanol: 'Ayer se hicieron cambios importantes en la oficina.',
      palabra_base: 'tegema',
      forma: 'tehti'
    },
    ejemplo_profesional: {
      estonio: 'Kood deployitakse serverisse ja teste viiakse läbi automaatselt.',
      espanol: 'El código se despliega en el servidor y las pruebas se ejecutan automáticamente.',
      palabra_base: 'deployima / läbi viima',
      forma: 'deployitakse / viiakse läbi'
    },
    errores_frecuentes: 'Poner pronombre personal con la voz impersonal. Es un error decir *"Me tehakse"*; lo correcto es *"Me teeme"* (personal) o *"Tehakse"* (impersonal puro).'
  },
  {
    id: 210,
    numero: 211,
    codigo_display: 'VERBO #11',
    slug: 'ma-tegevusnimed-mas-mast-mata',
    nombre_estonio: 'MA-Tegevusnime Käänded (-mas, -mast, -maks, -mata)',
    nombre_espanol: 'Formas Declinadas del Infinitivo -MA (Estar haciendo, Venir de hacer, Sin hacer)',
    pregunta: 'Kus sa oled? — Olen söömas! / Töö on tegemata!',
    terminacion: '-mas (Inesivo) | -mast (Elativo) | -maks (Translativo) | -mata (Abesivo)',
    categoria: 'infinitivos',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'Clock',
    imagen: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=900&auto=format&fit=crop',
    descripcion: 'En estonio, el infinitivo en -MA es históricamente un nombre verbal que se declina en 4 casos locales y funcionales: 1) -MAS (estar en medio de una actividad en un lugar: "olen söömas" = estoy comiendo), 2) -MAST (regresar de hacer algo o negarse a hacer: "tulen söömast"), 3) -MAKS (con el fin de / para hacer: "õppimaks"), y 4) -MATA (acción pendiente o sin realizar: "söömata", "tegemata").',
    regla: 'Se toma la raíz fuerte del infinitivo -MA (sööma, tegema, õppima) y se reemplaza "-ma" por: -mas (Kus?), -mast (Kust?), -maks (Milleks?) o -mata (Ilma milleta?).',
    ejemplo_singular: {
      estonio: 'Ma olen praegu lõunat söömas ja tulen tunni aja pärast söömast tagasi.',
      espanol: 'Ahora mismo estoy almorzando (en el lugar de comida) y vuelvo de almorzar en una hora.',
      palabra_base: 'sööma',
      forma: 'söömas / söömast'
    },
    ejemplo_plural: {
      estonio: 'See arve on veel maksmata ja kodutöö jäi eile tegemata.',
      espanol: 'Esta factura está todavía sin pagar y la tarea quedó ayer sin hacer.',
      palabra_base: 'maksma / tegema',
      forma: 'maksmata / tegemata'
    },
    ejemplo_profesional: {
      estonio: 'Süsteemi kaitsmaks tuleb paroolid uuendada; üks moodul on veel testimata.',
      espanol: 'Para proteger el sistema hay que actualizar las contraseñas; un módulo está aún sin probar.',
      palabra_base: 'kaitsma / testima',
      forma: 'kaitsmaks / testimata'
    },
    errores_frecuentes: 'Confundir "olen tegemas" (-mas: estoy realizando la actividad) con "on tegemata" (-mata: está sin hacer / pendiente).'
  },
  {
    id: 211,
    numero: 212,
    codigo_display: 'VERBO #12',
    slug: 'kesksonad-v-tav-nud-tud',
    nombre_estonio: 'Kesksõnad: -V, -TAV, -NUD ja -TUD',
    nombre_espanol: 'Los 4 Participios y Adjetivos Verbales (Activo y Pasivo en Presente y Pasado)',
    pregunta: 'Milline? (¿Qué funciona? ¿Qué ha sido hecho? Participios como adjetivos)',
    terminacion: 'Presente: -v (activo) / -tav (pasivo) | Pasado: -nud (activo) / -tud (pasivo)',
    categoria: 'modos_voces',
    nivel: 'B2',
    color: '#0072CE',
    icono: 'Layers',
    imagen: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El estonio condensa oraciones subordinadas enteras en una sola palabra mediante sus 4 participios (Kesksõnad), que funcionan como adjetivos delante del sustantivo: 1) -V (presente activo: "töötav server" = servidor que funciona), 2) -TAV/-DAV (presente pasivo: "loetav tekst" = texto legible / que se lee), 3) -NUD (pasado activo: "väsinud inimene" = persona cansada / que se cansó), y 4) -TUD/-DUD (pasado pasivo: "tehtud töö" = trabajo hecho).',
    regla: 'Los participios de presente (-v y -tav/-dav) SE DECLINAN en los 14 casos concordando con el sustantivo (järgmises töötavas versioonis). En cambio, los participios de pasado (-nud y -tud/-dud) delante de un sustantivo son 100% INVARIABLES (väsinud inimesele, tehtud tööga).',
    ejemplo_singular: {
      estonio: 'See on hästi töötav süsteem ja kergesti loetav raamat.',
      espanol: 'Este es un sistema que funciona bien (-v) y un libro fácilmente legible (-tav).',
      palabra_base: 'töötama / lugema',
      forma: 'töötav / loetav'
    },
    ejemplo_plural: {
      estonio: 'Me rääkisime Eestisse saabunud külalistega ja vaatasime tehtud töid.',
      espanol: 'Hablamos con los invitados recién llegados a Estonia (-nud invariable) y miramos los trabajos realizados (-tud invariable).',
      palabra_base: 'saabuma / tegema',
      forma: 'saabunud / tehtud'
    },
    ejemplo_profesional: {
      estonio: 'Arendatav moodul ühendatakse juba testitud ja krüpteeritud andmebaasiga.',
      espanol: 'El módulo en desarrollo (-tav) se conecta con la base de datos ya probada y encriptada (-tud).',
      palabra_base: 'arendama / testima',
      forma: 'arendatav / testitud'
    },
    errores_frecuentes: 'Declinar "-nud" o "-tud" delante de un sustantivo (*"tehtudes töödes"* es un error grave; como adjetivo previo siempre permanece invariable: *"tehtud töödes"*).'
  },
  {
    id: 213,
    numero: 213,
    codigo_display: 'VERBO #13',
    slug: 'kaudne-koneviis-vat',
    nombre_estonio: 'Kaudne Kõneviis (-vat / olevat)',
    nombre_espanol: 'Modo Indirecto o Cuotativo («Dicen que... / Según cuentan...»)',
    pregunta: 'Mida räägitakse? (Reportar noticias, rumores o dichos de terceros)',
    terminacion: 'Presente: raíz de -DA + -vat (olevat, tulevat) | Pasado: olevat + -nud/-tud',
    categoria: 'modos_voces',
    nivel: 'B2',
    color: '#0072CE',
    icono: 'BookOpen',
    imagen: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Una joya gramatical única del estonio de nivel B2–C1: cuando transmites información que no viste con tus propios ojos (una noticia del periódico, un pronóstico del tiempo, lo que dijo un cliente o un rumor), el estonio utiliza el sufijo "-vat" para dejar claro que la fuente es indirecta ("dicen que...", "según parece...").',
    regla: 'Invariable para todas las personas (ma, sa, ta, me, te, nad): se añade "-vat" a la raíz del infinitivo (olema → olevat, elama → elavat, tulema → tulevat, tegema → tegevat). Para el pasado indirecto se usa "olevat + -nud": "Ta olevat eile helistanud" (Dicen que él llamó ayer).',
    ejemplo_singular: {
      estonio: 'Ta olevat väga hea spetsialist ja elavat praegu Tartus.',
      espanol: 'Dicen que él es un especialista muy bueno y que según cuentan vive ahora en Tartu.',
      palabra_base: 'olema / elama',
      forma: 'olevat / elavat'
    },
    ejemplo_plural: {
      estonio: 'Ilmateate järgi tulevat homme lund ja rongid hilinevat.',
      espanol: 'Según el pronóstico del tiempo mañana nevará y dicen que los trenes se retrasan.',
      palabra_base: 'tulema / hilinema',
      forma: 'tulevat / hilinevat'
    },
    ejemplo_profesional: {
      estonio: 'Kliendi sõnul ei töötavat makselahendus ja server olevat eile maas olnud.',
      espanol: 'Según palabras del cliente, la pasarela de pago no estaría funcionando y el servidor habría estado caído ayer.',
      palabra_base: 'töötama / olema',
      forma: 'ei töötavat / olevat olnud'
    },
    errores_frecuentes: 'Conjugar "-vat" por persona (nunca cambia: sirve igual para "ma olevat", "ta olevat" y "nad olevat").'
  }
];

export const VERB_SYSTEM_DATA = {
  infinitives: {
    ma_infinitiv: {
      nombre: 'Infinitivo en -MA (Supino)',
      terminacion: '-ma',
      descripcion: 'Es la forma canónica que encabeza los diccionarios. Expresa movimiento físico o intencional hacia una acción, obligación estricta, inicio de actividad o invitación.',
      gatillos: [
        { verbo: 'minema (ir)', ejemplo: 'Ma lähen sööma.', traduccion: 'Voy a comer (movimiento hacia comer).' },
        { verbo: 'tulema (venir a)', ejemplo: 'Ta tuleb mind vaatama.', traduccion: 'Viene a verme.' },
        { verbo: 'hakkama (empezar a)', ejemplo: 'Hakkame koodi kirjutama.', traduccion: 'Empecemos a escribir código.' },
        { verbo: 'pidama (deber / tener que)', ejemplo: 'Ma pean täna palju töötama.', traduccion: 'Tengo que trabajar mucho hoy.' },
        { verbo: 'õppima (aprender a)', ejemplo: 'Ta õpib eesti keelt rääkima.', traduccion: 'Aprende a hablar estonio.' },
        { verbo: 'kutsuma (invitar a)', ejemplo: 'Kutsun sind lõunat sööma.', traduccion: 'Te invito a almorzar.' },
        { verbo: 'jääma (quedarse a)', ejemplo: 'Jään siia ootama.', traduccion: 'Me quedo aquí a esperar.' }
      ],
      nota_pedagogica: 'Fórmula mental: si hay desplazamiento en el espacio (ir, venir, correr) o comienzo/obligación (hakkama, pidama), SIEMPRE se usa -MA.'
    },
    da_infinitiv: {
      nombre: 'Infinitivo en -DA / -TA / -A (Infinitivo Estándar)',
      terminacion: '-da / -ta / -a',
      descripcion: 'Expresa deseo, capacidad intelectual o física, permiso, posibilidad, gustos y acompaña a predicados impersonales evaluativos ("es bueno", "es difícil").',
      gatillos: [
        { verbo: 'tahtma (querer)', ejemplo: 'Ma tahan kohvi juua.', traduccion: 'Quiero beber café.' },
        { verbo: 'saama (poder / conseguir)', ejemplo: 'Kas ma saan sind aidata?', traduccion: '¿Puedo ayudarte?' },
        { verbo: 'oskama (saber hacer)', ejemplo: 'Ma oskan hästi süüa teha.', traduccion: 'Sé cocinar bien.' },
        { verbo: 'tohtima (tener permiso)', ejemplo: 'Siin ei tohi pildistada.', traduccion: 'Aquí no está permitido tomar fotos.' },
        { verbo: 'võima (ser posible)', ejemplo: 'Sa võid siia istuda.', traduccion: 'Puedes sentarte aquí.' },
        { verbo: 'meeldima (gustar)', ejemplo: 'Mulle meeldib reisida.', traduccion: 'Me gusta viajar.' },
        { verbo: 'on vaja / tarvis (hace falta)', ejemplo: 'Mul on vaja pilet osta.', traduccion: 'Necesito comprar un billete.' },
        { verbo: 'on raske / hea (es difícil/bueno)', ejemplo: 'On raske hommikul vara ärgata.', traduccion: 'Es difícil levantarse temprano por la mañana.' }
      ],
      nota_pedagogica: 'Variaciones de terminación: vocal + -da (elada, rääkida), consonante sordo + -ta (õppida/töötada/oodata), vocal larga + -a (juua, süüa, teha, näha).'
    }
  },
  fourBaseForms: [
    {
      verbo: 'elama',
      traduccion: 'vivir',
      forma_ma: 'elama',
      forma_da: 'elada',
      olevik_1sg: 'elan',
      minevik_3sg: 'elas',
      tipo: 'Regular vocálico puro',
      nota: 'Sin alternancia de consonantes. Modelo base del nivel A1.'
    },
    {
      verbo: 'õppima',
      traduccion: 'estudiar / aprender',
      forma_ma: 'õppima',
      forma_da: 'õppida',
      olevik_1sg: 'õpin',
      minevik_3sg: 'õppis',
      tipo: 'Gradación cuantitativa (pp -> p)',
      nota: 'En presente 1ª persona pierde una "p" (grado débil: õpin).'
    },
    {
      verbo: 'olema',
      traduccion: 'ser / estar / haber',
      forma_ma: 'olema',
      forma_da: 'olla',
      olevik_1sg: 'olen',
      minevik_3sg: 'oli',
      tipo: 'Irregular copulativo fundamental',
      nota: 'El infinitivo en -da asimila a "olla". Negación especial: "pole / polnud".'
    },
    {
      verbo: 'tegema',
      traduccion: 'hacer',
      forma_ma: 'tegema',
      forma_da: 'teha',
      olevik_1sg: 'teen',
      minevik_3sg: 'tegi',
      tipo: 'Irregular histórico de alta frecuencia',
      nota: 'Infinitivo en -da es "teha" (caída de g). En presente: teen, teed, teeb.'
    },
    {
      verbo: 'nägema',
      traduccion: 'ver',
      forma_ma: 'nägema',
      forma_da: 'näha',
      olevik_1sg: 'näen',
      minevik_3sg: 'nägi',
      tipo: 'Irregular análogo a tegema',
      nota: 'Infinitivo en -da es "näha". Presente: näen, näed, näeb.'
    },
    {
      verbo: 'töötama',
      traduccion: 'trabajar',
      forma_ma: 'töötama',
      forma_da: 'töötada',
      olevik_1sg: 'töötan',
      minevik_3sg: 'töötas',
      tipo: 'Regular con sufijo derivativo -ta',
      nota: 'Muy usado en el ámbito IT de Tallin. Conserva raíz invariable.'
    },
    {
      verbo: 'minema',
      traduccion: 'ir (desplazarse)',
      forma_ma: 'minema',
      forma_da: 'minna',
      olevik_1sg: 'lähen',
      minevik_3sg: 'läks',
      tipo: 'Supletivo irregular fundamental',
      nota: 'Presente utiliza la raíz lähe- (lähen, lähed, läheb). Pasado: läksin, läks.'
    },
    {
      verbo: 'tulema',
      traduccion: 'venir / deber impersonal',
      forma_ma: 'tulema',
      forma_da: 'tulla',
      olevik_1sg: 'tulen',
      minevik_3sg: 'tuli',
      tipo: 'Geminación líquida (l -> ll en DA)',
      nota: 'Infinitivo en -da es "tulla". Significa también obligación: "Mul tuleb minna".'
    },
    {
      verbo: 'rääkima',
      traduccion: 'hablar',
      forma_ma: 'rääkima',
      forma_da: 'rääkida',
      olevik_1sg: 'räägin',
      minevik_3sg: 'rääkis',
      tipo: 'Gradación consonántica k -> g',
      nota: 'En presente la "k" débil se suaviza en "g" (ma räägin, me räägime).'
    },
    {
      verbo: 'võtma',
      traduccion: 'tomar / coger',
      forma_ma: 'võtma',
      forma_da: 'võtta',
      olevik_1sg: 'võtan',
      minevik_3sg: 'võttis',
      tipo: 'Alternancia consonántica t -> tt',
      nota: 'Infinitivo en -da duplica a "võtta". En presente: võtan, võtad, võtab.'
    }
  ],
  tensesGuide: [
    {
      id: 'olevik',
      nombre: 'Presente de Indicativo (Olevik)',
      regla: 'Se toma la raíz de primera persona singular (raíz vocal débil) y se añaden las desinencias personales fijas: -n, -d, -b, -me, -te, -vad.',
      desinencias: [
        { pronombre: 'mina / ma (yo)', desinencia: '-n', ejemplo_elama: 'elan', ejemplo_op: 'õpin' },
        { pronombre: 'sina / sa (tú)', desinencia: '-d', ejemplo_elama: 'elad', ejemplo_op: 'õpid' },
        { pronombre: 'tema / ta (él/ella)', desinencia: '-b', ejemplo_elama: 'elab', ejemplo_op: 'õpib' },
        { pronombre: 'meie / me (nosotros)', desinencia: '-me', ejemplo_elama: 'elame', ejemplo_op: 'õpime' },
        { pronombre: 'teie / te (vosotros/Usted)', desinencia: '-te', ejemplo_elama: 'elate', ejemplo_op: 'õpite' },
        { pronombre: 'nemad / nad (ellos/ellas)', desinencia: '-vad', ejemplo_elama: 'elavad', ejemplo_op: 'õpivad' }
      ],
      negacion: {
        formula: 'ei + raíz del verbo pura (sin ninguna desinencia)',
        ejemplo: 'Ma ei ela, Sa ei ela, Ta ei ela, Me ei ela, Te ei ela, Nad ei ela',
        nota: 'La forma verbal negativa es rigurosamente idéntica para todas las personas gramaticales.'
      }
    },
    {
      id: 'lihtminevik',
      nombre: 'Pasado Simple (Lihtminevik)',
      regla: 'Se añade el infijo de pasado "-i-" o "-si-" entre la raíz y las desinencias personales (-n, -d, -, -me, -te, -d). En 3ª persona del singular no lleva terminación personal.',
      desinencias: [
        { pronombre: 'ma', desinencia: '-sin / -in', ejemplo_elama: 'elasin', ejemplo_op: 'õppisin' },
        { pronombre: 'sa', desinencia: '-sid / -id', ejemplo_elama: 'elasid', ejemplo_op: 'õppisid' },
        { pronombre: 'ta', desinencia: '-s / -i (sin sufijo)', ejemplo_elama: 'elas', ejemplo_op: 'õppis' },
        { pronombre: 'me', desinencia: '-sime / -ime', ejemplo_elama: 'elasime', ejemplo_op: 'õppisime' },
        { pronombre: 'te', desinencia: '-site / -ite', ejemplo_elama: 'elasite', ejemplo_op: 'õppisite' },
        { pronombre: 'nad', desinencia: '-sid / -id', ejemplo_elama: 'elasid', ejemplo_op: 'õppisid' }
      ],
      negacion: {
        formula: 'ei + participio pasado en -nud',
        ejemplo: 'Ma ei elanud, Sa ei elanud, Ta ei elanud, Me ei elanud...',
        nota: 'Se forma obligatoriamente con el participio en "-nud", universal e idéntico para todos los pronombres.'
      }
    },
    {
      id: 'umbisikuline',
      nombre: 'Voz Impersonal (Umbisikuline)',
      regla: 'Expresa acciones donde no se especifica quién actúa ("se hace", "se dice", "la gente hace"). Omnipresente en IT, documentación técnica, leyes y cartelería pública.',
      desinencias: [
        { tiempo: 'Presente Afirmativo', desinencia: '-takse / -dakse', ejemplo: 'Eestis räägitakse eesti keelt (En Estonia se habla estonio).' },
        { tiempo: 'Presente Negativo', desinencia: 'ei + -ta / -da', ejemplo: 'Siin ei räägita vene keelt (Aquí no se habla ruso).' },
        { tiempo: 'Pasado Afirmativo', desinencia: '-ti / -di', ejemplo: 'Eile tehti koosolek (Ayer se realizó la reunión).' },
        { tiempo: 'Pasado Negativo', desinencia: 'ei + -tud / -dud', ejemplo: 'Seda koodi ei testitud (Este código no fue probado).' }
      ]
    },
    {
      id: 'tingiv',
      nombre: 'Modo Condicional de Cortesía (Tingiv)',
      regla: 'Expresa amabilidad diplomática, deseos o escenarios hipotéticos ("me gustaría", "sería mejor", "haría"). Se forma con el sufijo "-ks".',
      desinencias: [
        { pronombre: 'ma', desinencia: '-ksin / -ks', ejemplo: 'Ma tahaksin kohvi (Quisiera un café).' },
        { pronombre: 'sa', desinencia: '-ksid / -ks', ejemplo: 'Kas sa tuleksid minuga? (¿Vendrías conmigo?).' },
        { pronombre: 'ta', desinencia: '-ks', ejemplo: 'Ta aitaks heameelega (Él ayudaría con gusto).' },
        { pronombre: 'me', desinencia: '-ksime / -ks', ejemplo: 'Me teeksime seda kohe (Lo haríamos de inmediato).' }
      ],
      negacion: {
        formula: 'ei + raíz verbal con sufijo -ks',
        ejemplo: 'Ma ei teeks seda (Yo no haría eso).'
      }
    }
  ],
  modelVerbs: [
    {
      infinitivo_ma: 'elama',
      infinitivo_da: 'elada',
      traduccion: 'vivir',
      tipo: 'regular_vocal',
      presente: {
        ma: 'elan', sa: 'elad', ta: 'elab', me: 'elame', te: 'elate', nad: 'elavad',
        negativo: 'ei ela'
      },
      pasado: {
        ma: 'elasin', sa: 'elasid', ta: 'elas', me: 'elasime', te: 'elasite', nad: 'elasid',
        negativo: 'ei elanud'
      },
      impersonal: {
        presente: 'elatakse',
        pasado: 'elati'
      },
      condicional: 'elaks / elaksin'
    },
    {
      verbo_id: 'oppima',
      infinitivo_ma: 'õppima',
      infinitivo_da: 'õppida',
      traduccion: 'estudiar / aprender',
      tipo: 'alternancia_grado (pp -> p)',
      presente: {
        ma: 'õpin', sa: 'õpid', ta: 'õpib', me: 'õpime', te: 'õpite', nad: 'õpivad',
        negativo: 'ei õpi'
      },
      pasado: {
        ma: 'õppisin', sa: 'õppisid', ta: 'õppis', me: 'õppisime', te: 'õppisite', nad: 'õppisid',
        negativo: 'ei õppinud'
      },
      impersonal: {
        presente: 'õpitakse',
        pasado: 'õpiti'
      },
      condicional: 'õpiks / õpiksin'
    },
    {
      verbo_id: 'olema',
      infinitivo_ma: 'olema',
      infinitivo_da: 'olla',
      traduccion: 'ser / estar / haber',
      tipo: 'irregular_fundamental',
      presente: {
        ma: 'olen', sa: 'oled', ta: 'on', me: 'oleme', te: 'olete', nad: 'on',
        negativo: 'ei ole (o pole)'
      },
      pasado: {
        ma: 'olin', sa: 'olid', ta: 'oli', me: 'olime', te: 'olite', nad: 'olid',
        negativo: 'ei olnud (o polnud)'
      },
      impersonal: {
        presente: 'ollakse',
        pasado: 'oldi'
      },
      condicional: 'oleks / oleksin'
    },
    {
      verbo_id: 'tegema',
      infinitivo_ma: 'tegema',
      infinitivo_da: 'teha',
      traduccion: 'hacer',
      tipo: 'irregular_clave',
      presente: {
        ma: 'teen', sa: 'teed', ta: 'teeb', me: 'teeme', te: 'teete', nad: 'teevad',
        negativo: 'ei tee'
      },
      pasado: {
        ma: 'tegin', sa: 'tegid', ta: 'tegi', me: 'tegime', te: 'tegite', nad: 'tegid',
        negativo: 'ei teinud'
      },
      impersonal: {
        presente: 'tehakse',
        pasado: 'tehti'
      },
      condicional: 'teeks / teeksin'
    },
    {
      verbo_id: 'tootama',
      infinitivo_ma: 'töötama',
      infinitivo_da: 'töötada',
      traduccion: 'trabajar',
      tipo: 'regular_it',
      presente: {
        ma: 'töötan', sa: 'töötad', ta: 'töötab', me: 'töötame', te: 'töötate', nad: 'töötavad',
        negativo: 'ei tööta'
      },
      pasado: {
        ma: 'töötasin', sa: 'töötasid', ta: 'töötas', me: 'töötasime', te: 'töötasite', nad: 'töötasid',
        negativo: 'ei töötanud'
      },
      impersonal: {
        presente: 'töötatakse',
        pasado: 'töötati'
      },
      condicional: 'töötaks / töötaksin'
    },
    {
      verbo_id: 'minema',
      infinitivo_ma: 'minema',
      infinitivo_da: 'minna',
      traduccion: 'ir (desplazarse)',
      tipo: 'supletivo_irregular',
      presente: {
        ma: 'lähen', sa: 'lähed', ta: 'läheb', me: 'läheme', te: 'lähete', nad: 'lähevad',
        negativo: 'ei lähe'
      },
      pasado: {
        ma: 'läksin', sa: 'läksid', ta: 'läks', me: 'läksime', te: 'läksite', nad: 'läksid',
        negativo: 'ei läinud'
      },
      impersonal: {
        presente: 'minnakse',
        pasado: 'mindi'
      },
      condicional: 'läheks / läheksin'
    },
    {
      verbo_id: 'tulema',
      infinitivo_ma: 'tulema',
      infinitivo_da: 'tulla',
      traduccion: 'venir / llegar',
      tipo: 'geminacion_liquida',
      presente: {
        ma: 'tulen', sa: 'tuled', ta: 'tuleb', me: 'tuleme', te: 'tulete', nad: 'tulevad',
        negativo: 'ei tule'
      },
      pasado: {
        ma: 'tulin', sa: 'tulid', ta: 'tuli', me: 'tulime', te: 'tulite', nad: 'tulid',
        negativo: 'ei tulnud'
      },
      impersonal: {
        presente: 'tullakse',
        pasado: 'tuldi'
      },
      condicional: 'tuleks / tuleksin'
    },
    {
      verbo_id: 'raakima',
      infinitivo_ma: 'rääkima',
      infinitivo_da: 'rääkida',
      traduccion: 'hablar',
      tipo: 'alternancia_k_g',
      presente: {
        ma: 'räägin', sa: 'räägid', ta: 'räägib', me: 'räägime', te: 'räägite', nad: 'räägivad',
        negativo: 'ei räägi'
      },
      pasado: {
        ma: 'rääkisin', sa: 'rääkisid', ta: 'rääkis', me: 'rääkisime', te: 'rääkisite', nad: 'rääkisid',
        negativo: 'ei rääkinud'
      },
      impersonal: {
        presente: 'räägitakse',
        pasado: 'räägiti'
      },
      condicional: 'räägiks / räägiksin'
    }
  ],
  negationGoldenRules: [
    {
      titulo: '1. Negación Fija Universal en Presente',
      descripcion: 'En estonio la partícula "ei" jamás se conjuga y el verbo principal pierde por completo su desinencia personal (-n, -d, -b, -me, -te, -vad), adoptando su raíz pura.',
      afirmativo: 'Ma elan Tallinnas · Me töötame siin.',
      negativo: 'Ma ei ela Tallinnas · Me ei tööta siin.',
      nota: 'Error prohibido: Nunca decir "nad ei töötavad". Siempre es "nad ei tööta".'
    },
    {
      titulo: '2. La Contracción Especial "POLE" / "POLNUD"',
      descripcion: 'Para el verbo fundamental "olema", la unión de "ei + ole" se contrae casi siempre en el habla viva en "pole". En pasado, "ei olnud" se contrae en "polnud".',
      afirmativo: 'Mul on aega (Tengo tiempo) · Eile oli koosolek.',
      negativo: 'Mul pole aega (No tengo tiempo) · Eile polnud koosolekut.',
      nota: 'Ambas formas ("ei ole" y "pole") son gramaticalmente 100% correctas.'
    },
    {
      titulo: '3. Negación en Pasado: Participio Obligatorio en -NUD',
      descripcion: 'Para negar cualquier acción en pasado, se coloca "ei" seguido de la forma en "-nud" (participio activo pasado), universal para todas las personas gramaticales.',
      afirmativo: 'Ta tegi seda eile (Él lo hizo ayer) · Me ostsime pileti.',
      negativo: 'Ta ei teinud seda eile · Me ei ostnud piletit.',
      nota: 'La forma en -nud nunca cambia según el pronombre: "ma ei teinud", "nad ei teinud".'
    },
    {
      titulo: '4. Negación de Infinitivos con "MITTE"',
      descripcion: 'Cuando se niega directamente un infinitivo o un imperativo impersonal de prohibición, el estonio no usa "ei", sino la partícula de negación estricta "mitte".',
      afirmativo: 'Palun suitsetada väljas (Fumar afuera).',
      negativo: 'Palun mitte suitsetada (Por favor no fumar) · Mitte avada ust.',
      nota: 'Muy común en carteles públicos de Tallin y avisos de seguridad.'
    }
  ],
  interactiveVerbChallenges: [
    {
      enunciado: 'Completa la frase con el infinitivo correcto: "Ma lähen poodi toitu _____" (ostma / osta)',
      opciones: ['ostma (Infinitivo en -MA)', 'osta (Infinitivo en -DA)', 'ostab (Tercera persona)'],
      correcta: 0,
      explicacion: 'El verbo de desplazamiento y movimiento "minema" (lähen) rige obligatoriamente el infinitivo en -MA: "lähen ostma".'
    },
    {
      enunciado: 'Completa con el infinitivo correcto: "Kas sa oskad hästi autot _____?" (juhtima / juhtida)',
      opciones: ['juhtima (Infinitivo en -MA)', 'juhtida (Infinitivo en -DA)', 'juhib (Presente)'],
      correcta: 1,
      explicacion: 'El verbo modal de habilidad "oskama" (saber hacer algo) rige siempre el infinitivo en -DA: "oskad juhtida".'
    },
    {
      enunciado: '¿Cómo se dice en presente negativo "Ellos no hablan estonio"?',
      opciones: ['Nad ei räägivad eesti keelt', 'Nad ei räägi eesti keelt', 'Nad pole rääkida eesti keelt'],
      correcta: 1,
      explicacion: 'En la negación presente el verbo pierde su desinencia personal (-vad) y queda en su raíz vocal pura: "ei räägi".'
    },
    {
      enunciado: '¿Cómo se dice correctamente en pasado "Ayer no tuvimos tiempo"?',
      opciones: ['Eile meil ei oli aega', 'Eile meil polnud aega (ei olnud aega)', 'Eile meil ei ole aega'],
      correcta: 1,
      explicacion: 'En pasado, el verbo de posesión requiere el participio "ei olnud" o su contracción natural "polnud".'
    },
    {
      enunciado: 'Completa con el verbo correcto: "Hakkame kohe koosolekuga _____!" (alustama / alustada)',
      opciones: ['alustama (Infinitivo en -MA)', 'alustada (Infinitivo en -DA)'],
      correcta: 0,
      explicacion: 'El verbo "hakkama" (empezar a hacer algo) rige incondicionalmente el infinitivo en -MA: "hakkame alustama".'
    },
    {
      enunciado: 'En una oficina en Telliskivi ves un cartel en la puerta: "¿Cuál es la forma correcta para "Prohibido entrar"?"',
      opciones: ['Ei astu sisse', 'Palun mitte siseneda', 'Mitte sisenema'],
      correcta: 1,
      explicacion: 'La negación de infinitivo o prohibición pública se construye con "mitte" seguido del infinitivo en -DA: "mitte siseneda".'
    },
    {
      enunciado: '¿Cómo se expresa en voz impersonal "En Estonia se habla inglés con fluidez"?',
      opciones: ['Eestis räägib inglise keelt', 'Eestis räägitakse vabalt inglise keelt', 'Eestis on rääkida inglise keelt'],
      correcta: 1,
      explicacion: 'La voz impersonal en presente se forma con el sufijo "-takse": "räägitakse" (se habla / la gente habla).'
    },
    {
      enunciado: 'Quieres pedir un café amablemente en una cafetería de Tallin: "¿Cómo dices Quisiera un café?"',
      opciones: ['Ma tahan kohvi (Directo)', 'Ma tahaksin kohvi (Condicional de cortesía)', 'Ma pean kohvi jooma'],
      correcta: 1,
      explicacion: 'El sufijo condicional "-ks" / "-ksin" aporta cortesía diplomática nativa: "Ma tahaksin kohvi" (Quisiera un café).'
    }
  ]
};

export const PRONOUNS_CLASSIFIED_ELEMENTS = [
  {
    id: 301,
    numero: 301,
    codigo_display: 'PRON. #1',
    slug: 'isikulised-asesonad',
    nombre_estonio: 'Isikulised Asesõnad',
    nombre_espanol: 'Pronombres Personales (Forma Larga vs Corta)',
    pregunta: 'Kes? Kellele? (¿Quién? ¿A quién?)',
    terminacion: 'ma / mina, sa / sina, ta / tema...',
    categoria: 'personales',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Users',
    imagen: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El estonio posee dos variantes de pronombres personales: la forma corta (ma, sa, ta, me, te, nad), estándar en el 90% de la conversación diaria, y la forma larga (mina, sina, tema, meie, teie, nemad), reservada para respuestas aisladas, contraste enfático y cuando no hay verbo que acompañe.',
    regla: 'Uso obligatorio de forma larga: 1) Pronombre solo («Kes see on? — Mina!»), 2) Contrastes explícitos («Mina lähen, aga tema jääb»), 3) Preposiciones y posposiciones que rigen genitivo («minu ees», «sinu järel»).',
    ejemplo_singular: {
      estonio: 'Mina olen Edgar ja ma elan Eestis.',
      espanol: 'Yo soy Edgar (énfasis largo) y vivo en Estonia (neutro corto).',
      palabra_base: 'mina / ma',
      forma: 'mina / ma'
    },
    ejemplo_plural: {
      estonio: 'Meie õpime eesti keelt, sest me tahame siin töötada.',
      espanol: 'Nosotros estudiamos estonio porque queremos trabajar aquí.',
      palabra_base: 'meie / me',
      forma: 'meie / me'
    },
    ejemplo_profesional: {
      estonio: 'Kas tema on see arendaja, kellega me eile rääkisime?',
      espanol: '¿Es él aquel desarrollador con quien hablamos ayer?',
      palabra_base: 'tema / me',
      forma: 'tema / me'
    },
    errores_frecuentes: 'Usar la forma corta "Ma!" aislada como respuesta. Si te preguntan "¿Quién está ahí?", es un error decir "Ma!"; lo correcto y natural siempre es "Mina!".'
  },
  {
    id: 302,
    numero: 302,
    codigo_display: 'PRON. #2',
    slug: 'posesivo-oma',
    nombre_estonio: 'Refleksiivne Asesõna OMA',
    nombre_espanol: 'La Regla de Oro del Posesivo Propio OMA',
    pregunta: 'Kelle oma? (¿De quién? Posesión del propio sujeto)',
    terminacion: 'oma (invariable en singular/plural atributivo)',
    categoria: 'posesivos_oma',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Key',
    imagen: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Es una de las leyes sintácticas más estrictas del estonio. Cuando el poseedor de un objeto, persona o relación es el mismo sujeto de la oración, es OBLIGATORIO usar "oma". Si en su lugar se usa "tema" o "tema oma", el significado cambia radicalmente hacia el objeto o pareja de OTRA persona diferente.',
    regla: 'Sujeto = dueño → SIEMPRE "oma": «Peeter parandab oma autot» (Peeter repara su propio coche). Si dices «Peeter parandab tema autot», Peeter está reparando el coche de otro hombre.',
    ejemplo_singular: {
      estonio: 'Andres armastab oma naist ja hoiab oma kodu.',
      espanol: 'Andrés ama a su (propia) esposa y cuida su hogar.',
      palabra_base: 'oma',
      forma: 'oma'
    },
    ejemplo_plural: {
      estonio: 'Lapsed koristavad oma tuba ja panevad oma asjad ära.',
      espanol: 'Los niños ordenan su propia habitación y guardan sus cosas.',
      palabra_base: 'oma',
      forma: 'oma'
    },
    ejemplo_profesional: {
      estonio: 'Ettevõte uuendab oma tarkvara ja kaitseb oma klientide andmeid.',
      espanol: 'La empresa actualiza su propio software y protege los datos de sus clientes.',
      palabra_base: 'oma',
      forma: 'oma'
    },
    errores_frecuentes: 'Decir *"Ma armastan minu naist"* o *"Peeter müüb tema auto"*. En estonio, cuando tú o la tercera persona son dueños de lo que poseen, siempre se debe usar "oma".'
  },
  {
    id: 304,
    numero: 303,
    codigo_display: 'PRON. #3',
    slug: 'naitavad-asesonad',
    nombre_estonio: 'Näitavad Asesõnad',
    nombre_espanol: 'Pronombres Demostrativos (See vs Need)',
    pregunta: 'Kumb? Mis? (¿Cuál? ¿Qué objeto?)',
    terminacion: 'see, selle, seda | need, nende, neid',
    categoria: 'demostrativos',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Zap',
    imagen: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El estonio utiliza principalmente dos demostrativos: "see" (este, ese, aquel, esto) para singular, y "need" (estos, esos, aquellos) para plural. Ambos declinan en los 14 casos y deben concordar en caso y número con el sustantivo que determinan.',
    regla: 'Concordancia absoluta: Nominativo: see maja (esta casa) / need majad. Genitivo: selle maja (de esta casa) / nende majade. Partitivo: seda maja / neid maju. Inesivo: selles majas / nendes majades.',
    ejemplo_singular: {
      estonio: 'See raamat on väga põnev, ma ostsin selle eile raamatupoest.',
      espanol: 'Este libro es muy fascinante, lo compré ayer en la librería.',
      palabra_base: 'see / selle',
      forma: 'see / selle'
    },
    ejemplo_plural: {
      estonio: 'Need ülesanded on rasked, aga me lahendame need ära.',
      espanol: 'Estas tareas son difíciles, pero las resolveremos por completo.',
      palabra_base: 'need',
      forma: 'need'
    },
    ejemplo_profesional: {
      estonio: 'Selles serveris töötab uus API ja selle latentsus on madal.',
      espanol: 'En este servidor corre la nueva API y su latencia es baja.',
      palabra_base: 'selles / selle',
      forma: 'selles / selle'
    },
    errores_frecuentes: 'No declinar el demostrativo cuando el sustantivo declina. Decir *"see majas"* es incorrecto; debe haber concordancia completa: *"selles majas"*.'
  },
  {
    id: 303,
    numero: 304,
    codigo_display: 'PRON. #4',
    slug: 'iseseisvad-omastavad',
    nombre_estonio: 'Iseseisvad Omastavad Asesõnad',
    nombre_espanol: 'Posesivos Independientes («El mío, el tuyo, ¿de quién es?»)',
    pregunta: 'Kelle oma see on? (¿De quién es esto?)',
    terminacion: 'minu oma, sinu oma, kelle oma... (pl: omad)',
    categoria: 'posesivos_oma',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Bookmark',
    imagen: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Equivale a los pronombres posesivos españoles independientes ("el mío", "los tuyos", "el de ellos"). Se construye combinando el genitivo del pronombre o sustantivo seguido de la palabra "oma" (en plural: "omad").',
    regla: 'Fórmula afirmativa: [Genitivo] + oma (singular) / omad (plural). Negación: ei ole + [Genitivo] + oma: «See ei ole minu oma». Pregunta rectora: «Kelle oma see on? — See on minu oma».',
    ejemplo_singular: {
      estonio: 'Kas see sülearvuti on sinu oma? — Ei, see on Markuse oma.',
      espanol: '¿Este portátil es el tuyo? — No, es el de Markus.',
      palabra_base: 'sinu oma / Markuse oma',
      forma: 'sinu oma'
    },
    ejemplo_plural: {
      estonio: 'Need võtmed laual on meie omad, mitte teie omad.',
      espanol: 'Estas llaves sobre la mesa son las nuestras, no las vuestras.',
      palabra_base: 'meie omad / teie omad',
      forma: 'meie omad'
    },
    ejemplo_profesional: {
      estonio: 'See koodirepo on meie tiimi oma ja litsents kuulub ettevõttele.',
      espanol: 'Este repositorio de código es el de nuestro equipo y la licencia pertenece a la empresa.',
      palabra_base: 'tiimi oma',
      forma: 'tiimi oma'
    },
    errores_frecuentes: 'Olvidar pluralizar "oma" cuando el objeto poseído es plural: se debe decir *"need on minu omad"*, no *"need on minu oma"*.'
  },
  {
    id: 305,
    numero: 305,
    codigo_display: 'PRON. #5',
    slug: 'kusivad-asesonad',
    nombre_estonio: 'Küsivad ja Siduvad Asesõnad',
    nombre_espanol: 'Interrogativos y Relativos (Kes, Mis, Milline, Kumb)',
    pregunta: 'Kes? Mis? Milline? Kumb? (¿Quién? ¿Qué? ¿Cuál?)',
    terminacion: 'kes (kelle/keda), mis (mille/mida), kumb (kumma)',
    categoria: 'demostrativos',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Award',
    imagen: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Encabezan preguntas y oraciones subordinadas de relativo. "Kes" se refiere exclusivamente a seres humanos, mientras que "mis" se refiere a cosas, animales y conceptos abstractos. "Kumb" se utiliza estrictamente para elegir entre dos opciones ("¿cuál de los dos?").',
    regla: 'Declinación de Kes: Kes? (nom), Kelle? (gen), Keda? (part), Kellel on? (adesivo de posesión). Declinación de Mis: Mis? (nom), Mille? (gen), Mida? (part), Milles? (inesivo). Distinción dual: "Kumb neist?" (¿Cuál de los dos?), "Milline neist?" (¿Cuál entre tres o más?).',
    ejemplo_singular: {
      estonio: 'Kellega sa eile rääkisid ja mida ta sulle ütles?',
      espanol: '¿Con quién hablaste ayer y qué te dijo?',
      palabra_base: 'kellega / mida',
      forma: 'kellega / mida'
    },
    ejemplo_plural: {
      estonio: 'Kumb variant on parem: kas minna rongiga või bussiga?',
      espanol: '¿Cuál de las dos opciones es mejor: ir en tren o en autobús?',
      palabra_base: 'kumb',
      forma: 'kumb'
    },
    ejemplo_profesional: {
      estonio: 'Millist andmebaasi me kasutame ja kes vastutab selle arhitektuuri eest?',
      espanol: '¿Qué tipo de base de datos usamos y quién responde por su arquitectura?',
      palabra_base: 'millist / kes',
      forma: 'millist / kes'
    },
    errores_frecuentes: 'Usar "mis" para preguntar por personas. En estonio nunca se dice *"Mis see mees on?"*, sino *"Kes see mees on?"* (¿Quién es este hombre?).'
  },
  {
    id: 306,
    numero: 306,
    codigo_display: 'PRON. #6',
    slug: 'maaramaata-asesonad',
    nombre_estonio: 'Määramata ja Eitavad Asesõnad',
    nombre_espanol: 'Indefinidos y Negativos (Keegi, Miski, Mitte keegi)',
    pregunta: 'Kas keegi teab? (¿Alguien sabe? Alguien vs Nadie)',
    terminacion: '-gi / -ki (afirmativo) | ei / mitte keegi (negativo)',
    categoria: 'indefinidos',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Compass',
    imagen: 'https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Expresan existencia indeterminada o inexistencia absoluta. Los indefinidos afirmativos se forman añadiendo el sufijo clítico "-gi" o "-ki" a las raíces interrogativas: "keegi" (alguien), "miski" (algo), "kuskil" (en algún lugar). Para la negación se combinan con la partícula "ei": "keegi ei tea" (nadie sabe).',
    regla: 'Fórmula negativa universal: keegi ei + verbo en forma negativa («Keegi ei tulnud» = Nadie vino). Énfasis de negación tajante: «Mitte keegi» (absolutamente nadie), «Mitte miski» (absolutamente nada).',
    ejemplo_singular: {
      estonio: 'Kas keegi helistas mulle? — Ei, mitte keegi ei helistanud.',
      espanol: '¿Alguien me llamó? — No, absolutamente nadie llamó.',
      palabra_base: 'keegi / mitte keegi',
      forma: 'keegi'
    },
    ejemplo_plural: {
      estonio: 'Igaüks meist vastutab oma ülesannete eest tiimis.',
      espanol: 'Cada uno de nosotros responde por sus propias tareas en el equipo.',
      palabra_base: 'igaüks / oma',
      forma: 'igaüks'
    },
    ejemplo_profesional: {
      estonio: 'Kas koodis on miski valesti või töötab kõik plaanipäraselt?',
      espanol: '¿Hay algo mal en el código o todo funciona según lo planeado?',
      palabra_base: 'miski',
      forma: 'miski'
    },
    errores_frecuentes: 'Olvidar la partícula "ei" al usar "keegi" en sentido negativo. En estonio "keegi" por sí solo significa "alguien"; para decir "nadie" es indispensable agregar "ei": "keegi ei tea".'
  },
  {
    id: 307,
    numero: 307,
    codigo_display: 'PRON. #7',
    slug: 'enesekohased-ise-ennast-teineteist',
    nombre_estonio: 'Enesekohased ja Vastastikused Asesõnad',
    nombre_espanol: 'Pronombres Reflexivos y Recíprocos (Ise, Ennast / End, Teineteist / Üksteist)',
    pregunta: 'Kes tegi? — Mina ise! / Keda? — Ennast ja teineteist!',
    terminacion: 'ise (mismo) | enda / ennast (sí mismo) | teineteist / üksteist (mutuamente)',
    categoria: 'posesivos_oma',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'Users',
    imagen: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=900&auto=format&fit=crop',
    descripcion: 'En estonio, cuando la acción recae sobre el propio sujeto ("me lavo", "me siento bien", "lo hice yo mismo") o es mutua entre varias personas ("nos ayudamos el uno al otro"), se utilizan tres herramientas esenciales: 1) "ise" (yo/tú/él mismo, por sí solo), 2) las formas declinadas "enda / end" y "ennast / end" (a mí/ti/sí mismo), y 3) los recíprocos "teineteist" (entre 2 personas) y "üksteist" (entre 3 o más).',
    regla: '1) Énfasis de sujeto: "Mina ise tegin selle" (Yo mismo lo hice). 2) Objeto reflexivo (Partitivo): "Ma tunnen ennast (end) hästi" (Me siento bien). 3) Reciprocidad: "Nad aitavad teineteist (2) / üksteist (todos)".',
    ejemplo_singular: {
      estonio: 'Ma tegin selle projekti ise valmis ja tunnen ennast täna suurepäraselt.',
      espanol: 'Terminé este proyecto yo mismo y hoy me siento estupendamente.',
      palabra_base: 'ise / ennast',
      forma: 'ise / ennast'
    },
    ejemplo_plural: {
      estonio: 'Me tunneme teineteist juba kümme aastat ja aitame alati üksteist.',
      espanol: 'Nos conocemos el uno al otro desde hace diez años y siempre nos ayudamos mutuamente.',
      palabra_base: 'teineteist / üksteist',
      forma: 'teineteist / üksteist'
    },
    ejemplo_profesional: {
      estonio: 'Süsteem konfigureerib end automaatselt ja moodulid suhtlevad omavahel.',
      espanol: 'El sistema se configura a sí mismo automáticamente y los módulos se comunican entre sí.',
      palabra_base: 'end / omavahel',
      forma: 'end'
    },
    errores_frecuentes: 'Decir *"Ma tunnen mind hästi"* para decir "Me siento bien". En estonio si tú eres el sujeto, el objeto reflexivo es siempre *"ennast"* o *"end"*: *"Ma tunnen end hästi"*.'
  }
];

export const PRONOUNS_POSSESSIVES_DATA = {
  personalPronouns: [
    {
      persona: '1ª Persona Singular (Yo)',
      forma_larga: 'mina',
      forma_corta: 'ma',
      posesivo_largo: 'minu',
      posesivo_corto: 'mu',
      partitivo: 'mind',
      inesivo: 'minus',
      adesivo: 'minul (mul)',
      comitativo: 'minuga',
      ejemplo: 'Mina olen Edgar ja ma elan Eestis.',
      traduccion: 'Yo soy Edgar y vivo en Estonia.'
    },
    {
      persona: '2ª Persona Singular (Tú)',
      forma_larga: 'sina',
      forma_corta: 'sa',
      posesivo_largo: 'sinu',
      posesivo_corto: 'su',
      partitivo: 'sind',
      inesivo: 'sinus',
      adesivo: 'sinul (sul)',
      comitativo: 'sinuga',
      ejemplo: 'Kas sina tuled ka või sa jääd koju?',
      traduccion: '¿Vienes tú también o te quedas en casa?'
    },
    {
      persona: '3ª Persona Singular (Él / Ella)',
      forma_larga: 'tema',
      forma_corta: 'ta',
      posesivo_largo: 'tema',
      posesivo_corto: 'ta',
      partitivo: 'teda',
      inesivo: 'temas',
      adesivo: 'temal (tal)',
      comitativo: 'temaga',
      ejemplo: 'Tema on programmeerija ja ta töötab hästi.',
      traduccion: 'Él/Ella es programador/a y trabaja bien.'
    },
    {
      persona: '1ª Persona Plural (Nosotros)',
      forma_larga: 'meie',
      forma_corta: 'me',
      posesivo_largo: 'meie',
      posesivo_corto: 'me',
      partitivo: 'meid',
      inesivo: 'meis',
      adesivo: 'meil',
      comitativo: 'meiega',
      ejemplo: 'Meie räägime eesti keelt ja me õpime iga päev.',
      traduccion: 'Nosotros hablamos estonio y estudiamos cada día.'
    },
    {
      persona: '2ª Persona Plural (Vosotros / Usted)',
      forma_larga: 'teie',
      forma_corta: 'te',
      posesivo_largo: 'teie',
      posesivo_corto: 'te',
      partitivo: 'teid',
      inesivo: 'teis',
      adesivo: 'teil',
      comitativo: 'teiega',
      ejemplo: 'Teie olete alati teretulnud, kas te teadsite seda?',
      traduccion: 'Ustedes son siempre bienvenidos, ¿lo sabían?'
    },
    {
      persona: '3ª Persona Plural (Ellos / Ellas)',
      forma_larga: 'nemad',
      forma_corta: 'nad',
      posesivo_largo: 'nende',
      posesivo_corto: '—',
      partitivo: 'neid',
      inesivo: 'neis',
      adesivo: 'neil',
      comitativo: 'nendega',
      ejemplo: 'Nemad tulid eile ja nad elavad siin.',
      traduccion: 'Ellos vinieron ayer y viven aquí.'
    }
  ],
  goldenRules: [
    {
      titulo: 'Forma Larga (Mina) vs Forma Corta (Ma)',
      regla: 'La forma corta (ma, sa, ta, me, te, nad) es la estándar en el 90% de las oraciones cotidianas. La forma larga (mina, sina, tema...) se reserva para contrastes, énfasis marcado, o cuando el pronombre está solo sin verbo.',
      ejemplo_largo: 'Kes see on? — Mina! (¿Quién es? — ¡Yo!) / Mina lähen, aga tema jääb (Yo voy, pero él se queda).',
      ejemplo_corto: 'Ma õpin eesti keelt (Estudio estonio).'
    },
    {
      titulo: 'La Regla de Oro del Posesivo Reflexivo "OMA"',
      regla: 'Si el sujeto de la frase es el dueño de la persona o cosa, es OBLIGATORIO usar "oma". Si usas "tema" o "tema oma", te refieres al coche, casa o pareja de OTRA persona.',
      ejemplo_largo: 'Peeter müüb oma auto (Peeter vende su propio coche).',
      ejemplo_corto: 'Peeter müüb tema auto (Peeter vende el coche de él [de otra persona diferente]).'
    },
    {
      titulo: 'Posesivo Independiente ("El mío / Es mío")',
      regla: 'Para decir "es mío", "es tuyo", etc., se combina el genitivo del pronombre + "oma": "See on minu oma" (Es el mío), "Kas see on sinu oma?" (¿Es el tuyo?).',
      ejemplo_largo: 'See arvuti on minu oma! (¡Este ordenador es el mío!)',
      ejemplo_corto: 'Need võtmed on meie omad (Estas llaves son las nuestras).'
    },
    {
      titulo: 'Demostrativos Esenciales: See (este/ese) vs Need (estos/esos)',
      regla: '"See" se usa para singular (esto, este, ese) y declina a "selle" (genitivo) y "seda" (partitivo). "Need" se usa para plural y declina a "nende" (genitivo) y "neid" (partitivo).',
      ejemplo_largo: 'See raamat on hea, aga need lehed on vanad (Este libro es bueno, pero estas hojas son viejas).',
      ejemplo_corto: 'Ma tean seda inimest (Conozco a esa persona).'
    }
  ],
  interactiveChallenges: [
    {
      enunciado: 'Andres quiere decir: "Amo a mi esposa". ¿Cuál es la forma correcta en estonio?',
      opciones: ['Andres armastab tema naist', 'Andres armastab oma naist', 'Andres armastab minu naist'],
      correcta: 1,
      explicacion: 'Dado que Andres es el sujeto y el dueño de la relación, la regla de oro exige "oma". Usar "tema naist" significaría que ama a la esposa de otro hombre.'
    },
    {
      enunciado: 'Alguien llama a la puerta y preguntas: "Kes seal on?" (¿Quién está ahí?). ¿Cómo respondes de forma natural "¡Yo!"?',
      opciones: ['Ma!', 'Mina!', 'Mu!'],
      correcta: 1,
      explicacion: 'Cuando el pronombre va aislado como respuesta enfática sin verbo acompañante, siempre se debe usar la forma larga: "Mina!".'
    },
    {
      enunciado: '¿Cómo dices "¿Tienes tiempo?" usando el pronombre posesivo/adesivo?',
      opciones: ['Kas sul on aega?', 'Kas sa on aega?', 'Kas sinuga on aega?'],
      correcta: 0,
      explicacion: 'La posesión ("tener") se construye con el caso Adesivo del pronombre (sinul / sul) + "on": Kas sul on aega?'
    },
    {
      enunciado: 'Señalas un teléfono sobre la mesa y dices: "No, ese no es el mío". ¿Cómo se dice?',
      opciones: ['Ei, see ei ole minu oma', 'Ei, see ei ole mind oma', 'Ei, see ei ole minus oma'],
      correcta: 0,
      explicacion: 'Para decir "el mío" se combina el genitivo del pronombre con "oma": "minu oma".'
    }
  ]
};

export const OBJECT_RULES_DATA = {
  decisionTree: [
    {
      paso: 1,
      pregunta: '¿La oración es NEGATIVA (lleva "ei" o "pole")?',
      si_resultado: 'PARTITIVO OBLIGATORIO (Osastav)',
      si_explicacion: 'Toda oración con negación exige sin excepción que el objeto vaya en caso partitivo: "Ma ei loe seda raamatut" (No leo este libro).',
      no_accion: 'Pasa al paso 2'
    },
    {
      paso: 2,
      pregunta: '¿El verbo exige siempre objeto partitivo (verbos de emoción, proceso o atención)?',
      si_resultado: 'PARTITIVO OBLIGATORIO (Osastav)',
      si_explicacion: 'Verbos como armastama (amar), ootama (esperar), aitama (ayudar), kuulama (escuchar) siempre rigen partitivo: "Ma aitan sõpra", "Ma armastan sind".',
      no_accion: 'Pasa al paso 3'
    },
    {
      paso: 3,
      pregunta: '¿La acción está en progreso (aún no terminada) o el objeto es incontable/material?',
      si_resultado: 'PARTITIVO (Osasihitis)',
      si_explicacion: 'Si estás realizando la acción ahora o tomas solo una porción: "Ma joon kohvi" (Bebo café), "Ta loeb raamatut" (Está leyendo el libro).',
      no_accion: 'La acción está terminada / completa (Pasa al paso 4: Objeto Total)'
    },
    {
      paso: 4,
      pregunta: 'La acción es total y completa: ¿El objeto está en plural, es una orden (imperativo) o una voz impersonal?',
      si_resultado: 'NOMINATIVO (Nimetav)',
      si_explicacion: 'En plural ("Loe need raamatud läbi"), en imperativo ("Osta see auto!") o con deber/impersonal ("Peab ostma arvuti"), el objeto total adopta el nominativo.',
      no_resultado: 'GENITIVO SINGULAR (Omastav)',
      no_explicacion: 'En una oración afirmativa singular activa donde la acción se completa: "Ma ostsin uue auto", "Kirjutasin raporti valmis".'
    }
  ],
  casesOverview: [
    {
      caso: 'Partitivo (Osastav)',
      tipo_objeto: 'Objeto Parcial (Osasihitis)',
      cuando_usar: '1) Negación con "ei/pole", 2) Acción en progreso, 3) Cosas incontables, 4) Verbos partitivos.',
      ejemplo: 'Ma ei osta autot / Ma söön leiba / Ma ootan bussi',
      traduccion: 'No compro un coche / Como pan / Espero el autobús',
      color: '#EC4899'
    },
    {
      caso: 'Genitivo (Omastav)',
      tipo_objeto: 'Objeto Total Singular (Täissihitis)',
      cuando_usar: 'Acción completada con resultado tangible, en oraciones afirmativas singulares con sujeto común.',
      ejemplo: 'Ma ostsin uue auto / Tegin koodi valmis',
      traduccion: 'Compré un coche nuevo / Dejé el código listo',
      color: '#0072CE'
    },
    {
      caso: 'Nominativo (Nimetav)',
      tipo_objeto: 'Objeto Total Especial (Täissihitis)',
      cuando_usar: '1) Plural completado, 2) Órdenes en imperativo, 3) Con verbos de deber (pidama/tuleb), 4) Voz impersonal.',
      ejemplo: 'Loe see raamat läbi! / Me ostsime uued autod / Tuleb osta pilet',
      traduccion: '¡Léete este libro! / Compramos coches nuevos / Hay que comprar el billete',
      color: '#059669'
    }
  ],
  partitiveVerbs: [
    { verbo: 'armastama', significado: 'amar / querer', ejemplo: 'Ma armastan oma peret.', traduccion: 'Amo a mi familia.' },
    { verbo: 'ootama', significado: 'esperar', ejemplo: 'Me ootame rongi.', traduccion: 'Esperamos el tren.' },
    { verbo: 'aitama', significado: 'ayudar', ejemplo: 'Kas sa aitad mind?', traduccion: '¿Me ayudas?' },
    { verbo: 'kuulama', significado: 'escuchar', ejemplo: 'Kuulan eesti muusikat.', traduccion: 'Escucho música estonia.' },
    { verbo: 'vaatama', significado: 'mirar / ver', ejemplo: 'Vaatame uut filmi.', traduccion: 'Miramos una nueva película.' },
    { verbo: 'kartma', significado: 'temer / tener miedo', ejemplo: 'Laps kardab pimedust.', traduccion: 'El niño teme a la oscuridad.' },
    { verbo: 'segama', significado: 'molestar / interrumpir', ejemplo: 'Ära sega mind.', traduccion: 'No me molestes.' },
    { verbo: 'tänama', significado: 'agradecer', ejemplo: 'Tänan teid abi eest.', traduccion: 'Les agradezco por la ayuda.' }
  ],
  aspectPairs: [
    {
      titulo: 'Leer un libro (Progreso vs Terminado)',
      proceso_estonio: 'Ma loen raamatut.',
      proceso_espanol: 'Estoy leyendo el libro (en progreso, objeto en Partitivo: raamatut).',
      completado_estonio: 'Ma loen selle raamatu läbi.',
      completado_espanol: 'Me leeré todo este libro (completado, objeto en Genitivo: raamatu).'
    },
    {
      titulo: 'Comer una manzana (Porción vs Entera)',
      proceso_estonio: 'Ta sööb õuna.',
      proceso_espanol: 'Come manzana / está comiendo manzana (Partitivo: õuna).',
      completado_estonio: 'Ta sõi õuna ära.',
      completado_espanol: 'Se comió toda la manzana (completado, con partícula "ära").'
    },
    {
      titulo: 'Construir una casa (En obra vs Terminada)',
      proceso_estonio: 'Mehed ehitavad maja.',
      proceso_espanol: 'Los hombres están construyendo la casa (en obra, Partitivo: maja).',
      completado_estonio: 'Mehed ehitasid maja valmis.',
      completado_espanol: 'Los hombres terminaron de construir la casa (con "valmis", Genitivo: maja).'
    },
    {
      titulo: 'Escribir un correo (Escribiendo vs Enviado)',
      proceso_estonio: 'Kirjutan kirja.',
      proceso_espanol: 'Estoy redactando la carta (Partitivo: kirja).',
      completado_estonio: 'Kirjutasin kirja valmis ja saatsin ära.',
      completado_espanol: 'Terminé la carta y la envié (resultado completo: kirja).'
    }
  ],
  interactiveChallenges: [
    {
      enunciado: 'En la oración negativa: "Ma ei ostnud seda _____" (auto). ¿En qué caso debe ir el objeto?',
      opciones: ['auto (Genitivo)', 'autot (Partitivo)', 'autod (Nominativo)'],
      correcta: 1,
      explicacion: 'Regla de oro #1 del objeto estonio: Toda oración negativa ("ei ostnud") exige obligatoriamente caso partitivo: "autot".'
    },
    {
      enunciado: 'Quieres decirle a tu compañero: "¡Cierra la ventana!" (akna / aken). Es una orden en imperativo de acción completa.',
      opciones: ['Pane aken kinni! (Nominativo)', 'Pane akna kinni! (Genitivo)', 'Pane akent kinni! (Partitivo)'],
      correcta: 0,
      explicacion: 'En el modo imperativo (órdenes afirmativas completas), el objeto total se expresa en NOMINATIVO: "aken", no en genitivo.'
    },
    {
      enunciado: 'Dices: "Ootan peatuses _____" (buss). ¿Cuál es la forma correcta del objeto con el verbo ootama?',
      opciones: ['bussi (Partitivo)', 'buss (Nominativo)', 'bussi (Genitivo)'],
      correcta: 0,
      explicacion: 'El verbo "ootama" (esperar) pertenece al grupo de verbos que SIEMPRE exigen partitivo en su objeto directo: "ootan bussi".'
    },
    {
      enunciado: 'Dices con orgullo: "Terminé el proyecto de desarrollo" (projekt). Acción completada con resultado tangible singular.',
      opciones: ['Tegin projekti valmis (Genitivo)', 'Tegin projekt valmis (Nominativo)', 'Tegin projekti läbi (Partitivo)'],
      correcta: 0,
      explicacion: 'El objeto total completado en singular con sujeto activo afirmativo se expresa en caso GENITIVO: "projekti".'
    }
  ]
};

export const OBJECT_CLASSIFIED_ELEMENTS = [
  {
    id: 401,
    numero: 1,
    codigo_display: 'OBJ. #1',
    slug: 'osasihitis-partitiiv',
    nombre_estonio: 'Osasihitis (Osastav)',
    nombre_espanol: 'El Objeto Parcial: Acción en Proceso o Cantidad Indefinida',
    pregunta: 'Keda? Mida? (¿A quién? ¿Qué cantidad o acción en curso?)',
    terminacion: '-t / -d / vocal (Caso Partitivo)',
    categoria: 'parcial',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Clock',
    imagen: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=900&auto=format&fit=crop',
    descripcion: 'En estonio no existe un tiempo continuo como "estoy leyendo" o "estoy comiendo". En su lugar, cuando una acción está en desarrollo, incompleta o recae sobre una porción indefinida (agua, café, pan, datos), el objeto directo adopta obligatoriamente el caso Partitivo (Osasihitis).',
    regla: 'Acción en curso sin resultado final aún O cantidad no delimitada = Objeto SIEMPRE en Partitivo (Ma loen raamatut = Estoy leyendo un libro; Ma joon kohvi = Bebo café).',
    ejemplo_singular: {
      estonio: 'Ma loen praegu väga huvitavat raamatut ja joon kuuma kohvi.',
      espanol: 'Ahora mismo estoy leyendo un libro muy interesante y bebo café caliente.',
      palabra_base: 'raamat / kohv',
      forma: 'raamatut / kohvi'
    },
    ejemplo_plural: {
      estonio: 'Me kirjutame kontoris uusi aruandeid ja lahendame ülesandeid.',
      espanol: 'Estamos redactando nuevos informes en la oficina y resolviendo tareas.',
      palabra_base: 'aruanne / ülesanne',
      forma: 'aruandeid / ülesandeid'
    },
    ejemplo_profesional: {
      estonio: 'Arendaja kirjutab uut moodulit ja testib rakendust.',
      espanol: 'El desarrollador está programando un nuevo módulo y probando la aplicación.',
      palabra_base: 'moodul / rakendus',
      forma: 'moodulit / rakendust'
    },
    errores_frecuentes: 'Usar nominativo o genitivo cuando la acción sigue en progreso. Si dices "Ma loen raamatu", un estonio entiende que terminarás de leer el libro entero en el futuro.'
  },
  {
    id: 402,
    numero: 2,
    codigo_display: 'OBJ. #2',
    slug: 'eitav-sihitis',
    nombre_estonio: 'Eitav Sihitis (Ei + Osastav)',
    nombre_espanol: 'La Ley de Oro del Objeto en Oraciones Negativas',
    pregunta: 'Keda ei ole? Mida sa ei tee? (¿Qué NO haces o NO tienes?)',
    terminacion: 'ei / pole + Objeto 100% en Partitivo',
    categoria: 'parcial',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'AlertTriangle',
    imagen: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Es la regla más estricta y sin excepciones de la sintaxis estonia: en cuanto el verbo de la oración es negativo (lleva "ei", "pole", "polnud" o "ära"), el objeto directo pasa automática e incondicionalmente al caso Partitivo, sin importar si la acción iba a ser total o parcial.',
    regla: 'Fórmula absoluta: [Verbo Negativo: ei / pole / ära] → [Objeto en Partitivo]. Afirmativo total: "Ma ostsin auto" (Genitivo) → Negativo: "Ma ei ostnud autot" (Partitivo).',
    ejemplo_singular: {
      estonio: 'Mul ei ole täna vaba aega ja ma ei ostnud seda piletit.',
      espanol: 'Hoy no tengo tiempo libre y no compré ese billete.',
      palabra_base: 'aeg / pilet',
      forma: 'aega / piletit'
    },
    ejemplo_plural: {
      estonio: 'Me ei näinud eile neid inimesi ega saanud kirju.',
      espanol: 'Ayer no vimos a esas personas ni recibimos cartas.',
      palabra_base: 'inimene / kiri',
      forma: 'inimesi / kirju'
    },
    ejemplo_profesional: {
      estonio: 'Server ei tagastanud vastust ja süsteem ei leidnud ühtegi viga.',
      espanol: 'El servidor no devolvió respuesta y el sistema no encontró ningún error.',
      palabra_base: 'vastus / viga',
      forma: 'vastust / viga'
    },
    errores_frecuentes: 'Dejar el objeto en nominativo tras "ei ole" o "ei" (ej. decir *"Mul ei ole auto"* o *"Ma ei näe maja"* en lugar de *"Mul ei ole autot"* y *"Ma ei näe maja"*).'
  },
  {
    id: 403,
    numero: 3,
    codigo_display: 'OBJ. #3',
    slug: 'partitiiviverbid',
    nombre_estonio: 'Sihitise Partitiiviverbid',
    nombre_espanol: 'Verbos de Emoción, Percepción y Atención (Siempre Partitivo)',
    pregunta: 'Keda sa armastad, ootad või aitad? (Verbos atélicos)',
    terminacion: 'armastama, ootama, aitama, vaatama + Partitivo',
    categoria: 'parcial',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'BookOpen',
    imagen: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=900&auto=format&fit=crop',
    descripcion: 'En la mentalidad lingüística estonia, los sentimientos (amar, temer, respetar), la percepción continua (mirar, escuchar) y los procesos de apoyo o espera (ayudar, esperar, agradecer, molestar) no "consumen" ni transforman físicamente al objeto. Por ello, estos verbos exigen SIEMPRE caso Partitivo.',
    regla: 'Verbos de régimen partitivo permanente: armastama (amar), ootama (esperar), aitama (ayudar), kuulama (escuchar), vaatama (mirar), kartma (temer), tänama (agradecer), segama (molestar), kasutama (usar).',
    ejemplo_singular: {
      estonio: 'Ma armastan sind, ootan bussi ja aitan oma head sõpra.',
      espanol: 'Te amo, espero el autobús y ayudo a mi buen amigo.',
      palabra_base: 'sina / buss / sõber',
      forma: 'sind / bussi / sõpra'
    },
    ejemplo_plural: {
      estonio: 'Õpetaja kuulab õpilasi ja tänab kõiki osalejaid.',
      espanol: 'El profesor escucha a los alumnos y agradece a todos los participantes.',
      palabra_base: 'õpilane / osaleja',
      forma: 'õpilasi / osalejaid'
    },
    ejemplo_profesional: {
      estonio: 'Me kasutame uut raamistikku ja jälgime serveri jõudlust.',
      espanol: 'Usamos un nuevo framework y monitoreamos el rendimiento del servidor.',
      palabra_base: 'raamistik / jõudlus',
      forma: 'raamistikku / jõudlust'
    },
    errores_frecuentes: 'Usar genitivo con "aitama" o "ootama" pensando que ya terminaste de ayudar o esperar. Con estos verbos siempre es "Aitasin sõpra" (Partitivo).'
  },
  {
    id: 404,
    numero: 4,
    codigo_display: 'OBJ. #4',
    slug: 'taissihitis-omastav',
    nombre_estonio: 'Täissihitis Omastavas',
    nombre_espanol: 'El Objeto Total Singular en Genitivo (Acción Concluida)',
    pregunta: 'Mille sa valmis tegid või ostsid? (Resultado completo en singular)',
    terminacion: 'Raíz vocálica del Genitivo Singular (Omastav)',
    categoria: 'total',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'CheckCircle',
    imagen: 'https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Cuando una oración es afirmativa, el objeto es un elemento contable en singular y la acción llega a su fin con un resultado concreto y definitivo (comprar algo, terminar un informe, abrir una puerta, enviar un paquete), el objeto directo adopta el caso Genitivo Singular.',
    regla: 'Condiciones del Genitivo de Objeto Total: 1) Oración afirmativa, 2) Verbo personal activo (no imperativo ni impersonal), 3) Acción completada o que se completará entera en el futuro, 4) Objeto contable en singular.',
    ejemplo_singular: {
      estonio: 'Ma ostsin eile uue auto ja avasin maja ukse.',
      espanol: 'Ayer compré un coche nuevo y abrí la puerta de la casa.',
      palabra_base: 'uus auto / uks',
      forma: 'uue auto / ukse'
    },
    ejemplo_plural: {
      estonio: 'Homme ma loen selle raamatu läbi ja kirjutan lepingu alla.',
      espanol: 'Mañana terminaré de leer este libro y firmaré el contrato.',
      palabra_base: 'see raamat / leping',
      forma: 'selle raamatu / lepingu'
    },
    ejemplo_profesional: {
      estonio: 'Tiim lõpetas sprindi, parandas kriitilise vea ja avaldas versiooni.',
      espanol: 'El equipo finalizó el sprint, corrigió el bug crítico y publicó la versión.',
      palabra_base: 'sprint / viga / versioon',
      forma: 'sprindi / vea / versiooni'
    },
    errores_frecuentes: 'Usar nominativo para el objeto singular completado (ej. decir *"Ma ostsin uus auto"* en vez de *"Ma ostsin uue auto"* en Genitivo).'
  },
  {
    id: 405,
    numero: 5,
    codigo_display: 'OBJ. #5',
    slug: 'taissihitis-nimetav',
    nombre_estonio: 'Täissihitis Nimetavas',
    nombre_espanol: 'El Objeto Total en Nominativo (Plural, Imperativo e Impersonal)',
    pregunta: 'Mis tehti valmis? Tee see ära! (Los 4 casos de Objeto en Nominativo)',
    terminacion: 'Plural (-d) | Imperativo (forma base) | Impersonal / Deber',
    categoria: 'total',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'Award',
    imagen: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Aunque el objeto total singular normal va en Genitivo, existen 4 estructuras sintácticas exactas donde el Objeto Total completado y afirmativo debe ir en NOMINATIVO (Nimetav): 1) Cuando el objeto total es plural (-d), 2) En órdenes afirmativas (Imperativo), 3) Con voz impersonal (-takse/-ti), y 4) En estructuras de necesidad ("on vaja / tuleb + -da").',
    regla: 'Los 4 disparadores del Objeto Total en Nominativo: 1) Plural: "Ostsin uued autod", 2) Imperativo: "Ava aken!", 3) Impersonal: "Ehitati uus sild", 4) Necesidad impersonal: "On vaja osta pilet".',
    ejemplo_singular: {
      estonio: 'Ava kohe aken, võta see võti ja pane uks kinni!',
      espanol: '¡Abre enseguida la ventana, toma esta llave y cierra la puerta! (Imperativo → Nominativo).',
      palabra_base: 'aken / võti / uks',
      forma: 'aken / võti / uks'
    },
    ejemplo_plural: {
      estonio: 'Me ostsime uued piletid ja lahendasime kõik rasked probleemid.',
      espanol: 'Compramos los nuevos billetes y resolvimos todos los problemas difíciles (Plural total → Nominativo -d).',
      palabra_base: 'piletid / probleemid',
      forma: 'uued piletid / probleemid'
    },
    ejemplo_profesional: {
      estonio: 'Eile loodi uus andmebaas ja täna tuleb kood serverisse laadida.',
      espanol: 'Ayer se creó una nueva base de datos y hoy hay que subir el código al servidor (Impersonal → Nominativo).',
      palabra_base: 'uus andmebaas / kood',
      forma: 'uus andmebaas / kood'
    },
    errores_frecuentes: 'Poner genitivo en una orden imperativa (decir *"Ava akna!"* o *"Osta pileti!"* es incorrecto; en imperativo afirmativo total siempre es Nominativo: *"Ava aken!"*, *"Osta pilet!"*).'
  },
  {
    id: 406,
    numero: 6,
    codigo_display: 'OBJ. #6',
    slug: 'aspekti-vastandus',
    nombre_estonio: 'Aspekti Vastandus ja Afiksid',
    nombre_espanol: 'Contrastes de Aspecto y Partículas Perfectivas (ära, läbi, valmis)',
    pregunta: 'Kas tegevus käib või sai valmis? (En progreso vs Culminado)',
    terminacion: 'Partitivo (proceso) ↔ Genitivo/Nominativo + ära / läbi / valmis',
    categoria: 'algoritmo_aspecto',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'Zap',
    imagen: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El estonio marca la diferencia entre "estar haciendo algo" y "terminar de hacerlo" combinando el caso del objeto con adverbios perfectivos llamados partículas de límite (piiritlusafiksid): "ära" (completamente/consumido), "läbi" (de principio a fin) y "valmis" (listo/terminado).',
    regla: 'En progreso (sin partícula): Verbo + Objeto Partitivo ("Loen raamatut"). Culminado (con partícula): Verbo + Objeto Total (Genitivo/Nominativo) + ära/läbi/valmis ("Loen raamatu läbi", "Sõin õuna ära", "Tegin töö valmis").',
    ejemplo_singular: {
      estonio: 'Ma ehitan maja (Partitivo: en obra) vs Ma ehitan maja valmis (Genitivo: la dejaré terminada).',
      espanol: 'Estoy construyendo una casa vs Terminaré de construir la casa.',
      palabra_base: 'maja',
      forma: 'maja (part.) vs maja valmis (gen.)'
    },
    ejemplo_plural: {
      estonio: 'Me vaatasime filmi (veíamos la película) vs Me vaatasime filmi lõpuni ära (la vimos entera).',
      espanol: 'Estábamos viendo la película vs Vimos la película completa hasta el final.',
      palabra_base: 'film',
      forma: 'filmi (part.) vs filmi ära (gen.)'
    },
    ejemplo_profesional: {
      estonio: 'Kirjutan koodi (programo) vs Kirjutasin koodi valmis ja saatsin PR-i ära (terminé el código y envié el PR).',
      espanol: 'Escribo código (en curso) vs Terminé el código y envié el Pull Request.',
      palabra_base: 'kood / PR',
      forma: 'koodi valmis / PR-i ära'
    },
    errores_frecuentes: 'Combinar una partícula perfectiva como "valmis" o "läbi" en oración afirmativa con un objeto parcial cuando la acción ya concluyó.'
  },
  {
    id: 407,
    numero: 7,
    codigo_display: 'OBJ. #7',
    slug: 'sihitise-otsustuspuu',
    nombre_estonio: 'Sihitise Algoritm',
    nombre_espanol: 'El Árbol de Decisión de 4 Pasos para Diagnosticar el Objeto',
    pregunta: 'Osastav, Omastav või Nimetav? (Algoritmo lógico infalible)',
    terminacion: '1. ¿Negación? → 2. ¿Verbo partitivo? → 3. ¿En curso? → 4. ¿Plural/Imperativo?',
    categoria: 'algoritmo_aspecto',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'Target',
    imagen: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Método algorítmico de 4 preguntas secuenciales utilizado en la preparación oficial HARNO B1–C1 para determinar en menos de 3 segundos cuál de los tres casos de objeto (Partitivo, Genitivo o Nominativo) exige cualquier oración estonia.',
    regla: 'Paso 1: ¿Hay negación (ei/pole)? Sí → PARTITIVO. Paso 2: ¿Es verbo de emoción/espera? Sí → PARTITIVO. Paso 3: ¿Sigue en progreso o es incontable? Sí → PARTITIVO. Paso 4 (Objeto Total): ¿Es plural, imperativo o impersonal? Sí → NOMINATIVO; No → GENITIVO SINGULAR.',
    ejemplo_singular: {
      estonio: '1) Ma ei osta piletit (Part.) → 2) Ma ootan rongi (Part.) → 3) Ma ostsin pileti (Gen. Total).',
      espanol: '1) No compro billete → 2) Espero el tren → 3) Compré el billete (acción singular terminada).',
      palabra_base: 'pilet / rong',
      forma: 'piletit / rongi / pileti'
    },
    ejemplo_plural: {
      estonio: '4a) Osta pilet! (Imperativo → Nom.) · 4b) Me ostsime piletid (Plural total → Nom. -d).',
      espanol: '4a) ¡Compra el billete! · 4b) Compramos los billetes (acción plural terminada).',
      palabra_base: 'pilet',
      forma: 'pilet / piletid'
    },
    ejemplo_profesional: {
      estonio: '4c) Serveris uuendati sertifikaat ja lahendati piletid (Impersonal total → Nom.).',
      espanol: '4c) En el servidor se actualizó el certificado y se resolvieron los tickets.',
      palabra_base: 'sertifikaat / piletid',
      forma: 'sertifikaat / piletid'
    },
    errores_frecuentes: 'Saltarse el Paso 1 (negación): recuerda que la negación anula cualquier regla de objeto total y fuerza siempre el Partitivo.'
  }
];

export const DECLENSION_CLASSIFIED_ELEMENTS = [
  {
    id: 501,
    numero: 1,
    codigo_display: 'DECL. #1',
    slug: 'tuupsona-maja',
    nombre_estonio: 'Tüüpsõna MAJA (Casa)',
    nombre_espanol: 'Patrón Vocálico Regular Bísilabo sin Gradación',
    pregunta: 'maja • maja • maja (Ilativo corto: majja | Pl: majade / maju)',
    terminacion: 'Nom = Gen = Part (maja) | Raíz invariable',
    categoria: 'regular',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Table',
    imagen: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El patrón más amigable y frecuente para iniciar la declinación estonia. Comprende sustantivos bisílabos cortos terminados en vocal (maja, kala, ema, isa, raha) que no sufren alternancia consonántica. Sus tres casos base en singular se escriben igual, diferenciándose por la duración fonética y por su ilativo corto con geminación (majja).',
    regla: 'Los casos del 4 al 14 se forman pegando directamente el sufijo a la forma base "maja-": majas, majast, majale, majal, majalt, majaks, majani, majana, majata, majaga. Plural genitivo: majade.',
    ejemplo_singular: {
      estonio: 'See suur maja (Nom.) · Maja uks on lahti (Gen.) · Ma lähen uude majja (Illat. corto).',
      espanol: 'Esta casa grande · La puerta de la casa está abierta · Entro a la nueva casa.',
      palabra_base: 'maja',
      forma: 'maja / majja / majas'
    },
    ejemplo_plural: {
      estonio: 'Ilusad majad (Nom. pl) · Majade katused (Gen. pl) · Elame nendes majades (Ines. pl).',
      espanol: 'Casas bonitas · Los techos de las casas · Vivimos en estas casas.',
      palabra_base: 'maja',
      forma: 'majad / majade / majades'
    },
    ejemplo_profesional: {
      estonio: 'Meie ettevõte kolis uude büroomajja Tallinna kesklinnas.',
      espanol: 'Nuestra empresa se mudó a un nuevo edificio de oficinas en el centro de Tallin.',
      palabra_base: 'büroomaja',
      forma: 'büroomajja'
    },
    errores_frecuentes: 'Añadir "-t" al partitivo singular de maja (*"majat"* no existe; el partitivo singular es "maja" y el partitivo plural es "maju").'
  },
  {
    id: 502,
    numero: 2,
    codigo_display: 'DECL. #2',
    slug: 'tuupsona-linn',
    nombre_estonio: 'Tüüpsõna LINN (Ciudad)',
    nombre_espanol: 'Patrón Monosílabo en Consonante Fuerte con Vocal Temática (-a / -i)',
    pregunta: 'linn • linna • linna (Ilativo corto: linna | Pl: linnade / linnu)',
    terminacion: 'Genitivo añade vocal temática (-a, -i, -e, -u)',
    categoria: 'regular',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Compass',
    imagen: 'https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Agrupa sustantivos monosílabos terminados en consonante larga o doble (linn, kool, pood, mets, silm, ilm) que en el Genitivo singular descubren su vocal temática histórica (-a, -i, -e, -u). Esa forma genitiva con vocal sirve de tallo para los 11 casos restantes.',
    regla: 'Nominativo: linn → Genitivo: linna (Q2) → Partitivo: linna (Q3) → Ilativo corto: linna (Q3). Casos 4–14 sobre "linna-": linnas, linnast, linnale, linnal, linnalt, linnaks, linnani, linnana, linnata, linnaga.',
    ejemplo_singular: {
      estonio: 'Tallinn on ilus linn (Nom.) · Linna keskus (Gen.) · Sõidame täna linna (Illat. corto).',
      espanol: 'Tallin es una ciudad hermosa · El centro de la ciudad · Hoy vamos al centro de la ciudad.',
      palabra_base: 'linn',
      forma: 'linn / linna / linnas'
    },
    ejemplo_plural: {
      estonio: 'Eesti linnad (Nom. pl) · Linnade vahel (Gen. pl) · Külastame uusi linnu (Part. pl).',
      espanol: 'Las ciudades de Estonia · Entre las ciudades · Visitamos nuevas ciudades.',
      palabra_base: 'linn',
      forma: 'linnad / linnade / linnu'
    },
    ejemplo_profesional: {
      estonio: 'Targa linna (Smart City) lahendused töötavad juba mitmes Eesti linnas.',
      espanol: 'Las soluciones de ciudad inteligente ya funcionan en varias ciudades de Estonia.',
      palabra_base: 'tark linn',
      forma: 'targa linna / linnas'
    },
    errores_frecuentes: 'Pegar los sufijos de caso al nominativo sin la vocal del genitivo (*"linns"* o *"linng"* es imposible; siempre lleva la vocal temática: *"linnas"*, *"linnaga"*).'
  },
  {
    id: 508,
    numero: 3,
    codigo_display: 'DECL. #3',
    slug: 'tuupsona-inimene-ne',
    nombre_estonio: 'Sufiks -NE → -SE (INIMENE / EESTLANE)',
    nombre_espanol: 'Personas, Nacionalidades y Adjetivos Terminados en -NE',
    pregunta: 'inimene • inimese • inimest (Pl: inimeste / inimesi)',
    terminacion: 'Nom: -ne → Gen: -se → Part: -st | Pl: -sed / -ste / -si',
    categoria: 'cambio_raiz',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Users',
    imagen: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Uno de los patrones más productivos de toda la lengua estonia. Incluye la palabra "inimene" (persona), TODAS las nacionalidades y gentilicios (eestlane, hispaanlane, inglane, tallinlane), sustantivos familiares (naine = mujer, hobune = caballo) y cientos de adjetivos cotidianos (viimane = último, esimene = primero, sinine = azul, milline = cuál).',
    regla: 'La sílaba final "-ne" del Nominativo cambia a "-se" en el Genitivo singular (inimene → inimese, eestlane → eestlase) y pierde la vocal final en el Partitivo singular quedando en "-st" (inimest, eestlast). Todos los casos 4 al 14 se forman sobre "-se-" (inimesele, inimesega).',
    ejemplo_singular: {
      estonio: 'Sõbralik inimene (Nom.) · Inimese nimi (Gen.) · Ma ootan ühte inimest (Part.) ja räägin inimesega.',
      espanol: 'Persona amable · El nombre de la persona · Espero a una persona y hablo con la persona.',
      palabra_base: 'inimene',
      forma: 'inimene / inimese / inimest / inimesega'
    },
    ejemplo_plural: {
      estonio: 'Eesti inimesed (Nom. pl) · Inimeste õigused (Gen. pl) · Siin töötab palju noori inimesi (Part. pl).',
      espanol: 'Las personas de Estonia · Los derechos de las personas · Aquí trabajan muchas personas jóvenes.',
      palabra_base: 'inimene',
      forma: 'inimesed / inimeste / inimesi'
    },
    ejemplo_profesional: {
      estonio: 'Teeme koostööd rahvusvaheliste spetsialistidega ja testime viimast digitaalset versiooni.',
      espanol: 'Colaboramos con especialistas internacionales (-ne → -ste) y probamos la última versión digital (-ne → -st).',
      palabra_base: 'viimane / digitaalne',
      forma: 'viimast digitaalset'
    },
    errores_frecuentes: 'Añadir los sufijos de caso a "-ne" diciendo *"inimenes"* o *"eestlanega"*. Siempre debes cambiar primero "-ne" a "-se-": *"inimeses"*, *"eestlasega"*.'
  },
  {
    id: 503,
    numero: 4,
    codigo_display: 'DECL. #4',
    slug: 'tuupsona-kott-kass',
    nombre_estonio: 'Nõrgenev Astmevaheldus (KOTT)',
    nombre_espanol: 'Gradación Cuantitativa Debilitante (Grado Fuerte → Grado Débil)',
    pregunta: 'kott (Fuerte) • koti (Débil) • kotti (Fuerte Q3)',
    terminacion: 'pp → p | tt → t | kk → k en el Genitivo y Casos 4–14',
    categoria: 'gradacion',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Layers',
    imagen: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El fenómeno estrella de la fonología estonia: las oclusivas dobles fuertes (pp, tt, kk) del Nominativo y Partitivo singular se debilitan a una sola consonante (p, t, k) en el Genitivo singular (kott → koti, kapp → kapi, kokk → koka). Como los casos 4 al 14 nacen del Genitivo, ¡todos ellos heredan la raíz débil!',
    regla: 'Nominativo (Fuerte): kott · Genitivo (Débil): koti · Partitivo (Fuerte): kotti. Todos los casos del 4 al 14 usan la raíz débil del Genitivo: kotis (en la bolsa), kotist, kotile, kotiga. En cambio, el Genitivo Plural recupera la raíz fuerte: kottide!',
    ejemplo_singular: {
      estonio: 'See on must kott (Nom. fuerte) · Minu sülearvuti on kotis (Ines. débil) · Otsin oma kotti (Part. fuerte).',
      espanol: 'Esta es una mochila negra · Mi portátil está en la mochila · Busco mi mochila.',
      palabra_base: 'kott',
      forma: 'kott / koti / kotis / kotti'
    },
    ejemplo_plural: {
      estonio: 'Uued kotid (Nom. pl débil) · Kottide hinnad (Gen. pl fuerte) · Panen asjad kottidesse.',
      espanol: 'Bolsas nuevas · Los precios de las bolsas · Pongo las cosas en las bolsas.',
      palabra_base: 'kott',
      forma: 'kotid / kottide / kottidesse'
    },
    ejemplo_profesional: {
      estonio: 'Pane varukoopia kõvakettale ja hoia arvutit turvalises kotis.',
      espanol: 'Pon la copia de seguridad en el disco duro y guarda el ordenador en una mochila segura.',
      palabra_base: 'kott',
      forma: 'kotis'
    },
    errores_frecuentes: 'Olvidar debilitar la consonante en el inesivo o comitativo (decir *"kottis"* o *"kottiga"* en vez de lo correcto: *"kotis"* y *"kotiga"*).'
  },
  {
    id: 507,
    numero: 5,
    codigo_display: 'DECL. #5',
    slug: 'tuupsona-server-arvuti',
    nombre_estonio: 'Tehnilised Laensõnad (SERVER / ARVUTI)',
    nombre_espanol: 'Declinación de Términos Internacionales, Startups y Léxico IT',
    pregunta: 'server • serveri • serverit (Pl: serverite / servereid)',
    terminacion: 'Sg: -i (Gen), -it / -t (Part) | Pl: -ite (Gen), -eid / -id (Part)',
    categoria: 'tecnico_it',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'BookOpen',
    imagen: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Todo el vocabulario tecnológico moderno e internacional en Estonia (server, arvuti, kood, fail, projekt, moodul, klient, pilet, kontor) sigue un patrón sumamente regular y predecible sin gradación oculta: si termina en consonante añade "-i" en genitivo y "-it" en partitivo; si ya termina en "-i" (arvuti), el genitivo queda igual y el partitivo añade "-t" (arvutit).',
    regla: 'Término en consonante (server, kontor, moodul): Genitivo = +i (serveri), Partitivo = +it (serverit), Plural Genitivo = +ite (serverite), Plural Partitivo = +eid (servereid). Término en vocal -i (arvuti): Genitivo = arvuti, Partitivo = arvutit, Plural Genitivo = arvutite.',
    ejemplo_singular: {
      estonio: 'Kiire server (Nom.) · Serveri logid (Gen.) · Konfigureerin uut serverit (Part.) ja arvutit.',
      espanol: 'Servidor rápido · Los logs del servidor · Configuro un nuevo servidor y ordenador.',
      palabra_base: 'server / arvuti',
      forma: 'server / serveri / serverit / arvutit'
    },
    ejemplo_plural: {
      estonio: 'Kõik serverid töötavad (Nom. pl) · Serverite koormus (Gen. pl) · Haldame pilveservereid (Part. pl).',
      espanol: 'Todos los servidores funcionan · La carga de los servidores · Administramos servidores en la nube.',
      palabra_base: 'server',
      forma: 'serverid / serverite / servereid'
    },
    ejemplo_profesional: {
      estonio: 'Andmed salvestatakse turvalistesse serveritesse ja sünkroonitakse kasutaja arvutiga.',
      espanol: 'Los datos se guardan en servidores seguros y se sincronizan con el ordenador del usuario.',
      palabra_base: 'server / arvuti',
      forma: 'serveritesse / arvutiga'
    },
    errores_frecuentes: 'Omitir la "-t" del partitivo en préstamos polisílabos tras negación o verbo en progreso (decir *"Ma kasutan arvuti"* en vez de lo correcto: *"Ma kasutan arvutit"*).'
  },
  {
    id: 509,
    numero: 6,
    codigo_display: 'DECL. #6',
    slug: 'tuupsona-kusimus-us',
    nombre_estonio: 'Abstraktsed Nimisõnad -US (KÜSIMUS / VASTUS)',
    nombre_espanol: 'Sustantivos Abstractos, Administrativos y Técnicos en -US',
    pregunta: 'küsimus • küsimuse • küsimust (Pl: küsimuste / küsimusi)',
    terminacion: 'Nom: -us → Gen: -use → Part: -ust | Pl: -used / -uste / -usi',
    categoria: 'tecnico_it',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'BookOpen',
    imagen: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El sufijo "-us" (y "-mine") equivale al español "-ción / -dad / -miento" y genera miles de sustantivos abstractos, legales, académicos y de software en estonio: küsimus (pregunta), vastus (respuesta), otsus (decisión), lahendus (solución), leping/kokkulepe, teenus (servicio), rakendus (aplicación), ühendus (conexión), vabadus (libertad).',
    regla: 'Totalmente regular y sin gradación consonántica: Nominativo "-us" (küsimus) → Genitivo añade "-e" ("-use": küsimuse) → Partitivo añade "-t" al nominativo ("-ust": küsimust). Plural: Nominativo "-used" (küsimused), Genitivo "-uste" (küsimuste), Partitivo "-usi" (küsimusi).',
    ejemplo_singular: {
      estonio: 'Oluline küsimus (Nom.) · Küsimuse vastus (Gen.) · Mul ei ole ühtegi küsimust (Part.).',
      espanol: 'Pregunta importante · La respuesta de la pregunta · No tengo ninguna pregunta.',
      palabra_base: 'küsimus',
      forma: 'küsimus / küsimuse / küsimust'
    },
    ejemplo_plural: {
      estonio: 'Kõik küsimused ja vastused (Nom. pl) · Küsimuste nimekiri (Gen. pl) · Kas teil on küsimusi? (Part. pl).',
      espanol: 'Todas las preguntas y respuestas · La lista de preguntas · ¿Tienen ustedes preguntas?',
      palabra_base: 'küsimus',
      forma: 'küsimused / küsimuste / küsimusi'
    },
    ejemplo_profesional: {
      estonio: 'Me arendame uut mobiilirakendust, pakume pilveteenuseid ja kontrollime võrguühendust.',
      espanol: 'Desarrollamos una nueva aplicación móvil, ofrecemos servicios en la nube y verificamos la conexión de red.',
      palabra_base: 'rakendus / teenus / ühendus',
      forma: 'mobiilirakendust / pilveteenuseid / võrguühendust'
    },
    errores_frecuentes: 'Confundir el Elativo singular en "-usest" (küsimusest = acerca de la pregunta) con el Partitivo singular en "-ust" (küsimust = una pregunta).'
  },
  {
    id: 504,
    numero: 7,
    codigo_display: 'DECL. #7',
    slug: 'tuupsona-tuba-jogi',
    nombre_estonio: 'Laadivaheldus (TUBA / JÕGI)',
    nombre_espanol: 'Gradación Cualitativa: Caída o Mutación de Consonante (b/g/d → ∅)',
    pregunta: 'tuba • toa • tuba (Ilativo corto: tuppa) | jõgi • jõe • jõge',
    terminacion: 'b → ∅ (tuba→toa) | g → ∅ (jõgi→jõe) | d → ∅ (pood→poe)',
    categoria: 'gradacion',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Zap',
    imagen: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=900&auto=format&fit=crop',
    descripcion: 'En la gradación cualitativa (laadivaheldus), la consonante oclusiva suave (b, d, g) situada entre vocales en el Nominativo desaparece por completo o se transforma en el Genitivo singular: tuba (habitación) → toa; pood (tienda) → poe; jõgi (río) → jõe; aeg (tiempo) → aja; nägu (rostro) → näo.',
    regla: 'Tuba (Nom.) → toa (Gen. con caída de b y cambio u→o) → tuba (Part.). Todos los casos del 4 al 14 en singular se forman sobre "toa-": toas (en la habitación), toast, toale, toaga. Ilativo corto especial con geminación fuerte: tuppa!',
    ejemplo_singular: {
      estonio: 'Mul on soe tuba (Nom.) · Toa aken on lahti (Gen.) · Ma töötan oma toas ja lähen tuppa.',
      espanol: 'Tengo una habitación cálida · La ventana de la habitación está abierta · Trabajo en mi cuarto y entro al cuarto.',
      palabra_base: 'tuba',
      forma: 'tuba / toa / toas / tuppa'
    },
    ejemplo_plural: {
      estonio: 'Hotelli toad (Nom. pl débil) · Tubade võtmed (Gen. pl fuerte) · Kõikides tubades on Wi-Fi.',
      espanol: 'Las habitaciones del hotel · Las llaves de las habitaciones · En todas las habitaciones hay Wi-Fi.',
      palabra_base: 'tuba',
      forma: 'toad / tubade / tubades'
    },
    ejemplo_profesional: {
      estonio: 'Koosolek toimub kolmanda korruse nõupidamistetoas.',
      espanol: 'La reunión tiene lugar en la sala de juntas del tercer piso.',
      palabra_base: 'nõupidamistetuba',
      forma: 'nõupidamistetoas'
    },
    errores_frecuentes: 'Formar el inesivo sobre el nominativo diciendo *"tubas"* o *"poodis"*. Como nacen del genitivo ("toa", "poe"), lo único correcto es *"toas"* y *"poes"*.'
  },
  {
    id: 506,
    numero: 8,
    codigo_display: 'DECL. #8',
    slug: 'tuupsona-vesi-uus',
    nombre_estonio: 'Tüvemuutused (VESI / UUS)',
    nombre_espanol: 'Palabras Antiguas en -si / -s con Mutación de Raíz',
    pregunta: 'vesi • vee • vett (Illat: vette) | uus • uue • uut (Illat: uude)',
    terminacion: '-si → -e / -tt (vesi/käsi/kuu/uus)',
    categoria: 'cambio_raiz',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Layers',
    imagen: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Las palabras más antiguas del léxico finougrio (vesi = agua, käsi = mano, aasta/kuu, uus = nuevo, täis = lleno) experimentan un cambio de raíz entre los tres primeros casos: la "-s-" del nominativo desaparece en el genitivo vocal (vesi → vee, käsi → käe, uus → uue) y se convierte en "-t / -tt" en el partitivo (vett, kätt, uut).',
    regla: 'Vesi (Nom.) → vee (Gen.) → vett (Part.) → vette (Illat. corto). Casos 5–14 sobre la raíz genitiva "vee-": vees (en el agua), veest, veele, veega. Käsi → käe → kätt → kätte (a la mano), käes (en la mano). Uus → uue → uut → uude (al nuevo).',
    ejemplo_singular: {
      estonio: 'Puhas vesi (Nom.) · Vee temperatuur (Gen.) · Ma joon külma vett (Part.) ja hüppan vette (Illat.).',
      espanol: 'Agua pura · La temperatura del agua · Bebo agua fría y salto al agua.',
      palabra_base: 'vesi',
      forma: 'vesi / vee / vett / vette'
    },
    ejemplo_plural: {
      estonio: 'Pese käed puhtaks (Nom. pl) · Hoia võtit oma käes (Ines.) · Anna fail minu kätte (Illat.).',
      espanol: 'Lávate las manos · Ten la llave en tu mano · Entrega el archivo en mi mano.',
      palabra_base: 'käsi',
      forma: 'käed / käes / kätte'
    },
    ejemplo_profesional: {
      estonio: 'Me juurutame süsteemi uude pilvekeskkonda ja võtame uue versiooni kasutusse.',
      espanol: 'Desplegamos el sistema al nuevo entorno cloud y ponemos en uso la nueva versión.',
      palabra_base: 'uus',
      forma: 'uude / uue'
    },
    errores_frecuentes: 'Intentar declinar "vesi" o "uus" de forma mecánica (*"vesis"*, *"vesisse"*, *"uusesse"* no existen; siempre son *"vees"*, *"vette"* y *"uude"*).'
  },
  {
    id: 505,
    numero: 9,
    codigo_display: 'DECL. #9',
    slug: 'tuupsona-mote-sobra',
    nombre_estonio: 'Tugevnev Astmevaheldus (MÕTE)',
    nombre_espanol: 'Gradación Fortalecedora Inversa (Grado Débil → Grado Fuerte)',
    pregunta: 'mõte (Débil) • mõtte (Fuerte) • mõtet (Débil)',
    terminacion: 'Nom. y Part. en grado débil (-t) → Gen. y Casos 4–14 en grado fuerte (-tt-)',
    categoria: 'gradacion',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'Award',
    imagen: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Es el patrón espejo del estonio, típico de sustantivos terminados en "-e" (mõte = idea, võti = llave, kate = cubierta, teade = aviso, ettevõte = empresa). Aquí el Nominativo y el Partitivo singular están en grado DÉBIL, mientras que el Genitivo singular y todos los casos del 4 al 14 se FORTALECEN duplicando la consonante.',
    regla: 'Nominativo (Débil): mõte / ettevõte · Genitivo (Fuerte): mõtte / ettevõtte · Partitivo (Débil con -t): mõtet / ettevõtet. Casos 4–14 con doble consonante fuerte: mõttes, ettevõttes (en la empresa), ettevõttele, ettevõttega.',
    ejemplo_singular: {
      estonio: 'See on hea mõte (Nom. débil) · Selle mõtte autor (Gen. fuerte) · Mul ei ole ühtegi mõtet (Part. débil).',
      espanol: 'Esta es una buena idea · El autor de esta idea · No tengo ninguna idea.',
      palabra_base: 'mõte',
      forma: 'mõte / mõtte / mõtet'
    },
    ejemplo_plural: {
      estonio: 'Head mõtted (Nom. pl fuerte) · Mõtete vahetus (Gen. pl débil) · Räägime uutest mõtetest.',
      espanol: 'Buenas ideas · Intercambio de ideas · Hablamos de nuevas ideas.',
      palabra_base: 'mõte',
      forma: 'mõtted / mõtete / mõtetest'
    },
    ejemplo_profesional: {
      estonio: 'Töötan Eesti tehnoloogiaettevõttes ja saatsin kliendile olulise teate.',
      espanol: 'Trabajo en una empresa tecnológica estonia y envié un aviso importante al cliente.',
      palabra_base: 'ettevõte / teade',
      forma: 'ettevõttes / teate'
    },
    errores_frecuentes: 'Poner doble "tt" en el partitivo singular (*"mõttet"* o *"ettevõttet"*). En este patrón el partitivo singular es siempre débil: *"mõtet"*, *"ettevõtet"*.'
  }
];

export const SYNTAX_CLASSIFIED_ELEMENTS = [
  {
    id: 601,
    numero: 1,
    codigo_display: 'SINT. #1',
    slug: 'lause-svo-kas-eitus',
    nombre_estonio: 'Põhilause: SVO, Kas-Küsimus ja Eitus',
    nombre_espanol: 'Estructura Básica de la Oración, Preguntas con KAS y Negación',
    pregunta: 'Kes teeb mida? Kas sa räägid eesti keelt?',
    terminacion: 'Afirmativa: Sujeto + Verbo + Objeto | Pregunta Sí/No: Kas + Sujeto + Verbo?',
    categoria: 'orden_oracional',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'BookOpen',
    imagen: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=900&auto=format&fit=crop',
    descripcion: 'El punto de partida de la sintaxis estonia: la oración neutra sigue el orden Sujeto + Verbo + Complemento (SVO). Para transformar cualquier afirmación en una pregunta de Sí/No, no basta con cambiar la entonación como en español: se coloca la partícula interrogativa "Kas" al inicio de la oración sin alterar el resto del orden.',
    regla: '1) Afirmación neutra: [Sujeto] + [Verbo] + [Objeto/Lugar] ("Sa elad Tallinnas"). 2) Pregunta cerrada (Sí/No): [Kas] + [Sujeto] + [Verbo] + [Objeto/Lugar]? ("Kas sa elad Tallinnas?"). 3) Pregunta abierta: [Interrogativo: Kus/Mis/Kes/Millal] + [Verbo] + [Sujeto]? ("Kus sa elad?").',
    ejemplo_singular: {
      estonio: 'Ma õpin eesti keelt. — Kas sa õpid eesti keelt? — Kus sa eesti keelt õpid?',
      espanol: 'Estudio estonio. — ¿Estudias estonio? — ¿Dónde estudias estonio?',
      palabra_base: 'Kas / Kus',
      forma: 'Kas sa õpid...?'
    },
    ejemplo_plural: {
      estonio: 'Kas te töötate täna kontoris? — Ei, me ei tööta täna kontoris.',
      espanol: '¿Trabajan ustedes hoy en la oficina? — No, hoy no trabajamos en la oficina.',
      palabra_base: 'Kas / ei',
      forma: 'Kas te töötate / me ei tööta'
    },
    ejemplo_profesional: {
      estonio: 'Kas server töötab stabiilselt ja millal uus versioon avaldatakse?',
      espanol: '¿Funciona el servidor de forma estable y cuándo se publica la nueva versión?',
      palabra_base: 'Kas / millal',
      forma: 'Kas server töötab...?'
    },
    errores_frecuentes: 'Hacer preguntas de Sí/No solo con la entonación sin poner "Kas" al principio (*"Sa räägid eesti keelt?"* suena incompleto; lo natural y estándar es *"Kas sa räägid eesti keelt?"*).'
  },
  {
    id: 602,
    numero: 2,
    codigo_display: 'SINT. #2',
    slug: 'omamine-mul-on-struktuur',
    nombre_estonio: 'Omamise Struktuur: Mul on vs Mul ei ole',
    nombre_espanol: 'El Verbo «Tener» en Estonio: Posesión en Presente, Pasado y Futuro',
    pregunta: 'Kellel on? Kellel ei ole? (¿Quién tiene? ¿Quién no tiene?)',
    terminacion: 'Afirmativo: [Adesivo -l] + on/oli + [Nominativo] | Negativo: [Adesivo -l] + ei ole (pole) + [Partitivo]',
    categoria: 'posesion_numeros',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Key',
    imagen: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=900&auto=format&fit=crop',
    descripcion: 'En estonio NO existe un verbo transitivo equivalente a "tener" en la conversación diaria (el verbo "omama" es solo jurídico). Para decir "yo tengo", el estonio dice literalmente "en/sobre mí hay": el poseedor se pone en caso Adesivo (-l: mul, sul, tal, meil, teil, neil, Peetril) seguido del verbo "on" (en pasado: "oli"). ¡Atención al cambio de caso del objeto entre afirmativo y negativo!',
    regla: '1) Afirmativo contable: [Poseedor en -l] + on + [Objeto en NOMINATIVO] ("Mul on auto", "Tal oli küsimus"). 2) Negativo: [Poseedor en -l] + ei ole (pole) / ei olnud (polnud) + [Objeto SIEMPRE en PARTITIVO] ("Mul ei ole autot", "Tal polnud küsimust").',
    ejemplo_singular: {
      estonio: 'Mul on uus auto ja hea töö, aga mul ei ole (pole) täna vaba aega.',
      espanol: 'Tengo un coche nuevo (Nom.) y un buen trabajo, pero hoy no tengo tiempo libre (Part.).',
      palabra_base: 'mul on / mul ei ole',
      forma: 'on auto / ei ole aega'
    },
    ejemplo_plural: {
      estonio: 'Eile meil oli kaks koosolekut, aga homme meil ei ole ühtegi koosolekut.',
      espanol: 'Ayer tuvimos dos reuniones, pero mañana no tendremos ninguna reunión.',
      palabra_base: 'meil oli / meil ei ole',
      forma: 'oli / ei ole koosolekut'
    },
    ejemplo_profesional: {
      estonio: 'Kas teil on ligipääs andmebaasile? — Kahjuks mul pole veel administraatori õigusi.',
      espanol: '¿Tiene usted acceso a la base de datos? — Lamentablemente aún no tengo permisos de administrador.',
      palabra_base: 'teil on / mul pole',
      forma: 'on ligipääs / pole õigusi'
    },
    errores_frecuentes: 'Dos errores clásicos: 1) Usar nominativo para la persona (*"Mina on auto"* en vez de *"Mul on auto"*), y 2) Dejar el objeto en nominativo al negar (*"Mul ei ole auto"* en vez de *"Mul ei ole autot"* en Partitivo).'
  },
  {
    id: 603,
    numero: 3,
    codigo_display: 'SINT. #3',
    slug: 'arvsonad-partitiivi-reegel',
    nombre_estonio: 'Arvsõnad ja Hulgasõnad + Osastav Ainsus',
    nombre_espanol: 'Los Números y la Regla del Partitivo Singular (1 Auto vs 2 Autot)',
    pregunta: 'Mitu? Kui palju? Mitmes? (Cantidades, Precios, Horas y Fechas)',
    terminacion: '1 (üks) + Nominativo Sg | 2, 3, 4... / mitu / palju + PARTITIVO SINGULAR',
    categoria: 'posesion_numeros',
    nivel: 'A1',
    color: '#0072CE',
    icono: 'Layers',
    imagen: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Una de las leyes más sorprendentes del estonio: mientras que el número 1 (üks) va seguido de Nominativo Singular (üks maja, üks auto), TODOS los números a partir del 2 (kaks, kolm, neli, kümme, sada...) y los cuantificadores (mitu = cuántos, palju = muchos, vähe = pocos, paar = un par) exigen que el sustantivo vaya en PARTITIVO SINGULAR (¡nunca en plural!).',
    regla: '1) Número 1: üks auto, üks inimene, üks euro (Nominativo Sg). 2) Números ≥ 2 y palabra "mitu?": kaks autot, kolm inimest, viis eurot, mitu küsimust? (Partitivo Singular). 3) Ordinales (Mitmes?): esimene (1.º), teine (2.º), kolmas (3.º), neljas (4.º), viies (5.º).',
    ejemplo_singular: {
      estonio: 'Mul on üks vend ja kaks õde. See kohv maksab kolm eurot ja viiskümmend senti.',
      espanol: 'Tengo un hermano (Nom. sg) y dos hermanas (Part. sg). Este café cuesta tres euros y cincuenta céntimos.',
      palabra_base: 'üks / kaks / kolm',
      forma: 'üks vend / kaks õde / kolm eurot'
    },
    ejemplo_plural: {
      estonio: 'Mitu inimest töötab teie tiimis? — Meie tiimis töötab kaksteist spetsialisti.',
      espanol: '¿Cuántas personas trabajan en vuestro equipo? — En nuestro equipo trabajan doce especialistas (Part. sg + verbo en singular).',
      palabra_base: 'mitu / kaksteist',
      forma: 'mitu inimest / kaksteist spetsialisti'
    },
    ejemplo_profesional: {
      estonio: 'Täna on kahekümne neljas veebruar ja meie kontor asub viiendal korrusel.',
      espanol: 'Hoy es veinticuatro de febrero (ordinal) y nuestra oficina se ubica en el quinto piso (viiendal korrusel).',
      palabra_base: 'kahekümne neljas / viies',
      forma: 'viiendal korrusel'
    },
    errores_frecuentes: 'Poner el sustantivo en plural nominativo después de un número (*"kaks autod"*, *"viis eurod"* o *"kolm inimesed"* es un error grave; siempre es Partitivo Singular: *"kaks autot"*, *"viis eurot"*, *"kolm inimest"*).'
  },
  {
    id: 604,
    numero: 4,
    codigo_display: 'SINT. #4',
    slug: 'sonajarg-v2-reegel',
    nombre_estonio: 'Sõnajärg: V2-Reegel (Tegusõna 2. Kohal)',
    nombre_espanol: 'La Regla V2 del Orden de las Palabras (El Verbo Siempre en 2.ª Posición)',
    pregunta: 'Millal / Kus + [VERBO] + [SUJETO]? (Täna lähen ma tööle)',
    terminacion: '[Elemento 1: Tiempo/Lugar/Objeto] → [Elemento 2: VERBO CONJUGADO] → [Elemento 3: Sujeto]',
    categoria: 'orden_oracional',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Compass',
    imagen: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Por influencia histórica germánica, la oración principal declarativa estonia obedece la Regla V2 (Verbo en Segunda Posición): el verbo conjugado actúa como una bisagra fija en el puesto #2. Si empiezas la frase con el sujeto, el orden es Sujeto + Verbo ("Ma lähen täna tööle"). Pero si colocas un adverbio de tiempo o lugar en el puesto #1 ("Täna", "Homme", "Tallinnas"), el verbo DEBE permanecer en el puesto #2 y el sujeto pasa al puesto #3 ("Täna lähen ma tööle").',
    regla: 'Posición 1 (Sujeto) + Posición 2 (Verbo) + Posición 3 (Complemento): "Ma töötan homme kodus". Si inviertes el inicio → Posición 1 (Tiempo/Lugar) + Posición 2 (VERBO) + Posición 3 (Sujeto): "Homme töötan ma kodus" / "Tallinnas elab palju inimesi".',
    ejemplo_singular: {
      estonio: 'Ma lähen täna tööle (Sujeto 1.º) ↔ Täna lähen ma tööle (Tiempo 1.º → Verbo 2.º → Sujeto 3.º).',
      espanol: 'Yo voy hoy al trabajo ↔ Hoy voy yo al trabajo (inversión V2 obligatoria).',
      palabra_base: 'lähen ma',
      forma: 'Täna lähen ma'
    },
    ejemplo_plural: {
      estonio: 'Eelmisel aastal elasime me Tartus ja suvel puhkasime me Saaremaal.',
      espanol: 'El año pasado vivimos nosotros en Tartu y en verano descansamos en Saaremaa.',
      palabra_base: 'elasime me / puhkasime me',
      forma: 'elasime me'
    },
    ejemplo_profesional: {
      estonio: 'Selles moodulis töötleb süsteem kasutaja andmeid ja hommikul käivitub varundamine.',
      espanol: 'En este módulo procesa el sistema los datos del usuario y por la mañana se inicia la copia de seguridad.',
      palabra_base: 'töötleb süsteem',
      forma: 'töötleb süsteem'
    },
    errores_frecuentes: 'Calcar el orden español o inglés poniendo tiempo + sujeto + verbo (*"Homme ma lähen tööle"* o *"Eile ma olin kodus"* en redacción formal; el orden estonio genuino V2 es *"Homme lähen ma tööle"* y *"Eile olin ma kodus"*).'
  },
  {
    id: 605,
    numero: 5,
    codigo_display: 'SINT. #5',
    slug: 'omadussonad-vordlemine',
    nombre_estonio: 'Omadussõnad: Ühildumine, Keskvõrre (-m) ja Ülivõrre (kõige -m / -im)',
    nombre_espanol: 'Adjetivos: Concordancia de Caso y Grados Comparativo y Superlativo',
    pregunta: 'Milline? Kumb on suurem? Mis on kõige parem (parim)?',
    terminacion: 'Comparativo: Genitivo + -m (+ kui) | Superlativo: kõige + -m (o -im) | Casos 11–14: Adjetivo en Genitivo!',
    categoria: 'adjetivos_comparacion',
    nivel: 'A2',
    color: '#0072CE',
    icono: 'Award',
    imagen: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Domina los dos secretos de los adjetivos estonios: 1) Cómo se comparan (Positivo: suur → Comparativo sobre la raíz del Genitivo: suure + m = suurem kui → Superlativo: kõige suurem / suurim) junto con sus irregulares vitales (hea → parem → kõige parem / parim; palju → rohkem; väike → väiksem), y 2) La famosa Regla 10+4 de concordancia con el sustantivo.',
    regla: '1) Grados: Raíz de Genitivo + -m ("kiire → kiirem", "ilus → ilusam", "uus → uuem"). Comparación: "suurem kui..." (o Partitivo + "suurem": "minust vanem"). 2) Regla 10+4 de Concordancia: En los casos 1 al 10 el adjetivo toma el MISMO sufijo que el sustantivo ("suures majas", "uuele sõbrale"). Pero en los últimos 4 casos (11. -ni, 12. -na, 13. -ta, 14. -ga), ¡el adjetivo se queda en GENITIVO y solo el sustantivo lleva el sufijo! ("uue sõbraga", "suure majani").',
    ejemplo_singular: {
      estonio: 'Tallinn on suurem kui Tartu, aga see kohvik on linna kõige parem (parim).',
      espanol: 'Tallin es más grande que Tartu, pero esta cafetería es la mejor de la ciudad.',
      palabra_base: 'suur / hea',
      forma: 'suurem kui / kõige parem (parim)'
    },
    ejemplo_plural: {
      estonio: 'Ma elan suures valges majas (Inesivo concuerda), aga räägin oma hea sõbraga (Comitativo: adjetivo en Genitivo!).',
      espanol: 'Vivo en una casa grande y blanca (-s + -s), pero hablo con mi buen amigo (hea [Gen.] + sõbraga [-ga]).',
      palabra_base: 'hea sõber',
      forma: 'suures majas / hea sõbraga'
    },
    ejemplo_profesional: {
      estonio: 'Uuem algoritm töötab kiiremini ja ühildub meie peamise andmebaasiga.',
      espanol: 'El algoritmo más nuevo corre más rápido y es compatible con nuestra base de datos principal (peamise [Gen.] + andmebaasiga [-ga]).',
      palabra_base: 'uuem / peamine',
      forma: 'uuem / peamise andmebaasiga'
    },
    errores_frecuentes: 'Añadir "-ga", "-ta", "-na" o "-ni" al adjetivo (*"heaga sõbraga"* o *"suureni majani"* es un error grave; en los últimos 4 casos el adjetivo va siempre en Genitivo: *"hea sõbraga"*, *"suure majani"*).'
  },
  {
    id: 606,
    numero: 6,
    codigo_display: 'SINT. #6',
    slug: 'verbiraam-lause-lopp',
    nombre_estonio: 'Verbiraam: Infinitiivi, Kesksõna ja Abimäärsõna Asukoht',
    nombre_espanol: 'El Marco Verbal (Verbiraam): Qué Va al Final de la Oración Estonia',
    pregunta: 'Kuhu läheb teine tegusõna? (Arquitectura de tenaza o pinza verbal)',
    terminacion: 'Posición 2: [Verbo Conjugado / Auxiliar] ... [Complementos] ... Final: [-ma / -da / -nud / -tud / ära]',
    categoria: 'orden_oracional',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'Zap',
    imagen: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=900&auto=format&fit=crop',
    descripcion: 'Cuando una oración estonia tiene un verbo compuesto (auxiliar "olen/olin" + participio "-nud/-tud", verbo modal "tahan/pean/saan" + infinitivo "-ma/-da", o un verbo con partícula separable como "ära, välja, üles, valmis"), se forma un "Marco Verbal" (Verbiraam): el verbo conjugado ocupa la 2.ª posición, los complementos van en el centro, y la segunda mitad verbal cierra la oración al final.',
    regla: 'Estructura de Pinza: [1. Sujeto/Tiempo] + [2. Verbo Conjugado] + [3. Tiempo / Lugar / Objeto] + [4. CIERRE VERBAL: -ma / -da / -nud / -tud / partícula]. Ejemplo: "Ma [tahan] täna õhtul sõbraga kinosse [minna]" / "Ma [olen] selle raamatu juba läbi [lugenud]".',
    ejemplo_singular: {
      estonio: 'Ma tahan täna õhtul perega uude restorani õhtust sööma minna.',
      espanol: 'Quiero ir esta noche con la familia al nuevo restaurante a cenar (tahan en 2.º puesto ... minna al final).',
      palabra_base: 'tahan ... minna',
      forma: 'tahan [...] sööma minna'
    },
    ejemplo_plural: {
      estonio: 'Me oleme selle keerulise ülesande juba täielikult ära lahendanud.',
      espanol: 'Ya hemos resuelto por completo esta tarea compleja (oleme en 2.º puesto ... ära lahendanud al final).',
      palabra_base: 'oleme ... ära lahendanud',
      forma: 'oleme [...] ära lahendanud'
    },
    ejemplo_profesional: {
      estonio: 'Arendaja peab kõik muudatused enne kella viit põhiharusse üles laadima.',
      espanol: 'El desarrollador debe subir todos los cambios a la rama principal antes de las cinco (peab ... üles laadima).',
      palabra_base: 'peab ... üles laadima',
      forma: 'peab [...] üles laadima'
    },
    errores_frecuentes: 'Amontonar todos los verbos al principio dejando el lugar y el tiempo sueltos al final como en español (*"Ma tahan minna sööma täna õhtul restorani"* suena artificial frente al marco estonio: *"Ma tahan täna õhtul restorani sööma minna"*).'
  },
  {
    id: 607,
    numero: 7,
    codigo_display: 'SINT. #7',
    slug: 'sidesonad-korvallaused-koma',
    nombre_estonio: 'Sidesõnad, Kõrvallaused ja Komareeglid (Et, Sest, Kui, Kuigi, Aga vs Vaid)',
    nombre_espanol: 'Conectores, Oraciones Subordinadas y la Regla Obligatoria de la Coma',
    pregunta: 'Miks? Millal? Mis tingimusel? (Aga vs Vaid, Et, Sest, Kui, Kuigi)',
    terminacion: 'CON coma obligatoria: , et / , sest / , aga / , vaid / , kui / , kuigi | SIN coma: ja / ning / või',
    categoria: 'conectores_subordinadas',
    nivel: 'B1',
    color: '#0072CE',
    icono: 'BookOpen',
    imagen: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=900&auto=format&fit=crop',
    descripcion: 'En los exámenes oficiales estonios HARNO (B1, B2 y C1), la puntuación y los conectores son evaluados con rigor matemático. A diferencia del español o del inglés, en estonio es OBLIGATORIO escribir una coma (",") antes de toda oración subordinada introducida por "et" (que), "sest" (porque), "kui" (cuando/si), "kuigi" (aunque), "kes/mis" (quien/que) y antes de las adversativas "aga" (pero) y "vaid" (sino).',
    regla: '1) SIEMPRE llevan coma delante: , et (que), , sest / , kuna (porque/ya que), , aga (pero), , vaid (sino — exclusivamente tras negación: "mitte X, vaid Y"), , kui (cuando/si con verbo), , kuigi (aunque). 2) NUNCA llevan coma simple: ja (y), ning (y además), ega (ni), või (o).',
    ejemplo_singular: {
      estonio: 'Ma tean, et eesti keel on ilus, sest ma elan Tallinnas, aga ma õpin veel.',
      espanol: 'Sé [coma] que el estonio es hermoso [coma] porque vivo en Tallin [coma] pero todavía estoy aprendiendo.',
      palabra_base: ', et / , sest / , aga',
      forma: 'tean, et ... , sest ... , aga'
    },
    ejemplo_plural: {
      estonio: 'Me ei sõida täna Tartusse bussiga, vaid läheme hoopis kiirrongiga.',
      espanol: 'Hoy no viajamos a Tartu en autobús, SINO que vamos en tren expreso (Negación ei ... , vaid).',
      palabra_base: 'ei ... , vaid',
      forma: 'ei sõida ..., vaid läheme'
    },
    ejemplo_profesional: {
      estonio: 'Kui testid läbivad kontrolli, avaldame uue versiooni, kuigi dokumentatsioon pole veel valmis.',
      espanol: 'Si las pruebas pasan el control [coma al cerrar la subordinada], publicaremos la nueva versión [coma] aunque la documentación aún no esté lista.',
      palabra_base: 'Kui ... , / , kuigi',
      forma: 'Kui ..., avaldame ..., kuigi'
    },
    errores_frecuentes: 'Dos errores muy penalizados en HARNO B1/B2: 1) Omitir la coma antes de "et" (*"Ma arvan et..."* → debe ser *"Ma arvan, et..."*), y 2) Usar "aga" en lugar de "vaid" para decir "no X, sino Y" (*"See ei ole tee, vaid kohv"*).'
  }
];

export const SYNTAX_STRUCTURE_DATA = {
  wordOrderPatterns: [
    {
      id: 'svo_basico',
      titulo: '1. Oración Neutra (Sujeto en 1.ª posición → Verbo en 2.ª)',
      formula: '[1. Sujeto] + [2. Verbo Conjugado] + [3. Tiempo / Lugar / Objeto]',
      ejemplo_estonio: 'Ma lähen täna hommikul bussiga tööle.',
      ejemplo_espanol: 'Yo voy hoy por la mañana en autobús al trabajo.',
      nota: 'El verbo conjugado ("lähen") ocupa limpiamente la posición #2.'
    },
    {
      id: 'v2_inversion',
      titulo: '2. Inversión V2 (Tiempo o Lugar en 1.ª posición → Verbo en 2.ª → Sujeto en 3.ª)',
      formula: '[1. Tiempo / Lugar] + [2. VERBO CONJUGADO] + [3. Sujeto] + [4. Resto]',
      ejemplo_estonio: 'Täna hommikul lähen ma bussiga tööle.',
      ejemplo_espanol: 'Hoy por la mañana voy yo en autobús al trabajo.',
      nota: 'Al adelantar "Täna hommikul" al puesto #1, el verbo "lähen" se mantiene en el #2 y empuja a "ma" al #3.'
    },
    {
      id: 'verbiraam_pinza',
      titulo: '3. El Marco Verbal (Verbiraam: Auxiliar/Modal en 2.ª → Infinitivo/Participio al Final)',
      formula: '[1. Sujeto] + [2. Auxiliar / Modal] + [3. Complementos] + [4. -ma / -da / -nud / -tud / ära]',
      ejemplo_estonio: 'Ma olen selle raamatu juba täielikult läbi lugenud.',
      ejemplo_espanol: 'Ya he terminado de leer este libro por completo.',
      nota: 'El auxiliar "olen" abre la pinza en posición #2 y "läbi lugenud" la cierra al final.'
    },
    {
      id: 'kas_pregunta',
      titulo: '4. Pregunta Cerrada de Sí / No con Partícula "Kas"',
      formula: '[Kas] + [Sujeto] + [Verbo Conjugado] + [Complementos]?',
      ejemplo_estonio: 'Kas sa oled täna juba lõunat söönud?',
      ejemplo_espanol: '¿Ya has almorzado hoy?',
      nota: 'Toda pregunta de respuesta Sí/No comienza obligatoriamente con la palabra "Kas".'
    }
  ],
  possessionMatrix: [
    {
      tiempo: 'Presente (Tengo / No tengo)',
      afirmativo_formula: '[Adesivo -l] + on + [Nominativo / Partitivo incontable]',
      afirmativo_ejemplo: 'Mul on uus auto · Sul on hea mõte',
      negativo_formula: '[Adesivo -l] + ei ole (pole) + [PARTITIVO OBLIGATORIO]',
      negativo_ejemplo: 'Mul ei ole (pole) uut autot · Sul pole head mõtet'
    },
    {
      tiempo: 'Pasado (Tenía / Tuve / No tuve)',
      afirmativo_formula: '[Adesivo -l] + oli + [Nominativo]',
      afirmativo_ejemplo: 'Meil oli eile koosolek · Tal oli küsimus',
      negativo_formula: '[Adesivo -l] + ei olnud (polnud) + [PARTITIVO OBLIGATORIO]',
      negativo_ejemplo: 'Meil polnud eile koosolekut · Tal ei olnud küsimust'
    },
    {
      tiempo: 'Condicional (Tendría / No tendría)',
      afirmativo_formula: '[Adesivo -l] + oleks + [Nominativo]',
      afirmativo_ejemplo: 'Mul oleks sulle üks palve',
      negativo_formula: '[Adesivo -l] + ei oleks (poleks) + [PARTITIVO OBLIGATORIO]',
      negativo_ejemplo: 'Ilma sinuta poleks meil mingit võimalust'
    }
  ],
  adjectivesComparison: [
    { positivo: 'suur (Gen: suure)', traduccion: 'grande', comparativo: 'suurem', superlativo_kõige: 'kõige suurem', superlativo_im: 'suurim' },
    { positivo: 'hea (Irregular)', traduccion: 'bueno', comparativo: 'parem', superlativo_kõige: 'kõige parem', superlativo_im: 'parim' },
    { positivo: 'väike (Gen: väikese)', traduccion: 'pequeño', comparativo: 'väiksem', superlativo_kõige: 'kõige väiksem', superlativo_im: 'väikseim' },
    { positivo: 'ilus (Gen: ilusa)', traduccion: 'hermoso', comparativo: 'ilusam', superlativo_kõige: 'kõige ilusam', superlativo_im: 'ilusaim' },
    { positivo: 'kiire (Gen: kiire)', traduccion: 'rápido', comparativo: 'kiirem', superlativo_kõige: 'kõige kiirem', superlativo_im: 'kiireim' },
    { positivo: 'uus (Gen: uue)', traduccion: 'nuevo', comparativo: 'uuem', superlativo_kõige: 'kõige uuem', superlativo_im: 'uusim' },
    { positivo: 'vana (Gen: vana)', traduccion: 'viejo / antiguo', comparativo: 'vanem', superlativo_kõige: 'kõige vanem', superlativo_im: 'vanim' },
    { positivo: 'lühike (Irregular)', traduccion: 'corto / breve', comparativo: 'lühem', superlativo_kõige: 'kõige lühem', superlativo_im: 'lühim' }
  ],
  connectorsRules: [
    { conector: ', et', significado: 'que (subordinante)', coma: 'COMA OBLIGATORIA ANTES', ejemplo: 'Ma tean, et sa töötad Tallinnas.' },
    { conector: ', sest / , kuna', significado: 'porque / puesto que', coma: 'COMA OBLIGATORIA ANTES', ejemplo: 'Jäin koju, sest olin haige.' },
    { conector: ', aga', significado: 'pero (contraste general)', coma: 'COMA OBLIGATORIA ANTES', ejemplo: 'Ilm on külm, aga päike paistab.' },
    { conector: 'ei ... , vaid', significado: 'no ..., sino ... (tras negación)', coma: 'COMA OBLIGATORIA ANTES', ejemplo: 'See ei ole tee, vaid kohv.' },
    { conector: ', kui', significado: 'cuando / si (con verbo conjugado)', coma: 'COMA OBLIGATORIA ANTES', ejemplo: 'Helista mulle, kui sa kohale jõuad.' },
    { conector: ', kuigi', significado: 'aunque / a pesar de que', coma: 'COMA OBLIGATORIA ANTES', ejemplo: 'Läksime jalutama, kuigi sadas vihma.' },
    { conector: 'ja / ning / või / ega', significado: 'y / o / ni (coordinantes simples)', coma: 'SIN COMA', ejemplo: 'Ma loen raamatut ja joon teed.' }
  ]
};







