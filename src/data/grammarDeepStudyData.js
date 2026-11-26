// Estudio Pedagógico Profundo para todas las Hojas de Gramática de Keeleleek
// Diseñado según estándares EKI (Eesti Keele Instituut) y currículo oficial HARNO A1–C1
// Proporciona: Anatomía Morfológica, Usos Reales Numerados, Régimen/Palabras Clave,
// Contraste Error vs Nativo, Micro-Diálogo en Contexto y Laboratorio de 3 Preguntas Progresivas.

export const GRAMMAR_DEEP_STUDY = {
  // ═══════════════════════════════════════════════════════════════════════════
  // BLOQUE 1: LOS 14 CASOS DEL ESTONIO + CASOS LOCALES ESPECIALES
  // ═══════════════════════════════════════════════════════════════════════════
  'nimetav': {
    anatomia: {
      formula: 'Raíz de Diccionario (Sg)  |  Raíz de Genitivo Singular + -D (Pl)',
      explicacion: 'El Nominativo singular es la forma base tal como aparece en el diccionario. Para formar el Nominativo plural de cualquier sustantivo o adjetivo, se toma obligatoriamente el Genitivo singular y se le añade el sufijo "-d".',
      desglose: [
        { base: 'maja (casa)', raiz_gen: 'maja', sufijo: '+ -d', resultado: 'majad (las casas)' },
        { base: 'kott (mochila, Q3)', raiz_gen: 'koti (gen. débil Q2)', sufijo: '+ -d', resultado: 'kotid (las mochilas)' },
        { base: 'tuba (habitación)', raiz_gen: 'toa (gen. sin b)', sufijo: '+ -d', resultado: 'toad (las habitaciones)' },
        { base: 'uus server (nuevo servidor)', raiz_gen: 'uue serveri', sufijo: '+ -d', resultado: 'uued serverid (los nuevos servidores)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Sujeto de la oración (Alus)',
        explicacion: 'Designa quién realiza la acción del verbo o de quién se habla en oraciones copulativas con "olema" (ser/estar).',
        ejemplo_et: 'Arendaja kirjutab puhast koodi ja server töötab kiiresti.',
        ejemplo_es: 'El desarrollador escribe código limpio y el servidor funciona rápido.'
      },
      {
        titulo: '2. Predicado nominal de identidad o cualidad (Öeldistäide)',
        explicacion: 'Después del verbo "olema" (on / oli) para definir qué es algo o cómo es permanentemente.',
        ejemplo_et: 'Tallinn on Eesti pealinn ja väga ilus linn.',
        ejemplo_es: 'Tallin es la capital de Estonia y una ciudad muy hermosa.'
      },
      {
        titulo: '3. Objeto Total en Plural (Täissihitis mitmuses)',
        explicacion: 'Cuando una acción afirmativa se completa al 100% sobre un objeto en plural, dicho objeto va en Nominativo plural (-d).',
        ejemplo_et: 'Ma ostsin eile piletid ja saatsin kõik kirjad ära.',
        ejemplo_es: 'Ayer compré los billetes (todos) y envié todas las cartas.'
      },
      {
        titulo: '4. Objeto Total tras Imperativo o Impersonal',
        explicacion: 'En órdenes directas afirmativas (Ava uks!) o con voz impersonal (-takse) cuando la acción es total.',
        ejemplo_et: 'Ava aken ja võta see võti kaasa!',
        ejemplo_es: '¡Abre la ventana y lleva esta llave contigo!'
      }
    ],
    regimen_clave: [
      { termino: 'olema (on / oli)', significado: 'ser / estar (identidad y descripción)', ejemplo: 'See on hea mõte.' },
      { termino: 'Mul on + Nimetav (contable)', significado: 'tener un objeto contable en afirmativo', ejemplo: 'Mul on uus sülearvuti.' },
      { termino: 'Imperativo + Nimetav', significado: 'orden afirmativa total', ejemplo: 'Tee uks lahti!' },
      { termino: 'tuleb / on vaja + -da + Nimetav', significado: 'hay que completar algo', ejemplo: 'Tuleb osta uus pilet.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Kottid on laual.',
        correcto: 'Kotid on laual.',
        explicacion: 'El plural "-d" NUNCA se pega al nominativo singular ("kott"), sino al genitivo singular ("koti" → "kotid").'
      },
      {
        incorrecto: 'Mul ei ole auto.',
        correcto: 'Mul ei ole autot.',
        explicacion: 'Con "Mul on" afirmativo se usa Nominativo ("Mul on auto"), pero al negar ("Mul ei ole") es obligatorio cambiar al Partitivo ("autot").'
      }
    ],
    dialogo: {
      contexto: 'Primer día en una oficina tecnológica de Telliskivi (Tallin)',
      lineas: [
        { hablante: 'Kati', et: 'Tere! Mina olen Kati. Kas sina oled meie uus tarkvaraarendaja?', es: '¡Hola! Yo soy Kati. ¿Eres tú nuestro nuevo desarrollador de software?' },
        { hablante: 'Marco', et: 'Jah, mina olen Marco. Need siin on minu dokumendid ja võtmed.', es: 'Sí, yo soy Marco. Estos de aquí son mis documentos y llaves.' },
        { hablante: 'Kati', et: 'Suurepärane! Sinu laud ja uus monitor on juba valmis.', es: '¡Excelente! Tu escritorio y el nuevo monitor ya están listos.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Sabes que el sustantivo "tuba" (habitación) tiene como Genitivo singular "toa". ¿Cómo se dice "las habitaciones" en Nominativo plural?',
        opciones: ['tubad', 'toad', 'toasid'],
        correcta: 1,
        explicacion: 'El Nominativo plural se construye siempre añadiendo "-d" a la raíz del Genitivo singular: toa + -d = toad.'
      },
      {
        nivel: 'A2',
        pregunta: '¿En cuál de estas oraciones es obligatorio usar el Nominativo "auto" en lugar del Partitivo "autot"?',
        opciones: ['Mul ei ole auto.', 'Mul on uus auto.', 'Ma ootan auto.'],
        correcta: 1,
        explicacion: 'En posesión afirmativa con un sustantivo contable singular ("Mul on uus auto"), el objeto poseído es el sujeto gramatical y va en Nominativo.'
      },
      {
        nivel: 'B1',
        pregunta: 'Le das una instrucción directa a un compañero: "¡Cierra la puerta!". ¿Qué forma del objeto exige el imperativo afirmativo total?',
        opciones: ['Pane uks kinni! (Nominativo)', 'Pane ukse kinni! (Genitivo)', 'Pane ust kinni! (Partitivo)'],
        correcta: 0,
        explicacion: 'El imperativo afirmativo de resultado completo exige que el objeto singular vaya en Nominativo ("uks") y nunca en Genitivo.'
      }
    ]
  },

  'omastav': {
    anatomia: {
      formula: 'Termina SIEMPRE en Vocal en Singular (-a, -e, -i, -u)  |  -de / -te en Plural',
      explicacion: 'El Genitivo (Omastav) es la columna vertebral de la morfología estonia. Nunca tiene una consonante final en singular: o conserva la vocal del nominativo, o añade una vocal temática (-a, -e, -i, -u), o aplica gradación consonántica. De esta raíz exacta nacen los casos 4 al 14.',
      desglose: [
        { base: 'linn (ciudad)', raiz_gen: 'linn + vocal -a', sufijo: '—', resultado: 'linna (de la ciudad)' },
        { base: 'kool (escuela)', raiz_gen: 'kool + vocal -i', sufijo: '—', resultado: 'kooli (de la escuela)' },
        { base: 'sõber (amigo)', raiz_gen: 'gradación b + r → br', sufijo: '+ -a', resultado: 'sõbra (del amigo)' },
        { base: 'inimene (persona)', raiz_gen: 'cambio -ne → -se', sufijo: '—', resultado: 'inimese (de la persona)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Posesión y Pertenencia (¿De quién? / ¿De qué?)',
        explicacion: 'En estonio el poseedor en Genitivo se coloca SIEMPRE ANTES de la cosa poseída (orden inverso al español).',
        ejemplo_et: 'See on minu sõbra korter ja ettevõtte server.',
        ejemplo_es: 'Este es el apartamento de mi amigo y el servidor de la empresa.'
      },
      {
        titulo: '2. Raíz Madre de los Casos 4 al 14 y del Plural -d',
        explicacion: 'Todos los casos espaciales y funcionales se forman pegando su sufijo directamente al Genitivo singular.',
        ejemplo_et: 'kott → koti (gen.) → kotis (en la bolsa), kotist (de la bolsa), kotiga (con la bolsa).',
        ejemplo_es: 'De la raíz genitiva "koti" se derivan todos los demás casos.'
      },
      {
        titulo: '3. Caso Obligatorio delante de Posposiciones (Tagasõnad)',
        explicacion: 'La inmensa mayoría de posposiciones espaciales y temporales (peal, all, ees, taga, kõrval, juures, pärast) exigen que el sustantivo previo vaya en Genitivo.',
        ejemplo_et: 'Kohvik asub raamatukogu kõrval ja pargi taga.',
        ejemplo_es: 'La cafetería está al lado de la biblioteca y detrás del parque.'
      },
      {
        titulo: '4. Objeto Directo Total en Singular (Täissihitis)',
        explicacion: 'Cuando una acción afirmativa tiene un resultado completo y terminado sobre un objeto singular.',
        ejemplo_et: 'Ma lugesin selle raamatu läbi ja kirjutasin raporti valmis.',
        ejemplo_es: 'Leí este libro entero y terminé de escribir el informe.'
      }
    ],
    regimen_clave: [
      { termino: 'peal / all / sees', significado: 'encima de / debajo de / dentro de (+ Genitivo)', ejemplo: 'laua peal (encima de la mesa)' },
      { termino: 'ees / taga / kõrval', significado: 'delante de / detrás de / al lado de (+ Genitivo)', ejemplo: 'maja ees (delante de la casa)' },
      { termino: 'juures / juurde / juurest', significado: 'en casa de / hacia donde (+ Genitivo)', ejemplo: 'arsti juures (en el médico)' },
      { termino: 'jaoks / pärast / ajal', significado: 'para / a causa de / durante (+ Genitivo)', ejemplo: 'sinu jaoks (para ti)' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Auto minu sõbra.',
        correcto: 'Minu sõbra auto.',
        explicacion: 'En estonio el poseedor en Genitivo precede siempre al objeto poseído: primero "de quién" (minu sõbra) y después "qué" (auto).'
      },
      {
        incorrecto: 'See on Eesti pank (pronunciando Eesti como nominativo suelto sin enlace).',
        correcto: 'Eesti Vabariigi president / Tallinna Ülikool.',
        explicacion: 'En nombres institucionales y geográficos, el primer término va en Genitivo: Tallinna (de Tallin) Ülikool (Universidad).'
      }
    ],
    dialogo: {
      contexto: 'Buscando una dirección en el centro de Tartu',
      lineas: [
        { hablante: 'Laura', et: 'Vabandust, kus asub Tartu Ülikooli peahoone?', es: 'Disculpe, ¿dónde se encuentra el edificio principal de la Universidad de Tartu?' },
        { hablante: 'Peeter', et: 'See on kohe Raekoja platsi lähedal, selle suure kohviku taga.', es: 'Está justo cerca de la Plaza del Ayuntamiento, detrás de esa gran cafetería.' },
        { hablante: 'Laura', et: 'Suur aitäh abi eest!', es: '¡Muchas gracias por la ayuda!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo se traduce correctamente al estonio "la llave de la puerta" (uks = puerta, genitivo: ukse; võti = llave)?',
        opciones: ['võti ukse', 'ukse võti', 'uks võti'],
        correcta: 1,
        explicacion: 'El poseedor en Genitivo ("ukse") se coloca siempre delante del objeto poseído ("võti"): "ukse võti".'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres decir "delante del hotel" usando la posposición "ees". Sabiendo que "hotell" tiene genitivo "hotelli", ¿cuál es la forma correcta?',
        opciones: ['hotell ees', 'hotelli ees', 'hotellis ees'],
        correcta: 1,
        explicacion: 'Las posposiciones espaciales como "ees", "taga", "peal", "all" y "kõrval" rigen obligatoriamente el caso Genitivo: "hotelli ees".'
      },
      {
        nivel: 'B1',
        pregunta: 'En la frase "Ma parandasin arvuti ära" (Reparé el ordenador por completo), ¿en qué caso está "arvuti" y por qué?',
        opciones: [
          'En Genitivo singular, porque es un Objeto Total en una oración afirmativa con acción terminada',
          'En Inesivo interior',
          'En Partitivo negativo'
        ],
        correcta: 0,
        explicacion: 'Cuando una acción afirmativa se completa totalmente sobre un objeto singular, el estonio marca el Objeto Total con el caso Genitivo.'
      }
    ]
  },

  'osastav': {
    anatomia: {
      formula: 'Sufijos -t, -d, -da  |  Vocal Alargada (Q3)  |  Plural: -sid o Vocal Corta (-e, -i, -u)',
      explicacion: 'El Partitivo (Osastav) es el caso más frecuente en las oraciones reales estonias. Expresa parcialidad, procesos en curso, cantidades después de números y es 100% obligatorio en cualquier oración negativa.',
      desglose: [
        { base: 'auto (coche)', raiz_gen: 'vocal final + -t', sufijo: '-t', resultado: 'autot (Sg) / autosid (Pl)' },
        { base: 'raamat (libro)', raiz_gen: 'polisílabo + -t', sufijo: '-t', resultado: 'raamatut (Sg) / raamatuid (Pl)' },
        { base: 'kool (escuela)', raiz_gen: 'monosílabo + vocal Q3', sufijo: '-i (Q3)', resultado: 'kooli (Sg) / koole (Pl)' },
        { base: 'vesi (agua)', raiz_gen: 'cambio histórico -si → -tt', sufijo: '-tt', resultado: 'vett (Sg) / vesi (Pl)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Después de Números (> 1) y Cuantificadores',
        explicacion: 'Después de cualquier número entero mayor que 1 (kaks, kolm, kümme...) y palabras de cantidad (palju, vähe, mitu, tass, kilo), el sustantivo va en Partitivo SINGULAR.',
        ejemplo_et: 'Palun kaks kohvi, kolm piletit ja palju vett.',
        ejemplo_es: 'Por favor dos cafés, tres billetes y mucha agua.'
      },
      {
        titulo: '2. En TODA Oración Negativa (ei / pole / ära)',
        explicacion: 'Regla sin excepciones: si el verbo está negado, el objeto directo o lo que "no se tiene" va siempre en Partitivo.',
        ejemplo_et: 'Mul ei ole aega ja ma ei ostnud uut autot.',
        ejemplo_es: 'No tengo tiempo y no compré un coche nuevo.'
      },
      {
        titulo: '3. Acciones en Progreso (Imperfectivas) y Verbos de Emoción',
        explicacion: 'Cuando la acción aún se está realizando (no ha concluido) o con verbos atélicos como armastama (amar), ootama (esperar), otsima (buscar), nägema (ver).',
        ejemplo_et: 'Ma loen praegu huvitavat raamatut ja ootan bussi.',
        ejemplo_es: 'Ahora mismo estoy leyendo un libro interesante y espero el autobús.'
      },
      {
        titulo: '4. Cantidad Indefinida de Alimentos, Líquidos o Materiales',
        explicacion: 'Al comer, beber o comprar una porción no especificada de algo incontable.',
        ejemplo_et: 'Me sööme hommikul sooja leiba ja joome teed.',
        ejemplo_es: 'Por la mañana comemos pan caliente y bebemos té.'
      }
    ],
    regimen_clave: [
      { termino: 'kaks, kolm, viis... + Partitivo Sg', significado: 'números mayores a 1 rigen Partitivo singular', ejemplo: 'viis eurot (cinco euros)' },
      { termino: 'palju / vähe / mitu', significado: 'mucho / poco / cuántos (+ Partitivo)', ejemplo: 'mitu inimest? (¿cuántas personas?)' },
      { termino: 'armastama / ootama / otsima', significado: 'amar / esperar / buscar (+ Partitivo)', ejemplo: 'ootan rongi (espero el tren)' },
      { termino: 'enne / mööda / keset', significado: 'antes de / a lo largo de / en medio de (+ Partitivo)', ejemplo: 'enne lõunat (antes del almuerzo)' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Kaks piletid / Kolm raamatud.',
        correcto: 'Kaks piletit / Kolm raamatut.',
        explicacion: 'Error clásico: usar plural "-d" tras un número. En estonio, tras 2, 3, 4, 100... se usa siempre Partitivo SINGULAR ("piletit").'
      },
      {
        incorrecto: 'Ma armastan sina.',
        correcto: 'Ma armastan sind.',
        explicacion: 'El verbo "armastama" es un verbo de sentimiento continuo (partitiiviverb) y exige siempre Partitivo ("sind").'
      }
    ],
    dialogo: {
      contexto: 'Pidiendo en una panadería y cafetería del casco antiguo de Tallin',
      lineas: [
        { hablante: 'Teenindaja', et: 'Tere hommikust! Mida te soovite täna tellida?', es: '¡Buenos días! ¿Qué desea pedir hoy?' },
        { hablante: 'Klient', et: 'Ma sooviksin kaks tassi musta kohvi ja kolm värsket saiakest.', es: 'Quisiera dos tazas de café negro y tres bollos frescos.' },
        { hablante: 'Teenindaja', et: 'Kohe saab! Kas te soovite ka külma vett või piima?', es: '¡Enseguida! ¿Desea también agua fría o leche?' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Quieres comprar 4 billetes de tranvía (pilet = billete; genitivo: pileti; partitivo: piletit). ¿Cómo dices "cuatro billetes"?',
        opciones: ['neli piletid', 'neli piletit', 'neli pileti'],
        correcta: 1,
        explicacion: 'Todos los números mayores a "üks" (1) exigen que el sustantivo vaya en Partitivo singular: "neli piletit".'
      },
      {
        nivel: 'A2',
        pregunta: 'Completa la oración negativa: "Kahjuks mul ei ole täna vaba _____." (aeg = tiempo; gen: aja; part: aega)',
        opciones: ['aeg', 'aja', 'aega'],
        correcta: 2,
        explicacion: 'Tras la estructura negativa "ei ole / pole", el sustantivo va obligatoriamente en Partitivo: "aega".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Por qué en la frase "Ma ootan oma kolleegi" (Espero a mi colega) la palabra "kolleegi" está en Partitivo (Q3)?',
        opciones: [
          'Porque el verbo "ootama" (esperar) es un verbo de proceso atélico (partitiiviverb) que rige siempre Partitivo',
          'Porque la frase es negativa',
          'Porque hay un número antes'
        ],
        correcta: 0,
        explicacion: 'Verbos como "ootama" (esperar), "otsima" (buscar), "armastama" (amar) y "vaatama" (mirar) rigen Partitivo por naturaleza.'
      }
    ]
  },

  'sisseytlev': {
    anatomia: {
      formula: 'Raíz de Genitivo Singular + -SSE  |  o Forma Corta (Lühike sisseütlev)',
      explicacion: 'El Illativo (Sisseütlev) expresa movimiento de entrada hacia un espacio tridimensional cerrado. Tiene dos formas: la regular con "-sse" sobre el genitivo, y la forma corta (preferida en las palabras más frecuentes del idioma).',
      desglose: [
        { base: 'kontor (oficina)', raiz_gen: 'kontori', sufijo: '+ -sse', resultado: 'kontorisse (a la oficina)' },
        { base: 'maja (casa)', raiz_gen: 'geminación j → jj', sufijo: 'forma corta', resultado: 'majja (o majasse)' },
        { base: 'kool (escuela)', raiz_gen: 'vocal Q3 -i', sufijo: 'forma corta', resultado: 'kooli (a la escuela)' },
        { base: 'tuba (habitación)', raiz_gen: 'gradación b → pp', sufijo: 'forma corta', resultado: 'tuppa (a la habitación)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Movimiento hacia dentro de edificios, recintos, ciudades y países',
        explicacion: 'Responde a la pregunta "Kuhu?" (¿Hacia dónde?) con verbos de dirección como minema (ir), tulema (venir), sõitma (viajar).',
        ejemplo_et: 'Ma sõidan homme Eestisse ja lähen kohe hotelli.',
        ejemplo_es: 'Mañana viajo a Estonia y voy directo al hotel.'
      },
      {
        titulo: '2. Introducir o guardar objetos en contenedores o sistemas IT',
        explicacion: 'Con verbos de colocación como panema (poner), sisestama (introducir), salvestama (guardar) o sisse logima (iniciar sesión).',
        ejemplo_et: 'Palun sisesta parool süsteemi ja salvesta fail kausta.',
        ejemplo_es: 'Por favor introduce la contraseña en el sistema y guarda el archivo en la carpeta.'
      },
      {
        titulo: '3. Régimen verbal de actitud, fe o enamoramiento (Kellesse? Millesse?)',
        explicacion: 'Verbos como armuma (enamorarse de), uskuma (creer en) y suhtuma (tener actitud hacia) exigen Illativo.',
        ejemplo_et: 'Ta armus sellesse linna ja usub oma meeskonda.',
        ejemplo_es: 'Se enamoró de esta ciudad y cree en su equipo.'
      }
    ],
    regimen_clave: [
      { termino: 'minema / tulema + Kuhu?', significado: 'ir / venir hacia un lugar interior', ejemplo: 'lähen poodi (voy a la tienda)' },
      { termino: 'sisse logima / salvestama', significado: 'iniciar sesión en / guardar en', ejemplo: 'logi portaali sisse' },
      { termino: 'uskuma (kellesse / millesse)', significado: 'creer en alguien o algo', ejemplo: 'Ma usun sinusse (Creo en ti)' },
      { termino: 'suhtuma / armuma', significado: 'tomarse algo con actitud / enamorarse de', ejemplo: 'suhtub töösse tõsiselt' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma lähen kodusse.',
        correcto: 'Ma lähen koju.',
        explicacion: 'Para "kodu" (hogar), cuando significa "ir a casa", se usa exclusivamente la forma corta histórica "koju".'
      },
      {
        incorrecto: 'Ma lähen Tallinnas.',
        correcto: 'Ma lähen Tallinna (o Tallinnasse).',
        explicacion: 'Con verbos de movimiento hacia un destino ("minema"), el español dice "voy a/en", pero el estonio distingue estrictamente movimiento ("Kuhu? → Tallinna") de ubicación ("Kus? → Tallinnas").'
      }
    ],
    dialogo: {
      contexto: 'Saliendo del trabajo rumbo a casa en Tallin',
      lineas: [
        { hablante: 'Andres', et: 'Kuhu sa nüüd pärast tööd lähed?', es: '¿A dónde vas ahora después del trabajo?' },
        { hablante: 'Maarja', et: 'Kõigepealt lähen ma toidupoodi ja siis otse koju.', es: 'Primero voy a la tienda de alimentación y luego directo a casa.' },
        { hablante: 'Andres', et: 'Mina lähen veel spordiklubisse trenni.', es: 'Yo todavía voy al club deportivo a entrenar.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo dices de forma natural en estonio "Los niños van a la escuela" (kool)?',
        opciones: ['Lapsed lähevad koolis.', 'Lapsed lähevad kooli.', 'Lapsed lähevad koolist.'],
        correcta: 1,
        explicacion: '"Kooli" (pronunciado en grado sobrelargo Q3) es el Illativo corto de "kool" y responde a "Kuhu?" (¿Hacia dónde?).'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cuál es el Illativo corto correcto de "kodu" (hogar) en la frase "Voy a casa"?',
        opciones: ['kodusse', 'koju', 'kodus'],
        correcta: 1,
        explicacion: '"Koju" es la forma corta histórica obligatoria para decir "a casa" (Kuhu? → koju; Kus? → kodus; Kust? → kodust).'
      },
      {
        nivel: 'B1',
        pregunta: 'El verbo "uskuma" (creer en) rige el caso Illativo. ¿Cómo dices "Creemos en el éxito del proyecto"?',
        opciones: ['Me usume projekti edusse.', 'Me usume projekti edus.', 'Me usume projekti edust.'],
        correcta: 0,
        explicacion: '"Uskuma" exige responder a "Millesse?" (-sse): "edusse" (en el éxito).'
      }
    ]
  },

  'seesytlev': {
    anatomia: {
      formula: 'Raíz de Genitivo Singular + -S (Sg)  |  Raíz de Genitivo Plural + -S (Pl)',
      explicacion: 'El Inesivo (Seesütlev) indica permanencia o ubicación estática dentro de los límites de un espacio cerrado, ciudad o país. Siempre toma la raíz del Genitivo (con su gradación correspondiente) y añade "-s".',
      desglose: [
        { base: 'linn (ciudad)', raiz_gen: 'linna', sufijo: '+ -s', resultado: 'linnas (en la ciudad)' },
        { base: 'tuba (habitación)', raiz_gen: 'toa (gradación débil)', sufijo: '+ -s', resultado: 'toas (en la habitación)' },
        { base: 'jõgi (río)', raiz_gen: 'jõe (gradación g → ∅)', sufijo: '+ -s', resultado: 'jões (en el río)' },
        { base: 'koodirida (línea de código)', raiz_gen: 'koodirea (d → ∅)', sufijo: '+ -s', resultado: 'koodireas (en la línea de código)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Ubicación estática en edificios, habitaciones, países y ciudades (Kus?)',
        explicacion: 'Se usa con verbos estáticos como olema (estar), elama (vivir), töötama (trabajar), õppima (estudiar), asuma (encontrarse).',
        ejemplo_et: 'Ma elan Eestis, töötan Tallinnas ja istun praegu kohvikus.',
        ejemplo_es: 'Vivo en Estonia, trabajo en Tallin y estoy sentado ahora en la cafetería.'
      },
      {
        titulo: '2. Meses del año y periodos temporales',
        explicacion: 'Para decir en qué mes ocurre algo (jaanuaris, mais, detsembris) el nombre del mes va siempre en Inesivo (-s).',
        ejemplo_et: 'Meie puhkus algab juulis ja konverents toimub novembris.',
        ejemplo_es: 'Nuestras vacaciones empiezan en julio y la conferencia tiene lugar en noviembre.'
      },
      {
        titulo: '3. Ropa o calzado que se lleva puesto en una parte del cuerpo',
        explicacion: 'En estonio la ropa "está en el pie / en la mano / en la cabeza" (jalas, käes, peas, seljas).',
        ejemplo_et: 'Tal on soe mantel seljas ja uued saapad jalas.',
        ejemplo_es: 'Lleva puesto un abrigo cálido (en la espalda) y botas nuevas (en los pies).'
      },
      {
        titulo: '4. Estar seguro o de acuerdo en algo (kindel / nõus milles?)',
        explicacion: 'Expresiones como "Olen selles kindel" (Estoy seguro de eso) rigen Inesivo.',
        ejemplo_et: 'Kas sa oled selles lahenduses täiesti kindel?',
        ejemplo_es: '¿Estás completamente seguro de esta solución?'
      }
    ],
    regimen_clave: [
      { termino: 'elama / asuma / viibima + Kus?', significado: 'vivir / ubicarse / encontrarse en', ejemplo: 'asub kesklinnas' },
      { termino: 'jaanuaris, veebruaris... (-s)', significado: 'en enero, en febrero... (meses en Inesivo)', ejemplo: 'sündisin märtsis' },
      { termino: 'kindel olema (milles?)', significado: 'estar seguro de algo', ejemplo: 'Olen selles kindel' },
      { termino: 'käes / jalas / seljas / peas', significado: 'tener en mano / llevar calzado o ropa puesta', ejemplo: 'müts on peas' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma olen tubas.',
        correcto: 'Ma olen toas.',
        explicacion: 'Como "tuba" pierde la "b" en el Genitivo ("toa"), el Inesivo debe construirse sobre "toa": "toas".'
      },
      {
        incorrecto: 'See on suur majas.',
        correcto: 'See on suures majas.',
        explicacion: 'Concordancia obligatoria: el adjetivo delante del sustantivo también debe llevar el caso Inesivo ("suures majas" = en la casa grande).'
      }
    ],
    dialogo: {
      contexto: 'Videollamada entre colegas desde Tallin y Tartu',
      lineas: [
        { hablante: 'Kristjan', et: 'Tere, Sander! Kus sa täna töötad? Kas sa oled kontoris?', es: '¡Hola, Sander! ¿Dónde trabajas hoy? ¿Estás en la oficina?' },
        { hablante: 'Sander', et: 'Ei, täna ma olen Tartus ja töötan ühes vaikses kohvikus.', es: 'No, hoy estoy en Tartu y trabajo en una cafetería tranquila.' },
        { hablante: 'Kristjan', et: 'Väga tore! Kohtume siis järgmisel nädalal Tallinnas.', es: '¡Muy bien! Nos vemos entonces la próxima semana en Tallin.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo dices "en el nuevo apartamento" (uus korter → genitivo: uue korteri)?',
        opciones: ['uus korteris', 'uues korteris', 'uude korterisse'],
        correcta: 1,
        explicacion: 'Tanto el adjetivo ("uue" + -s → "uues") como el sustantivo ("korteri" + -s → "korteris") concuerdan en Inesivo.'
      },
      {
        nivel: 'A2',
        pregunta: 'En estonio, ¿cómo se dice "La reunión es en octubre" (oktoober → genitivo: oktoobri)?',
        opciones: ['Koosolek on oktoobril.', 'Koosolek on oktoobris.', 'Koosolek on oktoobrist.'],
        correcta: 1,
        explicacion: 'Todos los meses del año expresan "en [mes]" mediante el caso Inesivo (-s): "oktoobris".'
      },
      {
        nivel: 'B1',
        pregunta: 'El sustantivo "kott" (bolsa) tiene Genitivo débil "koti". ¿Cómo dices "El ordenador está en la bolsa"?',
        opciones: ['Arvuti on kottis.', 'Arvuti on kotis.', 'Arvuti on kotti.'],
        correcta: 1,
        explicacion: 'El Inesivo se forma siempre desde la raíz débil del Genitivo ("koti"): "kotis".'
      }
    ]
  },

  'seestytlev': {
    anatomia: {
      formula: 'Raíz de Genitivo Singular + -ST (Sg)  |  Raíz de Genitivo Plural + -ST (Pl)',
      explicacion: 'El Elativo (Seestütlev) expresa movimiento de salida desde el interior ("Kust?"), origen, material de fabricación y es el caso regido por numerosos verbos de comunicación y pensamiento ("acerca de qué").',
      desglose: [
        { base: 'kool (escuela)', raiz_gen: 'kooli', sufijo: '+ -st', resultado: 'koolist (desde la escuela)' },
        { base: 'pood (tienda)', raiz_gen: 'poe (gradación d → ∅)', sufijo: '+ -st', resultado: 'poest (de la tienda)' },
        { base: 'puit (madera)', raiz_gen: 'puidu (t → d)', sufijo: '+ -st', resultado: 'puidust (hecho de madera)' },
        { base: 'projekt (proyecto)', raiz_gen: 'projekti', sufijo: '+ -st', resultado: 'projektist (sobre el proyecto)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Salida, procedencia geográfica o lugar donde se compra/encuentra algo (Kust?)',
        explicacion: 'En estonio, con los verbos ostma (comprar), leidma (encontrar) y otsima (buscar), el lugar siempre va en Elativo (-st) porque el objeto "sale de allí".',
        ejemplo_et: 'Ma tulen kontorist ja ostsin poest värsket leiba.',
        ejemplo_es: 'Vengo de la oficina y compré pan fresco en (de) la tienda.'
      },
      {
        titulo: '2. Tema del que se habla, piensa, lee o escribe (Kellest? Millest?)',
        explicacion: 'Verbos como rääkima (hablar de), mõtlema (pensar en), lugema (leer sobre) y unistama (soñar con) exigen Elativo (-st).',
        ejemplo_et: 'Me räägime uuest tarkvarast ja mõtleme tulevikust.',
        ejemplo_es: 'Hablamos del nuevo software y pensamos en el futuro.'
      },
      {
        titulo: '3. Material de fabricación y causa',
        explicacion: 'Indica de qué materia prima está hecho un objeto (puidust, klaasist, kullast).',
        ejemplo_et: 'See laud on tehtud Eesti puidust ja pudel on klaasist.',
        ejemplo_es: 'Esta mesa está hecha de madera estonia y la botella es de vidrio.'
      },
      {
        titulo: '4. Inicio temporal ("desde qué hora / día": Mis kellast? / Mis ajast?)',
        explicacion: 'Combinado con el Terminativo (-ni) forma el par "desde... hasta..." (kella üheksast kella viieni).',
        ejemplo_et: 'Pank on avatud kella üheksast hommikul.',
        ejemplo_es: 'El banco está abierto desde las nueve de la mañana.'
      }
    ],
    regimen_clave: [
      { termino: 'rääkima / jutustama (kellest / millest)', significado: 'hablar de / contar sobre (+ -st)', ejemplo: 'räägime tööst' },
      { termino: 'aru saama / hoolima / sõltuma', significado: 'entender / importar / depender de (+ -st)', ejemplo: 'Ma saan sinust aru (Te entiendo)' },
      { termino: 'ostma / leidma / otsima + Kust? (-st)', significado: 'comprar / encontrar / buscar en un lugar', ejemplo: 'leidsin internetist (encontré en internet)' },
      { termino: 'osa võtma / loobuma', significado: 'participar en / renunciar a (+ -st)', ejemplo: 'võtan koosolekust osa' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma ostsin kohvi kohvikus.',
        correcto: 'Ma ostsin kohvi kohvikust.',
        explicacion: 'En español decimos "compré en la cafetería", pero la lógica estonia ve la compra como extraer el producto del local: "ostsin kohvikust" (-st).'
      },
      {
        incorrecto: 'Ma ei saa aru see reegel.',
        correcto: 'Ma ei saa aru sellest reeglist.',
        explicacion: 'El verbo "aru saama" (entender/comprender) rige obligatoriamente el caso Elativo (-st): "sellest reeglist".'
      }
    ],
    dialogo: {
      contexto: 'Charla de café sobre un nuevo libro y compras',
      lineas: [
        { hablante: 'Helena', et: 'Kust sa selle huvitava eesti keele õpiku ostsid?', es: '¿Dónde (de dónde) compraste este interesante libro de texto de estonio?' },
        { hablante: 'Carlos', et: 'Ma leidsin selle ühest vanalinna raamatupoest.', es: 'Lo encontré en (de) una librería del casco antiguo.' },
        { hablante: 'Helena', et: 'Millest see raamat täpsemalt räägib?', es: '¿De qué habla exactamente ese libro?' },
        { hablante: 'Carlos', et: 'See räägib Eesti ajaloost, kultuurist ja igapäevaelust.', es: 'Habla de la historia, la cultura y la vida cotidiana de Estonia.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'En estonio, con el verbo "ostma" (comprar), ¿qué caso se usa para la tienda ("pood" → genitivo "poe")?',
        opciones: ['poes (Inesivo)', 'poest (Elativo)', 'poodi (Illativo)'],
        correcta: 1,
        explicacion: 'Al comprar o encontrar algo en un lugar o en internet ("poest", "internetist"), el estonio usa siempre el caso Elativo (-st).'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo dices en estonio "Te entiendo muy bien" usando el verbo compuesto "aru saama"?',
        opciones: ['Ma saan sind väga hästi aru.', 'Ma saan sinust väga hästi aru.', 'Ma saan sinule väga hästi aru.'],
        correcta: 1,
        explicacion: '"Aru saama" (comprender/entender) rige siempre el caso Elativo (-st): "sinust" (de ti).'
      },
      {
        nivel: 'B1',
        pregunta: 'Completa la oración: "Kõik sõltub _____." (Todo depende de nuestra decisión — meie otsus → genitivo: meie otsuse)',
        opciones: ['meie otsuses', 'meie otsusest', 'meie otsusele'],
        correcta: 1,
        explicacion: 'El verbo "sõltuma" (depender de) exige siempre el caso Elativo (-st): "meie otsusest".'
      }
    ]
  },

  'alaleutlev': {
    anatomia: {
      formula: 'Raíz de Genitivo Singular + -LE (Sg)  |  Raíz de Genitivo Plural + -LE (Pl)',
      explicacion: 'El Alativo (Alaleütlev) cumple una doble misión fundamental: en el espacio indica movimiento hacia una superficie abierta, isla o evento ("Kuhu?"); con personas marca el destinatario u objeto indirecto ("Kellele?" = ¿A quién? / ¿Para quién?).',
      desglose: [
        { base: 'laud (mesa)', raiz_gen: 'laua (d → ∅)', sufijo: '+ -le', resultado: 'lauale (sobre / hacia la mesa)' },
        { base: 'töö (trabajo)', raiz_gen: 'töö', sufijo: '+ -le', resultado: 'tööle (al trabajo)' },
        { base: 'sõber (amigo)', raiz_gen: 'sõbra', sufijo: '+ -le', resultado: 'sõbrale (al amigo / para el amigo)' },
        { base: 'Saaremaa (isla)', raiz_gen: 'Saaremaa', sufijo: '+ -le', resultado: 'Saaremaale (hacia Saaremaa)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Destinatario u Objeto Indirecto con Personas (Kellele?)',
        explicacion: 'Equivale al "a / para" del español con verbos de transferencia y comunicación: andma (dar), ütlema (decir), helistama (llamar por teléfono), saatma (enviar), vastama (responder).',
        ejemplo_et: 'Ma helistan kohe kliendile ja saadan juhile e-kirja.',
        ejemplo_es: 'Llamo enseguida al cliente y envío un correo electrónico al jefe.'
      },
      {
        titulo: '2. Movimiento hacia Superficies Abiertas, Islas (-maa) y Eventos (Kuhu?)',
        explicacion: 'Se usa para colocar algo sobre una superficie (lauale, põrandale) o ir a calles (tänavale), islas (Saaremaale, Hiiumaale) y actividades/eventos (tööle, peole, koosolekule, kontserdile).',
        ejemplo_et: 'Homme sõidame Saaremaale ja täna õhtul läheme kontserdile.',
        ejemplo_es: 'Mañana viajamos a Saaremaa y esta noche vamos al concierto.'
      },
      {
        titulo: '3. Estructura de Gusto y Sensación: "Mulle meeldib..." (Me gusta...)',
        explicacion: 'En estonio "gustar" (meeldima) o "parecer" (tunduma) exige que la persona que experimenta el gusto vaya en Alativo (Mulle, Sulle, Talle, Meile, Teile, Neile).',
        ejemplo_et: 'Mulle väga meeldib eesti keel ja talle meeldib Tallinn.',
        ejemplo_es: 'A mí me gusta mucho el idioma estonio y a él/ella le gusta Tallin.'
      }
    ],
    regimen_clave: [
      { termino: 'Mulle / Sulle / Talle meeldib', significado: 'Me / Te / Le gusta (+ Alativo)', ejemplo: 'Mulle meeldib see idee.' },
      { termino: 'helistama / vastama / ütlema (kellele?)', significado: 'llamar a / responder a / decir a', ejemplo: 'Helista mulle! (¡Llámame!)' },
      { termino: 'andma / saatma / näitama (kellele?)', significado: 'dar / enviar / mostrar a alguien', ejemplo: 'Saada fail kolleegile.' },
      { termino: 'tööle / peole / koosolekule minema', significado: 'ir al trabajo / a la fiesta / a la reunión', ejemplo: 'Lähen tööle kell kaheksa.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma helistan sind.',
        correcto: 'Ma helistan sulle.',
        explicacion: 'En estonio no se llama "a alguien" en objeto directo, sino que se dirige la llamada hacia la persona en Alativo (-le): "helistan sulle / emale".'
      },
      {
        incorrecto: 'Ma lähen töösse / kontserdisse.',
        correcto: 'Ma lähen tööle / kontserdile.',
        explicacion: 'El trabajo ("töö") y los eventos públicos ("pidu", "kontsert", "koosolek", "kursus") rigen siempre la serie exterior (-le / -l / -lt).'
      }
    ],
    dialogo: {
      contexto: 'Coordinando una entrega y planes para el fin de semana',
      lineas: [
        { hablante: 'Katrin', et: 'Kas sa saatsid juba uue lepingu kliendile?', es: '¿Ya le enviaste el nuevo contrato al cliente?' },
        { hablante: 'Rasmus', et: 'Jah, saatsin lepingu talle tund aega tagasi ja helistasin ka projektijuhile.', es: 'Sí, le envié el contrato hace una hora y llamé también al director del proyecto.' },
        { hablante: 'Katrin', et: 'Tubli! Muide, kas sulle meeldib džäss? Lähme reedel kontserdile!', es: '¡Bien hecho! Por cierto, ¿te gusta el jazz? ¡Vamos el viernes al concierto!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo se dice en estonio "A mí me gusta esta música" usando el verbo "meeldima"?',
        opciones: ['Mina meeldib see muusika.', 'Mulle meeldib see muusika.', 'Minul meeldib see muusika.'],
        correcta: 1,
        explicacion: 'El verbo "meeldima" exige que el experimentador vaya en caso Alativo (-le): "Mulle meeldib".'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres decir "Voy a la isla de Saaremaa y luego a una fiesta (pidu → gen: peo)". ¿Qué formas son las correctas?',
        opciones: ['Lähen Saaremaasse ja peosse.', 'Lähen Saaremaale ja peole.', 'Lähen Saaremaal ja peol.'],
        correcta: 1,
        explicacion: 'Tanto las islas estonias (-maa) como los eventos sociales (pidu → peole) rigen la serie exterior con "-le" para indicar destino (Kuhu?).'
      },
      {
        nivel: 'B1',
        pregunta: '¿Qué caso rige el verbo "helistama" (llamar por teléfono) en la oración "Llamé al médico (arst → gen: arsti)"?',
        opciones: ['Ma helistasin arstile (Alativo -le)', 'Ma helistasin arsti (Partitivo)', 'Ma helistasin arstist (Elativo -st)'],
        correcta: 0,
        explicacion: 'Verbos de comunicación dirigida como "helistama", "vastama" y "ütlema" exigen siempre Alativo (-le): "arstile".'
      }
    ]
  },

  'alalytlev': {
    anatomia: {
      formula: 'Raíz de Genitivo Singular + -L (Sg)  |  Raíz de Genitivo Plural + -L (Pl)',
      explicacion: 'El Adesivo (Alalütlev) indica ubicación estática sobre una superficie abierta, en un evento o isla ("Kus?"), y es además la estructura oficial del estonio para expresar el verbo "TENER" ("Kellel on?").',
      desglose: [
        { base: 'laud (mesa)', raiz_gen: 'laua', sufijo: '+ -l', resultado: 'laual (sobre la mesa)' },
        { base: 'mina (yo)', raiz_gen: 'minu / mu-', sufijo: '+ -l', resultado: 'minul / mul on (yo tengo)' },
        { base: 'töö (trabajo)', raiz_gen: 'töö', sufijo: '+ -l', resultado: 'tööl (en el trabajo)' },
        { base: 'järgmine nädal (próxima semana)', raiz_gen: 'järgmise nädala', sufijo: '+ -l', resultado: 'järgmisel nädalal (la próxima semana)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. La Estructura de Posesión "TENER": [Poseedor en -l] + on + [Objeto]',
        explicacion: 'En estonio no existe el verbo "tener" (have). Se dice literalmente "En mí hay..." (Mul on, Sul on, Tal on, Meil on, Teil on, Neil on; o con nombres: Kadil on auto = Kadi tiene coche).',
        ejemplo_et: 'Mul on täna koosolek, aga Martal ei ole vaba aega.',
        ejemplo_es: 'Yo tengo hoy una reunión, pero Marta no tiene tiempo libre.'
      },
      {
        titulo: '2. Ubicación sobre Superficies, Calles, Islas y Eventos (Kus?)',
        explicacion: 'Responde a "¿Dónde?" cuando se está en una superficie (laual, tänaval), una isla (Saaremaal, Hiiumaal) o participando en una actividad (tööl, peol, kontserdil, puhkusel).',
        ejemplo_et: 'Sülearvuti on laual ja kolleegid on praegu koosolekul.',
        ejemplo_es: 'El portátil está sobre la mesa y los colegas están ahora en la reunión.'
      },
      {
        titulo: '3. Expresiones de Tiempo: Días, Estaciones, Semanas y Años',
        explicacion: 'Se usa para situar eventos en el tiempo: sel nädalal (esta semana), eelmisel aastal (el año pasado), kevadel (en primavera), suvel (en verano), sügisel (en otoño), talvel (en invierno).',
        ejemplo_et: 'Suvel me puhkame Pärnus ja järgmisel aastal kolime uude majja.',
        ejemplo_es: 'En verano descansamos en Pärnu y el próximo año nos mudamos a una casa nueva.'
      }
    ],
    regimen_clave: [
      { termino: 'Mul / Sul / Tal / Meil / Teil / Neil on', significado: 'Yo tengo / Tú tienes / Él tiene...', ejemplo: 'Meil on hea uudis.' },
      { termino: 'kevadel / suvel / sügisel / talvel', significado: 'en primavera / verano / otoño / invierno', ejemplo: 'Talvel sajab lund.' },
      { termino: 'sel nädalal / järgmisel aastal', significado: 'esta semana / el próximo año', ejemplo: 'sel reedel (este viernes)' },
      { termino: 'tööl / puhkusel / koosolekul olema', significado: 'estar en el trabajo / de vacaciones / en reunión', ejemplo: 'Ta on praegu tööl.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma oman kaks last.',
        correcto: 'Mul on kaks last.',
        explicacion: 'El verbo "omama" solo se usa en lenguaje jurídico para propiedades inmobiliarias o acciones. En la vida real, "tener" se expresa siempre con Adesivo + on ("Mul on").'
      },
      {
        incorrecto: 'Suvis me käime rannas.',
        correcto: 'Suvel me käime rannas.',
        explicacion: 'Mientras que los meses van en Inesivo (-s: juulis), las 4 estaciones del año van SIEMPRE en Adesivo (-l: kevadel, suvel, sügisel, talvel).'
      }
    ],
    dialogo: {
      contexto: 'Haciendo planes de vacaciones de verano en Estonia',
      lineas: [
        { hablante: 'Liis', et: 'Kas sul on sel suvel juba puhkuseplaanid tehtud?', es: '¿Tienes ya hechos planes de vacaciones este verano?' },
        { hablante: 'Toomas', et: 'Jah, juulis olen ma kaks nädalat puhkusel ja me oleme perega Saaremaal.', es: 'Sí, en julio estoy dos semanas de vacaciones y estaremos con la familia en Saaremaa.' },
        { hablante: 'Liis', et: 'Kui tore! Minu vanematel on seal mere ääres väike suvila.', es: '¡Qué bien! Mis padres tienen allí junto al mar una pequeña casa de verano.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo se dice en estonio "Mi amigo tiene un perro grande" (minu sõber → genitivo: minu sõbra)?',
        opciones: ['Minu sõbral on suur koer.', 'Minu sõber on suur koer.', 'Minu sõbras on suur koer.'],
        correcta: 0,
        explicacion: 'Para expresar que alguien tiene algo, el poseedor se declina en Adesivo (-l): "Minu sõbral on...".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Qué caso se utiliza en estonio para las cuatro estaciones del año ("en verano", "en invierno")?',
        opciones: ['Inesivo -s (suves, talves)', 'Adesivo -l (suvel, talvel)', 'Elativo -st (suvest, talvest)'],
        correcta: 1,
        explicacion: 'Las cuatro estaciones van siempre en Adesivo (-l): kevadel, suvel, sügisel, talvel.'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cómo traduces "La próxima semana estoy en una conferencia" (järgmine nädal / konverents)?',
        opciones: [
          'Järgmisel nädalal olen ma konverentsil.',
          'Järgmises nädalas olen ma konverentsis.',
          'Järgmisele nädalale olen ma konverentsile.'
        ],
        correcta: 0,
        explicacion: 'Tanto las expresiones con "nädal / aasta / päev" como la asistencia a eventos ("konverentsil") rigen Adesivo (-l).'
      }
    ]
  },

  'alaltutlev': {
    anatomia: {
      formula: 'Raíz de Genitivo Singular + -LT (Sg)  |  Raíz de Genitivo Plural + -LT (Pl)',
      explicacion: 'El Ablativo (Alaltütlev) es el opuesto exacto del Alativo (-le): indica movimiento de alejamiento desde una superficie, regreso de un evento o isla ("Kust?"), o el origen personal de quien recibimos o preguntamos algo ("Kellelt?").',
      desglose: [
        { base: 'laud (mesa)', raiz_gen: 'laua', sufijo: '+ -lt', resultado: 'laualt (de encima de la mesa)' },
        { base: 'töö (trabajo)', raiz_gen: 'töö', sufijo: '+ -lt', resultado: 'töölt (del trabajo)' },
        { base: 'klient (cliente)', raiz_gen: 'kliendi (t → d)', sufijo: '+ -lt', resultado: 'kliendilt (de parte del cliente)' },
        { base: 'Saaremaa (isla)', raiz_gen: 'Saaremaa', sufijo: '+ -lt', resultado: 'Saaremaalt (desde Saaremaa)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Recibir, pedir o preguntar algo a una persona (Kellelt?)',
        explicacion: 'Con verbos como saama (recibir de), küsima (preguntar a), paluma (pedir a), laenama (pedir prestado a) y kuulma (oír de), la persona fuente va siempre en Ablativo (-lt).',
        ejemplo_et: 'Ma küsisin nõu oma juhilt ja sain vastuse kliendilt.',
        ejemplo_es: 'Pedí consejo a mi jefe y recibí respuesta del cliente.'
      },
      {
        titulo: '2. Regresar de eventos, del trabajo, de la calle o de islas (Kust?)',
        explicacion: 'Si un lugar usa "-l" para estar en él (tööl, peol, koosolekul, tänaval, Saaremaal), obligatoriamente usa "-lt" para salir o regresar de él.',
        ejemplo_et: 'Ma tulin just pikalt koosolekult ja jõudsin töölt koju.',
        ejemplo_es: 'Acabo de salir de una larga reunión y llegué a casa del trabajo.'
      },
      {
        titulo: '3. Retirar algo de una superficie o expresar un punto de vista / profesión',
        explicacion: 'Para quitar objetos de una mesa/suelo (võta laualt) o indicar característica por ámbito (elukutselt insener = ingeniero de profesión).',
        ejemplo_et: 'Ta on rahvuselt eestlane ja elukutselt tarkvaraarendaja.',
        ejemplo_es: 'Es estonio de nacionalidad y desarrollador de software de profesión.'
      }
    ],
    regimen_clave: [
      { termino: 'küsima (kellelt?)', significado: 'preguntar a alguien (¡en estonio se pregunta "de" alguien!)', ejemplo: 'Küsi õpetajalt! (¡Pregúntale al profesor!)' },
      { termino: 'saama / kuulma (kellelt?)', significado: 'recibir de / oír de parte de alguien', ejemplo: 'Sain sõbralt sõnumi.' },
      { termino: 'töölt / peolt / koosolekult tulema', significado: 'volver del trabajo / de la fiesta / de la reunión', ejemplo: 'Tulen töölt kell viis.' },
      { termino: 'elukutselt / rahvuselt', significado: 'de profesión / de nacionalidad', ejemplo: 'Ta on elukutselt arst.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma küsisin õpetajale.',
        correcto: 'Ma küsisin õpetajalt.',
        explicacion: 'En español decimos "preguntar A alguien", pero en estonio la información se extrae "DE alguien", por lo que "küsima" exige siempre Ablativo (-lt).'
      },
      {
        incorrecto: 'Ma tulen tööst.',
        correcto: 'Ma tulen töölt.',
        explicacion: '"Tulen töölt" (-lt) significa regresar físicamente del lugar de trabajo; "räägin tööst" (-st) significa hablar sobre el tema del trabajo.'
      }
    ],
    dialogo: {
      contexto: 'Resolviendo una duda técnica en la oficina',
      lineas: [
        { hablante: 'Mikk', et: 'Kellelt sa said uue andmebaasi ligipääsu?', es: '¿De quién recibiste el acceso a la nueva base de datos?' },
        { hablante: 'Hanna', et: 'Ma küsisin seda otse meie süsteemiadministraatorilt.', es: 'Se lo pedí directamente a nuestro administrador de sistemas.' },
        { hablante: 'Mikk', et: 'Selge! Kui ta tuleb lõunapausilt tagasi, küsin temalt ka.', es: '¡Claro! Cuando él regrese de la pausa del almuerzo, le preguntaré a él también.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Quieres decir "Pregúntale a tu amigo" (sõber → genitivo: sõbra). ¿Qué caso exige el verbo "küsima"?',
        opciones: ['Küsi oma sõbrale!', 'Küsi oma sõbralt!', 'Küsi oma sõbrast!'],
        correcta: 1,
        explicacion: 'El verbo "küsima" (preguntar) exige siempre el caso Ablativo (-lt) para la persona a quien se pregunta: "sõbralt".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo dices correctamente "Mis padres regresan hoy de la isla de Hiiumaa"?',
        opciones: [
          'Minu vanemad tulevad täna Hiiumaast.',
          'Minu vanemad tulevad täna Hiiumaalt.',
          'Minu vanemad tulevad täna Hiiumaal.'
        ],
        correcta: 1,
        explicacion: 'Las islas estonias rigen la serie exterior (-le / -l / -lt), por lo que venir de Hiiumaa es "Hiiumaalt".'
      },
      {
        nivel: 'B1',
        pregunta: 'En la frase "Ta on elukutselt arhitekt", ¿qué función cumple el sufijo "-lt" en "elukutselt"?',
        opciones: [
          'Indica el ámbito o punto de referencia ("de profesión")',
          'Indica movimiento desde un edificio',
          'Indica negación'
        ],
        correcta: 0,
        explicacion: 'Palabras como "elukutselt" (de profesión), "rahvuselt" (de nacionalidad) o "loomult" (de carácter) usan el Ablativo (-lt) para delimitar el aspecto.'
      }
    ]
  },

  'saav': {
    anatomia: {
      formula: 'Raíz de Genitivo Singular + -KS (Sg)  |  Raíz de Genitivo Plural + -KS (Pl)',
      explicacion: 'El Translativo (Saav) expresa transformación ("convertirse en qué"), propósito o duración prevista ("para cuánto tiempo"), y el plazo límite para el cual algo debe estar listo ("para cuándo").',
      desglose: [
        { base: 'insener (ingeniero)', raiz_gen: 'inseneri', sufijo: '+ -ks', resultado: 'inseneriks (convertirse en ingeniero)' },
        { base: 'esmaspäev (lunes)', raiz_gen: 'esmaspäeva', sufijo: '+ -ks', resultado: 'esmaspäevaks (para el lunes)' },
        { base: 'nädal (semana)', raiz_gen: 'nädala', sufijo: '+ -ks', resultado: 'nädalaks (por/para una semana)' },
        { base: 'hea näide (buen ejemplo)', raiz_gen: 'hea näite', sufijo: '+ -ks', resultado: 'heaks näiteks (como buen ejemplo)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Transformación, cambio de estado o meta profesional (Kelleks? Milleks?)',
        explicacion: 'Con los verbos saama (llegar a ser / convertirse en), jääma (quedarse en un estado: jääda haigeks = enfermarse), muutuma (transformarse en) y õppima (estudiar para ser).',
        ejemplo_et: 'Ta õpib arstiks ja ilm muutus õhtul väga külmaks.',
        ejemplo_es: 'Él/ella estudia para médico y el clima se volvió muy frío por la noche.'
      },
      {
        titulo: '2. Plazo temporal o fecha de entrega ("para el viernes / para las cinco": Mis ajaks?)',
        explicacion: 'Fundamental en el trabajo para indicar para qué día u hora tiene que estar lista una tarea.',
        ejemplo_et: 'See raport peab olema valmis homseks või hiljemalt reedeks.',
        ejemplo_es: 'Este informe debe estar listo para mañana o a más tardar para el viernes.'
      },
      {
        titulo: '3. Duración planeada de una estancia ("por dos días / por una semana": Kui kauaks?)',
        explicacion: 'Cuando vas a un lugar con la intención de quedarte un periodo determinado.',
        ejemplo_et: 'Me sõidame kolmeks päevaks Pärnusse puhkama.',
        ejemplo_es: 'Viajamos por tres días a Pärnu a descansar.'
      },
      {
        titulo: '4. Conectores discursivos y fórmulas de cortesía',
        explicacion: 'Expresiones esenciales como: näiteks (por ejemplo), kahjuks (lamentablemente), õnneks (afortunadamente), esiteks (en primer lugar), terviseks! (¡salud!).',
        ejemplo_et: 'Õnneks jõudsime õigeks ajaks, aga kahjuks sadas vihma.',
        ejemplo_es: 'Afortunadamente llegamos a tiempo, pero lamentablemente llovió.'
      }
    ],
    regimen_clave: [
      { termino: 'saama / muutuma / jääma + -ks', significado: 'convertirse en / volverse / quedarse (estado)', ejemplo: 'jäi haigeks (se puso enfermo)' },
      { termino: 'reedeks / homseks / kella viieks', significado: 'para el viernes / para mañana / para las 5 (deadline)', ejemplo: 'valmis homseks' },
      { termino: 'näiteks / õnneks / kahjuks', significado: 'por ejemplo / por suerte / por desgracia', ejemplo: 'Õnneks kõik töötab!' },
      { termino: 'kaheks päevaks / üheks tunniks', significado: 'por dos días / por una hora (duración prevista)', ejemplo: 'tulin nädalaks' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Raport peab olema valmis reedel (para expresar plazo límite).',
        correcto: 'Raport peab olema valmis reedeks.',
        explicacion: '"Reedel" (-l) significa que algo ocurre el viernes; "reedeks" (-ks) significa "para el viernes" (deadline o fecha límite).'
      },
      {
        incorrecto: 'Ta jäi haige.',
        correcto: 'Ta jäi haigeks.',
        explicacion: 'Cambiar a un nuevo estado físico o emocional con "jääma" o "minema" exige Translativo (-ks): "jäi haigeks" (enfermó), "läks kurvaks" (se entristeció).'
      }
    ],
    dialogo: {
      contexto: 'Planificando un sprint de desarrollo de software',
      lineas: [
        { hablante: 'Tiimijuht', et: 'Mis ajaks me saame uue maksemooduli valmis?', es: '¿Para cuándo podremos tener listo el nuevo módulo de pagos?' },
        { hablante: 'Arendaja', et: 'Ma arvan, et saame kõik testid valmis neljapäevaks.', es: 'Creo que tendremos todas las pruebas listas para el jueves.' },
        { hablante: 'Tiimijuht', et: 'Suurepärane! Õnneks on meil veel piisavalt aega.', es: '¡Excelente! Afortunadamente todavía tenemos tiempo suficiente.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Qué palabra en caso Translativo (-ks) se usa en estonio para decir "afortunadamente / por suerte"?',
        opciones: ['kahjuks', 'õnneks', 'näiteks'],
        correcta: 1,
        explicacion: 'De "õnn" (suerte/felicidad → gen: õnne) se forma "õnneks" (afortunadamente). "Kahjuks" significa lamentablemente y "näiteks" por ejemplo.'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres decir "El proyecto debe estar listo para el lunes" (esmaspäev → gen: esmaspäeva). ¿Qué forma usas?',
        opciones: ['esmaspäeval', 'esmaspäevaks', 'esmaspäevani'],
        correcta: 1,
        explicacion: 'Para indicar un plazo límite ("para cuándo"), el estonio usa siempre el Translativo (-ks): "esmaspäevaks".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cómo traduces "Ella estudia para convertirse en arquitecta" (arhitekt → gen: arhitekti)?',
        opciones: ['Ta õpib arhitektina.', 'Ta õpib arhitektiks.', 'Ta õpib arhitektile.'],
        correcta: 1,
        explicacion: 'Estudiar para alcanzar una futura profesión o convertirse en algo exige el Translativo (-ks): "õpib arhitektiks" (mientras que "töötab arhitektina" es trabajar ya como arquitecta).'
      }
    ]
  },

  'rajav': {
    anatomia: {
      formula: 'Raíz de Genitivo Singular + -NI (Sg)  |  Raíz de Genitivo Plural + -NI (Pl)',
      explicacion: 'El Terminativo (Rajav) marca el punto final exacto en el espacio o en el tiempo ("hasta dónde" o "hasta qué hora/día"). En los adjetivos que acompañan al sustantivo, el adjetivo queda en Genitivo y solo el sustantivo final lleva "-ni".',
      desglose: [
        { base: 'hommik (mañana)', raiz_gen: 'hommiku', sufijo: '+ -ni', resultado: 'hommikuni (hasta la mañana)' },
        { base: 'kell viis (las cinco)', raiz_gen: 'kella viie', sufijo: '+ -ni', resultado: 'kella viieni (hasta las cinco)' },
        { base: 'piir (frontera)', raiz_gen: 'piiri', sufijo: '+ -ni', resultado: 'piirini (hasta la frontera)' },
        { base: 'järgmine reede (próximo viernes)', raiz_gen: 'järgmise reede (adj. en gen.)', sufijo: '+ -ni', resultado: 'järgmise reedeni (hasta el próximo viernes)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Límite Temporal ("hasta las 5", "hasta mañana": Mis ajani?)',
        explicacion: 'Muy frecuente con la fórmula "kella [X]-st kuni kella [Y]-ni" (desde la hora X hasta la hora Y) y en despedidas como "Hommikuni!" o "Kohtumiseni!" (¡Hasta la vista!).',
        ejemplo_et: 'Kontor on avatud kella üheksast kuni kella kuueni.',
        ejemplo_es: 'La oficina está abierta desde las nueve hasta las seis.'
      },
      {
        titulo: '2. Límite Espacial o Punto de Llegada ("hasta la estación / hasta el mar": Kuhumaani?)',
        explicacion: 'Indica hasta qué punto físico llega un recorrido o camino.',
        ejemplo_et: 'See buss sõidab otse sadamani ja lennujaamani.',
        ejemplo_es: 'Este autobús va directo hasta el puerto y hasta el aeropuerto.'
      },
      {
        titulo: '3. Regla Especial de Concordancia en los 4 Últimos Casos (-ni, -na, -ta, -ga)',
        explicacion: 'En los casos 11 al 14, el adjetivo o demostrativo que precede al sustantivo NO toma el sufijo (-ni), sino que permanece en GENITIVO.',
        ejemplo_et: 'Me jalutasime selle suure majani (¡NUNCA "selleni suureni majani"!).',
        ejemplo_es: 'Caminamos hasta esa casa grande.'
      }
    ],
    regimen_clave: [
      { termino: 'kella ...-st (kuni) kella ...-ni', significado: 'desde las ... hasta las ...', ejemplo: 'üheksast viieni (de 9 a 5)' },
      { termino: 'Kohtumiseni! / Nägemiseni! / Hommikuni!', significado: '¡Hasta el encuentro! / ¡Hasta la vista! / ¡Hasta mañana!', ejemplo: 'Head aega, kohtumiseni!' },
      { termino: 'algusest lõpuni', significado: 'de principio a fin', ejemplo: 'Lugesin koodi algusest lõpuni.' },
      { termino: '[Adjetivo en Genitivo] + [Sustantivo + -ni]', significado: 'regla de semiconcordancia', ejemplo: 'uue sillani (hasta el puente nuevo)' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Me ootame järgmiseni nädalani.',
        correcto: 'Me ootame järgmise nädalani.',
        explicacion: 'En los últimos 4 casos (-ni, -na, -ta, -ga), el adjetivo queda siempre en Genitivo ("järgmise") y solo el sustantivo lleva el sufijo ("nädalani").'
      },
      {
        incorrecto: 'Ma töötan kuni kell viis.',
        correcto: 'Ma töötan (kuni) kella viieni.',
        explicacion: 'Incluso si añades la palabra opcional "kuni", el sustantivo o la hora debe declinarse obligatoriamente con "-ni": "kella viieni".'
      }
    ],
    dialogo: {
      contexto: 'Preguntando horarios y ruta del tranvía en Tallin',
      lineas: [
        { hablante: 'Turist', et: 'Vabandage, kas see tramm sõidab Kadrioru pargini?', es: 'Disculpe, ¿este tranvía va hasta el parque de Kadriorg?' },
        { hablante: 'Kohalik', et: 'Jah, sõidke viimase peatuseni ja sealt on pargini ainult sada meetrit.', es: 'Sí, viaje hasta la última parada y desde allí hasta el parque hay solo cien metros.' },
        { hablante: 'Turist', et: 'Aga mis kellani muuseum täna lahti on?', es: '¿Y hasta qué hora está abierto el museo hoy?' },
        { hablante: 'Kohalik', et: 'Täna on see avatud kella seitsmeni õhtul.', es: 'Hoy está abierto hasta las siete de la tarde.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Por qué la despedida estonia "¡Hasta la vista / Hasta que nos encontremos!" se dice "Kohtumiseni!"?',
        opciones: [
          'Porque lleva el sufijo Terminativo "-ni" (hasta el encuentro)',
          'Porque es un verbo en pasado',
          'Porque lleva el sufijo Inesivo "-s"'
        ],
        correcta: 0,
        explicacion: 'De "kohtumine" (encuentro → genitivo: kohtumise) + "-ni" (hasta) nace "Kohtumiseni!" (¡Hasta nuestro próximo encuentro!).'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo dices "Trabajo desde la mañana hasta la tarde" (hommik → hommiku; õhtu → õhtu)?',
        opciones: ['Ma töötan hommikul õhtul.', 'Ma töötan hommikust õhtuni.', 'Ma töötan hommikuni õhtust.'],
        correcta: 1,
        explicacion: 'El punto de inicio se marca con Elativo (-st: "hommikust") y el límite final con Terminativo (-ni: "õhtuni").'
      },
      {
        nivel: 'B1',
        pregunta: 'Aplicando la regla de concordancia de los últimos 4 casos, ¿cómo se dice "hasta el final de este año" (see aasta lõpp)?',
        opciones: ['selle aasta lõpuni', 'selleni aastani lõpuni', 'see aasta lõpuni'],
        correcta: 0,
        explicacion: 'Los modificadores previos van en Genitivo ("selle aasta") y solo el núcleo final recibe el sufijo "-ni" ("lõpuni").'
      }
    ]
  },

  'olev': {
    anatomia: {
      formula: 'Raíz de Genitivo Singular + -NA (Sg)  |  Raíz de Genitivo Plural + -NA (Pl)',
      explicacion: 'El Esivo (Olev) indica el rol, profesión actual, función o estado en el que se encuentra alguien o algo ("como qué", "en calidad de qué"). Al igual que en el caso -ni, el adjetivo previo va en Genitivo.',
      desglose: [
        { base: 'õpetaja (profesor)', raiz_gen: 'õpetaja', sufijo: '+ -na', resultado: 'õpetajana (como profesor)' },
        { base: 'laps (niño)', raiz_gen: 'lapse', sufijo: '+ -na', resultado: 'lapsena (de niño / cuando era niño)' },
        { base: 'soe (caliente)', raiz_gen: 'sooja', sufijo: '+ -na', resultado: 'soojana (en estado caliente)' },
        { base: 'hea spetsialist', raiz_gen: 'hea spetsialisti', sufijo: '+ -na', resultado: 'hea spetsialistina (como buen especialista)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Ejercer una profesión, cargo o función actual (Kellena?)',
        explicacion: 'Mientras que estudiar PARA convertirse en algo usa Translativo (-ks), trabajar YA EN CALIDAD DE algo usa siempre Esivo (-na) con el verbo töötama.',
        ejemplo_et: 'Ma töötan selles ettevõttes vanemarendajana ja tiimijuhina.',
        ejemplo_es: 'Trabajo en esta empresa como desarrollador sénior y líder de equipo.'
      },
      {
        titulo: '2. Etapa de la vida o estado físico/emocional temporal',
        explicacion: 'Para expresar "de niño" (lapsena), "de joven" (noorena), "cansado" (väsinuna) o el estado en que se sirve algo (serveeri soojana = sírvelo caliente).',
        ejemplo_et: 'Lapsena elasin ma maal ja täiskasvanuna kolisin Tallinna.',
        ejemplo_es: 'De niño vivía en el campo y de adulto me mudé a Tallin.'
      },
      {
        titulo: '3. Contraste vital: Esivo (-na) vs "nagu" (comparación figurada)',
        explicacion: 'Usa "-na" cuando realmente eres eso (töötan arstina = soy médico y trabajo como tal). Usa "nagu" cuando es solo una metáfora o comparación (ta räägib nagu arst = habla como si fuera un médico, pero no lo es).',
        ejemplo_et: 'Arstina soovitan ma puhata. (Es médico real) vs Ta käitub nagu arst. (Se comporta como uno).',
        ejemplo_es: 'Como médico recomiendo descansar vs Se comporta como un médico.'
      }
    ],
    regimen_clave: [
      { termino: 'töötama + -na (kellena?)', significado: 'trabajar como [profesión]', ejemplo: 'töötan disainerina' },
      { termino: 'lapsena / noorena / esimesena', significado: 'de niño / de joven / como el primero', ejemplo: 'tuli esimesena kohale' },
      { termino: 'tundma end + -na', significado: 'sentirse en un estado', ejemplo: 'tunnen end õnnelikuna' },
      { termino: '-na (rol real) vs nagu (símil)', significado: 'en calidad real de vs parecido a', ejemplo: 'juhina (siendo jefe)' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma töötan nagu programmeerija.',
        correcto: 'Ma töötan programmeerijana.',
        explicacion: 'Si realmente eres programador, nunca uses "nagu". Usa el caso Esivo (-na): "programmeerijana".'
      },
      {
        incorrecto: 'Ta töötab uue juhiks.',
        correcto: 'Ta töötab uue juhina (o Ta sai uueks juhiks).',
        explicacion: '"Töötama" (estado actual) exige "-na" ("uue juhina"), mientras que "saama" (convertirse en) exige "-ks" ("sai uueks juhiks").'
      }
    ],
    dialogo: {
      contexto: 'Entrevista laboral en una startup de Tallin',
      lineas: [
        { hablante: 'Intervjueerija', et: 'Kellena te töötasite oma eelmises ettevõttes?', es: '¿Como qué (en qué puesto) trabajaba usted en su empresa anterior?' },
        { hablante: 'Kandidaat', et: 'Alguses töötasin ma seal testijana, aga hiljem sain projektijuhiks.', es: 'Al principio trabajé allí como tester, pero más tarde me convertí en director de proyectos.' },
        { hablante: 'Intervjueerija', et: 'Kogenud spetsialistina sobite te meie meeskonda suurepäraselt.', es: 'Como especialista experimentado, encaja usted perfectamente en nuestro equipo.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Quieres presentarte diciendo "Trabajo como profesor" (õpetaja). ¿Cuál es la forma estonia correcta?',
        opciones: ['Ma töötan õpetajana.', 'Ma töötan nagu õpetaja.', 'Ma töötan õpetajaks.'],
        correcta: 0,
        explicacion: 'Para indicar la profesión u oficio que ejerces actualmente con "töötama", se usa siempre el caso Esivo (-na): "õpetajana".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cuál es la diferencia entre "Ta õpib arstiks" y "Ta töötab arstina"?',
        opciones: [
          'La primera significa que estudia para convertirse en médico (-ks) y la segunda que ya trabaja en calidad de médico (-na)',
          'Ambas significan exactamente lo mismo',
          'La primera está en plural y la segunda en singular'
        ],
        correcta: 0,
        explicacion: 'El Translativo (-ks) indica cambio hacia un estado futuro, mientras que el Esivo (-na) indica el estado o rol actual.'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cómo se dice "Como buen amigo, te ayudo" (hea sõber → genitivo: hea sõbra)?',
        opciones: ['Heana sõbrana ma aitan sind.', 'Hea sõbrana ma aitan sind.', 'Heaks sõbraks ma aitan sind.'],
        correcta: 1,
        explicacion: 'En el caso Esivo (-na), el adjetivo previo permanece en Genitivo ("hea") y solo el sustantivo toma "-na" ("sõbrana").'
      }
    ]
  },

  'ilmautlev': {
    anatomia: {
      formula: '(ilma) + Raíz de Genitivo Singular/Plural + -TA  |  Verbos: Raíz -ma + -MATA',
      explicacion: 'El Abesivo (Ilmaütlev) expresa carencia o ausencia ("sin qué" o "sin quién"). Puede ir precedido opcionalmente por la preposición "ilma" para dar énfasis, pero el sufijo "-ta" en el sustantivo es SIEMPRE obligatorio. El adjetivo previo queda en Genitivo.',
      desglose: [
        { base: 'suhkur (azúcar)', raiz_gen: 'suhkru', sufijo: '+ -ta', resultado: '(ilma) suhkruta (sin azúcar)' },
        { base: 'pilet (billete)', raiz_gen: 'pileti', sufijo: '+ -ta', resultado: '(ilma) piletita (sin billete)' },
        { base: 'sina (tú)', raiz_gen: 'sinu', sufijo: '+ -ta', resultado: 'ilma sinuta (sin ti)' },
        { base: 'soe jope (chaqueta cálida)', raiz_gen: 'sooja jope (adj. en gen.)', sufijo: '+ -ta', resultado: 'sooja jopeta (sin chaqueta cálida)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Ausencia de objetos, ingredientes o herramientas (Milleta?)',
        explicacion: 'Imprescindible en restaurantes, transporte y tecnología para pedir o describir algo "sin..." (suhkruta, piimata, paroolita, internetita).',
        ejemplo_et: 'Ma joon kohvi ilma suhkruta ja teed ilma piimata.',
        ejemplo_es: 'Bebo el café sin azúcar y el té sin leche.'
      },
      {
        titulo: '2. Ausencia de personas o compañía (Kelleta?)',
        explicacion: 'Con pronombres personales o nombres suele acompañarse de "ilma": ilma minuta (sin mí), ilma sinuta (sin ti), ilma temata (sin él/ella).',
        ejemplo_et: 'Ärge alustage koosolekut ilma minuta!',
        ejemplo_es: '¡No empiecen la reunión sin mí!'
      },
      {
        titulo: '3. El Abesivo Verbal en "-mata" ("sin hacer" / acción pendiente)',
        explicacion: 'Al cambiar "-ma" por "-mata" en un verbo (tegemata, söömata, maksmata), significa "sin hacer / aún no hecho".',
        ejemplo_et: 'Ta läks hommikul söömata tööle ja arve on veel maksmata.',
        ejemplo_es: 'Fue al trabajo por la mañana sin comer y la factura aún está sin pagar.'
      }
    ],
    regimen_clave: [
      { termino: '(ilma) ...-ta', significado: 'sin [sustantivo]', ejemplo: 'ilma rahata (sin dinero)' },
      { termino: 'suhkruta / piimata / gaasita', significado: 'sin azúcar / sin leche / sin gas (agua)', ejemplo: 'vesi gaasita' },
      { termino: 'ilma minuta / sinuta / meita', significado: 'sin mí / sin ti / sin nosotros', ejemplo: 'ilma sinu abita' },
      { termino: 'tegemata / maksmata / lugemata (-mata)', significado: 'sin hacer / sin pagar / sin leer', ejemplo: 'töö on tegemata' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Kohv ilma suhkur.',
        correcto: 'Kohv (ilma) suhkruta.',
        explicacion: 'En estonio la palabra "ilma" NO reemplaza al sufijo "-ta". Puedes omitir "ilma" ("kohv suhkruta"), pero jamás puedes omitir "-ta".'
      },
      {
        incorrecto: 'Ilma uue paroolita (si escribes "uueta paroolita").',
        correcto: 'Ilma uue paroolita.',
        explicacion: 'Como es uno de los 4 últimos casos, el adjetivo previo va en Genitivo ("uue") y solo el sustantivo lleva "-ta" ("paroolita").'
      }
    ],
    dialogo: {
      contexto: 'Pidiendo bebidas en un restaurante de Pärnu',
      lineas: [
        { hablante: 'Kelner', et: 'Kas ma toon teile vee gaasiga või gaasita?', es: '¿Les traigo el agua con gas o sin gas?' },
        { hablante: 'Külaline', et: 'Mulle palun klaas vett ilma gaasita ja üks espresso ilma suhkruta.', es: 'Para mí por favor un vaso de agua sin gas y un espresso sin azúcar.' },
        { hablante: 'Kelner', et: 'Kohe toon! Kas soovite ka magustoitu?', es: '¡Enseguida lo traigo! ¿Desean también postre?' },
        { hablante: 'Külaline', et: 'Täna läheme koju magustoiduta, suur aitäh!', es: 'Hoy nos vamos a casa sin postre, ¡muchas gracias!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'En un restaurante estonio quieres pedir "agua sin gas" (gaas → genitivo: gaasi). ¿Cómo lo pides?',
        opciones: ['Vesi ilma gaas.', 'Vesi gaasita (o ilma gaasita).', 'Vesi gaasiga.'],
        correcta: 1,
        explicacion: '"Gaasita" lleva el sufijo Abesivo "-ta" (sin gas), mientras que "gaasiga" lleva el Comitativo "-ga" (con gas).'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo se dice correctamente "sin pasaporte válido" (kehtiv pass → genitivo: kehtiva passi)?',
        opciones: ['ilma kehtivata passita', 'ilma kehtiva passita', 'ilma kehtiv pass'],
        correcta: 1,
        explicacion: 'El adjetivo va en Genitivo ("kehtiva") y el sustantivo toma la desinencia "-ta" ("passita").'
      },
      {
        nivel: 'B1',
        pregunta: '¿Qué significa la forma verbal en Abesivo "-mata" en la oración "See ülesanne on veel tegemata"?',
        opciones: [
          'Que la tarea todavía está sin hacer (no ha sido realizada)',
          'Que la tarea ya se terminó ayer',
          'Que la tarea se está haciendo ahora mismo'
        ],
        correcta: 0,
        explicacion: 'El sufijo "-mata" sobre la raíz de infinitivo -ma indica una acción que no se ha realizado ("sin hacer").'
      }
    ]
  },

  'kaasaütlev': {
    anatomia: {
      formula: '(koos) + Raíz de Genitivo Singular/Plural + -GA',
      explicacion: 'El Comitativo (Kaasaütlev) es el caso número 14 y el opuesto exacto del Abesivo (-ta): expresa compañía ("con quién"), ingrediente ("con qué"), medio de transporte ("en autobús/tren/avión") o herramienta con la que se realiza una acción.',
      desglose: [
        { base: 'sõber (amigo)', raiz_gen: 'sõbra', sufijo: '+ -ga', resultado: 'sõbraga (con el amigo)' },
        { base: 'buss (autobús)', raiz_gen: 'bussi', sufijo: '+ -ga', resultado: 'bussiga (en autobús)' },
        { base: 'laps (niño → Pl: laste)', raiz_gen: 'laste (Gen. Pl)', sufijo: '+ -ga', resultado: 'lastega (con los niños)' },
        { base: 'hea kolleeg (buen colega)', raiz_gen: 'hea kolleegi (adj. en gen.)', sufijo: '+ -ga', resultado: 'hea kolleegiga (con un buen colega)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Compañía y Asociación ("con alguien": Kellega?)',
        explicacion: 'Para indicar con quién haces algo, hablas, te casas o te reúnes. Opcionalmente puede reforzarse con "koos" (junto con).',
        ejemplo_et: 'Ma lähen (koos) oma perega kinno ja räägin juhiga.',
        ejemplo_es: 'Voy (junto) con mi familia al cine y hablo con el jefe.'
      },
      {
        titulo: '2. Medios de Transporte ("en coche / en tren / en avión": Millega?)',
        explicacion: '¡Muy importante para hispanohablantes! En estonio NO se viaja "en" transporte (-s), sino "CON" el medio de transporte en Comitativo (-ga): autoga, bussiga, rongiga, lennukiga, trammiga, rattaga.',
        ejemplo_et: 'Ma sõidan tööle trammiga või jalgrattaga, mitte autoga.',
        ejemplo_es: 'Viajo al trabajo en tranvía o en bicicleta, no en coche.'
      },
      {
        titulo: '3. Instrumento, herramienta o acompañamiento gastronómico (Millega?)',
        explicacion: 'Indica con qué herramienta trabajas o con qué ingrediente se sirve una comida (kohv piimaga = café con leche).',
        ejemplo_et: 'Palun üks must kohv piimaga ja pannkoogid moosiga.',
        ejemplo_es: 'Por favor un café negro con leche y crepes con mermelada.'
      },
      {
        titulo: '4. Verbos y expresiones de acuerdo, satisfacción y hábito',
        explicacion: 'Expresiones clave como: rahul olema (estar satisfecho con), nõus olema (estar de acuerdo con), harjuma (acostumbrarse a), tegelema (dedicarse a / ocuparse de).',
        ejemplo_et: 'Ma olen tulemusega väga rahul ja harjusin külma ilmaga.',
        ejemplo_es: 'Estoy muy satisfecho con el resultado y me acostumbré al clima frío.'
      }
    ],
    regimen_clave: [
      { termino: 'bussiga / rongiga / lennukiga / autoga', significado: 'en autobús / en tren / en avión / en coche (-ga)', ejemplo: 'Sõidan rongiga Tartusse.' },
      { termino: 'rahul olema / nõus olema (millega?)', significado: 'estar satisfecho con / estar de acuerdo con', ejemplo: 'Olen sinuga nõus!' },
      { termino: 'tegelema / harjuma (millega?)', significado: 'ocuparse de / acostumbrarse a (+ -ga)', ejemplo: 'Tegelen spordiga.' },
      { termino: 'tutvuma / kohtuma (kellega?)', significado: 'conocer por primera vez a / reunirse con', ejemplo: 'Kohtun kliendiga.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma sõidan tööle bussis.',
        correcto: 'Ma sõidan tööle bussiga.',
        explicacion: '"Bussis" (-s) significa estar físicamente dentro de un autobús parado; para decir "viajar/ir en autobús" como medio de transporte se usa siempre Comitativo (-ga): "bussiga".'
      },
      {
        incorrecto: 'Ma räägin minu uue sõbraga (si declinas "uuega sõbraga").',
        correcto: 'Ma räägin oma uue sõbraga.',
        explicacion: 'En el caso 14 (-ga), el adjetivo previo queda siempre en Genitivo ("uue") y solo el sustantivo lleva "-ga" ("sõbraga").'
      }
    ],
    dialogo: {
      contexto: 'Viajando de Tallin a Tartu para una reunión',
      lineas: [
        { hablante: 'Silver', et: 'Millega sa homme Tartusse konverentsile sõidad? Kas autoga?', es: '¿En qué viajas mañana a la conferencia a Tartu? ¿En coche?' },
        { hablante: 'Anu', et: 'Ei, ma sõidan rongiga koos oma uue kolleegiga.', es: 'No, viajo en tren junto con mi nuevo colega.' },
        { hablante: 'Silver', et: 'Ma olen sinuga täiesti nõus, rongiga on palju mugavam ja kiirem!', es: 'Estoy totalmente de acuerdo contigo, ¡en tren es mucho más cómodo y rápido!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo se dice en estonio "Voy al centro de la ciudad en tranvía" (tramm → genitivo: trammi)?',
        opciones: ['Ma sõidan kesklinna trammis.', 'Ma sõidan kesklinna trammiga.', 'Ma sõidan kesklinna trammile.'],
        correcta: 1,
        explicacion: 'Todos los medios de transporte con verbos de desplazamiento ("sõitma", "minema") van en caso Comitativo (-ga): "trammiga".'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres decir "con mi buen amigo" (hea sõber → genitivo: hea sõbra). ¿Cuál es la concordancia correcta en el caso 14?',
        opciones: ['heaga sõbraga', 'hea sõbraga', 'hea sõberga'],
        correcta: 1,
        explicacion: 'En los últimos 4 casos (-ni, -na, -ta, -ga), el adjetivo queda en Genitivo ("hea") y solo el sustantivo toma "-ga" ("sõbraga").'
      },
      {
        nivel: 'B1',
        pregunta: 'El verbo "tegelema" (dedicarse a / ocuparse de) y "harjuma" (acostumbrarse a) tienen un régimen fijo en estonio. ¿Qué caso exigen?',
        opciones: [
          'Comitativo (-ga): "Ma tegelen selle projektiga / harjun kliimaga"',
          'Elativo (-st)',
          'Inesivo (-s)'
        ],
        correcta: 0,
        explicacion: 'Tanto "tegelema", "harjuma", "tutvuma", "kohtuma" como "rahul/nõus olema" rigen obligatoriamente el caso Comitativo (-ga).'
      }
    ]
  },

  'luhike-sisseytlev': {
    anatomia: {
      formula: 'Geminación (maja → majja) | Vocal Q3 (kool → kooli) | Gradación Fuerte (tuba → tuppa) | Histórica (kodu → koju)',
      explicacion: 'El Illativo Corto (Lühike sisseütlev / Aditiiv) es la forma viva y natural que usan los nativos estonios para indicar entrada ("Kuhu?") en las ~150 palabras más cotidianas del idioma, reemplazando al sufijo largo "-sse".',
      desglose: [
        { base: 'maja (casa)', raiz_gen: 'maja (Q2)', sufijo: 'geminación jj (Q3)', resultado: 'majja (a la casa)' },
        { base: 'linn / kool / pood', raiz_gen: 'linna / kooli / poe', sufijo: 'grado fuerte Q3', resultado: 'linna / kooli / poodi' },
        { base: 'tuba / jõgi', raiz_gen: 'toa / jõe (débil)', sufijo: 'oclusiva doble pp / kk', resultado: 'tuppa / jõkke' },
        { base: 'kodu / vesi / tuli', raiz_gen: 'kodu / vee / tule', sufijo: 'raíz arcaica fija', resultado: 'koju / vette / tulle' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Destinos físicos cotidianos de alta frecuencia (Kuhu?)',
        explicacion: 'En lugares diarios (casa, escuela, tienda, ciudad, habitación, bosque, cama), el nativo casi nunca usa "-sse", sino la forma corta.',
        ejemplo_et: 'Ma lähen hommikul kooli, pärastlõunal poodi ja õhtul koju.',
        ejemplo_es: 'Por la mañana voy a la escuela, por la tarde a la tienda y por la noche a casa.'
      },
      {
        titulo: '2. Contraste Acústico Q2 (Genitivo) vs Q3 (Illativo Corto)',
        explicacion: 'En palabras como "kooli" o "linna", el Genitivo y el Illativo corto se escriben igual, pero el Illativo corto se pronuncia con duración sobrelarga (Q3) en la primera sílaba.',
        ejemplo_et: 'kooli direktor (Q2: director de la escuela) vs lähen kooli (Q3: voy a la escuela).',
        ejemplo_es: 'La duración Q3 marca auditivamente la dirección hacia el interior.'
      },
      {
        titulo: '3. Expresiones idiomáticas fijas donde "-sse" está prohibido',
        explicacion: 'Frases hechas como "jääb meelde" (queda en la memoria), "tuleb pähe" (viene a la cabeza) o "läheb korda" (sale bien) solo admiten la forma corta.',
        ejemplo_et: 'See uus sõna jäi mulle kohe meelde ja mul tuli hea mõte pähe!',
        ejemplo_es: '¡Esta nueva palabra se me quedó enseguida en la memoria y se me vino una buena idea a la cabeza!'
      }
    ],
    regimen_clave: [
      { termino: 'koju / majja / tuppa', significado: 'a casa / al edificio / a la habitación', ejemplo: 'Tule kohe tuppa!' },
      { termino: 'kooli / poodi / linna / metsa', significado: 'a la escuela / a la tienda / a la ciudad / al bosque', ejemplo: 'Sõidame linna.' },
      { termino: 'meelde jääma / pähe tulema', significado: 'quedarse en la memoria / venir a la cabeza', ejemplo: 'Jäta see meelde!' },
      { termino: 'vette / tulle / merre', significado: 'al agua / al fuego / al mar', ejemplo: 'Hüppas külma vette.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma lähen poesse (pensando en el genitivo "poe").',
        correcto: 'Ma lähen poodi.',
        explicacion: 'El Illativo corto se construye siempre en GRADO FUERTE ("pood" → "poodi", "tuba" → "tuppa"), nunca desde el grado débil del genitivo.'
      },
      {
        incorrecto: 'See ei jää mulle meelesse.',
        correcto: 'See ei jää mulle meelde.',
        explicacion: 'De "meel" (mente/memoria), la expresión fija para recordar es siempre el Illativo corto "meelde".'
      }
    ],
    dialogo: {
      contexto: 'Tarde de verano en una cabaña junto al mar báltico',
      lineas: [
        { hablante: 'Priit', et: 'Ilm on nii soe! Kas lähme kohe merre ujuma või jalutame enne metsa?', es: '¡El clima está tan cálido! ¿Vamos ya a nadar al mar o caminamos antes al bosque?' },
        { hablante: 'Kertu', et: 'Viime kõigepealt kotid tuppa ja hüppame siis kohe vette!', es: '¡Llevemos primero las bolsas a la habitación y saltemos luego enseguida al agua!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cuál es el Illativo corto de "pood" (tienda, genitivo débil: poe) en la frase "Voy a la tienda"?',
        opciones: ['poesse', 'poodi', 'poes'],
        correcta: 1,
        explicacion: 'El Illativo corto conserva la consonante fuerte del nominativo ("d") en tercer grado de duración (Q3): "poodi".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo se forma el Illativo corto de "tuba" (habitación) y "jõgi" (río)?',
        opciones: ['toasse y jõesse', 'tuppa y jõkke', 'tubas y jões'],
        correcta: 1,
        explicacion: 'En sustantivos bisílabos con gradación cualitativa, la consonante oclusiva se duplica en sorda fuerte: tuba → tuppa, jõgi → jõkke.'
      },
      {
        nivel: 'B1',
        pregunta: 'Completa la expresión idiomática estonia: "See reegel jäi mulle hästi _____." (Esta regla se me quedó bien en la memoria — meel)',
        opciones: ['meeles', 'meelde', 'meelest'],
        correcta: 1,
        explicacion: '"Jääb meelde" (Kuhu? → entra a la memoria), "on meeles" (Kus? → está en la memoria), "läks meelest" (Kust? → se olvidó / salió de la memoria).'
      }
    ]
  },

  'ruumi-susteem': {
    anatomia: {
      formula: '3 Vectores (Kuhu? / Kus? / Kust?)  ×  2 Dimensiones (Interior: -sse/-s/-st  vs  Exterior: -le/-l/-lt)',
      explicacion: 'La matriz espacial 3×2 del estonio codifica con precisión matemática tanto el movimiento como la geometría del lugar sin usar preposiciones.',
      desglose: [
        { base: 'Kuhu? (Hacia dónde — Entrada)', raiz_gen: 'Interior: -sse / corta', sufijo: 'Exterior: -le', resultado: 'majja (a la casa) vs lauale (a la mesa)' },
        { base: 'Kus? (En dónde — Estático)', raiz_gen: 'Interior: -s', sufijo: 'Exterior: -l', resultado: 'majas (en la casa) vs laual (en la mesa)' },
        { base: 'Kust? (De dónde — Salida)', raiz_gen: 'Interior: -st', sufijo: 'Exterior: -lt', resultado: 'majast (de la casa) vs laualt (de la mesa)' },
        { base: 'Excepción Geográfica', raiz_gen: 'Países/Ciudades: -s', sufijo: 'Islas (-maa): -l', resultado: 'Tallinnas vs Saaremaal' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Criterio de Volumen Cerrado vs Superficie Abierta',
        explicacion: 'Todo edificio, habitación, vehículo cerrado o contenedor usa la serie Interior (-sse/-s/-st). Toda superficie plana, calle, plaza o costa usa la serie Exterior (-le/-l/-lt).',
        ejemplo_et: 'Raamat on kotis (dentro de la bolsa) vs Raamat on laual (sobre la mesa).',
        ejemplo_es: 'Contraste directo entre interior tridimensional y superficie.'
      },
      {
        titulo: '2. Criterio Geográfico: Ciudades (-s) vs Islas y Regiones Históricas (-l)',
        explicacion: 'Países y ciudades van en Interior (Eestis, Tallinnas, Tartus), pero TODAS las islas en "-maa" (Saaremaal, Hiiumaal, Muhumaal), barrios en "-mäe" (Lasnamäel, Mustamäel) y localidades como Tapa, Keila, Elva, Otepää usan Exterior (-l).',
        ejemplo_et: 'Ma elan Tallinnas Mustamäel ja puhkan suvel Hiiumaal.',
        ejemplo_es: 'Vivo en Tallin en el distrito de Mustamäe y descanso en verano en la isla de Hiiumaa.'
      },
      {
        titulo: '3. Criterio de Evento o Actividad Abstracta (Serie Exterior)',
        explicacion: 'Cuando vas a un lugar no por su edificio físico sino por la actividad o evento (trabajo, fiesta, reunión, concierto, curso, vacaciones), el estonio usa SIEMPRE la serie Exterior (-le / -l / -lt).',
        ejemplo_et: 'Lähen tööle (-le), olen tööl (-l), tulen töölt (-lt).',
        ejemplo_es: 'Trilogía completa de actividad laboral.'
      }
    ],
    regimen_clave: [
      { termino: 'Lasnamäel / Mustamäel / Õismäel', significado: 'distritos en -mägi (colina) usan serie Exterior (-l)', ejemplo: 'Elan Mustamäel.' },
      { termino: 'Saaremaal / Hiiumaal / Vormsil', significado: 'todas las islas estonias usan serie Exterior (-l)', ejemplo: 'Käisime Saaremaal.' },
      { termino: 'tööl / peol / reisil / kursusel', significado: 'actividades y eventos usan serie Exterior (-l)', ejemplo: 'Olen eesti keele kursusel.' },
      { termino: 'Tapal / Keilal / Elval / Otepääl', significado: 'ciudades estonias que rigen serie Exterior (-l)', ejemplo: 'Rong peatub Tapal.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma elan Mustamäes / Lasnamäes.',
        correcto: 'Ma elan Mustamäel / Lasnamäel.',
        explicacion: 'Los distritos de Tallin terminados en "-mäe" (de "mägi" = colina/monte) se conciben como estar "sobre la colina", por lo que usan siempre la serie Exterior (-le / -l / -lt).'
      },
      {
        incorrecto: 'Ta on praegu reisil Hispaanial.',
        correcto: 'Ta on praegu reisil Hispaanias.',
        explicacion: '"Reisil" (de viaje = actividad/evento) va con "-l", pero el país "Hispaanias" (en España) va siempre con "-s".'
      }
    ],
    dialogo: {
      contexto: 'Conversación en el tren Elron entre Tallin y Tartu',
      lineas: [
        { hablante: 'Reisija A', et: 'Kuhu te sõidate? Kas te lähete Tartusse tööle või puhkusele?', es: '¿Hacia dónde viaja? ¿Va a Tartu a trabajar o de vacaciones?' },
        { hablante: 'Reisija B', et: 'Ma elan Tallinnas Lasnamäel, aga täna sõidan Tartusse ühele konverentsile.', es: 'Vivo en Tallin en Lasnamäe, pero hoy viajo a Tartu a una conferencia.' },
        { hablante: 'Reisija A', et: 'Mina tulen praegu Saaremaalt ja lähen Elvasse vanemate juurde.', es: 'Yo vengo ahora de Saaremaa y voy a Elva a casa de mis padres.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Qué serie de casos locales usan todos los eventos y actividades como "pidu" (fiesta), "koosolek" (reunión) y "töö" (trabajo)?',
        opciones: [
          'La serie Exterior (-le / -l / -lt): peole, peol, peolt',
          'La serie Interior (-sse / -s / -st)',
          'El caso Abesivo (-ta)'
        ],
        correcta: 0,
        explicacion: 'Las actividades y eventos sociales o laborales se declinan siempre con la trilogía exterior (-le, -l, -lt).'
      },
      {
        nivel: 'A2',
        pregunta: 'Vives en el distrito de Mustamäe en Tallin. ¿Cómo dices "Vivo en Tallin, en Mustamäe"?',
        opciones: ['Ma elan Tallinnas, Mustamäes.', 'Ma elan Tallinnas, Mustamäel.', 'Ma elan Tallinnal, Mustamäel.'],
        correcta: 1,
        explicacion: 'La ciudad "Tallinnas" lleva Inesivo (-s), pero los barrios terminados en "-mäe" (colina) llevan Adesivo (-l): "Mustamäel".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cuál es la diferencia exacta de significado entre "Ma olen koolis" y "Ma olen koolitusel"?',
        opciones: [
          '"Koolis" (-s) es estar en el edificio de la escuela; "koolitusel" (-l) es estar participando en una capacitación/curso (evento)',
          'Significan lo mismo',
          '"Koolitusel" es negativo'
        ],
        correcta: 0,
        explicacion: '"Kool" (escuela como institución/edificio) usa "-s", mientras que "koolitus" (evento de formación/capacitación) usa "-l".'
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BLOQUE 2: SISTEMA VERBAL (-MA / -DA, TIEMPOS, VOZ IMPERSONAL Y MODOS)
  // ═══════════════════════════════════════════════════════════════════════════
  'ma-da-infinitivid': {
    anatomia: {
      formula: 'Infinitivo -MA (Movimiento, Obligación, Inicio)  vs  Infinitivo -DA / -TA / -A (Deseo, Habilidad, Gusto, Impersonal)',
      explicacion: 'Todo verbo estonio posee dos infinitivos en el diccionario. El infinitivo -MA (supino) indica que el sujeto se desplaza, se obliga o empieza una acción. El infinitivo -DA expresa una actitud mental, deseo, habilidad o valoración sobre la acción.',
      desglose: [
        { base: 'õppima / õppida (aprender)', raiz_gen: '-MA tras pidama / minema', sufijo: '-DA tras tahtma / oskama', resultado: 'Pean õppima vs Tahan õppida' },
        { base: 'tegema / teha (hacer)', raiz_gen: '-MA tras hakkama', sufijo: '-DA tras on vaja', resultado: 'Hakkan tegema vs On vaja teha' },
        { base: 'sööma / süüa (comer)', raiz_gen: '-MA tras tulema', sufijo: '-DA tras meeldima', resultado: 'Tule sööma! vs Mulle meeldib süüa' },
        { base: 'olema / olla (ser/estar)', raiz_gen: '-MA tras jääma', sufijo: '-DA tras võima', resultado: 'Peab olema vs Võib olla' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Los 5 Disparadores Obligatorios del Infinitivo -MA',
        explicacion: 'Se usa siempre después de: 1) pidama (tener que: pean minema), 2) hakkama (empezar a: hakkan rääkima), 3) minema / tulema / sõitma (ir/venir a: lähen magama), 4) jääma (quedarse haciendo: jäi ootama), 5) õppima / õpetama / harjuma (aprender/enseñar/acostumbrarse a).',
        ejemplo_et: 'Ma pean nüüd tööle minema ja homme hakkan uut projekti juhtima.',
        ejemplo_es: 'Ahora tengo que ir al trabajo y mañana empiezo a dirigir el nuevo proyecto.'
      },
      {
        titulo: '2. Los Disparadores Mentales y Modales del Infinitivo -DA (-ta / -a)',
        explicacion: 'Se usa siempre después de verbos de deseo, capacidad o permiso: tahtma / soovima (querer/desear), oskama (saber hacer), võima / tohtima (poder / tener permiso), saama (poder físicamente), proovima / püüdma (intentar), meeldima / armastama (gustar/encantar).',
        ejemplo_et: 'Ma tahan hästi eesti keelt rääkida ja oskan juba koodi kirjutada.',
        ejemplo_es: 'Quiero hablar bien estonio y ya sé escribir código.'
      },
      {
        titulo: '3. Construcciones Impersonales con "On + Adjetivo / Vaja / Aeg + -DA"',
        explicacion: 'Siempre que una frase empiece con una valoración impersonal (On vaja = hace falta, On tore = es genial, On raske = es difícil, On lihtne = es fácil, On aeg = es hora de), el verbo siguiente va al 100% en infinitivo -DA.',
        ejemplo_et: 'On väga oluline seda teada ja nüüd on aeg koju minna.',
        ejemplo_es: 'Es muy importante saber esto y ahora es hora de ir a casa.'
      }
    ],
    regimen_clave: [
      { termino: 'pidama / hakkama + -MA', significado: 'tener que / empezar a (+ -ma)', ejemplo: 'Ma pean töötama.' },
      { termino: 'minema / tulema / jääma + -MA', significado: 'ir a / venir a / quedarse (+ -ma)', ejemplo: 'Lähen kohvi jooma.' },
      { termino: 'tahtma / oskama / võima + -DA', significado: 'querer / saber / poder (+ -da)', ejemplo: 'Ma oskan ujuda.' },
      { termino: 'Mulle meeldib / On vaja + -DA', significado: 'Me gusta / Es necesario (+ -da)', ejemplo: 'On vaja pilet osta.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma tahan minema koju.',
        correcto: 'Ma tahan koju minna.',
        explicacion: 'El verbo "tahtma" (querer) rige siempre el segundo infinitivo (-da/-na/-a): "minna", nunca "minema".'
      },
      {
        incorrecto: 'Ma lähen süüa.',
        correcto: 'Ma lähen sööma.',
        explicacion: 'Con verbos de movimiento como "minema" (ir a) o "tulema" (venir a), es obligatorio usar el infinitivo -MA: "lähen sööma".'
      }
    ],
    dialogo: {
      contexto: 'Organizando la jornada de estudio y trabajo',
      lineas: [
        { hablante: 'Markus', et: 'Mida sa täna õhtul teha tahad? Kas lähme kinno?', es: '¿Qué quieres hacer esta noche? ¿Vamos al cine?' },
        { hablante: 'Evelin', et: 'Mulle väga meeldib kinos käia, aga täna pean ma kahjuks eksamiks õppima.', es: 'Me gusta mucho ir al cine, pero hoy lamentablemente tengo que estudiar para el examen.' },
        { hablante: 'Markus', et: 'Ma saan sind aidata! On palju lihtsam koos õppida.', es: '¡Yo puedo ayudarte! Es mucho más fácil estudiar juntos.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Completa la oración con la forma correcta de "töötama / töötada" (trabajar): "Ma pean täna _____, aga ma tahan _____."',
        opciones: ['töötama / puhata', 'töötada / puhkama', 'töötama / puhkama'],
        correcta: 0,
        explicacion: '"Pidama" (pean) exige siempre infinitivo -MA ("töötama"), mientras que "tahtma" (tahan) exige siempre infinitivo -DA ("puhata").'
      },
      {
        nivel: 'A2',
        pregunta: '¿Qué infinitivo debes usar después de la estructura impersonal "On vaja..." (Es necesario / Hace falta)?',
        opciones: ['Infinitivo -DA (On vaja teha / On vaja minna)', 'Infinitivo -MA (On vaja tegema)', 'Participio -nud'],
        correcta: 0,
        explicacion: 'Todas las expresiones impersonales con "on" (on vaja, on raske, on tore, on aeg) rigen exclusivamente el infinitivo -DA.'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cómo dices en estonio "Empecé a hablar estonio" usando el verbo "hakkama" (empezar)?',
        opciones: ['Ma hakkasin eesti keelt rääkida.', 'Ma hakkasin eesti keelt rääkima.', 'Ma hakkasin eesti keelt räägin.'],
        correcta: 1,
        explicacion: 'El verbo incoativo "hakkama" (empezar a) es uno de los grandes disparadores del infinitivo -MA: "hakkasin rääkima".'
      }
    ]
  },

  'neli-pohivormi': {
    anatomia: {
      formula: '1. Infinitivo -MA  |  2. Infinitivo -DA  |  3. Presente 1sg (-N)  |  4. Participio Pasado (-TUD / -DUD)',
      explicacion: 'En la lingüística estonia, aprender las 4 Formas Fundamentales (Neli põhivormi) de un verbo te da la llave algorítmica para conjugar todos sus tiempos, modos y voces sin memorizar tablas enteras.',
      desglose: [
        { base: '1. Forma -MA (lugema)', raiz_gen: 'Da el Pasado Simple (-sin/-s)', sufijo: 'y formas -mas/-mast/-mata', resultado: 'lugesin, lugemas, lugemata' },
        { base: '2. Forma -DA (lugeda)', raiz_gen: 'Da el Condicional (-ks)', sufijo: 'Imperativo -ge y Participio -nud', resultado: 'loeks, lugege!, lugenud' },
        { base: '3. Presente 1sg (loen)', raiz_gen: 'Da todo el Presente', sufijo: 'Negación ei + raíz e Imperativo 2sg', resultado: 'loen, loed, ei loe, loe!' },
        { base: '4. Participio -TUD (loetud)', raiz_gen: 'Da toda la Voz Impersonal', sufijo: '-takse / -ti / ei -ta', resultado: 'loetakse, loeti, ei loeta' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. ¿Qué nace de la Raíz del Infinitivo -MA?',
        explicacion: 'Quitando "-ma" obtienes la raíz fuerte del verbo, de donde se construye el Pasado Simple (lihtminevik: õppima → õppisin) y las formas declinadas del verbo (-mas, -mast, -maks, -mata).',
        ejemplo_et: 'õppima → ma õppisin (estudié), olen õppimas (estoy estudiando).',
        ejemplo_es: 'La raíz -ma conserva siempre el grado fuerte en los verbos con gradación.'
      },
      {
        titulo: '2. ¿Qué nace de la Raíz del Presente (-n)?',
        explicacion: 'Quitando la "-n" de la 1.ª persona (ma õpin → õpi-) obtienes las 6 personas del presente, la forma negativa universal (ei õpi) y el imperativo singular (Õpi!).',
        ejemplo_et: 'ma loen → sa loed, ta loeb, me loeme, ei loe, Loe seda!',
        ejemplo_es: 'Toda la familia del presente e imperativo singular sale de una sola forma.'
      },
      {
        titulo: '3. ¿Qué nace del Infinitivo -DA y del Participio -TUD?',
        explicacion: 'De la raíz -DA nace el participio activo pasado "-nud" (lugenud) y el imperativo plural "-ge/-ke" (Lugege!). De la 4.ª forma (-tud/-dud) nace toda la voz impersonal (loetakse, loeti).',
        ejemplo_et: 'lugeda → olen lugenud / Lugege!  |  loetud → raamatut loetakse.',
        ejemplo_es: 'Arquitectura simétrica de las 4 raíces verbales.'
      }
    ],
    regimen_clave: [
      { termino: 'elama / elada / elan / elatud', significado: 'verbo regular sin gradación', ejemplo: 'Ma elan, ma elasin.' },
      { termino: 'õppima / õppida / õpin / õpitud', significado: 'verbo con gradación debilitante (pp → p)', ejemplo: 'Ma õpin, ma õppisin.' },
      { termino: 'mõtlema / mõelda / mõtlen / mõeldud', significado: 'verbo con gradación en -da (tl → l)', ejemplo: 'Ma mõtlen, tahan mõelda.' },
      { termino: 'tegema / teha / teen / tehtud', significado: 'verbo irregular de alta frecuencia', ejemplo: 'Ma teen, see on tehtud.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma õppin praegu (usando la raíz -ma en el presente).',
        correcto: 'Ma õpin praegu (pero: Eile ma õppisin).',
        explicacion: 'En verbos como "õppima", el presente va en grado débil con una sola "p" ("õpin"), mientras que el pasado simple toma la raíz fuerte de -ma con doble "pp" ("õppisin").'
      },
      {
        incorrecto: 'See töö on tegema.',
        correcto: 'See töö on tehtud.',
        explicacion: 'Para decir que algo "está hecho / terminado", se usa la 4.ª forma fundamental (participio pasivo "-tud/-dud"): "on tehtud".'
      }
    ],
    dialogo: {
      contexto: 'Revisión de tareas en un equipo de ingeniería en Tallin',
      lineas: [
        { hablante: 'Mari', et: 'Kas sa oled uue koodi juba üle vaadanud?', es: '¿Ya has revisado el código nuevo?' },
        { hablante: 'Jaan', et: 'Jah, ma vaatasin selle hommikul üle ja kõik vead on nüüd parandatud.', es: 'Sí, lo revisé por la mañana y todos los errores están ahora corregidos.' },
        { hablante: 'Mari', et: 'Väga hea! Siis võime uue versiooni täna avaldada.', es: '¡Muy bien! Entonces podemos publicar la nueva versión hoy.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Si sabes que la 3.ª forma fundamental (presente 1sg) del verbo "lugema" (leer) es "ma loen", ¿cómo se dice "yo no leo" y "¡lee tú!"?',
        opciones: ['ma ei loe / Loe!', 'ma ei luge / Luge!', 'ma ei lugema / Lugeda!'],
        correcta: 0,
        explicacion: 'Al quitar la "-n" de "loen" queda la raíz pura de presente "loe", que sirve tanto para la negación ("ei loe") como para el imperativo 2sg ("Loe!").'
      },
      {
        nivel: 'A2',
        pregunta: 'El verbo "õppima" tiene las formas: õppima / õppida / õpin / õpitud. ¿Cómo se forma su Pasado Simple (1sg: "yo estudié")?',
        opciones: ['ma õpisin', 'ma õppisin', 'ma õppinud'],
        correcta: 1,
        explicacion: 'El Pasado Simple se construye siempre sobre la raíz de la 1.ª forma (-ma: "õppi-") + "-sin": "ma õppisin".'
      },
      {
        nivel: 'B1',
        pregunta: '¿De cuál de las 4 formas fundamentales se deriva toda la Voz Impersonal (ej. "tehakse", "tehti", "ei tehta")?',
        opciones: [
          'De la 4.ª forma fundamental: el participio pasivo en -tud / -dud (tehtud, loetud, õpitud)',
          'Del presente en 1.ª persona',
          'Del infinitivo -ma'
        ],
        correcta: 0,
        explicacion: 'La 4.ª forma fundamental (-tud / -dud) muestra exactamente si la voz impersonal usa una "-t-" o "-d-" y cuál es la raíz débil.'
      }
    ]
  },

  'olevik-ja-eitamine': {
    anatomia: {
      formula: 'Afirmativo: Raíz Presente + (-n, -d, -b, -me, -te, -vad)  |  Negativo: EI + Raíz Presente Pura (Invariable)',
      explicacion: 'El Presente (Olevik) añade 6 terminaciones personales en afirmativo. Sin embargo, al negar con la partícula "ei", el verbo pierde su terminación personal y usa la misma raíz desnuda para todas las personas (ma ei tea, sa ei tea, nad ei tea).',
      desglose: [
        { base: '1sg (ma) / 2sg (sa) / 3sg (ta)', raiz_gen: 'ela- (vivir)', sufijo: '-n / -d / -b', resultado: 'ma elan, sa elad, ta elab' },
        { base: '1pl (me) / 2pl (te) / 3pl (nad)', raiz_gen: 'ela- (vivir)', sufijo: '-me / -te / -vad', resultado: 'me elame, te elate, nad elavad' },
        { base: 'Negación Universal Presente', raiz_gen: 'ei + raíz 1sg sin -n', sufijo: '∅ (sin sufijo)', resultado: 'ma/sa/ta/me/te/nad ei ela' },
        { base: 'Verbo olema (ser/estar)', raiz_gen: 'olen, oled, ON, oleme, olete, ON', sufijo: 'Neg: ei ole / pole', resultado: 'ta on vs ta ei ole (ta pole)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Acciones actuales, habituales y verdades generales',
        explicacion: 'En estonio no existe diferencia morfológica entre "I work" y "I am working": ambos se expresan con el Presente simple (Ma töötan).',
        ejemplo_et: 'Ma töötan iga päev kontoris ja praegu kirjutan e-kirja.',
        ejemplo_es: 'Trabajo todos los días en la oficina y ahora mismo estoy escribiendo un correo.'
      },
      {
        titulo: '2. La Regla de Oro de la Negación Invariable con "ei"',
        explicacion: 'Para negar cualquier verbo en presente, toma la forma de "ma" (ej. ma räägin, ma lähen, ma teen), quítale la "-n" final y pon "ei" delante: ei räägi, ei lähe, ei tee.',
        ejemplo_et: 'Mina ei räägi soome keelt ja nemad ei tööta nädalavahetusel.',
        ejemplo_es: 'Yo no hablo finés y ellos no trabajan el fin de semana.'
      },
      {
        titulo: '3. La Peculiaridad de "olema": 3.ª Persona "on" y Contracción "pole"',
        explicacion: 'El verbo "olema" usa la misma forma "on" tanto para singular ("ta on") como para plural ("nad on"). En negativo, "ei ole" se contrae frecuentemente en una sola palabra: "pole".',
        ejemplo_et: 'Mul ei ole küsimusi = Mul pole küsimusi.',
        ejemplo_es: 'No tengo preguntas (ambas formas son 100% equivalentes).'
      }
    ],
    regimen_clave: [
      { termino: '-n, -d, -b, -me, -te, -vad', significado: 'las 6 desinencias universales del presente', ejemplo: 'töötan, töötad, töötab...' },
      { termino: 'ei + raíz sin -n', significado: 'negación universal para las 6 personas', ejemplo: 'nad ei tööta (ellos no trabajan)' },
      { termino: 'ta on / nad on', significado: 'él es/está y ellos son/están usan "on"', ejemplo: 'Lapsed on koolis.' },
      { termino: 'ei ole = pole', significado: 'no es / no está / no tiene', ejemplo: 'See pole probleem.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Nad ei töötavad / Ta ei teab.',
        correcto: 'Nad ei tööta / Ta ei tea.',
        explicacion: '¡Jamás pongas "-b" o "-vad" después de "ei"! Con "ei" el verbo va siempre en raíz pura sin desinencia personal.'
      },
      {
        incorrecto: 'Ei pole aega.',
        correcto: 'Ei ole aega (o: Pole aega).',
        explicacion: 'Como "pole" ya incluye la negación ("ei + ole"), decir "ei pole" es una doble negación incorrecta.'
      }
    ],
    dialogo: {
      contexto: 'Pausa de café hablando sobre idiomas en Tallin',
      lineas: [
        { hablante: 'Sofia', et: 'Kas te räägite kontoris iga päev eesti keelt või inglise keelt?', es: '¿Hablan ustedes en la oficina todos los días estonio o inglés?' },
        { hablante: 'Mart', et: 'Me räägime omavahel eesti keelt, sest meie uued kolleegid õpivad ka väga kiiresti.', es: 'Hablamos entre nosotros estonio, porque nuestros nuevos colegas también aprenden muy rápido.' },
        { hablante: 'Sofia', et: 'See pole üldse raske, kui sa harjutad iga päev!', es: '¡Eso no es nada difícil si practicas todos los días!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Si "nosotros sabemos" es "me teame" y "yo sé" es "ma tean", ¿cómo se dice "ellos no saben"?',
        opciones: ['nad ei teavad', 'nad ei tea', 'nad ei tean'],
        correcta: 1,
        explicacion: 'Para formar la negación en presente se quita la "-n" de "ma tean" → "ei tea", y esa forma es idéntica para todas las personas.'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cuál es la forma correcta del verbo "olema" para la 3.ª persona del plural: "Mis amigos están en Tallin"?',
        opciones: ['Minu sõbrad on Tallinnas.', 'Minu sõbrad olevad Tallinnas.', 'Minu sõbrad oled Tallinnas.'],
        correcta: 0,
        explicacion: 'En el verbo "olema", tanto la 3.ª persona singular ("ta on") como la 3.ª persona plural ("nad on") usan exclusivamente "on".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Por qué la oración "Mul ei pole täna aega" es gramaticalmente incorrecta?',
        opciones: [
          'Porque "pole" ya es la contracción de "ei ole"; se debe decir "Mul ei ole aega" o "Mul pole aega"',
          'Porque "aega" debería estar en nominativo',
          'Porque falta el verbo al final'
        ],
        correcta: 0,
        explicacion: '"Pole" equivale exactamente a "ei ole", por lo que nunca puede llevar otro "ei" delante.'
      }
    ]
  },

  'lihtminevik': {
    anatomia: {
      formula: 'Afirmativo: Raíz -MA + -SI- (-sin, -sid, -s, -sime, -site, -sid)  |  Negativo: EI + Participio -NUD (Invariable)',
      explicacion: 'El Pasado Simple (Lihtminevik) relata hechos ocurridos y terminados en un momento específico del pasado (ayer, el año pasado). En afirmativo se conjuga por persona con "-si-", pero en negativo usa "ei + -nud" igual para todas las personas.',
      desglose: [
        { base: 'Verbos regulares (-si-)', raiz_gen: 'tööta- (trabajar)', sufijo: '-sin, -sid, -s, -sime, -site, -sid', resultado: 'ma töötasin, ta töötas' },
        { base: 'Verbos frecuentes con -i-', raiz_gen: 'olema / tulema / tegema / nägema', sufijo: 'oli, tuli, tegi, nägi', resultado: 'ma olin, ta tegi, me tulime' },
        { base: 'Verbo minema (ir — supletivo)', raiz_gen: 'raíz pasada läk-', sufijo: 'läksin, läksid, läks...', resultado: 'ma läksin, ta läks, nad läksid' },
        { base: 'Negación Universal Pasado', raiz_gen: 'ei + raíz -DA + -nud', sufijo: 'Invariable (Sg y Pl)', resultado: 'ma/ta/nad ei töötanud, ei teinud' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Acciones puntuales o narrativas en el pasado (eile, eelmisel aastal, siis)',
        explicacion: 'Equivale tanto al pretérito indefinido ("trabajé") como al imperfecto ("trabajaba") del español cuando la acción pertenece a un tiempo pasado ya cerrado.',
        ejemplo_et: 'Eile ma töötasin kodus, tegin süüa ja vaatasin õhtul filmi.',
        ejemplo_es: 'Ayer trabajé en casa, hice la comida y por la noche vi una película.'
      },
      {
        titulo: '2. Los Verbos Esenciales que forman el Pasado con "-i-" (sin "-s-")',
        explicacion: 'Los verbos cortos de alta frecuencia cambian su vocal interna y usan "-i-": olema → olin/oli, tulema → tulin/tuli, panema → panin/pani, tegema → tegin/tegi, nägema → nägin/nägi, sööma → sõin/sõi, jooma → jõin/jõi, jääma → jäin/jäi, saama → sain/sai.',
        ejemplo_et: 'Ma tulin hommikul vara, jõin kohvi ja tegin kõik ülesanded ära.',
        ejemplo_es: 'Vine temprano por la mañana, bebí café e hice todas las tareas.'
      },
      {
        titulo: '3. La Negación en Pasado Simple: "ei + -nud" para todas las personas',
        explicacion: 'Al negar en pasado, desaparece "-sin/-s" y se usa "ei" + el participio activo pasado en "-nud" (töötanud, olnud, tulnud, läinud, teinud, näinud).',
        ejemplo_et: 'Ta ei käinud eile tööl ja me ei näinud teda koosolekul.',
        ejemplo_es: 'Él/ella no fue ayer al trabajo y no lo/la vimos en la reunión.'
      }
    ],
    regimen_clave: [
      { termino: '-sin, -sid, -s, -sime, -site, -sid', significado: 'terminaciones regulares del pasado simple', ejemplo: 'elasin, elasid, elas...' },
      { termino: 'olin / tulin / tegin / nägin / sain', significado: 'pasados irregulares con vocal -i-', ejemplo: 'Ta tegi head tööd.' },
      { termino: 'läksin / läksid / läks (minema)', significado: 'pasado de "ir" (fui, fuiste, fue)', ejemplo: 'Me läksime koju.' },
      { termino: 'ei + -nud (ei olnud / polnud)', significado: 'negación universal del pasado simple', ejemplo: 'Ma ei teadnud seda.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma ei töötasin eile.',
        correcto: 'Ma ei töötanud eile.',
        explicacion: 'En estonio NUNCA se usa "-sin/-s" después de "ei". La negación del pasado simple exige siempre el participio "-nud": "ei töötanud".'
      },
      {
        incorrecto: 'Ta mines koju.',
        correcto: 'Ta läks koju (y en negativo: Ta ei läinud koju).',
        explicacion: 'El verbo "minema" (ir) tiene pasado supletivo con raíz "läk-": ma läksin, sa läksid, ta läks, me läksime, te läksite, nad läksid.'
      }
    ],
    dialogo: {
      contexto: 'Contando el lunes por la mañana cómo estuvo el fin de semana',
      lineas: [
        { hablante: 'Kairi', et: 'Kuidas sinu nädalavahetus läks? Mida sa tegid?', es: '¿Cómo te fue el fin de semana? ¿Qué hiciste?' },
        { hablante: 'Raul', et: 'Laupäeval käisin ma perega Pärnus, aga pühapäeval ma ei teinud midagi erilist — puhkasin kodus.', es: 'El sábado fui con la familia a Pärnu, pero el domingo no hice nada especial: descansé en casa.' },
        { hablante: 'Kairi', et: 'Väga mõnus! Mina olin terve nädalavahetuse Tartus.', es: '¡Muy agradable! Yo estuve todo el fin de semana en Tartu.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo se dice en estonio "Ayer yo no trabajé" (verbo: töötama / töötada)?',
        opciones: ['Eile ma ei töötasin.', 'Eile ma ei töötanud.', 'Eile ma ei tööta.'],
        correcta: 1,
        explicacion: 'La negación del pasado simple se forma siempre con "ei" + participio en "-nud": "ma ei töötanud".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cuáles son las formas correctas de 3.ª persona singular en pasado simple ("él/ella hizo", "él/ella fue", "él/ella vino")?',
        opciones: ['ta tegi, ta läks, ta tuli', 'ta tegis, ta mines, ta tulis', 'ta teinud, ta läinud, ta tulnud'],
        correcta: 0,
        explicacion: '"Tegema" → "tegi", "minema" → "läks" y "tulema" → "tuli" son tres de los verbos fundamentales con pasado especial.'
      },
      {
        nivel: 'B1',
        pregunta: 'En el verbo con gradación "õppima" (presente: ma õpin), ¿cómo se dice "nosotros estudiamos ayer" vs "nosotros no estudiamos ayer"?',
        opciones: [
          'Me õppisime eile (raíz fuerte -ma) vs Me ei õppinud eile',
          'Me õpisime eile vs Me ei õpisime eile',
          'Me õppime eile vs Me ei õpi eile'
        ],
        correcta: 0,
        explicacion: 'El pasado simple toma la raíz fuerte del infinitivo -ma ("õppi-"): "me õppisime", y en negativo usa "-nud": "me ei õppinud".'
      }
    ]
  },

  'taisminevik': {
    anatomia: {
      formula: 'Afirmativo: OLEN / OLED / ON / OLEME / OLETE / ON  +  -NUD  |  Negativo: EI OLE (POLE)  +  -NUD',
      explicacion: 'El Pretérito Perfecto (Täisminevik) conecta una acción del pasado con el momento presente: expresa experiencias de vida ("¿Alguna vez has estado en...?") o resultados pasados cuyo efecto sigue vigente hoy ("Ya he terminado el informe").',
      desglose: [
        { base: 'Afirmativo Singular', raiz_gen: 'ma olen / sa oled / ta on', sufijo: '+ käinud / teinud', resultado: 'Ma olen Eestis käinud (He estado en Estonia)' },
        { base: 'Afirmativo Plural', raiz_gen: 'me oleme / te olete / nad on', sufijo: '+ näinud / kuulnud', resultado: 'Me oleme seda näinud (Lo hemos visto)' },
        { base: 'Negativo Perfecto', raiz_gen: 'ei ole / pole (todas las personas)', sufijo: '+ -nud', resultado: 'Ma pole veel söönud (Aún no he comido)' },
        { base: 'Pasivo Estativo', raiz_gen: 'on / ei ole', sufijo: '+ -tud / -dud', resultado: 'Piletid on ostetud (Los billetes están comprados)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Experiencias de vida hasta el día de hoy ("¿Has visitado / probado alguna vez...?")',
        explicacion: 'Muy frecuente con adverbios como kunagi (alguna vez), juba (ya), veel (todavía/aún), mitu korda (varias veces).',
        ejemplo_et: 'Kas sa oled kunagi Saaremaal käinud? — Jah, ma olen seal kaks korda käinud.',
        ejemplo_es: '¿Has estado alguna vez en Saaremaa? — Sí, he estado allí dos veces.'
      },
      {
        titulo: '2. Acciones pasadas con resultado directo en el presente',
        explicacion: 'Cuando lo importante no es la hora exacta en que ocurrió ayer, sino que el resultado ya está listo ahora mismo.',
        ejemplo_et: 'Ma olen uue tarkvara juba alla laadinud ja kõik töötab.',
        ejemplo_es: 'Ya he descargado el nuevo software y todo funciona.'
      },
      {
        titulo: '3. Participios Irregulares Esenciales en "-nud"',
        explicacion: 'La mayoría añade "-nud" a la raíz de -da (elada → elanud), pero memoriza estos 6 clave: olema → olnud, tulema → tulnud, minema → läinud, panema → pannud, tegema → teinud, nägema → näinud.',
        ejemplo_et: 'Kuhu kõik on läinud ja kes on seda teinud?',
        ejemplo_es: '¿A dónde se han ido todos y quién ha hecho esto?'
      }
    ],
    regimen_clave: [
      { termino: 'olen / oled / on + -nud', significado: 'he / has / ha + participio pasado', ejemplo: 'Olen juba söönud.' },
      { termino: 'ei ole (pole) veel + -nud', significado: 'todavía no he/ha + participio', ejemplo: 'Ma pole veel lõpetanud.' },
      { termino: 'olnud / tulnud / läinud / teinud / näinud', significado: 'sido / venido / ido / hecho / visto', ejemplo: 'Kas sa oled teda näinud?' },
      { termino: 'on + -tud / -dud (resultado pasivo)', significado: 'está hecho / ha sido completado', ejemplo: 'Töö on tehtud!' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Nad on käinudid (intentando pluralizar "-nud").',
        correcto: 'Nad on käinud.',
        explicacion: 'El participio activo "-nud" es 100% INVARIABLE en el estonio moderno: se dice "ma olen käinud" y "nad on käinud" sin añadir "-d".'
      },
      {
        incorrecto: 'Ma olen minenud.',
        correcto: 'Ma olen läinud.',
        explicacion: 'El participio pasado de "minema" (ir) es siempre "läinud".'
      }
    ],
    dialogo: {
      contexto: 'Conversación entre compañeros de trabajo antes del almuerzo',
      lineas: [
        { hablante: 'Tiina', et: 'Kas sa oled juba selles uues Telliskivi restoranis käinud?', es: '¿Ya has estado en ese nuevo restaurante de Telliskivi?' },
        { hablante: 'Kaspar', et: 'Ei, ma pole seal veel käinud, aga ma olen kuulnud, et seal on väga hea toit.', es: 'No, todavía no he estado allí, pero he oído que allí hay muy buena comida.' },
        { hablante: 'Tiina', et: 'Lähme siis täna! Ma olen oma hommikused ülesanded juba lõpetanud.', es: '¡Vamos entonces hoy! Yo ya he terminado mis tareas de la mañana.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo preguntas en estonio "¿Has estado en Tartu?" usando el verbo "käima" (participio: käinud)?',
        opciones: ['Kas sa oled Tartus käinud?', 'Kas sa käisid Tartus käinud?', 'Kas sa on Tartus käinud?'],
        correcta: 0,
        explicacion: 'El Pretérito Perfecto se forma con el presente de "olema" ("sa oled") + el participio "-nud" ("käinud").'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cuáles son los participios pasados (-nud) correctos de los verbos "tegema" (hacer), "nägema" (ver) y "minema" (ir)?',
        opciones: ['teinud, näinud, läinud', 'tegenud, nägenud, minenud', 'tehtud, nähtud, mindud'],
        correcta: 0,
        explicacion: 'En voz activa (con olen/on), sus participios son "teinud" (hecho), "näinud" (visto) y "läinud" (ido).'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cómo dices "Ellos todavía no han llegado" (jõudma / jõuda → participio: jõudnud)?',
        opciones: [
          'Nad ei ole (pole) veel kohale jõudnud.',
          'Nad ei jõudnudid veel.',
          'Nad pole veel jõudsid.'
        ],
        correcta: 0,
        explicacion: 'En negativo perfecto se usa "ei ole / pole" + participio invariable "-nud" ("jõudnud").'
      }
    ]
  },

  'enneminevik': {
    anatomia: {
      formula: 'Afirmativo: OLIN / OLID / OLI / OLIME / OLITE / OLID  +  -NUD  |  Negativo: EI OLNUD (POLNUD)  +  -NUD',
      explicacion: 'El Pluscuamperfecto (Enneminevik) es el "pasado del pasado": indica una acción que ya había concluido antes de que ocurriera otra acción pasada, o sirve para reportar hechos antiguos que el hablante no presenció directamente.',
      desglose: [
        { base: 'Afirmativo Singular', raiz_gen: 'ma olin / sa olid / ta oli', sufijo: '+ -nud', resultado: 'Ta oli juba lahkunud (Él ya se había marchado)' },
        { base: 'Afirmativo Plural', raiz_gen: 'me olime / te olite / nad olid', sufijo: '+ -nud', resultado: 'Me olime seda näinud (Ya lo habíamos visto)' },
        { base: 'Negativo Pluscuamperfecto', raiz_gen: 'ei olnud / polnud', sufijo: '+ -nud', resultado: 'Ma polnud sellest kuulnud (No había oído hablar de eso)' },
        { base: 'Pasivo Anterior', raiz_gen: 'oli / ei olnud', sufijo: '+ -tud / -dud', resultado: 'Kood oli juba kirjutatud (El código ya había sido escrito)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Anterioridad frente a otro evento pasado ("Cuando llegué, ya había empezado")',
        explicacion: 'Se combina con una oración en Pasado Simple (lihtminevik) introducida por "kui" (cuando) o "enne kui" (antes de que).',
        ejemplo_et: 'Kui ma jaama jõudsin, oli rong juba ära sõitnud.',
        ejemplo_es: 'Cuando llegué a la estación, el tren ya había partido.'
      },
      {
        titulo: '2. Experiencias previas a un momento del pasado ("Nunca antes había visto...")',
        explicacion: 'Frecuente con "varem" (antes / previamente) en negativo: "Ma polnud varem..." (Yo no había... antes).',
        ejemplo_et: 'Enne Eestisse kolimist ei olnud ma kunagi nii palju lund näinud.',
        ejemplo_es: 'Antes de mudarme a Estonia nunca había visto tanta nieve.'
      }
    ],
    regimen_clave: [
      { termino: 'olin / olid / oli + -nud', significado: 'había / habías / había + participio', ejemplo: 'Olin juba lõpetanud.' },
      { termino: 'ei olnud (polnud) varem + -nud', significado: 'no había [hecho] antes', ejemplo: 'Ma polnud seal varem käinud.' },
      { termino: 'Kui [Pasado Simple], oli juba [-nud]', significado: 'estructura clásica de anterioridad temporal', ejemplo: 'Kui helistasin, oli ta magama läinud.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Kui ma tulin, ta on juba läinud.',
        correcto: 'Kui ma tulin, oli ta juba läinud.',
        explicacion: 'Si el marco temporal principal está en pasado ("Kui ma tulin" = Cuando vine), la acción anterior debe ir con "oli" (había) y no con "on" (ha).'
      }
    ],
    dialogo: {
      contexto: 'Explicando por qué no se pudo asistir a una reunión ayer',
      lineas: [
        { hablante: 'Juhataja', et: 'Miks sa eile kliendiga ei kohtunud?', es: '¿Por qué no te reuniste ayer con el cliente?' },
        { hablante: 'Arendaja', et: 'Kui ma kontorisse jõudsin, oli klient kahjuks juba lennujaama sõitnud.', es: 'Cuando llegué a la oficina, el cliente lamentablemente ya se había ido al aeropuerto.' },
        { hablante: 'Juhataja', et: 'Selge, ma ei olnud tema varasemast lennust kuulnud.', es: 'Entendido, yo no había oído hablar de su vuelo adelantado.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Qué auxiliar utiliza el Pluscuamperfecto (Enneminevik) delante del participio "-nud"?',
        opciones: ['El pasado del verbo olema: olin, olid, oli, olime, olite, olid', 'El presente: olen, oled, on', 'El verbo saama'],
        correcta: 0,
        explicacion: 'El Pluscuamperfecto se forma siempre con el pasado de "olema" (olin, olid, oli...) + el participio en "-nud".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo traduces "Yo no había oído hablar de eso antes"?',
        opciones: ['Ma ei olnud (polnud) sellest varem kuulnud.', 'Ma ei kuulnud sellest homme.', 'Ma ei olen sellest kuulnud.'],
        correcta: 0,
        explicacion: '"Ei olnud / polnud" + "kuulnud" expresa con exactitud "no había oído".'
      },
      {
        nivel: 'B1',
        pregunta: 'Completa la secuencia temporal: "Kui me kinno jõudsime, _____ film juba _____." (Cuando llegamos al cine, la película ya había empezado — algama → alanud)',
        opciones: ['oli / alanud', 'on / alanud', 'oli / algas'],
        correcta: 0,
        explicacion: 'Como la llegada ocurrió en el pasado ("jõudsime"), el inicio previo de la película va en Pluscuamperfecto: "oli juba alanud".'
      }
    ]
  },

  'tulevik-aspekt': {
    anatomia: {
      formula: 'Verbo en Presente + Objeto Total (Genitivo/Nominativo)  |  o Adverbio Temporal (homme, varsti)  |  o hakkama + -MA',
      explicacion: 'El estonio no tiene un tiempo morfológico de futuro como el español ("comeré"). En su lugar, expresa el futuro con precisión combinando el verbo en presente con el caso del Objeto Directo (Aspecto) o con marcadores léxicos.',
      desglose: [
        { base: 'Presente + Objeto Parcial (Partitivo)', raiz_gen: 'Ma kirjutan kirja (Q3)', sufijo: 'Acción en curso AHORA', resultado: 'Estoy escribiendo una carta (presente)' },
        { base: 'Presente + Objeto Total (Genitivo)', raiz_gen: 'Ma kirjutan kirja (Q2) valmis', sufijo: 'Resultado completo FUTURO', resultado: 'Escribiré / terminaré la carta (futuro)' },
        { base: 'Presente + Adverbio de Futuro', raiz_gen: 'Homme / järgmisel aastal', sufijo: '+ verbo en presente', resultado: 'Homme sõidan Tartusse (Mañana viajaré a Tartu)' },
        { base: 'Futuro Incoativo (Inicio)', raiz_gen: 'hakkama (hakkan, hakkad...)', sufijo: '+ Infinitivo -MA', resultado: 'Hakkan õppima (Voy a empezar a estudiar)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. El Secreto Aspectual: Objeto en Partitivo (Presente) vs Objeto en Genitivo (Futuro)',
        explicacion: 'Con un verbo en presente, si el objeto está en Partitivo la acción ocurre ahora mismo; si pones el objeto en Genitivo (Total), la acción se proyecta automáticamente hacia su culminación en el futuro.',
        ejemplo_et: 'Ma loen raamatut (Leo el libro ahora) vs Ma loen selle raamatu läbi (Leeré este libro entero).',
        ejemplo_es: 'El caso del objeto transforma el presente en futuro perfectivo.'
      },
      {
        titulo: '2. Verbos Intransitivos con Adverbios Temporales',
        explicacion: 'Cuando no hay objeto directo, basta con añadir homme (mañana), ülehomme (pasado mañana), varsti (pronto), kohe (enseguida), järgmisel nädalal (la próxima semana).',
        ejemplo_et: 'Ma helistan sulle varsti tagasi ja homme kohtume kontoris.',
        ejemplo_es: 'Te devolveré la llamada pronto y mañana nos reuniremos en la oficina.'
      },
      {
        titulo: '3. Partículas Perfectivas ("ära", "valmis", "läbi") que refuerzan el Futuro',
        explicacion: 'Añadir partículas de culminación al verbo en presente indica que la tarea quedará 100% terminada.',
        ejemplo_et: 'Ma teen selle töö täna ära ja saadan raporti valmis.',
        ejemplo_es: 'Dejaré hecho este trabajo hoy y enviaré el informe terminado.'
      }
    ],
    regimen_clave: [
      { termino: 'homme / ülehomme / varsti / kohe', significado: 'mañana / pasado mañana / pronto / enseguida', ejemplo: 'Kohtume varsti!' },
      { termino: 'hakkama + -MA', significado: 'ir a empezar a hacer algo en el futuro', ejemplo: 'Hakkan kohe kodeerima.' },
      { termino: 'ära / valmis / läbi + Genitivo', significado: 'partículas de culminación futura', ejemplo: 'Teen selle kohe ära.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Buscar un verbo auxiliar obligatorio tipo "will" para todas las frases.',
        correcto: 'Usar el Presente simple apoyado por el Objeto Total o un adverbio temporal.',
        explicacion: 'El verbo "saama + -ma" (saab olema) es un calco del alemán ("wird sein") que en estonio solo se usa en estilo literario elevado; en la vida diaria se usa el presente ("Homme on ilus ilm").'
      }
    ],
    dialogo: {
      contexto: 'Acordando entregas antes de cerrar la jornada',
      lineas: [
        { hablante: 'Kliendihaldur', et: 'Millal sa vastad kliendi kirjale ja parandad selle vea?', es: '¿Cuándo responderás a la carta del cliente y corregirás ese error?' },
        { hablante: 'Arendaja', et: 'Ma parandan vea kohe ära ja homme hommikul saadan kliendile uue versiooni.', es: 'Corregiré el error ahora mismo y mañana por la mañana enviaré al cliente la nueva versión.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo se dice de forma natural en estonio "Mañana estaré en casa"?',
        opciones: ['Homme ma olen kodus.', 'Homme ma saan olema kodus.', 'Homme ma olin kodus.'],
        correcta: 0,
        explicacion: 'En estonio el presente del verbo acompañado de un adverbio de tiempo ("Homme ma olen kodus") expresa el futuro con total naturalidad.'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cuál de estas dos oraciones en presente expresa una promesa de resultado FUTURO ("Terminaré de construir la casa")?',
        opciones: ['Ma ehitan maja valmis (Objeto Total + valmis)', 'Ma ehitan praegu maja (en curso)', 'Ma ei ehita maja'],
        correcta: 0,
        explicacion: 'La combinación de verbo en presente + objeto total + adverbio perfectivo "valmis" proyecta la culminación de la acción al futuro.'
      },
      {
        nivel: 'B1',
        pregunta: 'Quieres decir "El próximo año voy a empezar a estudiar programación". ¿Qué estructura usas?',
        opciones: [
          'Järgmisel aastal hakkan ma programmeerimist õppima.',
          'Järgmisel aastal hakkan ma programmeerimist õppida.',
          'Järgmisel aastal olin ma programmeerimist õppinud.'
        ],
        correcta: 0,
        explicacion: 'La perífrasis incoativa de futuro se construye con el presente de "hakkama" ("hakkan") + el infinitivo en -MA ("õppima").'
      }
    ]
  },

  'umbisikuline': {
    anatomia: {
      formula: 'Raíz de la 4.ª Forma (-TUD/-DUD)  →  Presente: -TAKSE / -DAKSE (Neg: ei -ta/-da)  |  Pasado: -TI / -DI (Neg: ei -tud/-dud)',
      explicacion: 'La Voz Impersonal (Umbisikuline tegumood) es omnipresente en Estonia: carteles públicos, noticias, documentación IT, leyes y conversación diaria. Equivale al "se hace / se habla / la gente hace" cuando el agente es humano pero no se especifica quién.',
      desglose: [
        { base: 'Presente Afirmativo', raiz_gen: 'tehtud (hacer) / loetud (leer)', sufijo: '-takse / -dakse (o -akse)', resultado: 'tehakse (se hace), loetakse (se lee)' },
        { base: 'Presente Negativo', raiz_gen: 'ei + raíz pasiva', sufijo: '-ta / -da', resultado: 'ei tehta (no se hace), ei loeta (no se lee)' },
        { base: 'Pasado Afirmativo', raiz_gen: 'raíz pasiva', sufijo: '-ti / -di', resultado: 'tehti (se hizo), loeti (se leyó)' },
        { base: 'Pasado Negativo', raiz_gen: 'ei + participio 4.ª forma', sufijo: '-tud / -dud', resultado: 'ei tehtud (no se hizo), ei loetud' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Costumbres generales, idiomas y normas ("En Estonia se habla estonio")',
        explicacion: 'Describe lo que se acostumbra hacer en un país, empresa o comunidad.',
        ejemplo_et: 'Eestis räägitakse eesti keelt ja digitaalseid teenuseid kasutatakse iga päev.',
        ejemplo_es: 'En Estonia se habla estonio y los servicios digitales se utilizan todos los días.'
      },
      {
        titulo: '2. Carteles comerciales, avisos de servicio y arquitectura IT',
        explicacion: 'Indica horarios de apertura/cierre y procesos del sistema donde no importa qué empleado o servidor ejecuta la acción.',
        ejemplo_et: 'Pood avatakse kell üheksa ja suletakse kell kümme. Andmed krüpteeritakse automaatselt.',
        ejemplo_es: 'La tienda se abre a las nueve y se cierra a las diez. Los datos se encriptan automáticamente.'
      },
      {
        titulo: '3. Regla Sintáctica del Objeto en Voz Impersonal',
        explicacion: 'En voz impersonal NO hay sujeto gramatical; el sustantivo afectado es un OBJETO DIRECTO. Por eso, si es total va en Nominativo (jamás en Genitivo), y si es negativo o en proceso va en Partitivo.',
        ejemplo_et: 'Eile avati uus sild (Nominativo total) vs Silda veel ehitatakse (Partitivo en proceso).',
        ejemplo_es: 'Ayer se inauguró el nuevo puente vs El puente aún se está construyendo.'
      }
    ],
    regimen_clave: [
      { termino: 'räägitakse / öeldakse / arvatakse', significado: 'se habla / se dice / se opina', ejemplo: 'Öeldakse, et...' },
      { termino: 'avatakse / suletakse / müüakse', significado: 'se abre / se cierra / se vende', ejemplo: 'Siin müüakse pileteid.' },
      { termino: 'tehakse / tehti / on tehtud', significado: 'se hace / se hizo / ha sido hecho', ejemplo: 'Otsus tehti eile.' },
      { termino: 'ei tehta (pres.) vs ei tehtud (pas.)', significado: 'no se hace vs no se hizo', ejemplo: 'Siin ei suitsetata.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Eile ehitati uue maja (usando Genitivo para el objeto total en impersonal).',
        correcto: 'Eile ehitati uus maja (Nominativo).',
        explicacion: 'Regla de examen B1/B2: con un verbo en voz impersonal (-takse / -ti), el Objeto Total singular va SIEMPRE en Nominativo ("uus maja"), nunca en Genitivo.'
      },
      {
        incorrecto: 'Siin ei räägitakse.',
        correcto: 'Siin ei räägita.',
        explicacion: 'Al negar el presente impersonal con "ei", la terminación "-takse/-dakse" se acorta siempre a "-ta/-da": "ei räägita", "ei tehta", "ei avata".'
      }
    ],
    dialogo: {
      contexto: 'Consultando el estado de una actualización de servidores',
      lineas: [
        { hablante: 'Klient', et: 'Vabandust, miks veebileht praegu ei avane? Kas tehakse hooldustöid?', es: 'Disculpe, ¿por qué no abre ahora la página web? ¿Se están haciendo trabajos de mantenimiento?' },
        { hablante: 'IT-tugi', et: 'Jah, servereid uuendatakse praegu. Vana versioon suleti kell kuus ja uus süsteem käivitatakse kümne minuti pärast.', es: 'Sí, los servidores se están actualizando ahora. La versión antigua se cerró a las seis y el nuevo sistema se pondrá en marcha en diez minutos.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Ves un cartel en la puerta de una tienda en Tallin que dice: "Pood avatakse kell 9.00". ¿Qué significa "avatakse"?',
        opciones: ['Se abre (presente impersonal)', 'Se cerró ayer', 'No se abre'],
        correcta: 0,
        explicacion: 'La terminación "-takse" marca el presente afirmativo de la voz impersonal: "Pood avatakse" = "La tienda se abre".'
      },
      {
        nivel: 'A2',
        pregunta: 'Si el presente impersonal afirmativo es "räägitakse" (se habla) y "suitsetatakse" (se fuma), ¿cómo son sus formas negativas en presente con "ei"?',
        opciones: ['ei räägita / ei suitsetata', 'ei räägitakse / ei suitsetatakse', 'ei räägitud / ei suitsetatud'],
        correcta: 0,
        explicacion: 'En el presente negativo impersonal, "-takse" pierde "-kse" y queda en "-ta / -da": "ei räägita", "ei suitsetata".'
      },
      {
        nivel: 'B1',
        pregunta: 'Completa la oración en pasado impersonal afirmativo: "Eile _____ koosolekul tähtis otsus." (Ayer se tomó una decisión importante en la reunión — tegema)',
        opciones: ['tehti', 'tehakse', 'ei tehtud'],
        correcta: 0,
        explicacion: '"Tehti" es el pasado impersonal afirmativo (-ti) de "tegema", y su objeto total singular ("tähtis otsus") va en Nominativo.'
      }
    ]
  },

  'tingiv-ja-kaskiv': {
    anatomia: {
      formula: 'Condicional (Tingiv): Raíz -DA + -KS (-ksin, -ksid, -ks...)  |  Imperativo (Käskiv): 2sg Raíz Pura (Neg: ära) / 2pl -GE/-KE (Neg: ärge)',
      explicacion: 'El Modo Condicional (-ks) es la clave de la cortesía estonia ("Quisiera...", "¿Podrías...?") y de las hipótesis ("Si tuviera tiempo, iría"). El Modo Imperativo expresa órdenes, consejos o instrucciones.',
      desglose: [
        { base: 'Condicional Presente', raiz_gen: 'soovi- / taha- / saa-', sufijo: '+ -ksin o -ks (universal)', resultado: 'Ma sooviksin / Ma tahaks kohvi' },
        { base: 'Imperativo 2.ª Singular (Tú)', raiz_gen: 'Raíz de Presente 1sg sin -n', sufijo: 'Neg: Ära + raíz!', resultado: 'Tule! Vaata! / Ära mine!' },
        { base: 'Imperativo 2.ª Plural / Usted (Teie)', raiz_gen: 'Raíz de Infinitivo -DA', sufijo: '+ -GE / -KE (Neg: Ärge ...-ge)', resultado: 'Tulge! Vaadake! / Ärge minge!' },
        { base: 'Imperativo 1.ª Plural (Nosotros)', raiz_gen: '1pl Presente o Lähme', sufijo: '-me / -kem', resultado: 'Lähme! Teeme nii! (¡Vamos! ¡Hagamos así!)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Cortesía Diplomática y Pedidos en Restaurantes / Oficinas (-ks / -ksin)',
        explicacion: 'En el habla cotidiana estonia, las terminaciones personales (-ksin, -ksid) suelen simplificarse a solo "-ks" con el pronombre (Ma tahaks, Kas sa saaks...?), aunque ambas formas son correctas.',
        ejemplo_et: 'Ma sooviksin tassi kohvi. Kas te saaksite mind palun aidata?',
        ejemplo_es: 'Quisiera una taza de café. ¿Podría usted por favor ayudarme?'
      },
      {
        titulo: '2. Oraciones Condicionales Hipotéticas con "Kui... siis..."',
        explicacion: 'En estonio, TANTO la cláusula con "kui" (si...) COMO la consecuencia llevan el sufijo condicional "-ks".',
        ejemplo_et: 'Kui mul oleks rohkem vaba aega, siis ma reisiksin ümber maailma.',
        ejemplo_es: 'Si yo tuviera más tiempo libre, entonces viajaría alrededor del mundo.'
      },
      {
        titulo: '3. El Imperativo Afirmativo y Prohibiciones con "Ära / Ärge"',
        explicacion: 'En imperativo NUNCA se niega con "ei"; se usa exclusivamente "Ära...!" para tú y "Ärge...-ge/-ke!" para vosotros o usted formal.',
        ejemplo_et: 'Ava fail ja vaata koodi, aga ära kustuta midagi! Palun istuge ja ärge muretsege!',
        ejemplo_es: '¡Abre el archivo y mira el código, pero no borres nada! ¡Por favor siéntese y no se preocupe!'
      }
    ],
    regimen_clave: [
      { termino: 'Ma sooviksin / Ma tahaksin (tahaks)', significado: 'Me gustaría / Quisiera (cortesía)', ejemplo: 'Ma tahaksin küsida.' },
      { termino: 'Kas sa saaksid / Kas te võiksite...?', significado: '¿Podrías tú / Podría usted...?', ejemplo: 'Kas sa saaksid helistada?' },
      { termino: 'Tule! → Tulge! / Vaata! → Vaadake!', significado: '¡Ven! → ¡Vengan! / ¡Mira! → ¡Miren!', ejemplo: 'Palun oodake hetk!' },
      { termino: 'Ära tee! (2sg) / Ärge tehke! (2pl/Ud.)', significado: '¡No hagas! / ¡No hagan / No haga!', ejemplo: 'Ära muretse! (¡No te preocupes!)' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ei mine sinna! / Ei muretse!',
        correcto: 'Ära mine sinna! / Ära muretse!',
        explicacion: 'Para prohibir o dar una orden negativa en imperativo jamás se usa "ei"; se usa siempre "Ära" (singular) o "Ärge" (plural/formal).'
      },
      {
        incorrecto: 'Vaata -> Vaatage! (usando la raíz del presente para el imperativo formal).',
        correcto: 'Vaata! (tú) -> Vaadake! (usted/vosotros, desde el infinitivo -da "vaadata").',
        explicacion: 'El imperativo singular sale del presente ("ma vaatan" → "Vaata!"), pero el imperativo plural/formal sale de la raíz del infinitivo -DA ("vaadata" → "Vaadake!", "teha" → "Tehke!", "minna" → "Minge!").'
      }
    ],
    dialogo: {
      contexto: 'Atención al cliente en una oficina bancaria de Tallin',
      lineas: [
        { hablante: 'Teller', et: 'Tere päevast! Palun astuge edasi ja võtke istet. Kuidas ma saaksin teid täna aidata?', es: '¡Buenas tardes! Por favor pase adelante y tome asiento. ¿Cómo podría ayudarle hoy?' },
        { hablante: 'Klient', et: 'Tere! Ma sooviksin avada uue ettevõtte konto. Kas te võiksite mulle tingimusi selgitada?', es: '¡Hola! Quisiera abrir una nueva cuenta de empresa. ¿Podría explicarme las condiciones?' },
        { hablante: 'Teller', et: 'Muidugi! Palun pange oma ID-kaart lugejasse ja ärge võtke seda välja enne, kui ekraanil on kinnitus.', es: '¡Por supuesto! Por favor ponga su tarjeta de identidad en el lector y no la saque antes de que haya confirmación en la pantalla.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo le dices amablemente a un amigo "¡No te preocupes!" (muretsema → presente: ma muretsen)?',
        opciones: ['Ei muretse!', 'Ära muretse!', 'Pole muretse!'],
        correcta: 1,
        explicacion: 'El imperativo negativo de 2.ª persona singular se forma siempre con "Ära" + la raíz de presente: "Ära muretse!".'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres pedir ayuda de forma muy educada usando el modo condicional: "¿Podrías ayudarme?". ¿Cuál es la opción correcta?',
        opciones: ['Kas sa saaksid mind aidata?', 'Kas sa said mind aidata?', 'Kas sa saad mind aitama?'],
        correcta: 0,
        explicacion: '"Saaksid" lleva el marcador condicional "-ks-" de cortesía acompañado del infinitivo -da ("aidata").'
      },
      {
        nivel: 'B1',
        pregunta: 'Sabiendo que el verbo "tegema" tiene infinitivo -da "teha" y presente "ma teen", ¿cuáles son sus dos formas de imperativo ("¡Haz tú!" y "¡Haga usted / Hagan ustedes!")?',
        opciones: ['Tee! y Tehke!', 'Tee! y Teege!', 'Tehe! y Tehke!'],
        correcta: 0,
        explicacion: 'El imperativo singular viene del presente ("teen" → "Tee!") y el plural/formal viene de la raíz del infinitivo -da ("teha" → "Tehke!").'
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BLOQUE 3: PRONOMBRES Y POSESIVOS (ASESÕNAD JA OMA)
  // ═══════════════════════════════════════════════════════════════════════════
  'isikulised-asesonad': {
    anatomia: {
      formula: 'Forma Corta Átona (ma, sa, ta, me, te, nad)  vs  Forma Larga Tónica (mina, sina, tema, meie, teie, nemad)',
      explicacion: 'Los 6 pronombres personales estonios se declinan en los 14 casos igual que los sustantivos, pero en Nominativo, Genitivo y Casos Locales Exteriores poseen una forma corta (para habla fluida neutral) y una forma larga (para énfasis o contraste). Además, "tema / ta" no tiene género: significa tanto "él" como "ella".',
      desglose: [
        { base: 'Nominativo (Sujeto)', raiz_gen: 'Corta: ma, sa, ta, me, te, nad', sufijo: 'Larga: mina, sina, tema, meie, teie, nemad', resultado: 'Ma töötan vs MINA töötan!' },
        { base: 'Genitivo (Posesivo)', raiz_gen: 'minu (mu), sinu (su), tema (ta)', sufijo: 'meie (me), teie (te), nende', resultado: 'minu auto / nende maja' },
        { base: 'Partitivo (Objeto Directo)', raiz_gen: 'mind, sind, teda', sufijo: 'meid, teid, neid', resultado: 'Ta ootab mind (Me espera)' },
        { base: 'Adesivo (Tener — Mul on)', raiz_gen: 'mul (minul), sul (sinul), tal (temal)', sufijo: 'meil, teil, neil', resultado: 'Mul on aega / Neil on koosolek' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. ¿Cuándo usar la Forma Corta (ma, sa, ta) y cuándo la Forma Larga (mina, sina, tema)?',
        explicacion: 'En el 85% de las frases normales se usa la forma corta ("Ma elan Tallinnas"). La forma larga se reserva para responder "¿Quién?" ("Kes? — Mina!"), marcar contraste ("Mina töötan, aga tema puhkab") o tras conjunciones.',
        ejemplo_et: 'Ma lähen poodi, aga sina jää koju!',
        ejemplo_es: 'Yo voy a la tienda, ¡pero tú quédate en casa!'
      },
      {
        titulo: '2. Los Pronombres en Partitivo como Objeto Directo (mind, sind, teda, meid, teid, neid)',
        explicacion: 'Cuando una persona es el objeto directo de un verbo (ver, amar, ayudar, esperar, escuchar a alguien), en estonio los pronombres personales van casi siempre en Partitivo.',
        ejemplo_et: 'Ma armastan sind, ootan teda ja aitan teid hea meelega.',
        ejemplo_es: 'Te amo, lo/la espero y os/les ayudo con mucho gusto.'
      },
      {
        titulo: '3. El Uso Formal de Cortesía: "Teie / te" (Usted)',
        explicacion: 'Al igual que en francés ("vous") o alemán ("Sie"), en estonio formal se trata a una sola persona de "Teie / te" con el verbo en 2.ª persona del plural (-te / -ge).',
        ejemplo_et: 'Kuidas te elate ja kas te soovite kohvi?',
        ejemplo_es: '¿Cómo está usted y desea usted café?'
      }
    ],
    regimen_clave: [
      { termino: 'ma / sa / ta / me / te / nad', significado: 'pronombres sujeto neutros de uso diario', ejemplo: 'Ta on minu kolleeg.' },
      { termino: 'mind / sind / teda / meid / teid / neid', significado: 'me / te / lo,la / nos / os,les / los,las (Partitivo)', ejemplo: 'Kas sa kuuled mind?' },
      { termino: 'mulle / sulle / talle / meile / teile / neile', significado: 'a mí / a ti / a él,ella... (Alativo -le)', ejemplo: 'Helista mulle!' },
      { termino: 'minuga / sinuga / temaga / meiega', significado: 'conmigo / contigo / con él,ella / con nosotros (-ga)', ejemplo: 'Tule minuga kaasa!' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma näen sina / Ma aitan tema.',
        correcto: 'Ma näen sind / Ma aitan teda.',
        explicacion: 'Los pronombres personales en función de objeto directo van en Partitivo ("mind, sind, teda, meid, teid, neid"), jamás en Nominativo.'
      },
      {
        incorrecto: 'Mul on külm -> Minu on külm.',
        correcto: 'Mul on külm / Mul on janu / Mul on kiire.',
        explicacion: 'Las sensaciones físicas y estados ("tengo frío, sed, hambre, prisa") se construyen con Adesivo (-l): "Mul on külm".'
      }
    ],
    dialogo: {
      contexto: 'Encuentro casual entre amigos en la Plaza de la Libertad (Vabaduse väljak)',
      lineas: [
        { hablante: 'Kertu', et: 'Tere, Martin! Ma ei näinud sind üldse! Kuhu sa kiirustad?', es: '¡Hola, Martin! ¡No te vi en absoluto! ¿A dónde vas con tanta prisa?' },
        { hablante: 'Martin', et: 'Tere! Mul on natuke kiire, sest minu õde ootab mind kohvikus. Tule meiega!', es: '¡Hola! Tengo un poco de prisa, porque mi hermana me espera en la cafetería. ¡Ven con nosotros!' },
        { hablante: 'Kertu', et: 'Tulen hea meelega teiega kaasa!', es: '¡Voy con mucho gusto con vosotros!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo preguntas en una videollamada "¿Me escuchas / Me oyes?" (kuulma → kuuled)?',
        opciones: ['Kas sa kuuled mina?', 'Kas sa kuuled mind?', 'Kas sa kuuled mulle?'],
        correcta: 1,
        explicacion: 'El objeto directo del verbo "kuulma" (oír/escuchar) exige el pronombre en Partitivo: "mind".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Qué forma de pronombre se usa para expresar contraste enfático en "¿Quién pagó la cuenta? — ¡YO la pagué, no él!"?',
        opciones: ['Mina maksin, mitte tema!', 'Ma maksin, mitte ta!', 'Mind maksin, mitte teda!'],
        correcta: 0,
        explicacion: 'Las formas largas tónicas ("mina, sina, tema, meie, teie, nemad") se utilizan siempre que hay énfasis o contraste directo.'
      },
      {
        nivel: 'B1',
        pregunta: 'Completa la frase con los casos correctos de "tema" (él/ella): "Ma nägin _____ eile, helistasin _____ täna ja lähen homme _____ kohtuma."',
        opciones: ['teda (Part.) / talle (Alat.) / temaga (Comit.)', 'tema / temale / temata', 'teda / temalt / temas'],
        correcta: 0,
        explicacion: '"Nägema" rige Partitivo (teda), "helistama" rige Alativo (talle) y "kohtuma" rige Comitativo (temaga).'
      }
    ]
  },

  'posesivo-oma': {
    anatomia: {
      formula: 'Sujeto de la Oración = Dueño del Objeto  →  100% Obligatorio OMA (en lugar de minu, sinu, tema, meie, teie, nende)',
      explicacion: 'La Regla de Oro del posesivo reflexivo "oma" es una de las señas de identidad del estonio: siempre que el sujeto que realiza la acción sea también el propietario del objeto, se debe usar "oma". En 3.ª persona ("ta / nad"), cambiar "oma" por "tema / nende" cambia por completo el dueño.',
      desglose: [
        { base: '1.ª y 2.ª Persona (Sujeto = Dueño)', raiz_gen: 'Ma armastan oma tööd', sufijo: '(No "minu tööd")', resultado: 'Yo amo mi (propio) trabajo' },
        { base: '3.ª Persona Reflexiva (Propio)', raiz_gen: 'Peeter müüb OMA autot', sufijo: 'Dueño = Peeter', resultado: 'Peeter vende su propio coche' },
        { base: '3.ª Persona Externa (De otro)', raiz_gen: 'Peeter müüb TEMA autot', sufijo: 'Dueño = Otra persona', resultado: 'Peeter vende el coche de él/ella (ajeno)' },
        { base: 'Posición de Sujeto (Prohibido oma)', raiz_gen: 'Minu / Tema auto on uus', sufijo: 'El dueño no es sujeto previo', resultado: 'Mi / Su coche es nuevo' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Uso Reflexivo Universal para las 6 Personas (ma, sa, ta, me, te, nad → oma)',
        explicacion: 'A diferencia del español ("mi, tu, su, nuestro"), en estonio "oma" sirve para todas las personas cuando el sujeto actúa sobre lo suyo.',
        ejemplo_et: 'Ma võtan oma koti, sa võtad oma koti ja nemad võtavad oma kotid.',
        ejemplo_es: 'Yo tomo mi bolso, tú tomas tu bolso y ellos toman sus bolsos.'
      },
      {
        titulo: '2. Eliminación Total de Ambigüedad en 3.ª Persona (oma vs tema / nende)',
        explicacion: 'En español "María llamó a su madre" es ambiguo. En estonio es quirúrgico: "Maria helistas oma emale" (a su propia madre) vs "Maria helistas tema emale" (a la madre de otra persona).',
        ejemplo_et: 'Jüri unustas oma parooli, aga leidis kolleegi laualt tema võtmed.',
        ejemplo_es: 'Jüri olvidó su propia contraseña, pero encontró en la mesa del colega las llaves de este.'
      },
      {
        titulo: '3. ¿Cuándo es INVARIABLE "oma" y cuándo SE DECLINA?',
        explicacion: 'Cuando "oma" significa simplemente "mi/tu/su", es INVARIABLE en todos los casos ("elan oma uues majas"). Solo se declina ("omal / omale / omast") cuando significa enfáticamente "propio por cuenta propia" (ej. "omal käel" = por cuenta propia).',
        ejemplo_et: 'Ma elan oma uues korteris ja räägin oma parima sõbraga.',
        ejemplo_es: 'Vivo en mi nuevo apartamento y hablo con mi mejor amigo ("oma" queda invariable).'
      }
    ],
    regimen_clave: [
      { termino: 'Ma ... oma [objeto]', significado: 'Yo [verbo] mi propio [objeto]', ejemplo: 'Ma teen oma tööd.' },
      { termino: 'Ta ... oma vs Ta ... tema', significado: 'su propio (del sujeto) vs de él/ella (de otro)', ejemplo: 'Ta sõidab oma autoga.' },
      { termino: 'oma (invariable delante de sustantivo)', significado: 'no añade sufijos de caso en uso normal', ejemplo: 'oma majas, oma sõbrale' },
      { termino: 'omal käel / omal vastutusel', significado: 'por cuenta propia / bajo propia responsabilidad', ejemplo: 'Õppisin eesti keelt omal käel.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma räägin minu emaga / Ma armastan minu naist.',
        correcto: 'Ma räägin oma emaga / Ma armastan oma naist.',
        explicacion: 'Como "Ma" (yo) es el sujeto de la oración y también el dueño, el estonio natural exige usar "oma" en lugar de "minu".'
      },
      {
        incorrecto: 'Oma vend elab Tartus (al inicio como sujeto).',
        correcto: 'Minu vend elab Tartus.',
        explicacion: 'Cuando el objeto poseído ES el sujeto mismo de la oración ("Mi hermano vive en Tartu"), no hay otro sujeto previo, por lo que ahí debes usar "Minu / Sinu / Tema".'
      }
    ],
    dialogo: {
      contexto: 'Malentendido resuelto con "oma" y "tema" en el aparcamiento',
      lineas: [
        { hablante: 'Lauri', et: 'Kas Andres sõitis täna hommikul tööle oma uue autoga?', es: '¿Andres vino hoy por la mañana al trabajo en su propio coche nuevo?' },
        { hablante: 'Piret', et: 'Ei, tema oma auto on remondis. Ta laenas venna auto ja tuli tööle tema autoga.', es: 'No, su propio coche está en el taller. Pidió prestado el coche del hermano y vino al trabajo con el coche de él.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Quieres decir en estonio "Yo vivo en mi apartamento" (korter → Inesivo: korteris). ¿Cuál es la forma más natural?',
        opciones: ['Ma elan oma korteris.', 'Ma elan minu korteris.', 'Ma elan omal korteris.'],
        correcta: 0,
        explicacion: 'Como el sujeto ("Ma") es el propietario del apartamento, se usa el reflexivo invariable "oma": "Ma elan oma korteris".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Qué significa exactamente la frase "Kati jalutab pargis tema koeraga"?',
        opciones: [
          'Kati pasea en el parque con el perro de otra persona (de él o de ella, no el perro de Kati)',
          'Kati pasea con su propio perro',
          'Kati no tiene perro'
        ],
        correcta: 0,
        explicacion: 'Si fuera el perro de Kati, diría "oma koeraga". Al decir "tema koeraga", indica inequívocamente que el perro pertenece a un tercero.'
      },
      {
        nivel: 'B1',
        pregunta: '¿En cuál de estas posiciones NO se puede usar "oma" por sí solo y debes usar "Minu / Sinu / Tema"?',
        opciones: [
          'Cuando el sustantivo poseído es el SUJETO de la oración: "Minu sõber töötab siin"',
          'Cuando es objeto directo: "Ma aitan oma sõpra"',
          'Cuando lleva sufijo comitativo: "Ma lähen oma sõbraga"'
        ],
        correcta: 0,
        explicacion: 'En el sujeto principal de la oración ("Minu sõber...") no existe un antecedente al cual "oma" pueda referirse reflexivamente.'
      }
    ]
  },

  'iseseisvad-omastavad': {
    anatomia: {
      formula: 'Singular: minu / sinu / tema / meie / teie / nende + OMA  |  Plural: ... + OMAD',
      explicacion: 'Para formar los pronombres posesivos independientes ("el mío, el tuyo, el suyo" / "los míos, los tuyos, los suyos"), el estonio une el genitivo del pronombre personal con la palabra "oma" (si el objeto es singular) u "omad" (si son varios objetos).',
      desglose: [
        { base: 'Pregunta Rectora Singular', raiz_gen: 'Kelle oma see on?', sufijo: '¿De quién es esto?', resultado: 'See on minu oma (Es el mío / Es mío)' },
        { base: 'Pregunta Rectora Plural', raiz_gen: 'Kelle omad need on?', sufijo: '¿De quién son estos?', resultado: 'Need on meie omad (Son los nuestros)' },
        { base: 'Con Nombres Propios', raiz_gen: '[Nombre en Genitivo] + oma/omad', sufijo: 'Martini oma / Kati omad', resultado: 'See arvuti on Martini oma (Es el de Martin)' },
        { base: 'Declinación en otros casos', raiz_gen: 'minu omas / minu omaga', sufijo: 'oma recibe el sufijo del caso', resultado: 'Sõidame sinu omaga! (¡Viajemos en el tuyo!)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Responder a "¿De quién es esto?" (Kelle oma see on?)',
        explicacion: 'En predicados de propiedad sin repetir el sustantivo, es obligatorio añadir "oma" (singular) u "omad" (plural) tras el poseedor en genitivo.',
        ejemplo_et: 'Kelle oma see telefon on? — See on minu oma, aga need võtmed on sinu omad.',
        ejemplo_es: '¿De quién es este teléfono? — Este es el mío, pero estas llaves son las tuyas.'
      },
      {
        titulo: '2. Evitar la repetición de un sustantivo ya mencionado ("Mi coche es viejo, pero el tuyo es nuevo")',
        explicacion: 'Cuando el sustantivo se omite en la segunda cláusula, "oma / omad" actúa como núcleo nominal y puede declinarse en cualquiera de los 14 casos.',
        ejemplo_et: 'Minu arvuti töötab aeglaselt, aga sinu oma on väga kiire. Teeme tööd sinu omaga!',
        ejemplo_es: 'Mi ordenador funciona lento, pero el tuyo es muy rápido. ¡Trabajemos con el tuyo!'
      }
    ],
    regimen_clave: [
      { termino: 'Kelle oma see on? / Kelle omad need on?', significado: '¿De quién es esto? / ¿De quién son estos?', ejemplo: 'Kelle oma see tass on?' },
      { termino: 'minu oma / sinu oma / tema oma', significado: 'el mío / el tuyo / el suyo (singular)', ejemplo: 'See kohv on minu oma.' },
      { termino: 'meie omad / teie omad / nende omad', significado: 'los nuestros / los vuestros / los suyos (plural)', ejemplo: 'Need kohvrid on meie omad.' },
      { termino: 'sinu omaga / minu omas', significado: 'con el tuyo / en el mío (declinados)', ejemplo: 'Lähme täna minu omaga!' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Need võtmed on minu oma.',
        correcto: 'Need võtmed on minu omad.',
        explicacion: 'Si el objeto poseído está en plural ("need võtmed" = estas llaves), "oma" debe llevar obligatoriamente la marca de plural "-d": "minu omad".'
      },
      {
        incorrecto: 'Kelle see on? — See on minu.',
        correcto: 'Kelle oma see on? — See on minu oma.',
        explicacion: 'En estonio natural no se deja el genitivo "minu" colgando solo al final de la frase; se apoya siempre en el núcleo "oma / omad".'
      }
    ],
    dialogo: {
      contexto: 'Recogiendo abrigos y paraguas al salir de una reunión',
      lineas: [
        { hablante: 'Liina', et: 'Vabandust, kelle oma see must vihmavari siin ukse juures on?', es: 'Disculpen, ¿de quién es este paraguas negro aquí junto a la puerta?' },
        { hablante: 'Tanel', et: 'See must on minu oma, aga need kaks sinist on vist külaliste omad.', es: 'Ese negro es el mío, pero esos dos azules son probablemente los de los invitados.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Ves una taza de café sobre la mesa de la oficina y quieres preguntar "¿De quién es esta taza?". ¿Cómo se pregunta en estonio?',
        opciones: ['Kelle oma see tass on?', 'Kes oma see tass on?', 'Mis oma see tass on?'],
        correcta: 0,
        explicacion: 'La pregunta de propiedad se formula siempre con el Genitivo de "kes" ("Kelle") + "oma": "Kelle oma see on?".'
      },
      {
        nivel: 'A2',
        pregunta: 'Te preguntan: "Kelle omad need raamatud on?" (¿De quién son estos libros?). ¿Cómo respondes "Son los nuestros"?',
        opciones: ['Need on meie omad.', 'Need on meie oma.', 'Need on meil.'],
        correcta: 0,
        explicacion: 'Como "need raamatud" es plural, el posesivo independiente pluraliza a "omad": "meie omad".'
      },
      {
        nivel: 'B1',
        pregunta: 'Tu coche no arranca y le dices a tu pareja: "¡Vayamos hoy en el tuyo!". ¿Cómo declinas "sinu oma" en Comitativo (-ga)?',
        opciones: ['Sõidame täna sinu omaga!', 'Sõidame täna sinuga oma!', 'Sõidame täna sinu omaks!'],
        correcta: 0,
        explicacion: 'En el pronombre posesivo independiente, "sinu" queda en Genitivo y el núcleo "oma" recibe la desinencia del caso: "sinu omaga".'
      }
    ]
  },

  'naitavad-asesonad': {
    anatomia: {
      formula: 'Singular: SEE (Gen: selle / Part: seda)  |  Plural: NEED (Gen: nende / Part: neid)  +  Concordancia en Casos 1–10',
      explicacion: 'El estonio cotidiano utiliza un solo demostrativo principal para singular ("see" = este, ese, aquel) y uno para plural ("need" = estos, esos, aquellos). Cuando acompañan a un sustantivo, deben declinarse y concordar con él en los casos 1 al 10, mientras que en los casos 11 al 14 quedan en Genitivo ("selle / nende").',
      desglose: [
        { base: 'Casos Gramaticales (1–3)', raiz_gen: 'Sg: see / selle / seda', sufijo: 'Pl: need / nende / neid', resultado: 'see maja, selle maja, seda maja' },
        { base: 'Casos Locales Interiores (4–6)', raiz_gen: 'Sg: sellesse / selles / sellest', sufijo: 'Pl: nendesse / nendes / nendest', resultado: 'selles majas, nendes majades' },
        { base: 'Casos Locales Exteriores (7–9)', raiz_gen: 'Sg: sellele / sellel / sellelt', sufijo: 'Pl: nendele / nendel / nendelt', resultado: 'sellel tänaval, nendel tänavatel' },
        { base: 'Casos Finales (11–14: Semiconcordancia)', raiz_gen: 'Sg: selle + Sustantivo(-ni/-na/-ta/-ga)', sufijo: 'Pl: nende + Sustantivo(-ni/-na/-ta/-ga)', resultado: 'selle autoga, nende sõpradega' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Concordancia Total en los Casos 1 al 10 (selles..., sellest..., sellele...)',
        explicacion: 'En estonio no basta con poner el sufijo al sustantivo; el demostrativo "see / need" toma la raíz "selle- / nende-" y copia la misma terminación de caso.',
        ejemplo_et: 'Ma elan selles ilusas linnas ja räägin sellest uuest projektist.',
        ejemplo_es: 'Vivo en esta hermosa ciudad y hablo de este nuevo proyecto.'
      },
      {
        titulo: '2. La Regla de Oro de Presentación: "See on..." y "Need on..."',
        explicacion: 'Para señalar o presentar cosas o personas por primera vez ("Esto es...", "Estos son..."), se usa "See on" para singular y "Need on" para plural.',
        ejemplo_et: 'See on meie uus kontor ja need on minu kolleegid.',
        ejemplo_es: 'Esta es nuestra nueva oficina y estos son mis colegas.'
      },
      {
        titulo: '3. Semiconcordancia en los Casos 11 al 14 (-ni, -na, -ta, -ga)',
        explicacion: 'Recuerda que en Terminativo, Esivo, Abesivo y Comitativo, el demostrativo NO lleva el sufijo final, sino que permanece en Genitivo ("selle / nende").',
        ejemplo_et: 'Ma olen nõus selle otsusega ja lähen reisile nende sõpradega.',
        ejemplo_es: 'Estoy de acuerdo con esta decisión y voy de viaje con estos amigos.'
      }
    ],
    regimen_clave: [
      { termino: 'see / selle / seda', significado: 'este (Nom.) / de este (Gen.) / a este (Part.)', ejemplo: 'Ma tahan seda raamatut.' },
      { termino: 'need / nende / neid', significado: 'estos (Nom.) / de estos (Gen.) / a estos (Part.)', ejemplo: 'Ma tunnen neid inimesi.' },
      { termino: 'selles / sellest / sellele / sellel', significado: 'en este / de este / a este / sobre este', ejemplo: 'Selles kohvikus on hea kohv.' },
      { termino: 'selle ...-ga / nende ...-ga', significado: 'con este ... / con estos ... (demostrativo en Gen.)', ejemplo: 'Sõidan selle bussiga.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma töötan see kontoris.',
        correcto: 'Ma töötan selles kontoris.',
        explicacion: 'Como "kontoris" está en Inesivo (-s), el demostrativo "see" debe concordar obligatoriamente en Inesivo: "selles kontoris".'
      },
      {
        incorrecto: 'Ma räägin sellega inimesega.',
        correcto: 'Ma räägin selle inimesega.',
        explicacion: 'Cuando "see" acompaña a un sustantivo en Comitativo (-ga), el demostrativo va en Genitivo ("selle inimesega"). Solo lleva "-ga" si va solo sin sustantivo ("Olen sellega nõus").'
      }
    ],
    dialogo: {
      contexto: 'Eligiendo portátil nuevo en una tienda de tecnología en Tallin',
      lineas: [
        { hablante: 'Klient', et: 'Kas te saaksite mulle näidata seda hõbedast sülearvutit ja neid musti kõrvaklappe?', es: '¿Podría mostrarme este portátil plateado y estos auriculares negros?' },
        { hablante: 'Müüja', et: 'Muidugi! Selles sülearvutis on uusim protsessor ja nende kõrvaklappidega on heli kristallselge.', es: '¡Por supuesto! En este portátil está el procesador más reciente y con estos auriculares el sonido es cristalino.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cuál es el Partitivo singular de "see" en la frase "Yo quiero comprar este libro (seda raamatut)"?',
        opciones: ['see', 'selle', 'seda'],
        correcta: 2,
        explicacion: 'Las tres formas base de "see" son: Nominativo "see", Genitivo "selle" y Partitivo "seda".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo dices en estonio "En estas habitaciones" (need toad → Inesivo plural: tubades)?',
        opciones: ['Need tubades', 'Nendes tubades', 'Neid tubades'],
        correcta: 1,
        explicacion: 'El demostrativo plural "need" tiene Genitivo "nende" y concuerda en Inesivo añadiendo "-s": "nendes tubades".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cuál es la forma correcta para decir "Viajo con este tren" (see rong → Comitativo: rongiga)?',
        opciones: ['Ma sõidan selle rongiga.', 'Ma sõidan sellega rongiga.', 'Ma sõidan see rongiga.'],
        correcta: 0,
        explicacion: 'En los casos 11 al 14 (-ni, -na, -ta, -ga), el demostrativo delante del sustantivo permanece en Genitivo ("selle rongiga").'
      }
    ]
  },

  'kusivad-asesonad': {
    anatomia: {
      formula: 'Personas: KES? (kelle / keda)  |  Cosas: MIS? (mille / mida)  |  Dual (entre 2): KUMB? (kumma / kumba)  |  Cualidad: MILLINE?',
      explicacion: 'En estonio las palabras interrogativas (que también funcionan como pronombres relativos en oraciones subordinadas) no son invariables: se declinan en los 14 casos anticipando exactamente el caso que debe llevar la respuesta.',
      desglose: [
        { base: 'KES? (¿Quién? — Personas)', raiz_gen: 'Gen: kelle? / Part: keda?', sufijo: 'Casos: kellest? kellele? kellega?', resultado: 'Kellega sa räägid? (¿Con quién hablas?)' },
        { base: 'MIS? (¿Qué? — Objetos y Nombres)', raiz_gen: 'Gen: mille? / Part: mida?', sufijo: 'Casos: milles? millest? millega?', resultado: 'Millest te räägite? (¿De qué hablan?)' },
        { base: 'KUMB? (¿Cuál de los dos?)', raiz_gen: 'Gen: kumma? / Part: kumba?', sufijo: 'Estricto para 2 opciones', resultado: 'Kumba sa eelistad: kohvi või teed?' },
        { base: 'MILLINE? (¿Cómo es / Cuál de muchos?)', raiz_gen: 'Gen: millise? / Part: millist?', sufijo: 'Pide descripción o elección amplia', resultado: 'Milline ilm täna on?' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. La Ley de Simetría Pregunta → Respuesta en los 14 Casos',
        explicacion: 'El sufijo de la pregunta te regala el sufijo de la respuesta: Kellele? (-le) → Sõbrale (-le); Kellest? (-st) → Kliendist (-st); Millega? (-ga) → Rongiga (-ga).',
        ejemplo_et: 'Kellelt sa selle kuulsid? — Ma kuulsin seda oma kolleegilt.',
        ejemplo_es: '¿De quién oíste eso? — Lo oí de mi colega (ambos en Ablativo -lt).'
      },
      {
        titulo: '2. La Distinción Fina: "Kumb?" (exactamente 2) vs "Milline / Mis?" (muchos)',
        explicacion: 'Siempre que elijas o compares entre DOS elementos (dos manos, dos ciudades, café o té), el estonio exige obligatoriamente "Kumb?" (Gen: kumma, Part: kumba).',
        ejemplo_et: 'Sul on kaks pakkumist: kumma pakkumise sa valid ja kumba linna sa kolid?',
        ejemplo_es: 'Tienes dos ofertas: ¿cuál de las dos ofertas eliges y a cuál de las dos ciudades te mudas?'
      },
      {
        titulo: '3. Uso como Pronombres Relativos ("que / quien / el cual") tras una Coma',
        explicacion: 'En estonio, "kes" (para personas) y "mis" (para cosas) se usan después de una coma obligatoria para introducir oraciones relativas ("El hombre que vive aquí...").',
        ejemplo_et: 'See on arendaja, kes kirjutas koodi, ja programm, mida me kasutame.',
        ejemplo_es: 'Este es el desarrollador que escribió el código, y el programa que utilizamos.'
      }
    ],
    regimen_clave: [
      { termino: 'Kes? / Kelle? / Keda?', significado: '¿Quién? / ¿De quién? / ¿A quién?', ejemplo: 'Keda sa ootad?' },
      { termino: 'Mis? / Mille? / Mida?', significado: '¿Qué? / ¿De qué? / ¿Qué (objeto)?', ejemplo: 'Mida sa teed?' },
      { termino: 'Kumb? / Kumma? / Kumba?', significado: '¿Cuál de los dos? (declinable en 14 casos)', ejemplo: 'Kumb on parem?' },
      { termino: '..., kes ... / ..., mis ... (con coma)', significado: '..., quien/que (personas) / ..., que (cosas)', ejemplo: 'Raamat, mida ma loen.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Mis sa teed? (en registro escrito formal cuando preguntas por el objeto de un verbo transitivo).',
        correcto: 'Mida sa teed? / Mida sa sööd? / Mida sa otsid?',
        explicacion: 'Cuando preguntas por el objeto directo de una acción en progreso, se usa el Partitivo de "mis", que es "Mida?".'
      },
      {
        incorrecto: 'Inimene, mis töötab siin.',
        correcto: 'Inimene, kes töötab siin.',
        explicacion: 'En español usamos "que" tanto para personas como para cosas, pero en estonio las personas exigen siempre "kes" (o "keda / kelle") y las cosas "mis" (o "mida / mille").'
      }
    ],
    dialogo: {
      contexto: 'Eligiendo entre dos rutas de viaje en Estonia',
      lineas: [
        { hablante: 'Reet', et: 'Meil on kaks head varianti: kas sõidame Tartusse või Pärnusse. Kumb linn sulle rohkem meeldib?', es: 'Tenemos dos buenas opciones: o viajamos a Tartu o a Pärnu. ¿Cuál de las dos ciudades te gusta más?' },
        { hablante: 'Aivar', et: 'Mõlemad on toredad! Aga kellega ja millega me sinna sõidame?', es: '¡Ambas son geniales! Pero ¿con quién y en qué (transporte) viajamos allá?' },
        { hablante: 'Reet', et: 'Sõidame rongiga koos sõpradega, keda sa kohtasid eelmisel kuul.', es: 'Viajamos en tren junto con los amigos a quienes conociste el mes pasado.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Un camarero te ofrece café y té y te pregunta: "¿Cuál de los dos prefieres?". ¿Qué pronombre interrogativo debe usar?',
        opciones: ['Kumba sa eelistad: kohvi või teed?', 'Mida sa eelistad?', 'Keda sa eelistad?'],
        correcta: 0,
        explicacion: 'Para elegir entre exactamente dos opciones (café o té), el estonio utiliza el pronombre dual "Kumb?" (en Partitivo: "Kumba?").'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres preguntar "¿De qué están hablando ustedes?" con el verbo "rääkima". ¿Cuál es la pregunta correcta?',
        opciones: ['Millest te räägite?', 'Mida te räägite?', 'Milles te räägite?'],
        correcta: 0,
        explicacion: 'Como "rääkima" (hablar sobre un tema) rige el caso Elativo (-st), la pregunta se hace con el Elativo de "mis": "Millest?".'
      },
      {
        nivel: 'B1',
        pregunta: 'Completa la oración relativa: "See on minu kolleeg, _____ ma eile rääkisin." (Este es mi colega con quien hablé ayer)',
        opciones: ['kellega', 'millega', 'kes'],
        correcta: 0,
        explicacion: 'Por referirse a una persona ("kolleeg") y al verbo hablar CON alguien (-ga), el relativo se declina en Comitativo: "kellega".'
      }
    ]
  },

  'maaramaata-asesonad': {
    anatomia: {
      formula: 'Afirmativo: KEEGI (alguien) / MISKI o MIDAGI (algo)  |  Negativo: (MITTE) KEEGI EI... (nadie) / (MITTE) MIDAGI EI... (nada)',
      explicacion: 'Los pronombres indefinidos estonios distinguen estrictamente entre personas (keegi) y cosas (miski / midagi). Cuando se usan en sentido negativo ("nadie", "nada"), el verbo DEBE llevar siempre la partícula negativa "ei / pole", y opcionalmente se refuerza con "mitte".',
      desglose: [
        { base: 'Personas: keegi (alguien / nadie)', raiz_gen: 'Gen: kellegi / Part: kedagi', sufijo: 'Casos: kellelegi, kellegagi', resultado: 'Keegi helistas vs (Mitte) keegi ei helistanud' },
        { base: 'Cosas: miski / midagi (algo / nada)', raiz_gen: 'Gen: millegi / Part: midagi', sufijo: 'Casos: milleski, millegagi', resultado: 'Kas on midagi uut? vs Pole (mitte) midagi' },
        { base: 'Totalidad: kõik (todo / todos)', raiz_gen: 'Gen. Sg: kõige / Gen. Pl: kõikide (kõigi)', sufijo: 'Part. Pl: kõiki', resultado: 'Kõik on valmis / Tänan kõiki!' },
        { base: 'Distributivos: iga / igaüks / mõlemad', raiz_gen: 'iga (cada) / igaüks (cada uno)', sufijo: 'mõlemad (ambos)', resultado: 'iga päev / mõlemad variandid' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Posición del Sufijo "-gi / -ki" al Final Absoluto de la Palabra Declinada',
        explicacion: 'En "keegi" y "miski", la partícula "-gi/-ki" va SIEMPRE después del sufijo de caso (kelle + -le + -gi = kellelegi; mille + -st + -ki = millestki). ¡Nunca antes!',
        ejemplo_et: 'Ma ei rääkinud sellest mitte kellegagi ega küsinud mitte kelleltki.',
        ejemplo_es: 'No hablé de esto con nadie ni le pregunté a nadie.'
      },
      {
        titulo: '2. Negación Obligatoria con "ei / pole" (Keegi ei tea = Nadie sabe)',
        explicacion: 'En estonio "keegi" significa tanto "alguien" como "nadie" dependiendo de si el verbo es afirmativo o negativo. La palabra "mitte" es un refuerzo enfático opcional.',
        ejemplo_et: 'Keegi ootab ukse taga (Alguien espera) vs (Mitte) keegi ei oota ukse taga (Nadie espera).',
        ejemplo_es: 'El verbo negativo "ei oota" convierte a "keegi" en "nadie".'
      },
      {
        titulo: '3. Diferencia entre "iga" (cada + sustantivo) e "igaüks" (cada uno como pronombre)',
        explicacion: '"Iga" acompaña siempre a un sustantivo singular (iga inimene, iga päev), mientras que "igaüks" va solo como sujeto (Igaüks teab oma ülesannet = Cada uno sabe su tarea).',
        ejemplo_et: 'Me töötame iga päev ja igaüks meist annab oma parima.',
        ejemplo_es: 'Trabajamos cada día y cada uno de nosotros da lo mejor de sí.'
      }
    ],
    regimen_clave: [
      { termino: 'keegi / kellegi / kedagi', significado: 'alguien (o nadie con ei)', ejemplo: 'Ma ei näe siin kedagi.' },
      { termino: 'midagi / mitte midagi', significado: 'algo / absolutamente nada (Partitivo)', ejemplo: 'Ma ei kuulnud midagi.' },
      { termino: 'kõik / kõigi / kõiki', significado: 'todos / de todos / a todos', ejemplo: 'Kõik läks hästi!' },
      { termino: 'iga (+ sustantivo) / igaüks (solo)', significado: 'cada ... / cada uno', ejemplo: 'igal hommikul (cada mañana)' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Mitte keegi teab seda.',
        correcto: '(Mitte) keegi ei tea seda.',
        explicacion: '"Mitte" por sí solo no niega el verbo en estonio. Es 100% obligatorio poner "ei" delante del verbo: "Mitte keegi ei tea".'
      },
      {
        incorrecto: 'Ma ei ütle seda keegile.',
        correcto: 'Ma ei ütle seda kellelegi.',
        explicacion: 'Para declinar "keegi", primero se declina "kes" (Alativo: "kellele") y al final se pega "-gi": "kellelegi".'
      }
    ],
    dialogo: {
      contexto: 'Verificando la oficina un viernes por la tarde',
      lineas: [
        { hablante: 'Turvamees', et: 'Kas keegi on veel kolmanda korruse kontoris?', es: '¿Hay alguien todavía en la oficina del tercer piso?' },
        { hablante: 'Sekretär', et: 'Ei, seal ei ole enam mitte kedagi. Kõik läksid juba kell viis koju.', es: 'No, allí ya no hay absolutamente nadie. Todos se fueron ya a casa a las cinco.' },
        { hablante: 'Turvamees', et: 'Kas keegi jättis midagi koosolekuruumi lauale?', es: '¿Alguien dejó algo sobre la mesa de la sala de reuniones?' },
        { hablante: 'Sekretär', et: 'Ei, laual pole mitte midagi. Igaüks võttis oma asjad kaasa.', es: 'No, en la mesa no hay nada. Cada uno se llevó sus cosas.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo se dice en estonio "Aquí no hay nada"?',
        opciones: ['Siin ei ole (mitte) midagi.', 'Siin on mitte midagi.', 'Siin ei ole kedagi.'],
        correcta: 0,
        explicacion: 'Para cosas se usa "midagi" con el verbo negado ("ei ole / pole"): "Siin ei ole (mitte) midagi". "Kedagi" es solo para personas.'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo se forma el caso Comitativo (-ga) de "keegi" en la frase "No hablé con nadie"?',
        opciones: ['Ma ei rääkinud kellegagi.', 'Ma ei rääkinud keegiga.', 'Ma ei rääkinud millegagi.'],
        correcta: 0,
        explicacion: 'Se declina primero "kes" en Comitativo ("kellega") y se añade el sufijo "-gi" al final: "kellegagi".'
      },
      {
        nivel: 'B1',
        pregunta: 'Elige la opción correcta para completar: "_____ õpilane sai raamatu ja _____ oli rahul." (Cada estudiante recibió un libro y cada uno estuvo satisfecho)',
        opciones: ['Iga / igaüks', 'Igaüks / iga', 'Kõik / mõlemad'],
        correcta: 0,
        explicacion: '"Iga" funciona como adjetivo delante del sustantivo ("Iga õpilane"), mientras que "igaüks" funciona como pronombre independiente ("igaüks oli rahul").'
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BLOQUE 4: OBJETO TOTAL VS PARCIAL (SIHITIS: OSASIHITIS VS TÄISSIHITIS)
  // ═══════════════════════════════════════════════════════════════════════════
  'osasihitis-partitiiv': {
    anatomia: {
      formula: 'Verbo en Progreso (Imperfectivo)  o  Cantidad Parcial / Indefinida  →  Objeto en PARTITIVO (Osastav)',
      explicacion: 'El Objeto Parcial (Osasihitis) va SIEMPRE en caso Partitivo. Tiene dos grandes motores: 1) el aspecto temporal (la acción está ocurriendo ahora mismo o no se especifica que haya terminado), y 2) la cantidad abierta (una porción indefinida de comida, bebida, datos o elementos en plural).',
      desglose: [
        { base: 'Proceso en Curso (Imperfectivo)', raiz_gen: 'Ma loen raamatut', sufijo: 'Estoy leyendo un libro', resultado: 'La acción sigue abierta (Partitivo)' },
        { base: 'Porción de Materia / Líquido', raiz_gen: 'Ma joon kohvi ja söön suppi', sufijo: 'Bebo (algo de) café y como sopa', resultado: 'Cantidad no delimitada (Partitivo)' },
        { base: 'Plural Indefinido ("unos / algunos")', raiz_gen: 'Ma ostan lilli ja raamatuid', sufijo: 'Compro flores y libros (en general)', resultado: 'Partitivo Plural (-id / -sid / vocal)' },
        { base: 'Contraste con Objeto Total', raiz_gen: 'Ehitasime maja (Part. en curso)', sufijo: 'vs Ehitasime maja valmis (Gen. total)', resultado: 'Proceso vs Resultado terminado' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Acciones en Desarrollo ("Estoy haciendo X ahora mismo")',
        explicacion: 'En español usamos el gerundio ("estoy escribiendo el informe"). En estonio basta con poner el objeto en Partitivo ("kirjutan raportit") para indicar que estás en mitad del proceso.',
        ejemplo_et: 'Ma kirjutan praegu artiklit ja parandan koodi.',
        ejemplo_es: 'Ahora mismo estoy escribiendo un artículo y corrigiendo código.'
      },
      {
        titulo: '2. Consumir o adquirir una cantidad indefinida',
        explicacion: 'Cuando compras, comes o bebes algo sin referirte a una unidad cerrada completa.',
        ejemplo_et: 'Hommikul me joome sooja teed ja kuulame muusikat.',
        ejemplo_es: 'Por la mañana bebemos té caliente y escuchamos música.'
      },
      {
        titulo: '3. Plural Indefinido (cuando en español no ponemos artículo: "Compré manzanas")',
        explicacion: 'Si compras "manzanas" (unas cuantas, número no especificado) va en Partitivo plural ("ostsin õunu"). Si compras "LAS manzanas" (todas las de la lista) va en Nominativo plural ("ostsin õunad").',
        ejemplo_et: 'Ma pildistasin vanalinnas ilusaid maju.',
        ejemplo_es: 'Fotografié casas bonitas en el casco antiguo.'
      }
    ],
    regimen_clave: [
      { termino: 'praegu / parajasti + Partitivo', significado: 'ahora mismo / en este instante (acción en curso)', ejemplo: 'Ma söön praegu lõunat.' },
      { termino: 'natuke / veidi / palju + Partitivo', significado: 'un poco de / mucho de (cantidad parcial)', ejemplo: 'Vajan natuke abi.' },
      { termino: 'Partitivo Plural (-id / -sid / -u / -e)', significado: 'objetos plurales en cantidad indefinida', ejemplo: 'Otsime uusi arendajaid.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma loen praegu raamatu (usando Genitivo con "praegu").',
        correcto: 'Ma loen praegu raamatut.',
        explicacion: 'Si la acción ocurre "praegu" (ahora mismo), todavía no ha concluido, por lo que es imposible usar el Objeto Total en Genitivo; debe ir en Partitivo ("raamatut").'
      }
    ],
    dialogo: {
      contexto: 'Llamada rápida durante la jornada de trabajo',
      lineas: [
        { hablante: 'Kristi', et: 'Tere, Marko! Mida sa praegu teed? Kas sa oled vaba?', es: '¡Hola, Marko! ¿Qué estás haciendo ahora mismo? ¿Estás libre?' },
        { hablante: 'Marko', et: 'Ma testin parajasti uut rakendust ja joon kohvi. Ma lõpetan viieteistkümne minuti pärast!', es: 'Justo ahora estoy probando la nueva aplicación y bebiendo café. ¡Termino en quince minutos!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Estás viendo una película en este mismo momento (acción en curso). ¿Cómo dices "Estoy viendo una película" (film → gen: filmi; part: filmi Q3 / huvitavat filmi)?',
        opciones: ['Ma vaatan praegu huvitavat filmi (Partitivo).', 'Ma vaatan praegu huvitava filmi (Genitivo).', 'Ma vaatan praegu huvitav film (Nominativo).'],
        correcta: 0,
        explicacion: 'Como la película sigue en curso ("praegu") y además "vaatama" es un verbo de proceso, el objeto va en Partitivo: "huvitavat filmi".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cuál es la diferencia entre "Ma ostsin raamatuid" (Partitivo plural) y "Ma ostsin raamatud" (Nominativo plural)?',
        opciones: [
          '"Raamatuid" significa "compré (unos) libros" (cantidad indefinida); "raamatud" significa "compré los libros" (todos los libros específicos)',
          'No hay ninguna diferencia',
          '"Raamatuid" es singular'
        ],
        correcta: 0,
        explicacion: 'En plural, el Partitivo expresa cantidad indefinida ("libros") y el Nominativo "-d" expresa totalidad definida ("los libros").'
      },
      {
        nivel: 'B1',
        pregunta: 'En la frase "Kokk keetis terve tunni suppi" (El cocinero estuvo cocinando sopa durante toda una hora), ¿por qué "suppi" va en Partitivo?',
        opciones: [
          'Porque enfatiza la duración del proceso continuo sin indicar su culminación total',
          'Porque la frase es negativa',
          'Porque hay un imperativo'
        ],
        correcta: 0,
        explicacion: 'Cuando el foco está en la actividad prolongada ("terve tunni" = durante toda una hora), el objeto permanece en Partitivo.'
      }
    ]
  },

  'eitav-sihitis': {
    anatomia: {
      formula: 'Cualquier Verbo Negativo (ei ..., pole ..., ära ..., ärge ...)  →  100% Objeto en PARTITIVO (Sin Excepciones)',
      explicacion: 'Esta es la regla más sólida y agradecida de toda la sintaxis estonia: en cuanto aparece una negación en la cláusula del verbo, el objeto directo pasa automáticamente al caso Partitivo (singular o plural), sin importar si el objeto es contable, definido o si en afirmativo llevaba Genitivo o Nominativo.',
      desglose: [
        { base: 'Afirmativo Total Singular (Genitivo)', raiz_gen: 'Ma ostsin pileti (Compré el billete)', sufijo: '→ Negativo:', resultado: 'Ma ei ostnud piletit (Partitivo)' },
        { base: 'Afirmativo Total Plural (Nominativo -d)', raiz_gen: 'Ma ostsin piletid (Compré los billetes)', sufijo: '→ Negativo:', resultado: 'Ma ei ostnud pileteid (Partitivo Pl)' },
        { base: 'Imperativo Afirmativo (Nominativo)', raiz_gen: 'Ava see aken! (¡Abre esta ventana!)', sufijo: '→ Prohibición:', resultado: 'Ära ava seda akent! (Partitivo)' },
        { base: 'Posesión Mul on (Nominativo)', raiz_gen: 'Mul on uus auto (Tengo coche nuevo)', sufijo: '→ Negativo:', resultado: 'Mul ei ole (pole) uut autot (Partitivo)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Transformación Automática de Genitivo/Nominativo a Partitivo al Negar',
        explicacion: 'Como una acción que NO ocurre no puede tener un resultado físico completado, la lógica estonia prohíbe el Objeto Total en oraciones negativas.',
        ejemplo_et: 'Ta leidis võtme (Gen.) → Ta ei leidnud võtit (Part.).',
        ejemplo_es: 'Encontró la llave → No encontró la llave.'
      },
      {
        titulo: '2. Prohibiciones en Imperativo con "Ära / Ärge"',
        explicacion: 'Aunque el imperativo afirmativo usa Nominativo ("Võta see kott!"), al prohibir con "Ära / Ärge" el objeto salta inmediatamente al Partitivo ("Ära võta seda kotti!").',
        ejemplo_et: 'Kustuta see fail! → Ära kustuta seda faili!',
        ejemplo_es: '¡Borra este archivo! → ¡No borres este archivo!'
      },
      {
        titulo: '3. Infinitivos Subordinados a un Verbo Principal Negado',
        explicacion: 'Si el verbo modal principal está negado ("Ma ei taha...", "Ma ei saa...", "Ei ole vaja..."), el objeto del infinitivo también va en Partitivo.',
        ejemplo_et: 'On vaja osta pilet (Nom.) → Ei ole vaja osta piletit (Part.).',
        ejemplo_es: 'Hace falta comprar el billete → No hace falta comprar el billete.'
      }
    ],
    regimen_clave: [
      { termino: 'ei + verbo + Partitivo', significado: 'negación en presente o pasado exige Partitivo', ejemplo: 'Ma ei tea vastust.' },
      { termino: 'ei ole / pole + Partitivo', significado: 'no tener / no haber exige Partitivo', ejemplo: 'Siin pole probleemi.' },
      { termino: 'Ära / Ärge + verbo + Partitivo', significado: 'prohibición exige Partitivo', ejemplo: 'Ära unusta passi!' },
      { termino: 'Ei ole vaja + -da + Partitivo', significado: 'no es necesario hacer X exige Partitivo', ejemplo: 'Pole vaja lepingut muuta.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma ei ostnud pileti / Ära ava uks!',
        correcto: 'Ma ei ostnud piletit / Ära ava ust!',
        explicacion: 'Jamás dejes un objeto en Genitivo ("pileti") o Nominativo ("uks") cuando hay "ei" o "ära" en la oración.'
      }
    ],
    dialogo: {
      contexto: 'Comprobando preparativos antes de salir hacia el aeropuerto',
      lineas: [
        { hablante: 'Ema', et: 'Kas sa võtsid passi ja lennupiletid juba kaasa?', es: '¿Ya cogiste el pasaporte y los billetes de avión?' },
        { hablante: 'Poeg', et: 'Passi võtsin, aga ma ei printinud veel lennupileteid välja.', es: 'El pasaporte lo cogí, pero todavía no imprimí los billetes de avión.' },
        { hablante: 'Ema', et: 'Pole hullu, ei ole vaja paberkandjal pileteid printida, aga ära unusta oma telefoni laadijat!', es: 'No pasa nada, no hace falta imprimir billetes en papel, ¡pero no olvides el cargador de tu teléfono!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Si en afirmativo dices "Ma avasin ukse" (Abrí la puerta — uks / ukse / ust), ¿cómo dices "Yo no abrí la puerta"?',
        opciones: ['Ma ei avanud ust.', 'Ma ei avanud ukse.', 'Ma ei avanud uks.'],
        correcta: 0,
        explicacion: 'La negación "ei avanud" obliga a cambiar el objeto de Genitivo ("ukse") a Partitivo ("ust").'
      },
      {
        nivel: 'A2',
        pregunta: 'Convierte la orden afirmativa "Saada see kiri ära!" (¡Envía esta carta! — see kiri / selle kirja / seda kirja) en una orden negativa ("¡No envíes esta carta!").',
        opciones: ['Ära saada seda kirja ära!', 'Ära saada see kiri ära!', 'Ära saada selle kirja ära!'],
        correcta: 0,
        explicacion: 'Al pasar a imperativo negativo con "Ära", el objeto "see kiri" pasa a Partitivo: "seda kirja".'
      },
      {
        nivel: 'B1',
        pregunta: 'En afirmativo dices "On vaja osta uus arvuti" (Hace falta comprar un ordenador nuevo). ¿Cómo queda al negar ("No hace falta comprar un ordenador nuevo")?',
        opciones: [
          'Ei ole vaja osta uut arvutit.',
          'Ei ole vaja osta uus arvuti.',
          'Ei ole vaja osta uue arvuti.'
        ],
        correcta: 0,
        explicacion: 'Al negar la expresión impersonal ("Ei ole vaja"), el objeto del infinitivo pasa de Nominativo ("uus arvuti") a Partitivo ("uut arvutit").'
      }
    ]
  },

  'partitiiviverbid': {
    anatomia: {
      formula: 'Verbo Atélico (Emoción, Percepción, Pensamiento, Búsqueda)  →  Objeto en PARTITIVO (incluso en Afirmativo)',
      explicacion: 'Los "Partitiiviverbid" (verbos de partitivo) son verbos cuya acción no transforma físicamente al objeto ni tiene un punto final natural de culminación (amar, esperar, buscar, mirar, temer, agradecer, felicitar). Por eso, su objeto directo va SIEMPRE en Partitivo.',
      desglose: [
        { base: '1. Sentimientos y Afectos', raiz_gen: 'armastama, vihkama, kartma, igatsema', sufijo: '+ Partitivo', resultado: 'Ma armastan sind / Kardan külma' },
        { base: '2. Percepción y Atención', raiz_gen: 'vaatama, kuulama, nägema, jälgima', sufijo: '+ Partitivo', resultado: 'Vaatan filmi / Kuulan muusikat' },
        { base: '3. Búsqueda y Espera', raiz_gen: 'ootama, otsima, paluma, vajama', sufijo: '+ Partitivo', resultado: 'Ootan bussi / Otsin uut tööd' },
        { base: '4. Actos Sociales y Ayuda', raiz_gen: 'tänama, õnnitlema, tervitama, aitama', sufijo: '+ Partitivo', resultado: 'Tänan sind! / Õnnitleme võitjat!' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Verbos de Emoción, Deseo y Necesidad (armastama, igatsema, vajama, soovima)',
        explicacion: 'Amar a alguien o necesitar algo es un estado continuo que no "consume" ni "termina" al objeto; por ello rige siempre Partitivo.',
        ejemplo_et: 'Ma armastan oma kodumaad, igatsen sind ja vajan sinu nõuannet.',
        ejemplo_es: 'Amo a mi patria, te extraño y necesito tu consejo.'
      },
      {
        titulo: '2. Verbos Sociales de Cortesía (tänama, õnnitlema, tervitama, segama)',
        explicacion: 'En estonio, agradecer ("Tänan teid!"), felicitar ("Õnnitlen sind!"), saludar ("Tervita oma vanemaid!") o molestar ("Vabandust, et ma segan teid") rigen siempre Partitivo.',
        ejemplo_et: 'Ma tänan teid koostöö eest ja õnnitlen sind sünnipäeva puhul!',
        ejemplo_es: '¡Le agradezco por la cooperación y te felicito por tu cumpleaños!'
      },
      {
        titulo: '3. El Caso de "nägema" (ver), "kuulma" (oír) y "aitama" (ayudar)',
        explicacion: 'Con personas y pronombres, nägema, kuulma y aitama usan prácticamente siempre Partitivo ("Ma nägin sind eile", "Kas ma saan teid aidata?").',
        ejemplo_et: 'Ma nägin eile linnas sinu venda ja aitasin teda.',
        ejemplo_es: 'Ayer vi en la ciudad a tu hermano y lo ayudé.'
      }
    ],
    regimen_clave: [
      { termino: 'armastama / igatsema / kartma (keda/mida)', significado: 'amar / extrañar / temer (+ Partitivo)', ejemplo: 'Ma igatsen suve.' },
      { termino: 'ootama / otsima / vajama (keda/mida)', significado: 'esperar / buscar / necesitar (+ Partitivo)', ejemplo: 'Ootan sinu kõnet.' },
      { termino: 'tänama / õnnitlema / tervitama (keda)', significado: 'agradecer / felicitar / saludar (+ Partitivo)', ejemplo: 'Suur tänu, tänan teid!' },
      { termino: 'aitama / segama / uskuma (keda/mida)', significado: 'ayudar / interrumpir / creer a (+ Partitivo)', ejemplo: 'Kas sa usud mind?' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma ootasin bussi ära (usando Genitivo con ootama simple).',
        correcto: 'Ma ootasin bussi (Partitivo Q3).',
        explicacion: '"Ootama" (esperar) y "otsima" (buscar) son procesos de espera/búsqueda y rigen Partitivo (mientras que "leidma" = encontrar sí es un logro puntual y usa Genitivo: "leidsin võtme").'
      }
    ],
    dialogo: {
      contexto: 'Felicitando a una colega tras una presentación exitosa',
      lineas: [
        { hablante: 'Juhataja', et: 'Liisa, ma õnnitlen sind suurepärase esitluse puhul ja tänan kogu meeskonda!', es: '¡Liisa, te felicito por la excelente presentación y agradezco a todo el equipo!' },
        { hablante: 'Liisa', et: 'Suur aitäh! Ma tänan teid usalduse eest. Kõik kolleegid aitasid mind väga palju.', es: '¡Muchas gracias! Le agradezco por la confianza. Todos los colegas me ayudaron muchísimo.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Por qué en estonio "¡Te agradezco / Gracias a usted!" se dice "Ma tänan sind / Ma tänan teid!"?',
        opciones: [
          'Porque el verbo "tänama" (agradecer) es un verbo de partitivo y exige los pronombres en Partitivo (sind / teid)',
          'Porque es una oración negativa',
          'Porque está en caso Inesivo'
        ],
        correcta: 0,
        explicacion: '"Tänama", "õnnitlema", "tervitama" y "aitama" rigen siempre el objeto personal en Partitivo.'
      },
      {
        nivel: 'A2',
        pregunta: 'Compara los verbos "otsima" (buscar) y "leidma" (encontrar) en pasado afirmativo con "võti" (llave → gen: võtme; part: võtit). ¿Cuál es la combinación correcta?',
        opciones: [
          'Ma otsisin võtit (Partitivo: proceso de búsqueda), ja lõpuks leidsin võtme (Genitivo: logro completado)',
          'Ma otsisin võtme, ja leidsin võtit',
          'Ma otsisin võti, ja leidsin võti'
        ],
        correcta: 0,
        explicacion: 'Buscar ("otsima") es una actividad atélica (Partitivo: "võtit"), mientras que encontrar ("leidma") es un resultado puntual completado (Genitivo: "võtme").'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cómo dices correctamente en estonio "No quiero molestarte / interrumpirte" (segama / segada)?',
        opciones: ['Ma ei taha sind segada.', 'Ma ei taha sinu segada.', 'Ma ei taha sulle segada.'],
        correcta: 0,
        explicacion: 'Tanto por ser el verbo "segama" (molestar/interrumpir) como por estar negado ("ei taha"), el objeto va en Partitivo: "sind".'
      }
    ]
  },

  'taissihitis-omastav': {
    anatomia: {
      formula: 'Oración Afirmativa  +  Verbo Télico (Acción 100% Culminada)  +  Objeto Singular Contable  →  GENITIVO (Omastav)',
      explicacion: 'Cuando una acción tiene éxito total y llega hasta su final natural sobre un único objeto contable (leer el libro entero, comprar el billete, construir la casa, resolver el problema, abrir la cuenta), y el verbo está en forma personal activa afirmativa, el estonio marca ese Objeto Total (Täissihitis) en caso Genitivo singular.',
      desglose: [
        { base: 'Condición 1: Afirmativa', raiz_gen: 'Sin "ei" ni "ära"', sufijo: 'Verbo conjugado personal', resultado: 'Ma ostsin / Ta kirjutas / Me avasime' },
        { base: 'Condición 2: Acción Terminada', raiz_gen: 'Resultado completo (o futuro total)', sufijo: 'Frecuente con ära / valmis / läbi', resultado: 'lugesin läbi, tegin valmis, sõin ära' },
        { base: 'Condición 3: Objeto Singular', raiz_gen: 'Sustantivo contable en singular', sufijo: '→ Caso GENITIVO (Omastav)', resultado: 'raamatu, pileti, maja, lepingu' },
        { base: 'Ejemplo Completo', raiz_gen: 'Ma allkirjastasin uue lepingu', sufijo: 'Firmé el nuevo contrato (100% hecho)', resultado: 'uue lepingu (Genitivo Total)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Logros Puntuales y Acciones Completadas en el Pasado',
        explicacion: 'Verbos de logro como leidma (encontrar), avama (abrir), sulgema (cerrar), ostma (comprar algo específico), müüma (vender), võitma (ganar), kaotama (perder), lõpetama (terminar).',
        ejemplo_et: 'Ma leidsin korteri võtme, avasin ukse ja panin tule põlema.',
        ejemplo_es: 'Encontré la llave del apartamento, abrí la puerta y encendí la luz.'
      },
      {
        titulo: '2. Proyección de Resultado Completo en el Futuro',
        explicacion: 'Con un verbo en presente, poner el objeto singular en Genitivo significa "lo dejaré terminado / lo haré por completo".',
        ejemplo_et: 'Ma saadan sulle homme uue pakkumise ja teen ettekande valmis.',
        ejemplo_es: 'Mañana te enviaré la nueva oferta y dejaré lista la presentación.'
      },
      {
        titulo: '3. Sinergia con Adverbios Perfectivos (läbi, ära, valmis, kinni, lahti)',
        explicacion: 'Cuando un verbo va acompañado de "läbi" (de principio a fin), "valmis" (listo/terminado) o "ära" (completamente), en oración afirmativa singular exige siempre Genitivo.',
        ejemplo_et: 'Ta luges terve raamatu läbi ja jõi tassi kohvi ära.',
        ejemplo_es: 'Se leyó el libro entero de principio a fin y se bebió la taza de café.'
      }
    ],
    regimen_clave: [
      { termino: 'lugema ... läbi + Genitivo', significado: 'leer de principio a fin (terminar de leer)', ejemplo: 'Lugesin artikli läbi.' },
      { termino: 'tegema / ehitama ... valmis + Genitivo', significado: 'terminar de hacer / construir', ejemplo: 'Tegime projekti valmis.' },
      { termino: 'ostma / leidma / avama + Genitivo', significado: 'comprar / encontrar / abrir (objeto único total)', ejemplo: 'Ostsin uue telefoni.' },
      { termino: 'ära sööma / ära jooma / ära tegema', significado: 'comerse / beberse / hacer por completo', ejemplo: 'Sõin võileiva ära.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma lugesin see raamat läbi (usando Nominativo con verbo en 1.ª persona).',
        correcto: 'Ma lugesin selle raamatu läbi (Genitivo).',
        explicacion: 'Con un verbo conjugado en 1.ª, 2.ª o 3.ª persona ("ma lugesin"), el Objeto Total singular va siempre en Genitivo ("selle raamatu"), no en Nominativo.'
      }
    ],
    dialogo: {
      contexto: 'Cerrando con éxito una compra inmobiliaria en Tallin',
      lineas: [
        { hablante: 'Maakler', et: 'Palju õnne! Te ostsite täna väga ilusa korteri ja allkirjastasite lepingu.', es: '¡Muchas felicidades! Hoy compraron ustedes un apartamento muy hermoso y firmaron el contrato.' },
        { hablante: 'Ostja', et: 'Suur tänu! Me leidsime lõpuks oma unistuste kodu ja saime kohe ka ukse võtme.', es: '¡Muchas gracias! Por fin encontramos el hogar de nuestros sueños y recibimos enseguida también la llave de la puerta.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Quieres decir "Ayer compré un coche nuevo" (acción afirmativa, única y 100% completada — uus auto → gen: uue auto; part: uut autot). ¿Cuál es la forma correcta?',
        opciones: ['Ma ostsin eile uue auto.', 'Ma ostsin eile uut autot.', 'Ma ostsin eile uus auto.'],
        correcta: 0,
        explicacion: 'Al tratarse de una compra única y completada en una oración afirmativa personal, el Objeto Total singular va en Genitivo: "uue auto".'
      },
      {
        nivel: 'A2',
        pregunta: 'Compara: 1) "Ma sõin võileiba" vs 2) "Ma sõin võileiva ära". ¿Qué expresa la segunda oración con Genitivo ("võileiva") + "ära"?',
        opciones: [
          'Que me comí el sándwich entero hasta terminarlo por completo',
          'Que no comí nada',
          'Que estoy comiendo ahora mismo un pedazo'
        ],
        correcta: 0,
        explicacion: 'En "võileiva" (Genitivo débil de "võileib") + "ära", el Objeto Total indica que el sándwich fue consumido al 100%.'
      },
      {
        nivel: 'B1',
        pregunta: 'Completa la oración afirmativa perfectiva: "Arendaja lahendas _____ ja sulges _____." (El desarrollador resolvió el problema y cerró el ticket — probleem / pilet)',
        opciones: ['probleemi / pileti (Genitivo)', 'probleemi / piletit (Partitivo)', 'probleem / pilet (Nominativo)'],
        correcta: 0,
        explicacion: 'Ambas son acciones puntuales completadas en singular con sujeto personal ("Arendaja"), por lo que ambos objetos totales van en Genitivo.'
      }
    ]
  },

  'taissihitis-nimetav': {
    anatomia: {
      formula: 'Objeto Total en NOMINATIVO cuando:  1) Es Plural (-D)  |  2) El Verbo es Imperativo  |  3) El Verbo es Impersonal (-takse/-ti)  |  4) Hay "tuleb / on vaja + -da"',
      explicacion: '¿Cuándo el Objeto Total (acción afirmativa y 100% terminada) va en NOMINATIVO en lugar de Genitivo? Exactamente en 4 situaciones estructurales que todo estudiante avanzado debe dominar.',
      desglose: [
        { base: '1. Todo Objeto Total en PLURAL', raiz_gen: 'Siempre Nominativo Plural (-D)', sufijo: 'Nunca Genitivo Plural (-de/-te)', resultado: 'Ma ostsin piletid ja avasin aknad' },
        { base: '2. Con Verbo en IMPERATIVO (Tú / Ud.)', raiz_gen: 'Orden afirmativa completa', sufijo: 'Objeto Sg/Pl en Nominativo', resultado: 'Ava uks! Võtke see pilet!' },
        { base: '3. Con Voz IMPERSONAL (-takse / -ti)', raiz_gen: 'No hay sujeto nominativo en la frase', sufijo: 'Objeto Sg/Pl en Nominativo', resultado: 'Siia ehitati uus kool' },
        { base: '4. Con "on vaja / tuleb + -DA"', raiz_gen: 'Obligación impersonal afirmativa', sufijo: 'Objeto Sg/Pl en Nominativo', resultado: 'On vaja osta uus arvuti' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Regla del Plural Total: En plural el Genitivo NUNCA es objeto directo',
        explicacion: 'Si en singular dices "Ma ostsin pileti" (Genitivo), al pasarlo a plural ("Compré los billetes") el Objeto Total usa siempre el Nominativo plural con "-d": "Ma ostsin piletid" (jamás "piletite").',
        ejemplo_et: 'Ma pakkisin kohvrid, sulgesin aknad ja kutsusin külalised.',
        ejemplo_es: 'Empaqué las maletas, cerré las ventanas e invité a los invitados.'
      },
      {
        titulo: '2. Regla del Imperativo Afirmativo ("¡Haz este trabajo!")',
        explicacion: 'Cuando das una instrucción directa en imperativo afirmativo para que alguien complete una acción, el objeto singular va en Nominativo, no en Genitivo.',
        ejemplo_et: 'Loe see tekst läbi, kirjuta vastus valmis ja saada see fail mulle!',
        ejemplo_es: '¡Lee este texto entero, termina de escribir la respuesta y envíame este archivo!'
      },
      {
        titulo: '3. Regla Impersonal: Voz Impersonal (-takse / -ti) y "On vaja / Tuleb + -da"',
        explicacion: 'En estonio, cuando la oración no tiene un sujeto en Nominativo (porque el verbo es impersonal como "tehakse/tehti" o "on vaja teha"), la plaza del Nominativo queda libre y la ocupa el Objeto Total singular.',
        ejemplo_et: 'Eile allkirjastati uus leping ja täna tuleb teha tähtis otsus.',
        ejemplo_es: 'Ayer se firmó el nuevo contrato y hoy hay que tomar una decisión importante.'
      }
    ],
    regimen_clave: [
      { termino: 'Objeto Total Plural → siempre -D', significado: 'todos los objetos plurales completados van en Nominativo', ejemplo: 'Lahendasin kõik ülesanded.' },
      { termino: 'Imperativo + Nominativo', significado: 'Võta võti! / Ava uks! / Pane aken kinni!', ejemplo: 'Prindi see dokument välja!' },
      { termino: '-takse / -ti / on -tud + Nominativo', significado: 'voz impersonal afirmativa + objeto total en Nominativo', ejemplo: 'Avati uus sild.' },
      { termino: 'on vaja / tuleb + -da + Nominativo', significado: 'hace falta / hay que completar algo', ejemplo: 'Tuleb maksta arve.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Palun ava ukse! / Võta selle raamatu!',
        correcto: 'Palun ava uks! / Võta see raamat!',
        explicacion: 'En imperativo afirmativo ("ava!", "võta!"), poner el objeto total en Genitivo es un error gramatical; debe ir en Nominativo ("uks", "see raamat").'
      },
      {
        incorrecto: 'Ma saatsin kõikide kirjade ära.',
        correcto: 'Ma saatsin kõik kirjad ära.',
        explicacion: 'El Genitivo plural (-de / -te) solo indica posesión ("de las cartas"); como Objeto Total plural se usa siempre el Nominativo plural ("kõik kirjad").'
      }
    ],
    dialogo: {
      contexto: 'Instrucciones rápidas antes de una reunión directiva',
      lineas: [
        { hablante: 'Tegevjuht', et: 'Kristjan, palun prindi uus aruanne välja ja kutsu kõik osakonnajuhid saali!', es: '¡Kristjan, por favor imprime el nuevo informe y convoca a todos los jefes de departamento a la sala!' },
        { hablante: 'Kristjan', et: 'Kohe teen! Aruanne on juba valmis tehtud ja kutsed saadeti hommikul laiali.', es: '¡Enseguida lo hago! El informe ya ha sido preparado y las invitaciones se enviaron por la mañana.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Si en singular dices "Ma ostsin pileti" (Compré el billete), ¿cómo dices en plural "Yo compré los billetes" (todos los que necesitábamos)?',
        opciones: ['Ma ostsin piletid (Nominativo plural).', 'Ma ostsin piletite (Genitivo plural).', 'Ma ostsin piletit.'],
        correcta: 0,
        explicacion: 'En plural, el Objeto Total se expresa siempre mediante el Nominativo plural terminado en "-d": "piletid".'
      },
      {
        nivel: 'A2',
        pregunta: 'Le pides a un compañero en imperativo: "¡Por favor abre esta ventana!" (see aken → gen: selle akna; part: seda akent). ¿Cuál es la forma correcta?',
        opciones: ['Palun ava see aken!', 'Palun ava selle akna!', 'Palun ava seda akent!'],
        correcta: 0,
        explicacion: 'Con un verbo en imperativo afirmativo de resultado total ("ava!"), el objeto singular va en Nominativo: "see aken".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Por qué en "Täna tuleb allkirjastada uus leping" (Hoy hay que firmar el nuevo contrato) se dice "uus leping" (Nominativo) y no "uue lepingu" (Genitivo)?',
        opciones: [
          'Porque con construcciones impersonales de obligación ("tuleb + -da" / "on vaja + -da"), el Objeto Total singular va siempre en Nominativo',
          'Porque la frase es negativa',
          'Porque "leping" no tiene genitivo'
        ],
        correcta: 0,
        explicacion: 'Cuando no hay sujeto personal en Nominativo (construcciones con "tuleb", "on vaja" o voz impersonal "-takse/-ti"), el Objeto Total singular toma el caso Nominativo.'
      }
    ]
  },

  'aspekti-vastandus': {
    anatomia: {
      formula: 'Actividad Imperfectiva (Partitivo)  vs  Resultado Perfectivo (Genitivo/Nominativo + ära / läbi / valmis / üles)',
      explicacion: 'Mientras que el español diferencia aspecto cambiando el tiempo del verbo ("leía" vs "leí", "estoy haciendo" vs "haré"), el estonio mantiene el mismo verbo y cambia el CASO DEL OBJETO y las partículas perfectivas (ühendverbid) para distinguir entre una actividad abierta y un resultado consumado.',
      desglose: [
        { base: 'lugema (leer) vs läbi lugema', raiz_gen: 'Ma lugesin raamatut (Part.)', sufijo: 'vs Ma lugesin raamatu läbi (Gen.)', resultado: 'Estuve leyendo vs Lo leí entero' },
        { base: 'sööma (comer) vs ära sööma', raiz_gen: 'Ta sõi suppi (Part.)', sufijo: 'vs Ta sõi supi ära (Gen.)', resultado: 'Comió sopa vs Se tomó toda la sopa' },
        { base: 'kirjutama vs valmis kirjutama', raiz_gen: 'Kirjutan koodi (Part.)', sufijo: 'vs Kirjutan koodi valmis (Gen.)', resultado: 'Escribo código vs Terminaré el código' },
        { base: 'ehitama vs valmis ehitama', raiz_gen: 'Ehitasid silda (Part.)', sufijo: 'vs Ehitasid silla valmis (Gen.)', resultado: 'Construían el puente vs Lo terminaron' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Pares Mínimos en Pasado: "¿Estuviste haciendo o lo terminaste?"',
        explicacion: '"Ma parandasin autot" (Partitivo) significa que pasaste tiempo reparando el coche (pero quizás sigue roto). "Ma parandasin auto ära" (Genitivo) garantiza que el coche quedó reparado y funcionando.',
        ejemplo_et: 'Eile ma õppisin sõnu (Part.), ja täna õppisin kõik sõnad selgeks (Nom. Pl).',
        ejemplo_es: 'Ayer estuve estudiando palabras, y hoy me aprendí todas las palabras por completo.'
      },
      {
        titulo: '2. Los 5 Adverbios Perfectivos Clave del Estonio (Abimäärsõnad)',
        explicacion: '1) ära (consumación/eliminación: tegin ära, sõin ära), 2) läbi (de principio a fin: lugesin läbi, vaatasin läbi), 3) valmis (terminado/creado: ehitasin valmis), 4) selgeks (aprendido/aclarado: õppisin selgeks), 5) üles (encontrado/anotado: leidsin üles, kirjutasin üles).',
        ejemplo_et: 'Ma kirjutasin kõik uued reeglid vihikusse üles ja õppisin need selgeks.',
        ejemplo_es: 'Anoté todas las reglas nuevas en el cuaderno y me las aprendí a la perfección.'
      }
    ],
    regimen_clave: [
      { termino: 'ära tegema / ära sööma / ära maksma', significado: 'dejar hecho / comerse todo / dejar pagado', ejemplo: 'Maksin arve ära.' },
      { termino: 'läbi lugema / läbi vaatama', significado: 'leer entero / revisar de principio a fin', ejemplo: 'Vaatasin koodi läbi.' },
      { termino: 'valmis tegema / valmis kirjutama', significado: 'terminar de elaborar / terminar de escribir', ejemplo: 'Tegin plaani valmis.' },
      { termino: 'üles leidma / selgeks õppima', significado: 'lograr encontrar / aprenderse por completo', ejemplo: 'Õppisin teksti selgeks.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma lugesin raamatut läbi (mezclando Partitivo en una oración afirmativa con "läbi").',
        correcto: 'Ma lugesin raamatu läbi.',
        explicacion: 'Si añades la partícula de culminación "läbi" (de principio a fin) en una oración afirmativa, la acción es 100% total, por lo que el objeto debe ir en Genitivo ("raamatu").'
      }
    ],
    dialogo: {
      contexto: 'Revisión de avance semanal entre dos desarrolladores',
      lineas: [
        { hablante: 'Siim', et: 'Kas sa kirjutasid eile uut dokumentatsiooni?', es: '¿Estuviste escribiendo ayer la nueva documentación?' },
        { hablante: 'Kärt', et: 'Ma mitte ainult ei kirjutanud seda, vaid ma kirjutasin terve dokumentatsiooni valmis ja vaatasin ka kõik näited läbi!', es: '¡No solo estuve escribiéndola, sino que terminé de escribir la documentación entera y revisé también todos los ejemplos de principio a fin!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Qué partícula se añade a verbos como "tegema" (hacer), "maksma" (pagar) o "sööma" (comer) para enfatizar que la acción quedó totalmente despachada ("tegin _____", "maksin _____")?',
        opciones: ['ära', 'mitte', 'veel'],
        correcta: 0,
        explicacion: '"Ära" es la partícula perfectiva más frecuente del estonio para indicar culminación total ("Ma tegin töö ära", "Ma maksin arve ära").'
      },
      {
        nivel: 'A2',
        pregunta: 'En "Ta ehitas silda" (Partitivo: silda) frente a "Ta ehitas silla valmis" (Genitivo: silla), ¿en cuál de las dos el puente ya se puede cruzar porque está terminado?',
        opciones: [
          'En "Ta ehitas silla valmis" (Genitivo + valmis)',
          'En "Ta ehitas silda"',
          'En ninguna de las dos'
        ],
        correcta: 0,
        explicacion: 'El Objeto Total en Genitivo ("silla") reforzado por "valmis" certifica que la obra concluyó al 100%.'
      },
      {
        nivel: 'B1',
        pregunta: 'Quieres decir "Me aprendí todas las palabras nuevas a la perfección" (kõik uued sõnad). ¿Qué combinación de Objeto Total plural y partícula usas?',
        opciones: [
          'Ma õppisin kõik uued sõnad selgeks.',
          'Ma õppisin kõiki uusi sõnu selgeks.',
          'Ma õppisin kõikide uute sõnade.'
        ],
        correcta: 0,
        explicacion: '"Õppima ... selgeks" (aprender hasta que quede claro) es perfectivo y en plural afirmativo exige Nominativo plural: "kõik uued sõnad".'
      }
    ]
  },

  'sihitise-otsustuspuu': {
    anatomia: {
      formula: 'Filtro 1: ¿Negativa? → PARTITIVO  |  Filtro 2: ¿En curso / Verbo atélico / Parcial? → PARTITIVO  |  Filtro 3: ¿Plural / Imperativo / Impersonal? → NOMINATIVO  |  Filtro 4: Total Singular → GENITIVO',
      explicacion: 'El Árbol de Decisión en 4 Filtros resuelve el 100% de las dudas sobre qué caso ponerle al Objeto Directo en estonio. Basta con pasar tu oración en orden por estos 4 filtros secuenciales.',
      desglose: [
        { base: 'FILTRO 1: ¿Hay negación (ei / pole / ära)?', raiz_gen: 'SÍ → PARTITIVO (Osastav) 100%', sufijo: 'NO → Pasa al Filtro 2', resultado: 'Ma ei ostnud piletit (Fin del árbol)' },
        { base: 'FILTRO 2: ¿Acción en curso, parcial o verbo de emoción?', raiz_gen: 'SÍ → PARTITIVO (Osastav) 100%', sufijo: 'NO (Es acción 100% total) → Pasa al Filtro 3', resultado: 'Ma loen raamatut / Armastan sind' },
        { base: 'FILTRO 3: ¿Es Plural, Imperativo, -takse o tuleb/vaja?', raiz_gen: 'SÍ → NOMINATIVO (Nimetav)', sufijo: 'NO → Pasa al Filtro 4', resultado: 'Ostsin piletid / Ava uks! / Tehti otsus' },
        { base: 'FILTRO 4: Acción Total + Singular + Sujeto Personal', raiz_gen: '→ GENITIVO (Omastav)', sufijo: 'Resultado único completado', resultado: 'Ma ostsin pileti ja avasin ukse' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Por qué el Filtro 1 (Negación) y el Filtro 2 (Aspecto) dominan el 70% del habla',
        explicacion: 'Si primero compruebas si la frase es negativa o si la acción sigue en progreso, aciertas inmediatamente la mayoría de los objetos en Partitivo sin tener que pensar más.',
        ejemplo_et: 'Filtro 1: Ei näinud filmi (Part.). Filtro 2: Vaatan filmi (Part.).',
        ejemplo_es: 'Si se detiene en el Filtro 1 o 2, siempre es Partitivo.'
      },
      {
        titulo: '2. Cómo elegir entre Nominativo y Genitivo cuando la acción SÍ es Total (Filtros 3 y 4)',
        explicacion: 'Cuando sabes que la acción es afirmativa y 100% terminada (Objeto Total), solo te haces una pregunta: "¿Está en plural, en imperativo o en impersonal?". Si es SÍ → Nominativo. Si es NO (sujeto normal + objeto singular) → Genitivo.',
        ejemplo_et: 'Filtro 3: Loe see kiri läbi! (Nom.) / Saatsin kirjad (Nom. Pl). Filtro 4: Saatsin kirja ära (Gen. Sg).',
        ejemplo_es: 'Distribución limpia y sin solapamientos entre Nominativo y Genitivo.'
      }
    ],
    regimen_clave: [
      { termino: 'Filtro 1 (ei / ära) → Partitivo', significado: 'prioridad máxima sobre cualquier otra regla', ejemplo: 'Ära tee viga! → Ära tee seda!' },
      { termino: 'Filtro 2 (proceso / sentimiento) → Partitivo', significado: 'segunda prioridad aspectual', ejemplo: 'Ootan rongi.' },
      { termino: 'Filtro 3 (Pl / Imp / Impers) → Nominativo', significado: 'objeto total sin sujeto personal o en plural', ejemplo: 'Ava fail! / Avati failid.' },
      { termino: 'Filtro 4 (Sg + Sujeto) → Genitivo', significado: 'objeto total singular con verbo conjugado', ejemplo: 'Avasin faili.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Aplicar la regla del imperativo (Nominativo) cuando el imperativo es NEGATIVO ("Ära ava uks!").',
        correcto: 'El Filtro 1 (Negación) va SIEMPRE antes que el Filtro 3 (Imperativo): "Ära ava ust!" (Partitivo).',
        explicacion: 'Por eso el orden de los 4 filtros es estricto: la negación (Filtro 1) gana siempre al imperativo (Filtro 3).'
      }
    ],
    dialogo: {
      contexto: 'Aplicando los 4 filtros en una situación real de oficina',
      lineas: [
        { hablante: 'Mentor', et: 'Vaata neid nelja lauset: "Ma ei saatnud kirja" (Filtro 1: Part.), "Ma kirjutan praegu kirja" (Filtro 2: Part.), "Saada see kiri!" (Filtro 3: Nom.) ja "Ma saatsin selle kirja ära" (Filtro 4: Gen.).', es: 'Mira estas cuatro frases: "No envié la carta" (Filtro 1: Part.), "Estoy escribiendo la carta" (Filtro 2: Part.), "¡Envía esta carta!" (Filtro 3: Nom.) y "Envié esta carta por completo" (Filtro 4: Gen.).' },
        { hablante: 'Õppija', et: 'Nüüd on süsteem täiesti loogiline ja selge!', es: '¡Ahora el sistema es totalmente lógico y claro!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Aplica el Árbol de Decisión a la frase "¡No cierres esa ventana!" (Ära sulge... — see aken / selle akna / seda akent). ¿Qué filtro actúa primero?',
        opciones: [
          'El Filtro 1 (Negación con "Ära"), por lo que va en Partitivo: "Ära sulge seda akent!"',
          'El Filtro 3 (Imperativo), por lo que va en Nominativo',
          'El Filtro 4 (Genitivo)'
        ],
        correcta: 0,
        explicacion: 'El Filtro 1 (Negación) tiene prioridad absoluta sobre todos los demás filtros: "Ära sulge seda akent!".'
      },
      {
        nivel: 'A2',
        pregunta: 'Aplica el Árbol de Decisión a la frase "Ayer se inauguró el nuevo hospital" (Eile avati... — uus haigla / uue haigla / uut haiglat).',
        opciones: [
          'Es afirmativa (pasa F1), es acción completada (pasa F2) y el verbo es impersonal "avati" (se activa F3 → Nominativo: "uus haigla")',
          'Va en Partitivo "uut haiglat"',
          'Va en Genitivo "uue haigla"'
        ],
        correcta: 0,
        explicacion: 'Al llegar al Filtro 3, como el verbo está en voz impersonal ("avati"), el Objeto Total singular va en Nominativo: "uus haigla".'
      },
      {
        nivel: 'B1',
        pregunta: 'Aplica el Árbol de Decisión a la frase "Mi colega resolvió este problema complejo" (Minu kolleeg lahendas... — see keeruline probleem / selle keerulise probleemi / seda keerulist probleemi).',
        opciones: [
          'Pasa F1 (afirmativa), pasa F2 (terminada), pasa F3 (es singular con sujeto personal) → Llega al Filtro 4 (Genitivo: "selle keerulise probleemi")',
          'Se queda en el Filtro 2 (Partitivo)',
          'Se queda en el Filtro 3 (Nominativo)'
        ],
        correcta: 0,
        explicacion: 'Sujeto personal ("Minu kolleeg") + acción afirmativa culminada + objeto singular = Filtro 4 (Genitivo: "selle keerulise probleemi").'
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BLOQUE 5: ARQUETIPOS Y TABLAS DE DECLINACIÓN (KÄÄNDKONNAD JA TÜÜPSÕNAD)
  // ═══════════════════════════════════════════════════════════════════════════
  'tuupsona-maja': {
    anatomia: {
      formula: '3 Formas Base: maja (Nom.) • maja (Gen.) • maja (Part.)  |  Illativo Corto: majja  |  Partitivo Pl: maju (majisid)',
      explicacion: 'El arquetipo "maja" (casa) representa a los sustantivos bisílabos cortos terminados en vocal que NO sufren gradación consonántica. Sus 3 formas base en singular se escriben igual ("maja"), pero su Illativo corto gemina la consonante central ("majja") y su Partitivo plural cambia la vocal final ("maju").',
      desglose: [
        { base: 'Casos 1–3 Singular', raiz_gen: 'Nom: maja / Gen: maja / Part: maja', sufijo: 'Invariables en singular', resultado: 'See maja, selle maja, seda maja' },
        { base: 'Caso 4 (Illativo Corto vs Largo)', raiz_gen: 'majja (preferido en habla viva)', sufijo: 'o majasse', resultado: 'Lähen uude majja' },
        { base: 'Casos 5–14 Singular', raiz_gen: 'Raíz genitiva maja-', sufijo: '+ -s, -st, -le, -l, -lt, -ks, -ni, -na, -ta, -ga', resultado: 'majas, majast, majale, majaga...' },
        { base: 'Plural Completo', raiz_gen: 'Nom: majad / Gen: majade / Part: maju', sufijo: 'Casos 4–14 sobre majade-', resultado: 'majades, majadest, majadega' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Estabilidad de la Raíz Singular en los Casos 1 al 14',
        explicacion: 'Al no tener gradación consonántica, basta con pegar los sufijos directamente a "maja-" (majas, majast, majale, majal, majalt, majaks, majani, majana, majata, majaga).',
        ejemplo_et: 'Maja ees on aed, ma olen majas ja tulen majast välja.',
        ejemplo_es: 'Delante de la casa hay un jardín, estoy en la casa y salgo de la casa.'
      },
      {
        titulo: '2. Palabras Hermanas que siguen este patrón o similar vocálico',
        explicacion: 'Sustantivos bisílabos cortos como kala (pez → kalu), pesa (nido → pesi), oma (propio), vana (viejo → vanu), püha (fiesta/santo).',
        ejemplo_et: 'Vanalinnas näeme palju vanu maju.',
        ejemplo_es: 'En el casco antiguo vemos muchas casas antiguas.'
      }
    ],
    regimen_clave: [
      { termino: 'maja / maja / maja (majja)', significado: 'las 3 formas base + illativo corto', ejemplo: 'Astusime majja.' },
      { termino: 'majad / majade / maju', significado: 'las 3 formas base del plural', ejemplo: 'Ehitatakse uusi maju.' },
      { termino: 'kala / kala / kala (kalu)', significado: 'pez / pescado (mismo patrón vocálico)', ejemplo: 'Püüdsime merest kalu.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma näen palju majasid (poco natural en estonio estándar).',
        correcto: 'Ma näen palju maju.',
        explicacion: 'En palabras cortas del tipo "maja" y "vana", el estonio estándar prefiere siempre el Partitivo plural corto vocálico: "vanu maju" (casas viejas), "suuri kalu" (peces grandes).'
      }
    ],
    dialogo: {
      contexto: 'Paseando por el barrio de madera de Kalamaja en Tallin',
      lineas: [
        { hablante: 'Giid', et: 'Vaadake neid värvilisi puidust maju siin Kalamajas! Igal majal on oma huvitav ajalugu.', es: '¡Miren estas coloridas casas de madera aquí en Kalamaja! Cada casa tiene su propia historia interesante.' },
        { hablante: 'Külastaja', et: 'Kas me saame ka ühte vanasse majja sisse minna?', es: '¿Podemos también entrar a una casa antigua?' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cuáles son el Nominativo plural y el Genitivo plural de "maja"?',
        opciones: ['majad y majade', 'maju y majasid', 'majad y majate'],
        correcta: 0,
        explicacion: 'Sobre el genitivo singular "maja" se añade "-d" para el Nominativo plural ("majad") y "-de" para el Genitivo plural ("majade").'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cuál es el Partitivo plural natural de "vana maja" (casa antigua) en la frase "En Tallin hay muchas casas antiguas"?',
        opciones: ['Tallinnas on palju vanu maju.', 'Tallinnas on palju vanad majad.', 'Tallinnas on palju vana maja.'],
        correcta: 0,
        explicacion: 'Tras "palju" (mucho/muchas) se usa el Partitivo plural vocálico corto: "vanu maju".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cómo se dice "hasta las casas" (Terminativo plural) usando la raíz del Genitivo plural "majade"?',
        opciones: ['majadeni', 'majani', 'majudeni'],
        correcta: 0,
        explicacion: 'En el tipo "maja", los casos 4 al 14 del plural se forman pegando el sufijo directamente al Genitivo plural "majade-": "majadeni".'
      }
    ]
  },

  'tuupsona-linn': {
    anatomia: {
      formula: '3 Formas Base: linn (Nom. Q3) • linna (Gen. Q2) • linna (Part. Q3)  |  Illativo Corto: linna (Q3)  |  Partitivo Pl: linnu',
      explicacion: 'El arquetipo "linn" (ciudad) agrupa a cientos de sustantivos monosilábicos terminados en consonante larga (kool, pood, mets, ilm, silm, jalats). Al declinarlos, añaden una vocal temática en el Genitivo (-a, -e, -i, -u) pasando a grado largo (Q2), mientras que el Partitivo y el Illativo corto se escriben con esa misma vocal pero se pronuncian en grado sobrelargo (Q3).',
      desglose: [
        { base: 'Contraste Q2 (Gen.) vs Q3 (Part./Illat.)', raiz_gen: 'linna (Q2: de la ciudad)', sufijo: 'vs linna (Q3: a la ciudad / la ciudad)', resultado: 'linna tänavad vs sõidan linna' },
        { base: 'Vocal Temática -A (linn, mets, ilm)', raiz_gen: 'mets → metsa / ilm → ilma', sufijo: 'Part. Pl en -u / -i', resultado: 'linn → linnu, mets → metsi' },
        { base: 'Vocal Temática -I (kool, kroon, pilt)', raiz_gen: 'kool → kooli', sufijo: 'Part. Pl en -e', resultado: 'kool → koole (escuelas)' },
        { base: 'Casos 4–14 Singular y Plural', raiz_gen: 'Sg: linna- + sufijo', sufijo: 'Pl: linnade- + sufijo', resultado: 'linnas, linnast / linnades, linnadest' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Las 4 Vocales Temáticas de los Monosílabos (-a, -e, -i, -u)',
        explicacion: 'Cada monosílabo tiene su vocal propia en Genitivo: con -a (linn → linna, mets → metsa), con -i (kool → kooli, buss → bussi), con -u (laul → laulu, toit → toidu), con -e (keel → keele, meel → meele).',
        ejemplo_et: 'Ma õpin selles koolis eesti keelt ja jalutan pärast metsas.',
        ejemplo_es: 'Estudio en esta escuela el idioma estonio y paseo después en el bosque.'
      },
      {
        titulo: '2. Igualdad Ortográfica de Genitivo, Partitivo e Illativo Corto',
        explicacion: 'En "linn", "mets" y "kool", las formas de Genitivo, Partitivo e Illativo corto se escriben idénticas (linna, metsa, kooli). El contexto sintáctico y la duración Q2 vs Q3 indican cuál es cuál.',
        ejemplo_et: 'Kooli (Gen. Q2) ees ootan bussi, näen suurt kooli (Part. Q3) ja lähen kooli (Illat. Q3).',
        ejemplo_es: 'Delante de la escuela espero el bus, veo una gran escuela y voy a la escuela.'
      }
    ],
    regimen_clave: [
      { termino: 'linn / linna (Q2) / linna (Q3)', significado: 'ciudad (Pl: linnad / linnade / linnu)', ejemplo: 'Külastasime Eesti linnu.' },
      { termino: 'kool / kooli (Q2) / kooli (Q3)', significado: 'escuela (Pl: koolid / koolide / koole)', ejemplo: 'Tallinnas on palju koole.' },
      { termino: 'mets / metsa (Q2) / metsa (Q3)', significado: 'bosque (Pl: metsad / metsade / metsi)', ejemplo: 'Jalutame Eesti metsades.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma armastan see linn / Ma lähen linn.',
        correcto: 'Ma armastan seda linna (Partitivo Q3) / Ma lähen linna (Illativo corto Q3).',
        explicacion: 'El Nominativo "linn" solo sirve para el sujeto ("Linn on suur"). Para objeto parcial o destino interior debes añadir la vocal temática "-a": "linna".'
      }
    ],
    dialogo: {
      contexto: 'Excursión de fin de semana por ciudades y bosques de Estonia',
      lineas: [
        { hablante: 'Külaline', et: 'Kui palju suuri linnu ja metsi Eestis on?', es: '¿Cuántas grandes ciudades y bosques hay en Estonia?' },
        { hablante: 'Kohalik', et: 'Suuri linnu on vähe, aga üle poole Eestist on kaetud metsadega! Lähme homme hommikul linnast välja metsa jalutama.', es: 'Grandes ciudades hay pocas, ¡pero más de la mitad de Estonia está cubierta de bosques! Vayamos mañana por la mañana fuera de la ciudad a caminar al bosque.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Si el sustantivo "mets" (bosque) sigue el patrón de "linn" con vocal temática "-a", ¿cómo dices "en el bosque", "del bosque" y "al bosque"?',
        opciones: ['metsas, metsast, metsa', 'metsis, metsist, metsisse', 'mets, metsa, metsad'],
        correcta: 0,
        explicacion: 'Sobre el genitivo "metsa" se forman el Inesivo "metsas" (-s), el Elativo "metsast" (-st) y el Illativo corto "metsa" (Q3).'
      },
      {
        nivel: 'A2',
        pregunta: 'En las dos frases: 1) "See on linna kaart" y 2) "Ma sõidan täna linna", ¿qué casos son el primer "linna" y el segundo "linna"?',
        opciones: [
          'El primero es Genitivo (Q2: mapa de la ciudad) y el segundo es Illativo corto (Q3: hacia la ciudad)',
          'Ambos son Nominativo',
          'Ambos son Elativo'
        ],
        correcta: 0,
        explicacion: 'Aunque se escriben igual, el primero indica posesión en grado Q2 ("de la ciudad") y el segundo indica dirección interior en grado Q3 ("a la ciudad").'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cuál es el Partitivo plural de "linn" (ciudad) y de "kool" (escuela) tras la palabra "palju" (muchas)?',
        opciones: ['palju linnu / palju koole', 'palju linnad / palju koolid', 'palju linnade / palju koolide'],
        correcta: 0,
        explicacion: 'Las palabras con vocal temática "-a" forman su Partitivo plural en "-u" ("linnu") y las de vocal "-i" lo forman en "-e" ("koole").'
      }
    ]
  },

  'tuupsona-kott-kass': {
    anatomia: {
      formula: 'Gradación Cuantitativa Debilitante:  kott (Nom. Fuerte Q3)  →  koti (Gen. Débil Q2: tt → t)  →  kotti (Part. Fuerte Q3)',
      explicacion: 'La Gradación Consonántica Cuantitativa (Vältusastmevaheldus) afecta a las consonantes dobles oclusivas (pp → p, tt → t, kk → k). El Nominativo y el Partitivo están en GRADO FUERTE (con doble consonante: kott / kotti), mientras que el Genitivo —y por tanto el Nominativo plural y todos los casos 4 al 14 del singular— pasan a GRADO DÉBIL (con una sola consonante: koti, kotid, kotis, kotist, kotiga).',
      desglose: [
        { base: 'Alternancia TT → T (kott = bolsa)', raiz_gen: 'Nom: kott / Gen: koti / Part: kotti', sufijo: 'Pl: kotid (débil) / kottide (fuerte)', resultado: 'kotis (en la bolsa), kottides (en las bolsas)' },
        { base: 'Alternancia PP → P (kapp = armario)', raiz_gen: 'Nom: kapp / Gen: kapi / Part: kappi', sufijo: 'Pl: kapid / kappide / kappe', resultado: 'kapis (en el armario), pane kappi (al armario)' },
        { base: 'Alternancia KK → K (pakk = paquete)', raiz_gen: 'Nom: pakk / Gen: paki / Part: pakki', sufijo: 'Pl: pakid / pakkide / pakke', resultado: 'Sain paki (Gen.) vs Ootan pakki (Part.)' },
        { base: 'Consonantes No Oclusivas (kass, lill)', raiz_gen: 'Nom: kass (Q3) / Gen: kassi (Q2) / Part: kassi (Q3)', sufijo: 'Se escriben con "ss", cambian Q3 → Q2', resultado: 'kass, kassi, kassi (Pl: kassid, kasside, kasse)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. La Regla de Distribución de Grados (¿Dónde va una "t" y dónde van dos "tt"?)',
        explicacion: 'En singular, SOLO el Nominativo ("kott"), el Partitivo ("kotti") y el Illativo corto ("kotti") llevan doble "tt". El Genitivo ("koti"), el Nominativo plural ("kotid") y TODOS los casos 4 al 14 del singular (kotis, kotist, kotile, kotiga...) llevan una sola "t".',
        ejemplo_et: 'Minu võti on selles mustas kotis (1 t), aga ma panen arvuti suurde kotti (2 tt).',
        ejemplo_es: 'Mi llave está en este bolso negro (Inesivo débil), pero pongo el ordenador en el bolso grande (Illativo corto fuerte).'
      },
      {
        titulo: '2. El Regreso al Grado Fuerte en el Plural Oblicuo (kottide, kottides)',
        explicacion: 'Mientras que el Nominativo plural nace del Genitivo singular débil ("kotid" con una "t"), el Genitivo plural y los casos 4 al 14 del plural nacen de la raíz del Partitivo fuerte ("kottide, kottides, kottidega" con doble "tt").',
        ejemplo_et: 'Kotid (1 t) on siin, aga dokumendid on nendes suurtes kottides (2 tt).',
        ejemplo_es: 'Las bolsas están aquí, pero los documentos están en esas bolsas grandes.'
      }
    ],
    regimen_clave: [
      { termino: 'kott / koti / kotti (Pl: kotid / kottide / kotte)', significado: 'bolsa / mochila (tt → t)', ejemplo: 'Võtsin koti (Gen.) vs Otsin kotti (Part.).' },
      { termino: 'kapp / kapi / kappi (Pl: kapid / kappide / kappe)', significado: 'armario (pp → p)', ejemplo: 'Riided on kapis.' },
      { termino: 'lukk / luku / lukku (Pl: lukud / lukkude / lukke)', significado: 'cerradura / candado (kk → k)', ejemplo: 'Uks on lukus.' },
      { termino: 'kokk / koka / kokka (Pl: kokad / kokkade / kokki)', significado: 'cocinero / chef (kk → k)', ejemplo: 'Töötan kokana.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Raamat on kottis / Riided on kappis.',
        correcto: 'Raamat on kotis / Riided on kapis.',
        explicacion: 'El Inesivo (-s) se construye siempre sobre el Genitivo débil ("koti" → "kotis", "kapi" → "kapis"). Si pones doble consonante sin "-s" ("kotti", "kappi"), estás diciendo el Illativo corto ("hacia dentro del bolso/armario").'
      }
    ],
    dialogo: {
      contexto: 'Preparando el equipaje y paquetes en la oficina',
      lineas: [
        { hablante: 'Kristo', et: 'Kuhu sa panid selle uue paki, mille kuller hommikul tõi?', es: '¿Dónde pusiste ese paquete nuevo que trajo el mensajero por la mañana?' },
        { hablante: 'Laura', et: 'Ma panin paki suurde kappi. Nüüd on see kapis luku taga.', es: 'Puse el paquete (Gen. débil: paki) en el armario grande (Illat. fuerte: kappi). Ahora está en el armario (Ines. débil: kapis) bajo llave (Gen. débil: luku).' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'El sustantivo "kapp" (armario) tiene gradación pp → p. ¿Cómo dices "en el armario" (Kus? — Inesivo) frente a "hacia dentro del armario" (Kuhu? — Illativo corto)?',
        opciones: ['kapis (Kus?) y kappi (Kuhu?)', 'kappis (Kus?) y kapi (Kuhu?)', 'kapp (Kus?) y kapid (Kuhu?)'],
        correcta: 0,
        explicacion: '"Kapis" (1 p) se forma sobre el Genitivo débil "kapi", mientras que "kappi" (2 pp) es el Illativo corto en grado fuerte.'
      },
      {
        nivel: 'A2',
        pregunta: 'En "Ma sain täna paki" (Hoy recibí el paquete) frente a "Ma ootan pakki" (Estoy esperando un paquete), ¿por qué el primero tiene una "k" y el segundo dos "kk"?',
        opciones: [
          'Porque "sain paki" es Objeto Total en Genitivo (grado débil: paki) y "ootan pakki" es Objeto Parcial en Partitivo (grado fuerte: pakki)',
          'Porque es un error tipográfico',
          'Porque el primero es plural'
        ],
        correcta: 0,
        explicacion: 'La gradación pp/tt/kk distingue visualmente el Genitivo débil ("paki" = Objeto Total) del Partitivo fuerte ("pakki" = Objeto Parcial).'
      },
      {
        nivel: 'B1',
        pregunta: 'Observa el plural de "kott": ¿Cuál es la combinación correcta para "Las bolsas están aquí" (Nominativo Pl) y "En las bolsas hay libros" (Inesivo Pl)?',
        opciones: ['Kotid on siin / Kottides on raamatud.', 'Kottid on siin / Kotides on raamatud.', 'Kotte on siin / Kottis on raamatud.'],
        correcta: 0,
        explicacion: 'El Nominativo plural viene del Genitivo singular débil ("koti" + -d = "kotid"), pero el Genitivo e Inesivo plural recuperan el grado fuerte ("kottide" → "kottides").'
      }
    ]
  },

  'tuupsona-tuba-jogi': {
    anatomia: {
      formula: 'Gradación Cualitativa (Laadivaheldus):  b / d / g / s  desaparece o cambia en el Genitivo  (tuba → toa, jõgi → jõe, pood → poe)',
      explicacion: 'En la Gradación Cualitativa, la consonante oclusiva corta (b, d, g) que está entre vocales en el Nominativo y Partitivo DESAPARECE o se vocaliza en el Genitivo singular (y por tanto en todos los casos 4 al 14 y en el Nominativo plural). Además, en el Illativo corto la consonante se duplica en fuerte (tuba → tuppa, jõgi → jõkke).',
      desglose: [
        { base: 'Pérdida de B (tuba = habitación)', raiz_gen: 'Nom: tuba / Gen: toa / Part: tuba', sufijo: 'Illat. corto: tuppa / Pl: toad', resultado: 'Olen toas (Kus?) vs Lähen tuppa (Kuhu?)' },
        { base: 'Pérdida de G (jõgi = río / mägi = colina)', raiz_gen: 'Nom: jõgi / Gen: jõe / Part: jõge', sufijo: 'Illat. corto: jõkke / Pl: jõed', resultado: 'jões (en el río), mäel (en la colina)' },
        { base: 'Pérdida de D (pood = tienda / laud = mesa)', raiz_gen: 'Nom: pood / Gen: poe / Part: poodi', sufijo: 'laud → Gen: laua / Part: lauda', resultado: 'Olen poes / Raamat on laual' },
        { base: 'Asimilación MB→MM / LD→LL / ND→NN', raiz_gen: 'hommik / sild (puente) / lind (pájaro)', sufijo: 'sild → silla / lind → linnu', resultado: 'sillal (en el puente), linnud (pájaros)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Las Palabras Más Cotidianas del Estonio tienen Gradación Cualitativa',
        explicacion: 'Palabras de nivel A1 que usas a diario pertenecen a esta familia: tuba → toa (habitación), pood → poe (tienda), laud → laua (mesa), rida → rea (fila/línea), viga → vea (error), aeg → aja (tiempo), nägu → näo (cara), tegu → teo (acto), lugu → loo (historia).',
        ejemplo_et: 'Ma leidsin selles koodireas (rida → rea) ühe suure vea (viga → vea).',
        ejemplo_es: 'Encontré en esta línea de código un gran error.'
      },
      {
        titulo: '2. Asimilación Consonántica: mb → mm, ld → ll, nd → nn, rd → rr',
        explicacion: 'Cuando una oclusiva va tras m, l, n, r, en el Genitivo se asimila duplicando la consonante anterior: tõmbama / hammas (diente), sild → silla (puente), hind → hinna (precio), kord → korra (vez/orden).',
        ejemplo_et: 'Mis on selle korteri hind (Nom.)? — Korteri hinna (Gen.) sees on ka parkimiskoht.',
        ejemplo_es: '¿Cuál es el precio de este apartamento? — Dentro del precio del apartamento está también la plaza de aparcamiento.'
      }
    ],
    regimen_clave: [
      { termino: 'tuba / toa / tuba (Illat: tuppa)', significado: 'habitación (Pl: toad / tubade / tube)', ejemplo: 'Tule minu tuppa!' },
      { termino: 'pood / poe / poodi (Illat: poodi)', significado: 'tienda (Kus: poes / Kust: poest)', ejemplo: 'Käisin toidupoes.' },
      { termino: 'aeg / aja / aega', significado: 'tiempo (Gen: aja / Part: aega)', ejemplo: 'Mul pole aega / Mis ajaks?' },
      { termino: 'viga / vea / viga (Pl: vead)', significado: 'error / fallo (IT y general)', ejemplo: 'Parandasin kõik vead.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma olen poodis / Raamat on laudal.',
        correcto: 'Ma olen poes / Raamat on laual.',
        explicacion: 'Como "pood" y "laud" pierden la "d" en el Genitivo ("poe", "laua"), el Inesivo y el Adesivo se forman sin "d": "poes", "laual".'
      },
      {
        incorrecto: 'Koodis on kaks vigad.',
        correcto: 'Koodis on kaks viga (Part. Sg tras número) / Kõik vead on parandatud (Nom. Pl).',
        explicacion: 'El Nominativo y Partitivo singular son "viga", pero el Genitivo singular es "vea", de donde nace el Nominativo plural "vead" (los errores).'
      }
    ],
    dialogo: {
      contexto: 'Reservando habitación en un hotel de Tartu',
      lineas: [
        { hablante: 'Administraator', et: 'Tere tulemast! Teie tuba on teisel korrusel. Siin on teie toa võti.', es: '¡Bienvenido! Su habitación (Nom: tuba) está en el segundo piso. Aquí tiene la llave de su habitación (Gen: toa).' },
        { hablante: 'Külaline', et: 'Suur tänu! Ma viin kohvri kohe tuppa ja vaatan, milline vaade toast avaneb.', es: '¡Muchas gracias! Llevo la maleta enseguida a la habitación (Illat: tuppa) y miro qué vista se abre desde la habitación (Elat: toast).' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Sabiendo que "pood" (tienda) tiene las 3 formas base "pood / poe / poodi", ¿cómo dices "Voy a la tienda (Kuhu?)", "Estoy en la tienda (Kus?)" y "Vengo de la tienda (Kust?)"?',
        opciones: ['poodi (Kuhu?), poes (Kus?), poest (Kust?)', 'poesse, poodis, poodist', 'poole, poel, poelt'],
        correcta: 0,
        explicacion: 'El Illativo corto usa el grado fuerte ("poodi"), mientras que el Inesivo y Elativo usan la raíz del Genitivo débil sin "d" ("poe" → "poes", "poest").'
      },
      {
        nivel: 'A2',
        pregunta: 'El sustantivo "viga" (error) pierde la "g" y cambia vocal en el Genitivo: "vea". ¿Cómo se dice en estonio "Los errores fueron corregidos"?',
        opciones: ['Vead parandati ära.', 'Vigad parandati ära.', 'Viga parandati ära.'],
        correcta: 0,
        explicacion: 'El Nominativo plural se forma siempre sobre el Genitivo singular ("vea" + -d = "vead").'
      },
      {
        nivel: 'B1',
        pregunta: 'En los sustantivos con asimilación "sild" (puente, ld → ll) y "hind" (precio, nd → nn), ¿cómo se dice "sobre el puente" (Adesivo -l) y "los precios" (Nominativo plural -d)?',
        opciones: ['sillal y hinnad', 'sildal y hindad', 'sillas y hinnas'],
        correcta: 0,
        explicacion: 'Sus genitivos son "silla" y "hinna", de donde se forman directamente "sillal" (sobre el puente) y "hinnad" (los precios).'
      }
    ]
  },

  'tuupsona-mote-sobra': {
    anatomia: {
      formula: 'Gradación Inversa / Fortalecedora:  mõte (Nom. Débil)  →  mõtte (Gen. Fuerte: t → tt)  →  mõtet (Part. Débil)',
      explicacion: 'En la Gradación Inversa o Fortalecedora (Tugevnev astmevaheldus), los papeles se invierten: el Nominativo y el Partitivo singular están en GRADO DÉBIL (mõte / mõtet, ratas / ratast, hammas / hammast), pero el Genitivo singular —y con él el Nominativo plural y todos los casos 4 al 14— saltan a GRADO FUERTE (mõtte, mõtted, mõttes; ratta, rattad, rattaga; hamba, hambad).',
      desglose: [
        { base: 'Palabras en -E (mõte = idea / ettevõte = empresa)', raiz_gen: 'Nom: mõte (1 t) / Part: mõtet (1 t)', sufijo: 'Gen: mõtte (2 tt) / Pl: mõtted', resultado: 'Hea mõte! vs Räägime sellest mõttest' },
        { base: 'Palabras en -AS (ratas = rueda/bici / rikas = rico)', raiz_gen: 'Nom: ratas / Part: ratast', sufijo: 'Gen: ratta / Pl: rattad', resultado: 'Sõidan jalgrattaga (en bicicleta)' },
        { base: 'Asimilación Inversa (hammas = diente / lammas)', raiz_gen: 'Nom: hammas / Part: hammast', sufijo: 'Gen: hamba (mm → mb) / Pl: hambad', resultado: 'Pesen hambaid / Hambaarst' },
        { base: 'Síncopa Vocálica (perekond / sõber)', raiz_gen: 'Nom: sõber / Part: sõpra', sufijo: 'Gen: sõbra / Pl: sõbrad', resultado: 'Minu sõber vs Minu sõbra auto' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. La Familia Productiva de Sustantivos Terminados en "-e" (mõte, ettevõte, toode, lause, tunne)',
        explicacion: 'Es una de las familias más importantes del estonio profesional y empresarial: mõte → mõtte (idea), ettevõte → ettevõtte (empresa), toode → toote (producto), teade → teate (mensaje/notificación), katse → katse (prueba), tunne → tunde (sentimiento).',
        ejemplo_et: 'Meie ettevõte (Nom. débil) arendab uut toodet (Part. débil), ja ettevõtte (Gen. fuerte) uued tooted (Nom. Pl fuerte) on edukad.',
        ejemplo_es: 'Nuestra empresa desarrolla un nuevo producto, y los nuevos productos de la empresa son exitosos.'
      },
      {
        titulo: '2. La Familia Terminada en "-as" (ratas, rikas, kallis, puhas, hammas)',
        explicacion: 'Sustantivos y adjetivos en "-as": ratas → ratta (bicicleta/rueda), rikas → rikka (rico), puhas → puhta (limpio), kinnas → kinda (guante), hammas → hamba (diente).',
        ejemplo_et: 'Mul on uus jalgratas (Nom.), aga täna tulin tööle vana jalgrattaga (Comit. fuerte).',
        ejemplo_es: 'Tengo una bicicleta nueva, pero hoy vine al trabajo en la bicicleta vieja.'
      }
    ],
    regimen_clave: [
      { termino: 'mõte / mõtte / mõtet (Pl: mõtted / mõtete / mõtteid)', significado: 'pensamiento / idea (t → tt)', ejemplo: 'Mis mõttes? (¿En qué sentido?)' },
      { termino: 'ettevõte / ettevõtte / ettevõtet', significado: 'empresa / compañía (t → tt)', ejemplo: 'Töötan Eesti ettevõttes.' },
      { termino: 'toode / toote / toodet (Pl: tooted / toodete / tooteid)', significado: 'producto (d → t)', ejemplo: 'Esitleme uusi tooteid.' },
      { termino: 'ratas / ratta / ratast (jalgratas)', significado: 'rueda / bicicleta (t → tt)', ejemplo: 'Sõidan rattaga.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma töötan suures ettevõtes (dejando una sola "t" en Inesivo).',
        correcto: 'Ma töötan suures ettevõttes.',
        explicacion: 'Como "ettevõte" tiene gradación inversa, su Genitivo se fortalece a doble "tt" ("ettevõtte"), y todos los casos 4 al 14 llevan doble "tt" ("ettevõttes, ettevõttest, ettevõttele").'
      },
      {
        incorrecto: 'Ma ei tea tema mõted.',
        correcto: 'Ma ei tea tema mõtteid (Part. Pl) / Need on head mõtted (Nom. Pl).',
        explicacion: 'El Nominativo plural nace del Genitivo fuerte ("mõtte" + -d = "mõtted") y el Partitivo plural también es fuerte ("mõtteid").'
      }
    ],
    dialogo: {
      contexto: 'Lanzamiento de producto en una empresa tecnológica de Tallin',
      lineas: [
        { hablante: 'Tootejuht', et: 'See oli väga hea mõte luua meie ettevõttele uus digitaalne toode!', es: '¡Fue una muy buena idea (Nom: mõte) crear para nuestra empresa (Alat: ettevõttele) un nuevo producto (Nom: toode) digital!' },
        { hablante: 'Tegevjuht', et: 'Olen nõus! Kliendid juba kiidavad uue toote kiirust ja saadavad meile häid mõtteid.', es: '¡Estoy de acuerdo! Los clientes ya elogian la velocidad del nuevo producto (Gen: toote) y nos envían buenas ideas (Part. Pl: mõtteid).' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'El sustantivo "jalgratas" (bicicleta) sigue la gradación inversa t → tt (jalgratas / jalgratta / jalgratast). ¿Cómo se dice "Viajo en bicicleta" (Comitativo -ga)?',
        opciones: ['Ma sõidan jalgrattaga.', 'Ma sõidan jalgratasga.', 'Ma sõidan jalgrataga.'],
        correcta: 0,
        explicacion: 'El Comitativo (-ga) se une al Genitivo fuerte "jalgratta-": "jalgrattaga".'
      },
      {
        nivel: 'A2',
        pregunta: 'En el sustantivo "ettevõte" (empresa → Gen: ettevõtte; Part: ettevõtet), ¿cómo dices "Creo una nueva empresa" (Partitivo) frente a "En nuestra empresa" (Inesivo -s)?',
        opciones: [
          'Loon uut ettevõtet (1 t) / Meie ettevõttes (2 tt)',
          'Loon uut ettevõttet (2 tt) / Meie ettevõtes (1 t)',
          'Loon uut ettevõte / Meie ettevõttel'
        ],
        correcta: 0,
        explicacion: 'En la gradación inversa, el Partitivo singular es débil con una sola "t" ("ettevõtet"), mientras que el Genitivo e Inesivo son fuertes con dos "tt" ("ettevõttes").'
      },
      {
        nivel: 'B1',
        pregunta: 'El sustantivo "toode" (producto) se fortalece en Genitivo a "toote". ¿Cómo se dice "los nuevos productos" en Nominativo plural?',
        opciones: ['uued tooted', 'uued tooded', 'uusi toote'],
        correcta: 0,
        explicacion: 'El Nominativo plural se construye sobre el Genitivo singular fuerte ("toote" + -d = "tooted").'
      }
    ]
  },

  'tuupsona-vesi-uus': {
    anatomia: {
      formula: 'Arquetipo Histórico -SI / -S:  vesi (Nom.) • vee (Gen.) • vett (Part.) • vette (Illat.)  |  uus (Nom.) • uue (Gen.) • uut (Part.) • uude (Illat.)',
      explicacion: 'Un grupo selecto de las palabras más antiguas y esenciales de origen finougrio terminadas en "-si" o "-s" (vesi = agua, käsi = mano, aasta/kuu/uus = nuevo, kuus = seis, viis = cinco, tõsi = verdad, süsi = carbón) experimenta un cambio histórico de raíz: pierde la "-s-" en Genitivo, toma "-t / -tt" en Partitivo y forma su Illativo corto en "-tte / -de".',
      desglose: [
        { base: 'vesi (agua) / mesi (miel)', raiz_gen: 'Nom: vesi / Gen: vee / Part: vett', sufijo: 'Illat. corto: vette / Pl: veed', resultado: 'Joon külma vett vs Hüppan vette' },
        { base: 'käsi (mano)', raiz_gen: 'Nom: käsi / Gen: käe / Part: kätt', sufijo: 'Illat. corto: kätte / Pl: käed', resultado: 'Pesen käsi / Annan sulle kätte' },
        { base: 'uus (nuevo — adjetivo clave)', raiz_gen: 'Nom: uus / Gen: uue / Part: uut', sufijo: 'Illat. corto: uude / Pl: uued', resultado: 'Kolime uude majja / Ostan uut autot' },
        { base: 'viis (5) / kuus (6) / aasta', raiz_gen: 'viis → Gen: viie / Part: viit', sufijo: 'kuus → Gen: kuue / Part: kuut', resultado: 'kella viieni (hasta las 5), kella kuueni' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. El Adjetivo Más Usado del Estonio: "uus" (nuevo → uue / uut / uude)',
        explicacion: 'Como "uus" acompaña a miles de sustantivos, debes dominar sus 4 formas singulares: Nominativo "uus maja", Genitivo "uue maja", Partitivo "uut maja" y su Illativo corto obligatorio en concordancia "uude majja / uude kontorisse".',
        ejemplo_et: 'Meie ettevõte kolis uude kontorisse ja palkas uue arendaja.',
        ejemplo_es: 'Nuestra empresa se mudó a una nueva oficina y contrató a un nuevo desarrollador.'
      },
      {
        titulo: '2. Expresiones Cotidianas con "käsi" (mano: käe / kätt / kätte / käes / käest)',
        explicacion: 'De "käsi" nacen las posposiciones y modismos de posesión directa: "kätte saama" (recibir en mano / localizar a alguien), "käes olema" (tener en su poder / haber llegado el momento), "käest küsima" (preguntar a alguien).',
        ejemplo_et: 'Kas sa said minu e-kirja kätte? — Jah, piletid on juba minu käes!',
        ejemplo_es: '¿Recibiste mi correo electrónico? — ¡Sí, los billetes ya están en mis manos (en mi poder)!'
      }
    ],
    regimen_clave: [
      { termino: 'vesi / vee / vett (Illat: vette)', significado: 'agua (Inesivo: vees / Comitativo: veega)', ejemplo: 'Palun klaas vett!' },
      { termino: 'käsi / käe / kätt (Illat: kätte)', significado: 'mano (Pl: käed / käte / käsi)', ejemplo: 'Pese käed puhtaks!' },
      { termino: 'uus / uue / uut (Illat: uude)', significado: 'nuevo (Pl: uued / uute / uusi)', ejemplo: 'Head uut aastat! (¡Feliz Año Nuevo!)' },
      { termino: 'viis / viie / viit  &  kuus / kuue / kuut', significado: 'cinco y seis (esenciales para las horas)', ejemplo: 'Töötan kella viieni.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma lähen uuesse kontorisse.',
        correcto: 'Ma lähen uude kontorisse.',
        explicacion: 'Cuando el adjetivo "uus" va en caso Illativo delante de un sustantivo ("a la nueva oficina / a la nueva casa"), se usa siempre su forma corta "uude" ("uude kontorisse", "uude majja").'
      },
      {
        incorrecto: 'Palun klaas vesi.',
        correcto: 'Palun klaas vett.',
        explicacion: 'Después de una medida o recipiente ("klaas", "pudel", "tass") el contenido va siempre en Partitivo: "klaas vett" (un vaso de agua).'
      }
    ],
    dialogo: {
      contexto: 'Mudanza a una nueva oficina y brindis de Año Nuevo',
      lineas: [
        { hablante: 'Juhataja', et: 'Head uut aastat kõigile! Mul on hea meel tervitada teid meie uues kontoris!', es: '¡Feliz Año Nuevo (Part: uut aastat) a todos! ¡Me alegra darles la bienvenida en nuestra nueva oficina (Ines: uues kontoris)!' },
        { hablante: 'Kolleeg', et: 'Kas kõik said juba uude süsteemi paroolid kätte?', es: '¿Ya recibieron todos en mano (Illat: kätte) las contraseñas hacia el nuevo sistema (Illat: uude süsteemi)?' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Por qué en estonio "¡Feliz Año Nuevo!" se dice "Head uut aastat!"?',
        opciones: [
          'Porque al desear algo se usa el caso Partitivo: "hea" → "head", "uus" → "uut", "aasta" → "aastat"',
          'Porque está en caso Elativo',
          'Porque está en plural'
        ],
        correcta: 0,
        explicacion: 'Todas las fórmulas de deseo ("Head reisi!", "Head isu!", "Head uut aastat!") van en Partitivo, y el Partitivo de "uus" es "uut".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo se dice correctamente "Nos mudamos a una nueva casa" (uus maja)?',
        opciones: ['Me kolime uude majja.', 'Me kolime uuesse majja.', 'Me kolime uus majja.'],
        correcta: 0,
        explicacion: 'El adjetivo "uus" concuerda en Illativo mediante su forma corta obligatoria "uude": "uude majja / uude korterisse".'
      },
      {
        nivel: 'B1',
        pregunta: 'El número "viis" (5) sigue este mismo patrón histórico (viis / viie / viit). ¿Cómo dices "Trabajo desde las cinco hasta las seis" (kuus / kuue / kuut)?',
        opciones: [
          'Ma töötan kella viiest kuni kella kuueni.',
          'Ma töötan kella viisist kuni kella kuusini.',
          'Ma töötan kella viielt kuni kella kuuele.'
        ],
        correcta: 0,
        explicacion: 'Sobre los genitivos "viie" y "kuue" se añaden el Elativo "-st" ("viiest") y el Terminativo "-ni" ("kuueni").'
      }
    ]
  },

  'tuupsona-server-arvuti': {
    anatomia: {
      formula: 'Préstamos y Polisílabos Técnicos:  server (Nom.) • serveri (Gen. + -i) • serverit (Part. + -t)  |  Pl: serverid • serverite • servereid',
      explicacion: 'La inmensa mayoría de los términos tecnológicos, préstamos internacionales y sustantivos polisílabos derivados (server, arvuti, monitor, telefon, dokument, programm, konto, süsteem, fail) tienen una declinación 100% regular y predecible sin gradación consonántica: el Genitivo termina en vocal (-i, -u, -a, -o), el Partitivo añade "-t" al Genitivo, y el plural se forma con "-te" y "-eid / -id".',
      desglose: [
        { base: 'Tipo Consonante Final (server, monitor)', raiz_gen: 'Nom: server / Gen: serveri (+ -i)', sufijo: 'Part: serverit (+ -t)', resultado: 'Pl: serverid / serverite / servereid' },
        { base: 'Tipo Vocal Final -I (arvuti = ordenador)', raiz_gen: 'Nom: arvuti / Gen: arvuti (igual)', sufijo: 'Part: arvutit (+ -t)', resultado: 'Pl: arvutid / arvutite / arvuteid' },
        { base: 'Tipo Vocal Final -O / -A (konto, kaamera)', raiz_gen: 'Nom: konto / Gen: konto (igual)', sufijo: 'Part: kontot (+ -t)', resultado: 'Pl: kontod / kontode / kontosid' },
        { base: 'Casos 4–14 Singular y Plural', raiz_gen: 'Sg: serveri- + sufijo', sufijo: 'Pl: serverite- + sufijo', resultado: 'serverisse, serveris, serverist, serveriga' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Previsibilidad Total en el Vocabulario de Ingeniería, Negocios y Vida Moderna',
        explicacion: 'Cuando aprendes un término internacional o técnico en estonio (nt. brauser, ruuter, printer, kalender, minister, korter, number), ya sabes declinarlo al instante: Genitivo "-i", Partitivo "-it", Inesivo "-is", Elativo "-ist".',
        ejemplo_et: 'Korteris on kiire ruuter ja ma saatsin faili otse printerisse.',
        ejemplo_es: 'En el apartamento hay un router rápido y envié el archivo directo a la impresora.'
      },
      {
        titulo: '2. El Patrón "arvuti" (ordenador), "pilet" (billete) y "raamat" (libro)',
        explicacion: 'Palabras de 2 o 3 sílabas con acento inicial y sin gradación forman siempre su Partitivo singular añadiendo "-t" al Genitivo (arvutit, piletit, raamatut) y su Partitivo plural en "-eid / -uid" (arvuteid, pileteid, raamatuid).',
        ejemplo_et: 'Me haldame sadu servereid ja kaitseme kasutajate kontosid.',
        ejemplo_es: 'Administramos cientos de servidores y protegemos las cuentas de los usuarios.'
      }
    ],
    regimen_clave: [
      { termino: 'server / serveri / serverit (Pl: servereid)', significado: 'servidor (IT)', ejemplo: 'Andmed on serveris.' },
      { termino: 'arvuti / arvuti / arvutit (Pl: arvuteid)', significado: 'ordenador / computadora', ejemplo: 'Töötan sülearvutiga.' },
      { termino: 'korter / korteri / korterit (Pl: kortereid)', significado: 'apartamento / piso', ejemplo: 'Otsin uut korterit.' },
      { termino: 'pilet / pileti / piletit (Pl: pileteid)', significado: 'billete / entrada', ejemplo: 'Ostsin kaks piletit.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma kasutan uus arvuti / Ma ei leia server.',
        correcto: 'Ma kasutan uut arvutit / Ma ei leia serverit.',
        explicacion: 'Tanto con verbos en proceso ("kasutan") como en negación ("ei leia"), nunca olvides añadir la "-t" del Partitivo al Genitivo: "arvutit", "serverit".'
      }
    ],
    dialogo: {
      contexto: 'Despliegue de infraestructura cloud en una empresa de Tallin',
      lineas: [
        { hablante: 'DevOps', et: 'Kas sa seadistasid juba uued serverid ja kontrollisid kasutajate kontosid?', es: '¿Ya configuraste los nuevos servidores (Nom. Pl: serverid) y verificaste las cuentas (Part. Pl: kontosid) de los usuarios?' },
        { hablante: 'Süsteemiinsener', et: 'Jah, ma logisin peamisse serverisse sisse ja kõik teenused töötavad ilma ühegi probleemita.', es: 'Sí, inicié sesión en el servidor principal (Illat: serverisse) y todos los servicios funcionan sin ningún problema (Abes: probleemita).' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'El sustantivo "korter" (apartamento) sigue exactamente el patrón de "server". ¿Cuáles son sus 3 formas base en singular (Nominativo / Genitivo / Partitivo)?',
        opciones: ['korter / korteri / korterit', 'korter / korter / kortert', 'korter / kortri / kortereid'],
        correcta: 0,
        explicacion: 'Añade "-i" para formar el Genitivo ("korteri") y pega "-t" para formar el Partitivo ("korterit").'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo se dice en estonio "En nuestros servidores hay muchos archivos" (meie serverid / palju faile)?',
        opciones: [
          'Meie serverites on palju faile.',
          'Meie serveris on palju failid.',
          'Meie serveritele on palju faili.'
        ],
        correcta: 0,
        explicacion: 'Del Genitivo plural "serverite" se forma el Inesivo plural añadiendo "-s": "serverites".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cuál es el Partitivo plural de "arvuti" (ordenador) y "pilet" (billete) en la frase "La empresa compró nuevos ordenadores y billetes"?',
        opciones: ['Ettevõte ostis uusi arvuteid ja pileteid.', 'Ettevõte ostis uued arvutit ja piletit.', 'Ettevõte ostis uute arvutite ja piletite.'],
        correcta: 0,
        explicacion: 'En el patrón "server / arvuti / pilet", el Partitivo plural cambia la "-i" final del genitivo por "-eid": "arvuteid", "pileteid", "servereid".'
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // FASE 3: TARJETAS AVANZADAS B1–C1 (VERBOS, PRONOMBRES Y DECLINACIÓN)
  // ═══════════════════════════════════════════════════════════════════════════
  'ma-tegevusnimed-mas-mast-mata': {
    anatomia: {
      formula: 'Raíz de Infinitivo -MA  +  -MAS (Inesivo: estar haciendo)  |  -MAST (Elativo: venir de / dejar de)  |  -MAKS (Translativo: para hacer)  |  -MATA (Abesivo: sin hacer)',
      explicacion: 'El infinitivo en -MA es históricamente un sustantivo verbal espacial. Así como un lugar tiene casos interiores (-s, -st) y funcionales (-ks, -ta), el verbo estonio se declina con esos mismos 4 sufijos para indicar dónde está el sujeto respecto a la acción.',
      desglose: [
        { base: '1. -MAS (Kus? — En plena acción)', raiz_gen: 'olema / käima + -mas', sufijo: 'söömas, õppimas, töötamas', resultado: 'Olen lõunat söömas (Estoy almorzando)' },
        { base: '2. -MAST (Kust? — Salir de la acción)', raiz_gen: 'tulema / keelduma + -mast', sufijo: 'söömast, rääkimast', resultado: 'Tulen söömast / Keeldus maksmast' },
        { base: '3. -MAKS (Milleks? — Con el fin de)', raiz_gen: 'Propósito formal (B2/C1)', sufijo: '= selleks et + -da', resultado: 'Saavutamaks edu (Para lograr el éxito)' },
        { base: '4. -MATA (Ilma milleta? — Sin hacer)', raiz_gen: 'on / jäi + -mata', sufijo: 'tegemata, maksmata, söömata', resultado: 'Arve on maksmata (Está sin pagar)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Inesivo Verbal "-mas": Estar en un lugar realizando una actividad o "käima + -mas"',
        explicacion: 'Se usa con "olema" (Ta on praegu söömas = Está ahora comiendo fuera) y con "käima" para hábitos o idas y vueltas completas (Ma käin iga päev ujumas = Voy a nadar todos los días; Käisin poes leiba ostmas = Fui a la tienda a comprar pan y ya volví).',
        ejemplo_et: 'Kus Kati on? — Ta on koosolekul rääkimas. Eile käisime meres ujumas.',
        ejemplo_es: '¿Dónde está Kati? — Está hablando en la reunión. Ayer fuimos a nadar al mar.'
      },
      {
        titulo: '2. Elativo Verbal "-mast": Regresar de una actividad o verbos de rechazo/finalización',
        explicacion: 'Se usa al volver de hacer algo ("Tulen ujumast" = Vengo de nadar) y es obligatorio tras verbos que significan "dejar de / negarse a / impedir / cansarse de": keelduma (negarse a), loobuma (renunciar a), lõpetama / lakkama (dejar de), väsima (cansarse de), takistama (impedir).',
        ejemplo_et: 'Ta tuli just trennist jooksmast ja keeldus lepingut allkirjastamast.',
        ejemplo_es: 'Acaba de regresar de correr del entrenamiento y se negó a firmar el contrato.'
      },
      {
        titulo: '3. Abesivo Verbal "-mata": Acción no realizada ("sin hacer / pendiente")',
        explicacion: 'Es el opuesto exacto del participio "-tud" (hecho). Si "töö on tehtud" significa "el trabajo está hecho", "töö on tegemata" significa "el trabajo está sin hacer". Con "jääma" ("jäi tegemata") significa que algo se quedó sin hacer.',
        ejemplo_et: 'Ma läksin hommikul kohvi joomata tööle ja üks e-kiri jäi saatmata.',
        ejemplo_es: 'Fui al trabajo por la mañana sin beber café y un correo se quedó sin enviar.'
      }
    ],
    regimen_clave: [
      { termino: 'olema / käima + -MAS', significado: 'estar haciendo / ir y volver de hacer', ejemplo: 'Käin jõusaalis treenimas.' },
      { termino: 'tulema / keelduma / väsima + -MAST', significado: 'venir de hacer / negarse a / cansarse de', ejemplo: 'Ta keeldus vastamast.' },
      { termino: 'on / jäi + -MATA', significado: 'está sin hacer / se quedó sin hacer', ejemplo: 'Otsus on veel tegemata.' },
      { termino: '-MAKS (= selleks et + -da)', significado: 'para / a fin de (registro formal y periodístico)', ejemplo: 'Leidmaks parimat lahendust...' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma käin iga päev ujuma.',
        correcto: 'Ma käin iga päev ujumas (pero: Ma lähen praegu ujuma).',
        explicacion: '"Minema" (ir en una dirección: lähen) exige "-ma" ("lähen ujuma"). En cambio, "käima" (ir y volver / asistir regularmente: käin) exige SIEMPRE "-mas" ("käin ujumas", "käisin vaatamas").'
      },
      {
        incorrecto: 'Ta keeldus vastada.',
        correcto: 'Ta keeldus vastamast.',
        explicacion: 'El verbo "keelduma" (negarse a) concibe la acción como alejarse de hacer algo (Kust?), por lo que exige siempre el Elativo verbal "-mast".'
      }
    ],
    dialogo: {
      contexto: 'Poniéndose al día en la oficina tras la hora del almuerzo',
      lineas: [
        { hablante: 'Rainer', et: 'Tere! Kus sa olid? Ma käisin sind sinu kabinetis otsimas.', es: '¡Hola! ¿Dónde estabas? Fui a tu despacho a buscarte (-mas).' },
        { hablante: 'Merle', et: 'Ma olin kolleegidega väljas lõunat söömas ja tulin just praegu söömast.', es: 'Estaba fuera con los colegas almorzando (-mas) y acabo de regresar de almorzar (-mast).' },
        { hablante: 'Rainer', et: 'Selge! Üks tähtis dokument on veel allkirjastamata. Mõistmaks kõiki detaile, vaatame selle koos läbi.', es: '¡Claro! Un documento importante está todavía sin firmar (-mata). Para comprender (-maks) todos los detalles, revisémoslo juntos.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cuál es la diferencia en estonio entre "Ma lähen ujuma" y "Ma käin ujumas"?',
        opciones: [
          '"Lähen ujuma" (-ma) es ir hacia la piscina ahora; "käin ujumas" (-mas) es el hábito de ir a nadar (o haber ido y vuelto)',
          'Significan exactamente lo mismo',
          '"Käin ujumas" es negativo'
        ],
        correcta: 0,
        explicacion: 'El verbo "minema" (ir) rige "-ma", mientras que el verbo "käima" (ir y volver / frecuentar) rige siempre "-mas".'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres decir "Esta factura todavía está sin pagar" (maksma = pagar). ¿Qué forma verbal usas?',
        opciones: ['See arve on veel maksmata.', 'See arve on veel maksmas.', 'See arve on veel makstud.'],
        correcta: 0,
        explicacion: 'El sufijo "-mata" indica que la acción no se ha realizado ("sin pagar"), mientras que "makstud" significa que ya fue pagada.'
      },
      {
        nivel: 'B1',
        pregunta: 'Completa la oración con el verbo "vastama" (responder): "Klient keeldus meie küsimustele _____." (El cliente se negó a responder a nuestras preguntas)',
        opciones: ['vastamast (-mast)', 'vastama (-ma)', 'vastata (-da)'],
        correcta: 0,
        explicacion: 'Verbos de rechazo o alejamiento como "keelduma" (negarse a) o "loobuma" (renunciar a) exigen el Elativo verbal "-mast".'
      }
    ]
  },

  'kesksonad-v-tav-nud-tud': {
    anatomia: {
      formula: 'Presente Activo: -V (declinable) | Presente Pasivo: -TAV/-DAV (declinable) | Pasado Activo: -NUD (invariable) | Pasado Pasivo: -TUD/-DUD (invariable)',
      explicacion: 'Los 4 participios (Kesksõnad) permiten transformar cualquier verbo en un adjetivo. Los dos participios de presente (-v y -tav) se declinan en los 14 casos concordando con el sustantivo; los dos participios de pasado (-nud y -tud) son 100% invariables cuando van delante de un sustantivo.',
      desglose: [
        { base: '1. Presente Activo (-V: que hace)', raiz_gen: 'töötama → töötav (Gen: töötava)', sufijo: 'Declina en 14 casos', resultado: 'töötav server → töötavas serveris' },
        { base: '2. Presente Pasivo (-TAV/-DAV: que se hace)', raiz_gen: 'lugema → loetav (Gen: loetava)', sufijo: 'Declina en 14 casos', resultado: 'loetav fail → loetavat faili' },
        { base: '3. Pasado Activo (-NUD: que hizo)', raiz_gen: 'saabuma → saabunud', sufijo: 'INVARIABLE delante de sustantivo', resultado: 'saabunud külaline → saabunud külalisele' },
        { base: '4. Pasado Pasivo (-TUD/-DUD: hecho)', raiz_gen: 'tegema → tehtud / ostma → ostetud', sufijo: 'INVARIABLE delante de sustantivo', resultado: 'tehtud töö → tehtud tööst' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Participios de Presente (-v y -tav): Acciones simultáneas o cualidades posibles ("-ble")',
        explicacion: 'El activo "-v" equivale a "que + verbo en presente" (elav inimene = persona que vive; järgnev tekst = texto siguiente). El pasivo "-tav / -dav" equivale a "que está siendo hecho" o al sufijo español "-ble" (usutav = creíble, muudetav = modificable, arusaadav = comprensible).',
        ejemplo_et: 'See on täiesti arusaadav otsus ja hästi töötav lahendus.',
        ejemplo_es: 'Esta es una decisión totalmente comprensible (-dav) y una solución que funciona bien (-v).'
      },
      {
        titulo: '2. Participios de Pasado (-nud y -tud): La Regla de Oro de la Invariabilidad Atributiva',
        explicacion: '¡Atención a esta regla de examen B2/C1! Cuando un adjetivo normal acompaña a un sustantivo, se declina ("uues majas"). Pero cuando usas un participio pasado en "-nud" o "-tud" delante de un sustantivo, JAMÁS toma sufijos de caso: queda invariable.',
        ejemplo_et: 'Me elame eelmisel aastal ehitatud majas (¡NUNCA "ehitatudes majas"!) ja räägime väsinud kolleegiga.',
        ejemplo_es: 'Vivimos en una casa construida el año pasado y hablamos con un colega cansado.'
      }
    ],
    regimen_clave: [
      { termino: 'töötav / kasvav / järgnev (-v)', significado: 'que funciona / creciente / siguiente (declinable)', ejemplo: 'järgnevas peatükis' },
      { termino: 'loetav / arusaadav / muudetav (-tav/-dav)', significado: 'legible / comprensible / modificable (declinable)', ejemplo: 'arusaadavas keeles' },
      { termino: 'väsinud / saabunud / toimunud (-nud)', significado: 'cansado / llegado / ocurrido (invariable como atributo)', ejemplo: 'toimunud koosolekul' },
      { termino: 'tehtud / kirjutatud / avatud (-tud/-dud)', significado: 'hecho / escrito / abierto (invariable como atributo)', ejemplo: 'avatud uksest' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma loen eile saadetudit kirja / Töötan suletudes kontoris.',
        correcto: 'Ma loen eile saadetud kirja / Töötan suletud kontoris.',
        explicacion: 'Los participios pasados "-nud" y "-tud/-dud" en posición de adjetivo delante del sustantivo son 100% invariables en todos los casos y en plural.'
      }
    ],
    dialogo: {
      contexto: 'Auditoría de seguridad informática en una empresa de Tallin',
      lineas: [
        { hablante: 'Audiitor', et: 'Kas kõik selles töötavas serveris olevad failid on juba krüpteeritud?', es: '¿Todos los archivos que están (-vad) en este servidor en funcionamiento (-vas) están ya encriptados (-tud)?' },
        { hablante: 'Arhitekt', et: 'Jah, me kontrollisime kõiki eile loodud andmebaase ja saatsime raporti vastutavale juhile.', es: 'Sí, verificamos todas las bases de datos creadas (-dud invariable) ayer y enviamos el informe al director responsable (-vale declinado).' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Qué significa el participio activo "-v" en la expresión "töötav arvuti" (de töötama = trabajar/funcionar)?',
        opciones: ['Un ordenador que funciona / en funcionamiento', 'Un ordenador que no funciona', 'Un ordenador vendido ayer'],
        correcta: 0,
        explicacion: 'El participio de presente activo "-v" describe al sujeto que realiza la acción en presente ("que funciona").'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo se dice correctamente "en la tienda abierta" (avatud pood → Inesivo: poes)?',
        opciones: ['avatud poes ("avatud" queda invariable)', 'avatudes poes', 'avatudis poes'],
        correcta: 0,
        explicacion: 'Los participios pasados terminados en "-nud" y "-tud/-dud" nunca se declinan cuando van delante de un sustantivo: "avatud poes".'
      },
      {
        nivel: 'B1',
        pregunta: 'A diferencia de "-tud", el participio de presente "-v" (ej. "vastutav" = responsable) SÍ se declina. ¿Cómo dices "Hablé con el ingeniero responsable"?',
        opciones: [
          'Ma rääkisin vastutava inseneriga (Genitivo en caso 14 -ga).',
          'Ma rääkisin vastutav inseneriga.',
          'Ma rääkisin vastutanud inseneriga.'
        ],
        correcta: 0,
        explicacion: '"Vastutav" se declina como un adjetivo normal (Genitivo: "vastutava"), y en el caso Comitativo (-ga) el adjetivo previo va en Genitivo: "vastutava inseneriga".'
      }
    ]
  },

  'enesekohased-ise-ennast-teineteist': {
    anatomia: {
      formula: 'Énfasis: ISE (yo/tú/él mismo)  |  Objeto Reflexivo: ENDA (Gen.) / ENNAST o END (Part.)  |  Recíprocos: TEINETEIST (2) / ÜKSTEIST (3+)',
      explicacion: 'Mientras que "oma" es el posesivo reflexivo ("mi propio coche"), "ise / enda / ennast (end)" es el pronombre sustantivo reflexivo ("yo mismo / a mí mismo / a sí mismo"). Funciona de forma universal para todas las personas (ma, sa, ta, me, te, nad) cuando la acción del sujeto recae sobre sí mismo.',
      desglose: [
        { base: 'Nominativo Enfático: ISE', raiz_gen: 'Mina ise / Tema ise / Nemad ise', sufijo: 'Invariable en Nominativo', resultado: 'Ma tegin selle ise! (¡Lo hice yo mismo!)' },
        { base: 'Partitivo Reflexivo: ENNAST / END', raiz_gen: 'Objeto directo reflexivo', sufijo: 'end (corta) / ennast (larga)', resultado: 'Ma tunnen end hästi (Me siento bien)' },
        { base: 'Genitivo y Casos 4–14: ENDA-', raiz_gen: 'enda (de sí mismo)', sufijo: 'endale (-le), endaga (-ga), endast (-st)', resultado: 'Ostsin endale kohvi (Me compré un café)' },
        { base: 'Recíprocos: TEINETEIST vs ÜKSTEIST', raiz_gen: 'teineteise / teineteist (entre 2)', sufijo: 'üksteise / üksteist (entre 3 o más)', resultado: 'Nad aitavad teineteist (Se ayudan entre sí)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Verbos Reflexivos con "ennast / end" (Sentirse, lavarse, presentarse, defenderse)',
        explicacion: 'En español cambiamos el pronombre según la persona ("me siento, te sientes, se siente"). En estonio se usa SIEMPRE "ennast" o su forma corta "end" para todas las personas: Ma tunnen end hästi, Sa tunned end hästi, Ta tunneb end hästi.',
        ejemplo_et: 'Lubage mul ennast tutvustada! Kuidas te end täna tunnete?',
        ejemplo_es: '¡Permítanme presentarme! ¿Cómo se sienten ustedes hoy?'
      },
      {
        titulo: '2. Los Casos Oblicuos sobre la Raíz "enda-" (endale, endaga, endast, endal)',
        explicacion: 'Para decir "para mí mismo / para sí mismo" se usa el Alativo "endale" (Ma ostsin endale uue arvuti = Me compré un ordenador nuevo). Para "hablar de sí mismo" se usa el Elativo "endast" (Ta räägib ainult endast).',
        ejemplo_et: 'Ta otsib endale uut korterit ja on endaga väga rahul.',
        ejemplo_es: 'Él/ella está buscando para sí mismo un nuevo apartamento y está muy satisfecho consigo mismo.'
      },
      {
        titulo: '3. Acciones Mutuas: "teineteist" (pareja / 2 personas) vs "üksteist" (grupo / todos) y "omavahel"',
        explicacion: 'Para decir "el uno al otro", el estonio distingue si son 2 personas ("teineteist", Gen: "teineteise") o un grupo ("üksteist", Gen: "üksteise"). Además, el adverbio "omavahel" significa "entre nosotros / entre ellos / en privado".',
        ejemplo_et: 'Kati ja Marko armastavad teineteist. Kõik tiimi liikmed toetavad üksteist ja räägivad omavahel eesti keelt.',
        ejemplo_es: 'Kati y Marko se aman el uno al otro. Todos los miembros del equipo se apoyan mutuamente y hablan estonio entre sí.'
      }
    ],
    regimen_clave: [
      { termino: 'ennast / end tundma', significado: 'sentirse (bien, mal, cansado...)', ejemplo: 'Ma tunnen end suurepäraselt!' },
      { termino: 'ennast / end tutvustama / registreerima', significado: 'presentarse / registrarse', ejemplo: 'Registreerisin end kursusele.' },
      { termino: 'endale (Alat.) / endast (Elat.) / endaga (Comit.)', significado: 'para sí mismo / de sí mismo / consigo mismo', ejemplo: 'Võtsin endale vaba päeva.' },
      { termino: 'teineteist (2) / üksteist (3+) / omavahel', significado: 'el uno al otro / mutuamente / entre sí', ejemplo: 'Aitame alati üksteist.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma tunnen mind hästi / Ma ostsin mulle kingituse.',
        correcto: 'Ma tunnen ennast (end) hästi / Ma ostsin endale kingituse.',
        explicacion: 'Si el sujeto y el receptor son la misma persona ("yo me siento", "yo me compré"), en estonio está prohibido repetir "mind / mulle"; debes usar el reflexivo "ennast (end) / endale".'
      }
    ],
    dialogo: {
      contexto: 'Bienvenida a un evento de networking profesional en Tallin',
      lineas: [
        { hablante: 'Korraldaja', et: 'Tere tulemast! Palun registreerige end laua juures, võtke endale tass kohvi ja tundke ennast nagu kodus!', es: '¡Bienvenidos! ¡Por favor regístrense (end) junto a la mesa, tómense para ustedes (endale) una taza de café y siéntanse (ennast) como en casa!' },
        { hablante: 'Osaleja', et: 'Suur tänu! Me juba tutvustasime ennast ja räägime nüüd omavahel uutest projektidest.', es: '¡Muchas gracias! Ya nos presentamos (ennast) y ahora hablamos entre nosotros (omavahel) de los nuevos proyectos.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo se dice correctamente en estonio "Yo me siento muy bien hoy"?',
        opciones: ['Ma tunnen ennast (o end) täna väga hästi.', 'Ma tunnen mind täna väga hästi.', 'Ma tunnen oma täna väga hästi.'],
        correcta: 0,
        explicacion: 'Con el verbo reflexivo "sentirse" (end tundma), el objeto directo reflexivo para cualquier persona es "ennast" o "end".'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres decir "Me compré un teléfono nuevo (para mí mismo)". ¿Qué forma del reflexivo en caso Alativo (-le) debes usar?',
        opciones: ['Ma ostsin endale uue telefoni.', 'Ma ostsin ennast uue telefoni.', 'Ma ostsin ise uue telefoni.'],
        correcta: 0,
        explicacion: 'Sobre la raíz genitiva "enda-" se añade el sufijo Alativo "-le" ("endale" = para mí/ti/sí mismo).'
      },
      {
        nivel: 'B1',
        pregunta: 'Dos colegas (Peeter y Mari) se ayudan mutuamente. ¿Cuál es el pronombre recíproco más preciso para dos personas?',
        opciones: [
          'Peeter ja Mari aitavad teineteist.',
          'Peeter ja Mari aitavad ennast.',
          'Peeter ja Mari aitavad ise.'
        ],
        correcta: 0,
        explicacion: '"Teineteist" expresa reciprocidad ("el uno al otro") entre dos personas, mientras que "ennast" significaría que cada uno se ayuda solo a sí mismo.'
      }
    ]
  },

  'tuupsona-inimene-ne': {
    anatomia: {
      formula: 'Patrón -NE → -SE / -ST:  inimene (Nom.) • inimese (Gen.) • inimest (Part.)  |  Pl: inimesed • inimeste • inimesi',
      explicacion: 'Todas las palabras polisílabas terminadas en el sufijo "-ne" (o "-lane / -line") cambian "-ne" por "-se" en el Genitivo singular y por "-st" en el Partitivo singular. Como los casos 4 al 14 y el Nominativo plural nacen del Genitivo, en todos ellos aparece la "-s-" (inimesed, inimeses, inimesele, inimesega).',
      desglose: [
        { base: 'Sustantivos: inimene (persona) / naine (mujer)', raiz_gen: 'Gen: inimese / naise', sufijo: 'Part: inimest / naist', resultado: 'Pl: inimesed / inimeste / inimesi' },
        { base: 'Gentilicios (-lane): eestlane / hispaanlane', raiz_gen: 'Gen: eestlase / hispaanlase', sufijo: 'Part: eestlast / hispaanlast', resultado: 'Pl: eestlased / eestlaste / eestlasi' },
        { base: 'Adjetivos Frecuentes: viimane / esimene', raiz_gen: 'Gen: viimase / esimese', sufijo: 'Part: viimast / esimest', resultado: 'esimesel korrusel (en el 1.er piso)' },
        { base: 'Adjetivos en -line: rahvusvaheline / digitaalne', raiz_gen: 'Gen: rahvusvahelise / digitaalse', sufijo: 'Part: rahvusvahelist / digitaalset', resultado: 'digitaalses riigis (en el país digital)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Gentilicios, Nacionalidades y Habitantes (-lane → -lase / -last)',
        explicacion: 'Para hablar de ciudadanos de cualquier país o ciudad se usa "-lane": eestlane (estonio), soomlane (finés), sakslane (alemán), hispaanlane (español), tallinlane (habitante de Tallin), välismaalane (extranjero).',
        ejemplo_et: 'Minu kolleeg on eestlane, ma räägin ühe eestlasega ja tunnen paljusid eestlasi.',
        ejemplo_es: 'Mi colega es estonio (Nom.), hablo con un estonio (Comit: -sega) y conozco a muchos estonios (Part. Pl: -si).'
      },
      {
        titulo: '2. Ordinales y Adjetivos Esenciales (esimene, teine, viimane, milline, selline, kollane, sinine, punane)',
        explicacion: 'Los colores (sinine → sinise, punane → punase, valge) y los ordinales "esimene" (primero → esimese / esimest) y "teine" (segundo/otro → teise / teist) siguen esta regla en cada oración.',
        ejemplo_et: 'Kontor asub esimesel korrusel sinises majas ja täna on kuu viimane päev.',
        ejemplo_es: 'La oficina está en el primer piso en la casa azul y hoy es el último día del mes.'
      }
    ],
    regimen_clave: [
      { termino: 'inimene / inimese / inimest (Pl: inimesi)', significado: 'persona / ser humano', ejemplo: 'Tänaval on palju inimesi.' },
      { termino: 'eestlane / eestlase / eestlast (Pl: eestlasi)', significado: 'estonio/a (persona de Estonia)', ejemplo: 'Eestlased armastavad loodust.' },
      { termino: 'esimene / esimese / esimest', significado: 'primero/a (Adesivo: esimesel)', ejemplo: 'Esimesel jaanuaril.' },
      { termino: 'viimane / viimase / viimast', significado: 'último/a (Inesivo: viimases)', ejemplo: 'Viimane võimalus!' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma elan esimenel korrusel / Räägin eestlanega.',
        correcto: 'Ma elan esimesel korrusel / Räägin eestlasega.',
        explicacion: 'Jamás dejes la "-n-" de "-ne" fuera del Nominativo singular. A partir del Genitivo ("esimese", "eestlase"), la "-n-" se convierte en "-s-" en todos los demás casos.'
      }
    ],
    dialogo: {
      contexto: 'Conociendo al equipo internacional en una oficina de Tallin',
      lineas: [
        { hablante: 'Personalijuht', et: 'Meie rahvusvahelises meeskonnas töötab kakskümmend inimest: viisteist eestlast ja viis välismaalast.', es: 'En nuestro equipo internacional (-ses) trabajan veinte personas (Part. Sg: inimest): quince estonios (eestlast) y cinco extranjeros (välismaalast).' },
        { hablante: 'Uus töötaja', et: 'Kui tore! Ma kohtusin juba esimese kolleegiga kolmandal korrusel.', es: '¡Qué bien! Ya me reuní con el primer (Gen: esimese) colega en el tercer piso.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cómo se dice en estonio "Cinco personas" (viis + Partitivo singular de "inimene")?',
        opciones: ['viis inimest', 'viis inimesed', 'viis inimese'],
        correcta: 0,
        explicacion: 'Tras un número mayor que 1 se usa el Partitivo singular, y en las palabras en "-ne" el Partitivo singular termina en "-st": "viis inimest".'
      },
      {
        nivel: 'A2',
        pregunta: 'El adjetivo "sinine" (azul) y el sustantivo "korter" (apartamento) están en Inesivo (-s): "en el apartamento azul". ¿Cuál es la forma correcta?',
        opciones: ['sinises korteris', 'sinines korteris', 'sinist korteris'],
        correcta: 0,
        explicacion: 'El Genitivo de "sinine" es "sinise", al cual se le añade "-s" para concordar en Inesivo: "sinises korteris".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cuáles son el Genitivo plural y el Partitivo plural de "eestlane" (estonio)?',
        opciones: [
          'Genitivo Pl: eestlaste / Partitivo Pl: eestlasi',
          'Genitivo Pl: eestlanede / Partitivo Pl: eestlanesid',
          'Genitivo Pl: eestlased / Partitivo Pl: eestlast'
        ],
        correcta: 0,
        explicacion: 'En el patrón "-ne", el Genitivo plural termina siempre en "-ste" ("eestlaste", "inimeste") y el Partitivo plural corto en "-si" ("eestlasi", "inimesi").'
      }
    ]
  },

  'tuupsona-kusimus-us': {
    anatomia: {
      formula: 'Patrón Abstracto -US:  küsimus (Nom.) • küsimuse (Gen.) • küsimust (Part.)  |  Pl: küsimused • küsimuste • küsimusi',
      explicacion: 'Todos los sustantivos derivados con el sufijo "-us" (que convierten verbos o adjetivos en conceptos abstractos: küsima → küsimus, vastama → vastus, otsustama → otsus, lahendama → lahendus, teenima → teenus, rakendama → rakendus) siguen una plantilla 100% simétrica y sin gradación consonántica.',
      desglose: [
        { base: 'Singular Base (küsimus = pregunta)', raiz_gen: 'Gen: küsimuse (+ -e)', sufijo: 'Part: küsimust (+ -t)', resultado: 'See küsimus, selle küsimuse, seda küsimust' },
        { base: 'Casos 4–14 Singular', raiz_gen: 'Raíz genitiva küsimuse-', sufijo: '+ -s, -st, -le, -l, -lt, -ks, -ni, -na, -ta, -ga', resultado: 'vastan küsimusele (Alat. -le)' },
        { base: 'Plural Base (küsimused = preguntas)', raiz_gen: 'Gen. Pl: küsimuste (-uste)', sufijo: 'Part. Pl: küsimusi (-usi)', resultado: 'Kas on küsimusi? (¿Hay preguntas?)' },
        { base: 'Léxico Digital (-us)', raiz_gen: 'teenus (servicio) / rakendus (app)', sufijo: 'ühendus (conexión) / seadistus (config.)', resultado: 'e-teenused, mobiilirakendused' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Cómo multiplicar tu vocabulario por 10 creando sustantivos en "-us"',
        explicacion: 'Casi cualquier verbo o adjetivo estonio forma su sustantivo abstracto con "-us": vaba (libre) → vabadus (libertad); kiire (rápido) → kiirus (velocidad); turvaline (seguro) → turvalisus (seguridad); harjutama (practicar) → harjutus (ejercicio); tähendama (significar) → tähendus (significado).',
        ejemplo_et: 'Interneti kiirus ja andmete turvalisus on meie teenuse jaoks kõige tähtsamad.',
        ejemplo_es: 'La velocidad de internet y la seguridad de los datos son lo más importante para nuestro servicio.'
      },
      {
        titulo: '2. El Par Clave en Reuniones y Exámenes: "Küsimus" (Pregunta) y "Vastus" (Respuesta)',
        explicacion: 'Observa su régimen natural: "Mul on üks küsimus" (Nom.), "Mul ei ole küsimusi" (Part. Pl), "Vastan sinu küsimusele" (Alativo -le), "Ootan sinu vastust" (Part. Sg).',
        ejemplo_et: 'Kas teil on veel küsimusi? — Tänan, ma sain oma küsimusele väga selge vastuse.',
        ejemplo_es: '¿Tienen ustedes más preguntas? — Gracias, recibí una respuesta muy clara a mi pregunta.'
      }
    ],
    regimen_clave: [
      { termino: 'küsimus / küsimuse / küsimust (Pl: küsimusi)', significado: 'pregunta / cuestión', ejemplo: 'Vastan küsimustele.' },
      { termino: 'vastus / vastuse / vastust (Pl: vastuseid)', significado: 'respuesta', ejemplo: 'Ootan teie vastust.' },
      { termino: 'teenus / teenuse / teenust (Pl: teenuseid)', significado: 'servicio (e-teenused = e-servicios)', ejemplo: 'Kasutame e-teenuseid.' },
      { termino: 'rakendus / lahendus / otsus / harjutus', significado: 'aplicación / solución / decisión / ejercicio', ejemplo: 'Tegime kõik harjutused ära.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma ootan sinu vastus / Mul on kaks küsimused.',
        correcto: 'Ma ootan sinu vastust (Part. Sg) / Mul on kaks küsimust (Part. Sg).',
        explicacion: 'En las palabras en "-us", el Partitivo singular se forma pegando directamente una "-t" al final del Nominativo ("küsimust", "vastust", "otsust", "harjutust").'
      }
    ],
    dialogo: {
      contexto: 'Sesión de preguntas y respuestas sobre servicios digitales de Estonia',
      lineas: [
        { hablante: 'Esineja', et: 'Meie eesmärk oli luua turvaline rakendus ja pakkuda kodanikele kiireid e-teenuseid. Kas kellelgi on küsimusi?', es: 'Nuestro objetivo fue crear una aplicación segura y ofrecer a los ciudadanos servicios electrónicos rápidos. ¿Alguien tiene preguntas (Part. Pl: küsimusi)?' },
        { hablante: 'Kuulaja', et: 'Jah, mul on üks küsimus internetiühenduse ja turvalisuse kohta.', es: 'Sí, tengo una pregunta (Nom: küsimus) acerca de la conexión a internet (Gen: ühenduse) y la seguridad (Gen: turvalisuse).' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'El sustantivo "harjutus" (ejercicio) termina en "-us". ¿Cómo dices en estonio "tres ejercicios" (kolm + Partitivo singular)?',
        opciones: ['kolm harjutust', 'kolm harjutused', 'kolm harjutuse'],
        correcta: 0,
        explicacion: 'Todas las palabras terminadas en "-us" forman su Partitivo singular añadiendo "-t": "harjutust".'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres decir "El profesor responde a la pregunta" (vastama rige Alativo -le; küsimus → Gen: küsimuse). ¿Cuál es la forma correcta?',
        opciones: ['Õpetaja vastab küsimusele.', 'Õpetaja vastab küsimust.', 'Õpetaja vastab küsimuses.'],
        correcta: 0,
        explicacion: 'Sobre el Genitivo "küsimuse" se añade la desinencia de Alativo "-le": "küsimusele".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cómo preguntas al final de una presentación "¿Tienen ustedes preguntas?" usando el Partitivo plural de "küsimus"?',
        opciones: ['Kas teil on küsimusi?', 'Kas teil on küsimuste?', 'Kas teil on küsimused?'],
        correcta: 0,
        explicacion: 'En preguntas existenciales sobre cantidad indefinida en plural ("¿Hay preguntas?"), se usa el Partitivo plural en "-usi": "Kas teil on küsimusi?".'
      }
    ]
  },

  'tagasonad-ruumis-triad': {
    anatomia: {
      formula: '[Sustantivo en GENITIVO]  +  Posposición en Tríada:  Kuhu? (Dirección)  •  Kus? (Ubicación)  •  Kust? (Origen)',
      explicacion: 'En estonio, las relaciones espaciales ("debajo de", "encima de", "delante de", "detrás de", "al lado de", "junto a / en casa de") se expresan con posposiciones (tagasõnad) que van DESPUÉS del sustantivo en caso Genitivo. Y al igual que los casos locales, cada posposición tiene 3 formas según el vector espacial.',
      desglose: [
        { base: 'Debajo de (laud → Gen: laua)', raiz_gen: 'Kuhu: laua alla', sufijo: 'Kus: laua all / Kust: laua alt', resultado: 'Kass on laua all (debajo de la mesa)' },
        { base: 'Delante de (maja → Gen: maja)', raiz_gen: 'Kuhu: maja ette', sufijo: 'Kus: maja ees / Kust: maja eest', resultado: 'Takso ootab maja ees (delante de casa)' },
        { base: 'Detrás de (hoone → Gen: hoone)', raiz_gen: 'Kuhu: hoone taha', sufijo: 'Kus: hoone taga / Kust: hoone tagant', resultado: 'Park asub hoone taga (detrás del edificio)' },
        { base: 'Junto a / Casa de (sõber → Gen: sõbra)', raiz_gen: 'Kuhu: sõbra juurde', sufijo: 'Kus: sõbra juures / Kust: sõbra juurest', resultado: 'Lähen arsti juurde (Voy al médico)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. La Tríada Personal y Profesional: "Juurde / Juures / Juurest" (Ir al médico, a casa de un amigo)',
        explicacion: 'En estonio nunca se usa el caso Ilativo (-sse) con personas (*"arstisse"* es imposible). Para decir "voy al médico", "estoy en casa de mi amigo" o "vengo del jefe", se pone la persona en Genitivo seguida de juurde (Kuhu?), juures (Kus?) o juurest (Kust?).',
        ejemplo_et: 'Ma lähen hommikul arsti juurde, õhtul olen sõbra juures ja tulen hilja sõbra juurest.',
        ejemplo_es: 'Por la mañana voy al médico (juurde), por la tarde estoy en casa de un amigo (juures) y vuelvo tarde de casa del amigo (juurest).'
      },
      {
        titulo: '2. Las 5 Tríadas Espaciales Físicas Esenciales',
        explicacion: '1) Debajo: alla / all / alt. 2) Encima: peale / peal / pealt. 3) Delante: ette / ees / eest. 4) Detrás: taha / taga / tagant. 5) Al lado: kõrvale / kõrval / kõrvalt.',
        ejemplo_et: 'Auto sõitis maja ette, seisab nüüd maja ees ja lahkub varsti maja eest.',
        ejemplo_es: 'El coche condujo hasta delante de la casa (ette), está parado delante de la casa (ees) y pronto saldrá de delante de la casa (eest).'
      }
    ],
    regimen_clave: [
      { termino: '[Genitivo] + alla / all / alt', significado: 'hacia debajo de / debajo de / desde debajo de', ejemplo: 'Raamat kukkus laua alla ja on nüüd laua all.' },
      { termino: '[Genitivo] + ette / ees / eest', significado: 'hacia delante de / delante de / desde delante de', ejemplo: 'Kohtume kino ees kell kuus.' },
      { termino: '[Genitivo] + taha / taga / tagant', significado: 'hacia detrás de / detrás de / desde detrás de', ejemplo: 'Päike kadus pilvede taha.' },
      { termino: '[Genitivo] + juurde / juures / juurest', significado: 'a donde / en casa o consulta de / de donde (personas)', ejemplo: 'Ma lähen homme hambaarsti juurde.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Kass magab all laud / Ma lähen arstisse.',
        correcto: 'Kass magab laua all (Gen. + all) / Ma lähen arsti juurde (Gen. + juurde).',
        explicacion: 'En estonio la posposición va SIEMPRE detrás del sustantivo en Genitivo ("laua all"), y para ir a ver a una persona o especialista se usa "juurde" ("arsti juurde").'
      }
    ],
    dialogo: {
      contexto: 'Quedando con un colega frente a la oficina en Tallin',
      lineas: [
        { hablante: 'Martin', et: 'Kus sa praegu oled? Ma seisan juba kontori ees kohviku kõrval.', es: '¿Dónde estás ahora? Ya estoy de pie delante de la oficina (kontori ees), al lado de la cafetería (kohviku kõrval).' },
        { hablante: 'Laura', et: 'Ma tulin just arsti juurest ja sõidan taksoga maja ette!', es: '¡Acabo de salir del médico (arsti juurest) y voy en taxi hasta delante del edificio (maja ette)!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Quieres decir "El perro duerme debajo de la mesa" (laud → Gen: laua; ubicación estática Kus?). ¿Cuál es la forma correcta?',
        opciones: ['Koer magab laua all.', 'Koer magab laua alla.', 'Koer magab all laud.'],
        correcta: 0,
        explicacion: 'Para ubicación estática (Kus?) se usa el Genitivo "laua" seguido de la posposición estática "all": "laua all".'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres decir "Mañana voy al médico" (arst → Gen: arsti; dirección hacia una persona Kuhu?). ¿Cómo se dice en estonio?',
        opciones: ['Ma lähen homme arsti juurde.', 'Ma lähen homme arsti juures.', 'Ma lähen homme arstisse.'],
        correcta: 0,
        explicacion: 'El movimiento hacia una persona o especialista (Kuhu?) se construye con Genitivo + "juurde": "arsti juurde".'
      },
      {
        nivel: 'B1',
        pregunta: 'Completa la tríada de movimiento: "Takso sõitis maja _____ (Kuhu?), ootab maja _____ (Kus?) ja sõidab maja _____ (Kust?) ära."',
        opciones: ['ette / ees / eest', 'ees / ette / eest', 'taha / taga / tagant'],
        correcta: 0,
        explicacion: 'La tríada "delante de" es: ette (Kuhu? dirección), ees (Kus? ubicación), eest (Kust? origen).'
      }
    ],
    ejercicios_escritos: [
      {
        instruccion: 'Escribe en estonio "debajo de la mesa" (ubicación estática Kus?: laud → Gen: laua + all):',
        oracion: 'Kass magab rahulikult _____.',
        respuesta: 'laua all',
        alternativas: [],
        pista: 'Genitivo de laud (laua) + posposición estática all.',
        explicacion: '"Laua all" expresa posición estática debajo de la mesa.'
      },
      {
        instruccion: 'Escribe en estonio "delante de la casa" (ubicación estática Kus?: maja + ees):',
        oracion: 'Takso ootab juba _____.',
        respuesta: 'maja ees',
        alternativas: [],
        pista: 'Genitivo de maja (maja) + ees.',
        explicacion: '"Maja ees" significa delante de la casa.'
      },
      {
        instruccion: 'Completa con la posposición de dirección hacia una persona ("Voy al médico": arsti + ...):',
        oracion: 'Ma lähen homme hommikul arsti _____.',
        respuesta: 'juurde',
        alternativas: [],
        pista: 'Tríada de personas: juurde (Kuhu?), juures (Kus?), juurest (Kust?).',
        explicacion: 'Con verbos de dirección (minema) hacia una persona se usa "juurde".'
      },
      {
        instruccion: 'Completa con la posposición de ubicación con personas ("Estoy en casa de un amigo": sõbra + ...):',
        oracion: 'Ma olen täna õhtul oma hea sõbra _____.',
        respuesta: 'juures',
        alternativas: [],
        pista: 'Ubicación estática Kus? de la serie juurde / juures / juurest.',
        explicacion: '"Sõbra juures" significa en casa de un amigo o junto al amigo.'
      },
      {
        instruccion: 'Completa con la posposición de dirección ("El coche condujo hasta delante de la casa": maja + ...):',
        oracion: 'Auto sõitis otse maja _____.',
        respuesta: 'ette',
        alternativas: [],
        pista: 'Dirección Kuhu? de la serie ette / ees / eest.',
        explicacion: '"Maja ette" indica movimiento hasta situarse delante de la casa.'
      },
      {
        instruccion: 'Escribe en estonio "al lado de la escuela" (kool → Gen: kooli + kõrval):',
        oracion: 'See uus kohvik asub täpselt _____.',
        respuesta: 'kooli kõrval',
        alternativas: [],
        pista: 'Genitivo de kool (kooli) + kõrval.',
        explicacion: '"Kooli kõrval" significa al lado de la escuela.'
      }
    ]
  },

  'kaassonad-rektsioon': {
    anatomia: {
      formula: 'Posposición (Genitivo + jaoks / pärast / kaudu)   vs.   Preposición (enne / pärast / mööda + Partitivo)',
      explicacion: 'En estonio, las palabras que relacionan causa, finalidad, tiempo y trayecto se dividen en dos familias con casos opuestos: 1) Las POSPOSICIONES van DETRÁS del sustantivo y exigen casi siempre GENITIVO, y 2) Las PREPOSICIONES van DELANTE del sustantivo y exigen casi siempre PARTITIVO.',
      desglose: [
        { base: 'Posposición + GENITIVO (detrás)', raiz_gen: 'sinu jaoks (para ti)', sufijo: 'tunneli kaudu (a través del túnel)', resultado: 'nädala jooksul (durante la semana)' },
        { base: 'Preposición + PARTITIVO (delante)', raiz_gen: 'enne koosolekut (antes de la reunión)', sufijo: 'mööda tänavat (por la calle)', resultado: 'keset linna (en medio de la ciudad)' },
        { base: 'El Duelo de "PÄRAST"', raiz_gen: 'pärast tööd (Delante + Part. = después de)', sufijo: 'vihma pärast (Detrás + Gen. = por culpa de)', resultado: 'Posición cambia el significado' },
        { base: 'Régimen con ELATIVO (-st)', raiz_gen: 'alates esmaspäevast (a partir del lunes)', sufijo: 'vihmast hoolimata (a pesar de la lluvia)', resultado: 'Exigen sufijo -st' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. La Diferencia Crucial de "PÄRAST": ¿Antes o Después del Sustantivo?',
        explicacion: 'La palabra "pärast" tiene dos vidas: 1) Si va DELANTE del sustantivo (preposición), rige PARTITIVO y significa "después de" temporal ("pärast tundi" = después de la clase, "pärast tööd" = después del trabajo). 2) Si va DETRÁS del sustantivo (posposición), rige GENITIVO y significa "por causa de / por culpa de" ("sinu pärast" = por ti, "vihma pärast" = por culpa de la lluvia).',
        ejemplo_et: 'Me kohtume pärast tööd (temporal), aga jäime ummiku pärast (causal) hiljaks.',
        ejemplo_es: 'Nos vemos después del trabajo (pärast + Partitivo), pero llegamos tarde por culpa del atasco (Genitivo + pärast).'
      },
      {
        titulo: '2. Las Posposiciones de Finalidad, Medio y Tiempo con Genitivo: "Jaoks, Kaudu, Jooksul, Asemel"',
        explicacion: 'Para decir "para alguien" (sinu jaoks), "a través de" (interneti kaudu), "a lo largo de un periodo" (aasta jooksul) o "en lugar de" (kohvi asemel), el sustantivo va siempre primero en caso Genitivo.',
        ejemplo_et: 'See juhend on uute arendajate jaoks ja kehtib kogu aasta jooksul.',
        ejemplo_es: 'Esta guía es para los nuevos desarrolladores y rige durante todo el año.'
      }
    ],
    regimen_clave: [
      { termino: '[Genitivo] + jaoks / jooksul / kaudu / asemel', significado: 'para / durante / a través de / en lugar de', ejemplo: 'See ülesanne on minu jaoks lihtne.' },
      { termino: 'enne + [Partitivo]', significado: 'antes de (temporal)', ejemplo: 'Loe dokument läbi enne koosolekut.' },
      { termino: 'pärast + [Partitivo]  ↔  [Genitivo] + pärast', significado: 'después de (temporal) ↔ por causa de (causal)', ejemplo: 'Pärast lõunat vs. külma ilma pärast.' },
      { termino: 'mööda + [Partitivo]  |  alates + [Elativo -st]', significado: 'a lo largo de / a partir de', ejemplo: 'Jalutan mööda randa alates kella kuuest.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Enne koosolek (Nom.) / Jaoks mina (Preposición)',
        correcto: 'Enne koosolekut (Partitivo) / Minu jaoks (Genitivo + Posposición)',
        explicacion: '"Enne" es preposición y exige siempre Partitivo ("enne koosolekut", "enne sind"). "Jaoks" es posposición y exige siempre Genitivo delante ("minu jaoks").'
      }
    ],
    dialogo: {
      contexto: 'Planificando el despliegue de un sistema antes del fin de semana',
      lineas: [
        { hablante: 'Liisa', et: 'Kas me saame selle mooduli valmis enne reedet?', es: '¿Podemos dejar listo este módulo antes del viernes (enne + Partitivo: reedet)?' },
        { hablante: 'Andres', et: 'Jah, kliendi jaoks on see kriitiline ja teenus peab töötama alates esmaspäevast.', es: 'Sí, para el cliente (Genitivo + jaoks) es crítico y el servicio debe funcionar a partir del lunes (alates + Elativo: esmaspäevast).' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Quieres decir "Este regalo es para ti" (sina → Gen: sinu, Part: sind + posposición jaoks). ¿Cuál es la forma correcta?',
        opciones: ['See kingitus on sinu jaoks.', 'See kingitus on sind jaoks.', 'See kingitus on jaoks sina.'],
        correcta: 0,
        explicacion: '"Jaoks" (para) es una posposición que exige siempre el caso Genitivo delante: "sinu jaoks".'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres decir "Nos vemos antes de la reunión" (koosolek → Gen: koosoleku, Part: koosolekut). ¿Qué caso exige la preposición "enne"?',
        opciones: ['Kohtume enne koosolekut (Partitivo).', 'Kohtume enne koosoleku (Genitivo).', 'Kohtume koosolekut enne.'],
        correcta: 0,
        explicacion: 'La preposición temporal "enne" (antes de) va delante del sustantivo y rige obligatoriamente caso Partitivo: "enne koosolekut".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cuál es la diferencia exacta entre "pärast vihma" y "vihma pärast"?',
        opciones: [
          '"pärast vihma" (Part.) = después de la lluvia | "vihma pärast" (Gen.) = por culpa de la lluvia',
          'Ambas significan exactamente lo mismo',
          '"pärast vihma" = por culpa de la lluvia | "vihma pärast" = después de la lluvia'
        ],
        correcta: 0,
        explicacion: 'Delante del nombre con Partitivo ("pärast vihma") es temporal ("después de"); detrás del nombre con Genitivo ("vihma pärast") es causal ("por causa de").'
      }
    ],
    ejercicios_escritos: [
      {
        instruccion: 'Escribe en estonio "para mí" usando el Genitivo de mina (minu) + la posposición jaoks:',
        oracion: 'See eesti keele kursus on _____ väga kasulik.',
        respuesta: 'minu jaoks',
        alternativas: [],
        pista: 'Genitivo minu + posposición jaoks.',
        explicacion: '"Minu jaoks" significa "para mí" (destinatario o punto de vista).'
      },
      {
        instruccion: 'Completa con el Partitivo de "koosolek" (reunión) tras la preposición "enne" ("antes de la reunión"):',
        oracion: 'Palun loe see raport läbi enne _____.',
        respuesta: 'koosolekut',
        alternativas: [],
        pista: 'La preposición "enne" exige Partitivo singular (+ut): koosolekut.',
        explicacion: '"Enne koosolekut" = antes de la reunión.'
      },
      {
        instruccion: 'Completa con el Partitivo de "töö" (trabajo) tras la preposición "pärast" ("después del trabajo"):',
        oracion: 'Me läheme täna pärast _____ kohvikusse.',
        respuesta: 'tööd',
        alternativas: [],
        pista: 'El Partitivo singular de "töö" es "tööd".',
        explicacion: '"Pärast tööd" (con Partitivo) significa temporalmente "después del trabajo".'
      },
      {
        instruccion: 'Completa con la posposición que significa "durante / a lo largo de" tras el Genitivo "aasta" ("durante el año"):',
        oracion: 'Me õppisime aasta _____ väga palju uusi sõnu.',
        respuesta: 'jooksul',
        alternativas: [],
        pista: 'Posposición temporal de duración: jooksul.',
        explicacion: '[Genitivo] + jooksul expresa "durante / en el transcurso de" (aasta jooksul).'
      },
      {
        instruccion: 'Completa con el Elativo (-st) de "esmaspäev" (Gen: esmaspäeva) tras "alates" ("a partir del lunes"):',
        oracion: 'Uus bussiliin töötab alates _____.',
        respuesta: 'esmaspäevast',
        alternativas: [],
        pista: 'La preposición "alates" rige caso Elativo (-st): esmaspäeva + st.',
        explicacion: '"Alates esmaspäevast" significa "a partir del lunes".'
      },
      {
        instruccion: 'Completa con la preposición que significa "a lo largo de" delante del Partitivo "tänavat" ("por la calle"):',
        oracion: 'Me jalutasime rahulikult _____ vanalinna tänavat.',
        respuesta: 'mööda',
        alternativas: [],
        pista: 'Preposición de recorrido con Partitivo: mööda.',
        explicacion: '"Mööda tänavat" significa "a lo largo de la calle / por la calle".'
      }
    ]
  },

  'uhendverbid-partiklid': {
    anatomia: {
      formula: 'Infinitivo: [Partícula + Verbo] (ära minema / aru saama)  →  Conjugado: [Sujeto] + [VERBO] + ... + [PARTÍCULA] (Ma saan sinust aru)',
      explicacion: 'Los verbos compuestos estonios se dividen en dos grandes grupos: 1) Ühendverbid (Verbo + adverbio espacial/aspectual como ära, välja, üles, sisse, alla, kokku, kinni, lahti), y 2) Väljendverbid (Verbo + sustantivo fosilizado como aru saama = entender, osa võtma = participar, tähele panema = notar). En ambos casos, cuando el verbo se conjuga en una oración principal, el verbo va en 2.ª posición y la partícula se separa hacia el final.',
      desglose: [
        { base: 'Partícula ÄRA (completitud / partida)', raiz_gen: 'ära minema (irse) / ära tegema (terminar)', sufijo: 'Conjugado: lähen ära / tegin ära', resultado: 'Ma tegin töö ära (Dejé el trabajo hecho)' },
        { base: 'Partículas VÄLJA / SISSE / ALLA / ÜLES', raiz_gen: 'välja logima / alla laadima / üles ärkama', sufijo: 'Conjugado: logisin välja / laadin alla', resultado: 'Ärkan kell seitse üles (Me despierto a las 7)' },
        { base: 'Partículas KOKKU / KINNI / LAHTI', raiz_gen: 'kokku leppima (acordar) / kinni panema (cerrar)', sufijo: 'Conjugado: lepime kokku / pane uks kinni', resultado: 'Pane aken kinni! (¡Cierra la ventana!)' },
        { base: 'Väljendverbid (Expresiones Verbales)', raiz_gen: 'aru saama (+ -st) / osa võtma (+ -st)', sufijo: 'Conjugado: saan aru / võtan osa', resultado: 'Kas sa saad minust aru? (¿Me entiendes?)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Los Dos Verbos Idiomáticos Más Frecuentes de Estonia (y su régimen con Elativo "-st")',
        explicacion: 'Tanto "aru saama" (entender/comprender) como "osa võtma" (participar/tomar parte) exigen que aquello que entiendes o aquello en lo que participas vaya en caso ELATIVO (-st): "Ma saan eesti keelest aru" (Entiendo el estonio), "Me võtame koosolekust osa" (Participamos en la reunión).',
        ejemplo_et: 'Ma saan sinu küsimusest täiesti aru ja võtan sellest projektist hea meelega osa.',
        ejemplo_es: 'Entiendo perfectamente tu pregunta (küsimusest -st) y participo con gusto en este proyecto (projektist -st).'
      },
      {
        titulo: '2. El Poder Cotidiano y Tecnológico de las Partículas (Üles, Alla, Sisse, Välja, Kinni, Lahti)',
        explicacion: 'Con un solo verbo como "panema" (poner) o "võtma" (tomar) puedes expresar docenas de acciones: kinni panema (cerrar/apagar), lahti tegema (abrir), sisse lülitama (encender), välja lülitama (apagar), alla laadima (descargar), üles laadima (subir a la nube), vastu võtma (aceptar/recibir).',
        ejemplo_et: 'Palun tee aken lahti, lülita arvuti sisse ja laadi see fail alla.',
        ejemplo_es: 'Por favor abre la ventana (tee lahti), enciende el ordenador (lülita sisse) y descarga este archivo (laadi alla).'
      }
    ],
    regimen_clave: [
      { termino: 'aru saama (millest? / kellest? → Elativo -st)', significado: 'entender / comprender algo o a alguien', ejemplo: 'Kas sa saad sellest reeglist aru?' },
      { termino: 'osa võtma (millest? → Elativo -st)', significado: 'participar / tomar parte en un evento', ejemplo: 'Me võtsime konverentsist osa.' },
      { termino: 'kokku leppima / vastu võtma / ette valmistama', significado: 'acordar / aceptar o recibir / preparar', ejemplo: 'Lepime homse kellaaja kokku.' },
      { termino: 'kinni panema ↔ lahti tegema | sisse ↔ välja lülitama', significado: 'cerrar ↔ abrir | encender ↔ apagar', ejemplo: 'Pane uks kinni ja tee aken lahti!' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma aru saan seda reeglit / Ma võtan osa koosolekul.',
        correcto: 'Ma saan sellest reeglist aru (Verbo 2.º + Elativo -st + aru) / Ma võtan koosolekust osa.',
        explicacion: 'Dos reglas de oro: 1) El verbo conjugado ("saan", "võtan") va en 2.ª posición y la partícula ("aru", "osa") se separa al final; 2) Ambos verbos rigen caso Elativo (-st), no partitivo ni adesivo.'
      }
    ],
    dialogo: {
      contexto: 'En la oficina tecnológica de Tallin preparando una videollamada',
      lineas: [
        { hablante: 'Kati', et: 'Kas sa võtad tänasest koosolekust osa? Ma saatsin kutse juba ära.', es: '¿Participas en la reunión de hoy (tänasest koosolekust osa)? Ya envié la invitación (saatsin ... ära).' },
        { hablante: 'Toomas', et: 'Jah, ma sain sinu kirjast aru! Laadin praegu esitluse alla ja lülitan kaamera sisse.', es: '¡Sí, entendí tu correo (sain ... kirjast aru)! Ahora mismo descargo la presentación (laadin ... alla) y enciendo la cámara (lülitan ... sisse).' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Quieres preguntar en estonio "¿Me entiendes?" usando el verbo compuesto "aru saama" (mina → Elativo: minust). ¿Cuál es la oración correcta?',
        opciones: ['Kas sa saad minust aru?', 'Kas sa aru saad mind?', 'Kas sa saad mind aru?'],
        correcta: 0,
        explicacion: '"Aru saama" separa la partícula "aru" al final cuando se conjuga ("saad ... aru") y rige caso Elativo (-st): "minust".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo le pides a alguien "¡Por favor cierra la puerta!" usando el verbo compuesto "kinni panema" (uks = puerta)?',
        opciones: ['Palun pane uks kinni!', 'Palun kinni pane ukse!', 'Palun pane uks lahti!'],
        correcta: 0,
        explicacion: '"Kinni panema" significa cerrar; en imperativo el verbo "pane" va primero, el objeto total va en nominativo ("uks") y la partícula "kinni" cierra la orden.'
      },
      {
        nivel: 'B1',
        pregunta: 'Quieres decir "Participamos en el curso" (kursus → Elativo: kursusest; verbo: osa võtma). ¿Cuál es la forma correcta?',
        opciones: ['Me võtame kursusest osa.', 'Me osa võtame kursusel.', 'Me võtame kursust osa.'],
        correcta: 0,
        explicacion: 'El verbo "osa võtma" rige caso Elativo (-st: "kursusest") y coloca la partícula "osa" al final: "Me võtame kursusest osa".'
      }
    ],
    ejercicios_escritos: [
      {
        instruccion: 'Completa la oración con la partícula separable del verbo "aru saama" ("Entiendo bien el estonio"):',
        oracion: 'Ma saan eesti keelest väga hästi _____.',
        respuesta: 'aru',
        alternativas: [],
        pista: 'El verbo compuesto para "entender" es aru saama → saan ... aru.',
        explicacion: '"Saan ... aru" coloca el verbo conjugado en 2.ª posición y la partícula "aru" al final.'
      },
      {
        instruccion: 'Pon "küsimus" (pregunta) en caso Elativo (-st) para decir "Entiendo tu pregunta" con aru saama:',
        oracion: 'Ma saan sinu _____ täiesti aru.',
        respuesta: 'küsimusest',
        alternativas: [],
        pista: 'Genitivo küsimuse + sufijo Elativo -st.',
        explicacion: 'El verbo "aru saama" exige siempre caso Elativo (-st): "küsimusest".'
      },
      {
        instruccion: 'Completa con la partícula de "üles ärkama" ("Cada mañana me despierto a las siete"):',
        oracion: 'Ma ärkan iga hommik kell seitse _____.',
        respuesta: 'üles',
        alternativas: [],
        pista: 'Partícula que indica movimiento hacia arriba / despertar: üles.',
        explicacion: '"Ärkan ... üles" procede del verbo compuesto "üles ärkama" (despertarse).'
      },
      {
        instruccion: 'Completa con la partícula de "kinni panema" para decir "¡Cierra la ventana!":',
        oracion: 'Väljas on külm, palun pane aken _____!',
        respuesta: 'kinni',
        alternativas: [],
        pista: 'kinni panema = cerrar.',
        explicacion: '"Pane aken kinni!" significa "¡Cierra la ventana!".'
      },
      {
        instruccion: 'Completa con la partícula de "alla laadima" para decir "Descargo el archivo en el ordenador":',
        oracion: 'Ma laadin selle dokumendi kohe arvutisse _____.',
        respuesta: 'alla',
        alternativas: [],
        pista: 'alla laadima = descargar (bajar).',
        explicacion: '"Laadin ... alla" significa descargar un archivo.'
      },
      {
        instruccion: 'Completa con la partícula de "osa võtma" para decir "Ellos participaron en la conferencia":',
        oracion: 'Nad võtsid eile sellest suurest konverentsist _____.',
        respuesta: 'osa',
        alternativas: [],
        pista: 'osa võtma = tomar parte / participar.',
        explicacion: '"Võtsid ... osa" significa participaron.'
      }
    ]
  },

  'kaudne-koneviis-vat': {
    anatomia: {
      formula: 'Presente Indirecto:  [Raíz de Infinitivo -MA sin -ma] + -VAT  (olevat, elavat, tulevat)  |  Pasado Indirecto:  olevat + -NUD / -TUD',
      explicacion: 'El Modo Cuotativo o Indirecto (Kaudne kõneviis) es el quinto modo verbal del estonio (nivel B2–C1). Se emplea en el periodismo, la ciencia y la conversación culta cuando el hablante transmite lo que leyó, escuchó o le contaron ("Dicen que...", "Según consta...", "Al parecer...") sin haber sido testigo directo.',
      desglose: [
        { base: 'olema (ser/estar) → olevat', raiz_gen: 'Raíz ole- + -vat', sufijo: 'Invariable para ma/sa/ta/me/te/nad', resultado: 'Ta olevat väga rikas (Dicen que es muy rico)' },
        { base: 'elama / töötama → elavat / töötavat', raiz_gen: 'Raíz ela- / tööta- + -vat', sufijo: 'Negación: ei elavat / ei töötavat', resultado: 'Nad elavat nüüd Tartus (Según dicen viven en Tartu)' },
        { base: 'tulema / minema → tulevat / minevat', raiz_gen: 'Raíz tule- / mine- + -vat', sufijo: 'Se toma la raíz del infinitivo -MA', resultado: 'Homme tulevat ilus ilm (Dicen que mañana hará buen tiempo)' },
        { base: 'Pasado Indirecto (olevat + -nud / -tud)', raiz_gen: 'Auxiliar olevat + participio pasado', sufijo: 'Negación: ei olevat + -nud', resultado: 'Ta olevat juba lahkunud (Dicen que él ya se marchó)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Invariabilidad Total por Persona y Elegancia Periodística',
        explicacion: 'A diferencia del indicativo o del condicional, la forma en "-vat" NO cambia según el pronombre: se dice "ma olevat", "sa olevat", "ta olevat", "me olevat", "nad olevat". Es la marca por excelencia de las noticias de prensa (ERR Uudised) y reportes empresariales.',
        ejemplo_et: 'Uudiste järgi kasvavat Eesti majandus järgmisel aastal kiiresti.',
        ejemplo_es: 'Según las noticias, la economía de Estonia crecería / dicen que crecerá rápidamente el próximo año.'
      },
      {
        titulo: '2. Cómo Reportar un Hecho Pasado de Oídas: "Olevat + -nud" (Activo) y "Olevat + -tud" (Pasivo)',
        explicacion: 'Si el rumor o reporte se refiere a algo que ya ocurrió en el pasado, se usa "olevat" como auxiliar fijo seguido del participio en "-nud" (o "-tud" si es pasivo): "Ta olevat selle raamatu kirjutanud" (Cuentan que él escribió ese libro).',
        ejemplo_et: 'Kliendi sõnul olevat arve juba eelmisel nädalal makstud.',
        ejemplo_es: 'Según palabras del cliente, la factura ya habría sido pagada la semana pasada.'
      }
    ],
    regimen_clave: [
      { termino: 'olevat (de olema)', significado: 'dicen que es / según parece está / habría', ejemplo: 'See restoran olevat linna parim.' },
      { termino: 'tulevat / minevat / tegevat / saavat', significado: 'dicen que viene / va / hace / obtiene (sobre raíz -MA)', ejemplo: 'Homme tulevat lund.' },
      { termino: 'olevat + -nud (pasado activo indirecto)', significado: 'dicen que hizo / habría hecho', ejemplo: 'Ta olevat varem Hispaanias elanud.' },
      { termino: 'ei + -vat / ei olevat + -nud', significado: 'negación del modo indirecto', ejemplo: 'Süsteem ei töötavat korralikult.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ta onvat rikas / Nad olevad tulnud.',
        correcto: 'Ta olevat rikas / Nad olevat tulnud.',
        explicacion: 'El sufijo "-vat" se une siempre a la raíz del infinitivo -MA ("ole-ma" → "olevat") y jamás se pluraliza con "-vad".'
      }
    ],
    dialogo: {
      contexto: 'Comentando las noticias y rumores sobre una nueva startup en Tallin',
      lineas: [
        { hablante: 'Rasmus', et: 'Kas sa oled kuulnud? See uus Eesti idufirma olevat kaasanud kümme miljonit eurot.', es: '¿Has oído? Dicen que esa nueva startup estonia ha levantado (olevat kaasanud) diez millones de euros.' },
        { hablante: 'Helena', et: 'Jah, ja nende uus platvorm töötavat tehisintellekti abil ning tulevat turule juba sügisel.', es: 'Sí, y según cuentan su nueva plataforma funciona (töötavat) con ayuda de inteligencia artificial y saldría al mercado (tulevat) ya en otoño.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Qué expresa el sufijo "-vat" en la oración estonia "Ta olevat väga hea arst"?',
        opciones: [
          'Información indirecta o de oídas: "Dicen que él es un médico muy bueno"',
          'Una orden directa: "¡Sé un buen médico!"',
          'Una negación rotunda: "Él no es médico"'
        ],
        correcta: 0,
        explicacion: 'El modo indirecto en "-vat" (Kaudne kõneviis) indica que el hablante reporta lo que otros dicen o lo que ha oído.'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo se forma el presente del modo indirecto del verbo "elama" (vivir) para decir "Dicen que ella vive en Tartu"?',
        opciones: ['Ta elavat Tartus.', 'Ta elabvat Tartus.', 'Ta elanud Tartus.'],
        correcta: 0,
        explicacion: 'Se quita "-ma" del infinitivo "ela-ma" y se añade "-vat": "elavat".'
      },
      {
        nivel: 'B1',
        pregunta: 'Quieres reportar un hecho pasado de oídas: "Según cuentan, él ya se ha marchado a casa" (lahkuma → lahkunud). ¿Cuál es la estructura correcta?',
        opciones: ['Ta olevat juba koju lahkunud.', 'Ta oli juba koju lahkunudvat.', 'Ta lahkusvat juba koju.'],
        correcta: 0,
        explicacion: 'El pasado del modo indirecto se construye con el auxiliar invariable "olevat" + el participio pasado en "-nud": "olevat lahkunud".'
      }
    ],
    ejercicios_escritos: [
      {
        instruccion: 'Escribe la forma del modo indirecto (-vat) del verbo "olema" ("Dicen que este libro es muy interesante"):',
        oracion: 'See uus raamat _____ väga huvitav ja põnev.',
        respuesta: 'olevat',
        alternativas: [],
        pista: 'Raíz de ole-ma + -vat.',
        explicacion: '"Olevat" es la forma cuotativa fundamental de "olema" ("dicen que es / según parece es").'
      },
      {
        instruccion: 'Transforma el verbo "elama" al modo indirecto (-vat) para decir "Dicen que ellos viven ahora en Pärnu":',
        oracion: 'Nad _____ praegu suvepealinnas Pärnus.',
        respuesta: 'elavat',
        alternativas: [],
        pista: 'Quita -ma de elama y añade -vat.',
        explicacion: '"Elavat" sirve para todas las personas gramaticales en presente indirecto.'
      },
      {
        instruccion: 'Transforma el verbo "tulema" al modo indirecto (-vat) ("Según el pronóstico mañana vendrá nieve"):',
        oracion: 'Ilmateate järgi _____ homme hommikul palju lund.',
        respuesta: 'tulevat',
        alternativas: [],
        pista: 'Quita -ma de tulema y añade -vat.',
        explicacion: '"Tulevat" expresa una predicción o noticia reportada por una fuente externa.'
      },
      {
        instruccion: 'Transforma el verbo "töötama" al modo indirecto (-vat) ("Cuentan que el nuevo sistema funciona muy rápido"):',
        oracion: 'Uus andmebaas _____ senisest kolm korda kiiremini.',
        respuesta: 'töötavat',
        alternativas: [],
        pista: 'Quita -ma de töötama y añade -vat.',
        explicacion: '"Töötavat" reporta el funcionamiento según informes de terceros.'
      },
      {
        instruccion: 'Completa el pasado indirecto con el auxiliar cuotativo adecuado ("Dicen que él ya ha comprado el billete": ... ostnud):',
        oracion: 'Ta _____ juba lennupileti ära ostnud.',
        respuesta: 'olevat',
        alternativas: [],
        pista: 'Fórmula de pasado indirecto: olevat + participio en -nud.',
        explicacion: '"Olevat ostnud" expresa un hecho pasado reportado de oídas ("dicen que compró / habría comprado").'
      },
      {
        instruccion: 'Completa el pasado indirecto con el participio en -nud de "käima" ("Cuentan que ella ha estado muchas veces en Saaremaa"):',
        oracion: 'Ta olevat juba mitu korda Saaremaal _____.',
        respuesta: 'käinud',
        alternativas: [],
        pista: 'Participio activo pasado de käima: käinud.',
        explicacion: '"Olevat käinud" combina el auxiliar indirecto con el participio pasado.'
      }
    ]
  },

  'lause-svo-kas-eitus': {
    anatomia: {
      formula: 'Afirmativa: [Sujeto] + [Verbo] + [Objeto]   |   Pregunta Sí/No: [KAS] + [Sujeto] + [Verbo]?   |   Negativa: [Sujeto] + [EI + Raíz Verbal]',
      explicacion: 'El cimiento de toda comunicación en estonio desde el primer día del nivel A1: 1) La oración afirmativa neutra ordena Sujeto + Verbo + Complemento (SVO). 2) Las preguntas cerradas (de respuesta "Jah" o "Ei") se abren SIEMPRE con la palabra "Kas" al inicio sin invertir el sujeto y el verbo. 3) Las preguntas abiertas empiezan con el pronombre interrogativo (Kus, Mis, Kes, Millal, Miks, Kuidas).',
      desglose: [
        { base: '1. Oración Afirmativa (SVO)', raiz_gen: 'Sujeto (Ma / Sa / Ta)', sufijo: '+ Verbo Conjugado + Complemento', resultado: 'Sa räägid eesti keelt (Tú hablas estonio)' },
        { base: '2. Pregunta Cerrada con KAS', raiz_gen: 'Partícula inicial KAS', sufijo: '+ misma oración afirmativa intacta', resultado: 'Kas sa räägid eesti keelt? (¿Hablas estonio?)' },
        { base: '3. Pregunta Abierta (Kus / Millal / Miks)', raiz_gen: 'Palabra Interrogativa al inicio', sufijo: '+ Verbo + Sujeto', resultado: 'Kus sa elad? / Miks sa õpid? (¿Dónde vives?)' },
        { base: '4. Respuesta y Negación Oracional', raiz_gen: 'Jah, ma räägin.', sufijo: 'Ei, ma ei räägi (ei + raíz sin -n/-d/-b)', resultado: 'Negación limpia sin sufijo personal' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. La Partícula Interrogativa "KAS": El Signo "¿" Hablado del Estonio',
        explicacion: 'En español abrimos la pregunta con el signo "¿" y subimos la entonación final ("¿Vives en Tallin?"). En estonio la entonación es descendente y serena; por eso, la palabra "Kas" al principio de la frase avisa inmediatamente al oyente de que se trata de una pregunta de Sí o No.',
        ejemplo_et: 'Sa elad Tallinnas. → Kas sa elad Tallinnas? — Jah, ma elan Tallinnas.',
        ejemplo_es: 'Vives en Tallin. → ¿Vives en Tallin? — Sí, vivo en Tallin.'
      },
      {
        titulo: '2. Las 7 Palabras Interrogativas Abiertas Esenciales (Küsisõnad)',
        explicacion: 'Cuando no buscas un "sí" o un "no", sino un dato concreto, reemplazas "Kas" por la palabra interrogativa específica: Kes? (¿Quién?), Mis? / Mida? (¿Qué?), Kus? (¿Dónde?), Kuhu? (¿Adónde?), Millal? (¿Cuándo?), Miks? (¿Por qué?), Kuidas? (¿Cómo?).',
        ejemplo_et: 'Kus sa töötad, millal koosolek algab ja kuidas ma saan sind aidata?',
        ejemplo_es: '¿Dónde trabajas, cuándo empieza la reunión y cómo puedo ayudarte?'
      }
    ],
    regimen_clave: [
      { termino: 'Kas + [Sujeto] + [Verbo]...?', significado: 'abre toda pregunta de respuesta Sí (Jah) o No (Ei)', ejemplo: 'Kas teil on täna vaba aega?' },
      { termino: 'Kes? (personas) vs. Mis / Mida? (cosas)', significado: '¿quién? vs. ¿qué?', ejemplo: 'Kes see on? Mis see on? Mida sa teed?' },
      { termino: 'Kus? / Kuhu? / Kust?', significado: '¿dónde? / ¿adónde? / ¿de dónde?', ejemplo: 'Kust sa pärit oled ja kus sa elad?' },
      { termino: 'Millal? / Miks? / Kuidas?', significado: '¿cuándo? / ¿por qué? / ¿cómo?', ejemplo: 'Millal rong väljub ja kuidas sa tööle lähed?' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Kas kus sa elad? / Sa ei räägid eesti keelt.',
        correcto: 'Kus sa elad? (o Kas sa elad siin?) / Sa ei räägi eesti keelt.',
        explicacion: 'Nunca combines "Kas" con otra palabra interrogativa como "Kus" o "Mis" (*"Kas mis see on?"* es imposible: o usas "Kas" para Sí/No, o usas "Mis/Kus" para pregunta abierta).'
      }
    ],
    dialogo: {
      contexto: 'Primer encuentro en un curso de idioma estonio en Tallin',
      lineas: [
        { hablante: 'Õpetaja', et: 'Tere! Kas te räägite juba natuke eesti keelt ja kust te pärit olete?', es: '¡Hola! ¿Hablan ustedes ya un poco de estonio (Kas...) y de dónde son (kust...)?' },
        { hablante: 'Edgar', et: 'Jah, ma räägin natuke! Ma olen pärit Hispaaniast, aga praegu ma elan ja töötan Tallinnas.', es: '¡Sí, hablo un poco! Soy de España, pero ahora mismo vivo y trabajo en Tallin.' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Tienes la oración afirmativa "Sa töötad Tallinnas" (Trabajas en Tallin). ¿Cómo la conviertes en la pregunta "¿Trabajas en Tallin?"?',
        opciones: ['Kas sa töötad Tallinnas?', 'Kus sa töötad Tallinnas?', 'Töötad kas sa Tallinnas?'],
        correcta: 0,
        explicacion: 'Para cualquier pregunta de respuesta Sí/No se antepone la partícula interrogativa "Kas" al inicio: "Kas sa töötad Tallinnas?".'
      },
      {
        nivel: 'A2',
        pregunta: 'Quieres preguntar "¿Cuándo empieza la reunión?" en estonio. ¿Qué palabra interrogativa debes usar?',
        opciones: ['Millal koosolek algab?', 'Kas koosolek algab?', 'Miks koosolek algab?'],
        correcta: 0,
        explicacion: '"Millal?" significa "¿Cuándo?". "Kas" solo preguntaría "¿Empieza la reunión?" y "Miks?" significa "¿Por qué?".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cuál es la respuesta negativa gramaticalmente impecable a la pregunta "Kas nad elavad Tartus?" (¿Viven ellos en Tartu?)?',
        opciones: ['Ei, nad ei ela Tartus.', 'Ei, nad ei elavad Tartus.', 'Ei, mitte nad elavad Tartus.'],
        correcta: 0,
        explicacion: 'En la negación de presente ("ei + verbo"), el verbo pierde la desinencia personal "-vad" y queda en su raíz pura: "ei ela".'
      }
    ],
    ejercicios_escritos: [
      {
        instruccion: 'Escribe la partícula interrogativa con la que comienzan todas las preguntas de Sí/No en estonio ("¿Hablas estonio?"):',
        oracion: '_____ sa räägid eesti keelt?',
        respuesta: 'Kas',
        alternativas: ['kas'],
        pista: 'Palabra de 3 letras que abre las preguntas cerradas en estonio.',
        explicacion: '"Kas" encabeza siempre las preguntas cuya respuesta es "Jah" (sí) o "Ei" (no).'
      },
      {
        instruccion: 'Escribe la palabra interrogativa estonia para preguntar "¿Dónde?" ("¿Dónde vives?"):',
        oracion: '_____ sa praegu elad ja töötad?',
        respuesta: 'Kus',
        alternativas: ['kus'],
        pista: 'Tríada espacial: Kuhu? (¿adónde?), Kus? (¿dónde?), Kust? (¿de dónde?).',
        explicacion: '"Kus?" pregunta por la ubicación estática ("¿En dónde?").'
      },
      {
        instruccion: 'Escribe la palabra interrogativa estonia para preguntar "¿Cuándo?" ("¿Cuándo sale el tren?"):',
        oracion: '_____ see kiirrong Tartusse väljub?',
        respuesta: 'Millal',
        alternativas: ['millal'],
        pista: 'Empieza por M- y pregunta por el tiempo o momento.',
        explicacion: '"Millal?" significa "¿Cuándo?".'
      },
      {
        instruccion: 'Escribe la palabra interrogativa estonia para preguntar "¿Por qué?" ("¿Por qué estudias estonio?"):',
        oracion: '_____ sa õpid eesti keelt?',
        respuesta: 'Miks',
        alternativas: ['miks'],
        pista: 'Palabra de 4 letras a la que se suele responder con "sest" (porque).',
        explicacion: '"Miks?" significa "¿Por qué?".'
      },
      {
        instruccion: 'Completa la negación en presente del verbo "töötama" ("Hoy nosotros no trabajamos en la oficina": me ei ...):',
        oracion: 'Me ei _____ täna kontoris, sest on pühapäev.',
        respuesta: 'tööta',
        alternativas: [],
        pista: 'Con "ei", el verbo pierde la desinencia "-me" de "töötame" y queda en la raíz pura.',
        explicacion: 'En presente negativo, todas las personas usan "ei + raíz pura": "me ei tööta".'
      },
      {
        instruccion: 'Escribe la palabra interrogativa para preguntar "¿Cómo?" ("¿Cómo te llamas / Cómo va?"):',
        oracion: '_____ sul täna läheb?',
        respuesta: 'Kuidas',
        alternativas: ['kuidas'],
        pista: 'Saludo clásico estonio: "... läheb?" (¿Cómo te va?).',
        explicacion: '"Kuidas?" significa "¿Cómo / De qué manera?".'
      }
    ]
  },

  'omamine-mul-on-struktuur': {
    anatomia: {
      formula: 'Afirmativo: [Adesivo -L] + on / oli + [NOMINATIVO]   |   Negativo: [Adesivo -L] + ei ole (pole) / polnud + [PARTITIVO]',
      explicacion: 'En estonio no existe el verbo "tener" como transitivo común. La posesión física, abstracta o temporal se concibe existencialmente: "sobre/en mí hay algo". En oraciones afirmativas contables, la cosa poseída va en NOMINATIVO ("Mul on auto"). En oraciones negativas, la cosa poseída pasa OBLIGATORIAMENTE al caso PARTITIVO ("Mul ei ole autot").',
      desglose: [
        { base: 'Pronombres Posesivos (-L)', raiz_gen: 'mina → mul on / sina → sul on', sufijo: 'tema → tal on / meie → meil on', resultado: 'teie → teil on / nemad → neil on' },
        { base: 'Nombres Propios y Sustantivos', raiz_gen: 'Peeter → Peetril on', sufijo: 'õpetaja → õpetajal on', resultado: 'lapsel on / firmal on' },
        { base: 'Negación en Presente (pole)', raiz_gen: 'mul ei ole (o mul pole)', sufijo: '+ Objeto en PARTITIVO', resultado: 'Mul pole aega (No tengo tiempo)' },
        { base: 'Tiempos Pasado y Condicional', raiz_gen: 'Pasado: meil oli / polnud', sufijo: 'Condicional: mul oleks / poleks', resultado: 'Eile polnud koosolekut (Ayer no hubo reunión)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. El Salto de Caso: Nominativo en Afirmativo ↔ Partitivo en Negativo',
        explicacion: 'Es una de las pruebas de fuego para hispanohablantes: si dices lo que tienes en singular contable, usas Nominativo ("Mul on pilet", "Mul on küsimus"). Pero en cuanto dices que NO lo tienes, el objeto debe terminar en Partitivo ("Mul ei ole piletit", "Mul pole küsimust").',
        ejemplo_et: 'Mul on pilet (Afirmativo: Nom.) vs. Mul ei ole piletit (Negativo: Part.).',
        ejemplo_es: 'Tengo un billete vs. No tengo billete.'
      },
      {
        titulo: '2. Posesión en Pasado y Condicional de Cortesía ("Oleks")',
        explicacion: 'Para expresar "yo tenía / tuve", simplemente cambias "on" por "oli" (negativo: "ei olnud" o su contracción natural "polnud"). Para pedir algo amablemente o expresar un deseo, usas el condicional "oleks": "Mul oleks üks küsimus" (Tendría una pregunta).',
        ejemplo_et: 'Eile oli meil palju tööd, aga täna meil pole kiiret. Mul oleks teile üks palve.',
        ejemplo_es: 'Ayer tuvimos mucho trabajo, pero hoy no tenemos prisa. Tendría un favor que pedirles.'
      }
    ],
    regimen_clave: [
      { termino: '[Persona en -l] + on + [Nominativo]', significado: 'tener en presente (afirmativo)', ejemplo: 'Mul on uus töökoht.' },
      { termino: '[Persona en -l] + ei ole / pole + [Partitivo]', significado: 'no tener en presente (negativo)', ejemplo: 'Mul ei ole vaba aega.' },
      { termino: '[Persona en -l] + oli ↔ polnud + [Partitivo]', significado: 'tenía / no tenía (pasado)', ejemplo: 'Meil polnud eile autot.' },
      { termino: '[Persona en -l] + oleks ↔ poleks', significado: 'tendría / no tendría (condicional)', ejemplo: 'Mul oleks vaja sinu abi.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Mina on auto / Mul ei ole auto (Nom.).',
        correcto: 'Mul on auto (Adesivo -l) / Mul ei ole autot (Partitivo tras negación).',
        explicacion: 'El sujeto poseedor va siempre en Adesivo ("Mul", "Sul", "Peetril"), y tras la negación "ei ole / pole" el objeto pasa obligatoriamente al caso Partitivo ("autot").'
      }
    ],
    dialogo: {
      contexto: 'Comprobando si un compañero tiene los accesos y el tiempo para revisar un informe',
      lineas: [
        { hablante: 'Marek', et: 'Tere! Kas sul on praegu kümme minutit vaba aega? Mul oleks vaja sinu arvamust.', es: '¡Hola! ¿Tienes diez minutos de tiempo libre ahora (sul on ... aega)? Tendría necesidad de tu opinión (mul oleks vaja).' },
        { hablante: 'Kadri', et: 'Mul on natuke aega, aga mul pole veel serveri administraatori parooli.', es: 'Tengo un poco de tiempo, pero todavía no tengo la contraseña de administrador del servidor (mul pole ... parooli [Part.]).' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Quieres decir "Tengo una pregunta" (küsimus = pregunta). ¿Cuál es la forma afirmativa correcta?',
        opciones: ['Mul on küsimus.', 'Mina on küsimus.', 'Mul on küsimust.'],
        correcta: 0,
        explicacion: 'En afirmativo con posesión se usa el Adesivo del pronombre ("Mul") seguido del objeto contable en Nominativo: "Mul on küsimus".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cómo se dice en estonio "Hoy no tengo tiempo" (aeg → Gen: aja, Part: aega)?',
        opciones: ['Mul ei ole täna aega.', 'Mul ei ole täna aeg.', 'Ma ei ole täna aeg.'],
        correcta: 0,
        explicacion: 'Con negación de posesión ("mul ei ole" o "mul pole"), el objeto pasa obligatoriamente a Partitivo: "aega".'
      },
      {
        nivel: 'B1',
        pregunta: 'Quieres decir en pasado "Ayer nosotros no tuvimos reunión" (koosolek → Part: koosolekut). ¿Cuál es la forma correcta?',
        opciones: ['Eile meil polnud koosolekut.', 'Eile meil ei oli koosolek.', 'Eile me polnud koosolekut.'],
        correcta: 0,
        explicacion: 'En pasado negativo se usa "meil polnud" (o "meil ei olnud") con el objeto en Partitivo: "koosolekut".'
      }
    ],
    ejercicios_escritos: [
      {
        instruccion: 'Escribe la forma del pronombre de 1.ª persona en Adesivo para decir "Tengo un coche":',
        oracion: '_____ on uus auto.',
        respuesta: 'Mul',
        alternativas: ['Minul', 'mul', 'minul'],
        pista: 'Adesivo corto de mina: mul.',
        explicacion: '"Mul on..." significa "yo tengo".'
      },
      {
        instruccion: 'Pon "aeg" (tiempo) en caso Partitivo en la oración negativa "No tengo tiempo":',
        oracion: 'Mul ei ole täna üldse vaba _____.',
        respuesta: 'aega',
        alternativas: [],
        pista: 'Partitivo de aeg con terminación en -a: aega.',
        explicacion: 'Tras "ei ole" el objeto debe ir siempre en Partitivo: "aega".'
      },
      {
        instruccion: 'Completa con la forma del verbo "olema" en presente afirmativo ("¿Tienes tiempo?": Kas sul ... aega?):',
        oracion: 'Kas sul _____ praegu natuke aega?',
        respuesta: 'on',
        alternativas: [],
        pista: 'Forma presente de 3ª persona del verbo ser/haber: on.',
        explicacion: 'La estructura de posesión usa siempre "on": "Kas sul on...?".'
      },
      {
        instruccion: 'Escribe la contracción natural de "ei ole" (4 letras) en la oración "No tengo llaves":',
        oracion: 'Mul _____ võtmeid kaasas.',
        respuesta: 'pole',
        alternativas: ['ei ole'],
        pista: 'Contracción de ei + ole: pole.',
        explicacion: '"Pole" equivale exactamente a "ei ole".'
      },
      {
        instruccion: 'Pon el nombre "Peeter" en caso Adesivo (-l) para decir "Peeter tiene una buena idea":',
        oracion: '_____ on väga hea mõte.',
        respuesta: 'Peetril',
        alternativas: ['peetril'],
        pista: 'Genitivo de Peeter (Peetri) + sufijo -l: Peetril.',
        explicacion: 'El poseedor toma siempre la desinencia -l: "Peetril on...".'
      },
      {
        instruccion: 'Escribe la forma de pasado negativo ("Ayer no tuvimos coche": Eile meil ... autot):',
        oracion: 'Eile meil _____ autot ja me läksime jalgsi.',
        respuesta: 'polnud',
        alternativas: ['ei olnud'],
        pista: 'Contracción de pasado negativo de olema: polnud (o ei olnud).',
        explicacion: '"Polnud" es el pasado negativo universal de posesión ("no había / no teníamos").'
      }
    ]
  },

  'arvsonad-partitiivi-reegel': {
    anatomia: {
      formula: '1 (üks) + NOMINATIVO SINGULAR   vs.   ≥ 2 (kaks, kolm...) / mitu / palju + PARTITIVO SINGULAR',
      explicacion: 'Una de las características más reconocibles de las lenguas finoúgrias: el número 1 concuerda en singular nominativo ("üks raamat"), pero a partir del número 2 (kaks, kolm, viis, kümme, sada, tuhat) y tras palabras de cantidad (mitu, palju, vähe, veerand, pool), el sustantivo va obligatoriamente en PARTITIVO SINGULAR (¡nunca en plural!). Además, el verbo del predicado permanece en 3.ª persona del singular ("Kaks inimest töötab siin").',
      desglose: [
        { base: 'Número 1 (Üks)', raiz_gen: 'üks auto (un coche)', sufijo: 'üks inimene (una persona)', resultado: 'Nominativo Singular puro' },
        { base: 'Números 2 a Infinito', raiz_gen: 'kaks autot (2 coches)', sufijo: 'viis eurot / kümme inimest', resultado: 'PARTITIVO SINGULAR obligatorio' },
        { base: 'Palabras de Cantidad (Hulgasõnad)', raiz_gen: 'mitu küsimust? (¿cuántas preguntas?)', sufijo: 'palju tööd / vähe aega', resultado: 'Partitivo Singular' },
        { base: 'Números Ordinales (Järgarvsõnad)', raiz_gen: 'esimene (1.º), teine (2.º), kolmas (3.º)', sufijo: 'viiendal korrusel (en el 5.º piso)', resultado: 'Declina en los 14 casos' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Compras, Precios y Restaurantes: Eurot y Senti en Partitivo',
        explicacion: 'En la vida diaria en Tallin, escucharás esta regla a cada minuto: 1 euro es "üks euro", pero 2 euros es "kaks eurot", 5 euros es "viis eurot" y 50 céntimos es "viiskümmend senti" (Partitivo singular de sent).',
        ejemplo_et: 'See lõuna maksab seitse eurot ja kohv maksab kaks eurot.',
        ejemplo_es: 'Este almuerzo cuesta siete euros (eurot) y el café cuesta dos euros (eurot).'
      },
      {
        titulo: '2. El Verbo se queda en Singular con Cantidades',
        explicacion: 'Cuando el sujeto es un número seguido de Partitivo Singular, los estonios dicen literalmente "Dos hombres trabaja aquí" (el verbo va en 3.ª persona singular "töötab", no en plural "töötavad").',
        ejemplo_et: 'Meie kontoris töötab kümme inimest (Singular) vs. Nemad töötavad kontoris (Plural).',
        ejemplo_es: 'En nuestra oficina trabajan diez personas (verbo en singular: töötab).'
      }
    ],
    regimen_clave: [
      { termino: 'üks + [Nominativo Singular]', significado: 'uno / una', ejemplo: 'Mul on üks laps ja üks küsimus.' },
      { termino: 'kaks, kolm... + [Partitivo Singular]', significado: 'dos, tres... + sustantivo en partitivo', ejemplo: 'Laual on kolm arvutit ja neli tassi.' },
      { termino: 'mitu? / palju / vähe + [Partitivo Singular]', significado: '¿cuántos? / mucho / poco', ejemplo: 'Mitu tundi koosolek kestab?' },
      { termino: 'esimene, teine, kolmas... (Ordinales)', significado: 'primero, segundo, tercero...', ejemplo: 'Elan kolmandal korrusel.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Kaks autod / Viis eurod / Kolm inimesed.',
        correcto: 'Kaks autot / Viis eurot / Kolm inimest (Partitivo Singular).',
        explicacion: 'El mayor error de los extranjeros es poner el sustantivo en plural tras un número. En estonio debe ser estrictamente Partitivo SINGULAR.'
      }
    ],
    dialogo: {
      contexto: 'Pagando la cuenta en una cafetería de Telliskivi',
      lineas: [
        { hablante: 'Kassiir', et: 'Tere! See teeb kokku kaheksa eurot ja viiskümmend senti.', es: '¡Hola! En total son ocho euros (eurot) y cincuenta céntimos (senti).' },
        { hablante: 'Klient', et: 'Palun, siin on kümme eurot. Kas ma saaksin ka kaks kviitungit?', es: 'Por favor, aquí hay diez euros (eurot). ¿Podría darme también dos recibos (kaks kviitungit)?' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'El sustantivo "auto" tiene como Partitivo singular "autot" y como Nominativo plural "autod". ¿Cómo dices "tres coches"?',
        opciones: ['kolm autot', 'kolm autod', 'kolm auto'],
        correcta: 0,
        explicacion: 'Cualquier número a partir de 2 exige Partitivo SINGULAR: "kolm autot".'
      },
      {
        nivel: 'A2',
        pregunta: 'El café cuesta 2 euros y 50 céntimos (euro → eurot; sent → senti). ¿Cómo lo dice el camarero?',
        opciones: ['Kaks eurot ja viiskümmend senti.', 'Kaks eurod ja viiskümmend sendid.', 'Kaks euro ja viiskümmend sent.'],
        correcta: 0,
        explicacion: 'Tanto euro como sent van en Partitivo singular: "kaks eurot ja viiskümmend senti".'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cuál es la concordancia verbal correcta en estonio para decir "En la oficina trabajan cuatro programadores"?',
        opciones: [
          'Kontoris töötab neli programmeerijat (Verbo en singular).',
          'Kontoris töötavad neli programmeerijad (Verbo en plural).',
          'Kontoris töötab neli programmeerijad.'
        ],
        correcta: 0,
        explicacion: 'Con expresiones numéricas de cantidad + Partitivo singular, el verbo rector se conjuga en 3.ª persona SINGULAR: "töötab neli programmeerijat".'
      }
    ],
    ejercicios_escritos: [
      {
        instruccion: 'Pon "euro" en Partitivo singular para decir "cinco euros":',
        oracion: 'See pilet maksab viis _____.',
        respuesta: 'eurot',
        alternativas: [],
        pista: 'Añade -t a euro: eurot.',
        explicacion: 'Los números ≥ 2 exigen Partitivo singular: "viis eurot".'
      },
      {
        instruccion: 'Pon "inimene" en Partitivo singular (inimest) para decir "diez personas":',
        oracion: 'Koosolekul osaleb kümme _____.',
        respuesta: 'inimest',
        alternativas: [],
        pista: 'Partitivo singular de inimene: inimest.',
        explicacion: '"Kümme inimest" utiliza el Partitivo singular de inimene.'
      },
      {
        instruccion: 'Pon "küsimus" en Partitivo singular para preguntar "¿Cuántas preguntas tienes?":',
        oracion: 'Mitu _____ sul on?',
        respuesta: 'küsimust',
        alternativas: [],
        pista: 'Añade -t a küsimus: küsimust.',
        explicacion: 'Tras "mitu?" el sustantivo va siempre en Partitivo singular: "mitu küsimust?".'
      },
      {
        instruccion: 'Escribe el número estonio para "2" (kaks):',
        oracion: 'Mul on kodus _____ kassi.',
        respuesta: 'kaks',
        alternativas: ['Kaks'],
        pista: 'Número que rige partitivo: kaks.',
        explicacion: '"Kaks" significa dos.'
      },
      {
        instruccion: 'Escribe el ordinal "esimene" (primero) en caso Adesivo (-l) para decir "en el primer piso":',
        oracion: 'Meie kontor asub _____ korrusel.',
        respuesta: 'esimesel',
        alternativas: ['Esimesel'],
        pista: 'Genitivo de esimene (esimese) + sufijo -l: esimesel.',
        explicacion: '"Esimesel korrusel" significa en el primer piso.'
      },
      {
        instruccion: 'Pon el verbo "töötama" en presente correcto para el sujeto "kolm inimest" (recuerda que va en singular):',
        oracion: 'Selles tiimis _____ kolm inimest.',
        respuesta: 'töötab',
        alternativas: [],
        pista: 'Tercera persona singular (ta): töötab.',
        explicacion: 'Con sujetos de número + partitivo el verbo va en 3.ª singular: "töötab".'
      }
    ]
  },

  'sonajarg-v2-reegel': {
    anatomia: {
      formula: 'Regla V2: [Posición 1: Tiempo / Lugar]  →  [Posición 2: VERBO CONJUGADO]  →  [Posición 3: Sujeto]  (Täna lähen ma tööle)',
      explicacion: 'La regla de oro de la sintaxis estonia: en cualquier oración declarativa principal, el VERBO CONJUGADO debe ocupar la 2.ª POSICIÓN (V2). Si inicias con el sujeto, el orden es normal SVO ("Ma lähen täna tööle"). Pero si decides comenzar con el tiempo ("Täna"), el lugar ("Tallinnas") o un objeto ("Seda filmi"), el verbo se ancla en el puesto #2 y el sujeto se invierte al puesto #3.',
      desglose: [
        { base: '1. Inicio con Sujeto (SVO neutro)', raiz_gen: 'Posición 1: Ma (Sujeto)', sufijo: 'Posición 2: töötan (Verbo) | Posición 3: täna kodus', resultado: 'Ma töötan täna kodus' },
        { base: '2. Inicio con Tiempo (Inversión V2)', raiz_gen: 'Posición 1: Täna (Tiempo)', sufijo: 'Posición 2: TÖÖTAN (Verbo) | Posición 3: ma (Sujeto)', resultado: 'Täna töötan ma kodus' },
        { base: '3. Inicio con Lugar (Inversión V2)', raiz_gen: 'Posición 1: Tallinnas (Lugar)', sufijo: 'Posición 2: ELAB (Verbo) | Posición 3: minu sõber', resultado: 'Tallinnas elab minu sõber' },
        { base: '4. Inicio con Subordinada Temporal', raiz_gen: 'Kui ilm on soe (Posición 1 completa)', sufijo: 'läheme (Posición 2) me (Posición 3) randa', resultado: 'Kui ilm on soe, läheme me randa' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Cómo Hablar y Escribir con Ritmo Nativo Estonio',
        explicacion: 'En español decimos indistintamente "Ayer yo fui al trabajo" o "Ayer fui yo al trabajo". En estonio formal y natural, colocar el sujeto entre el tiempo y el verbo (*"Eile ma läksin"*) suena a traducción literal del inglés ("Yesterday I went"). El orden nativo elegante es siempre V2: "Eile läksin ma tööle".',
        ejemplo_et: 'Eile olin ma kodus, aga täna sõidan ma kontorisse.',
        ejemplo_es: 'Ayer estuve yo en casa (Eile olin ma...), pero hoy viajo a la oficina (täna sõidan ma...).'
      },
      {
        titulo: '2. Inversión tras Oraciones Subordinadas con "KUI" (Cuando/Si)',
        explicacion: 'Toda la oración subordinada inicial cuenta como un solo bloque en la posición #1. Por tanto, la oración principal debe arrancar inmediatamente con su VERBO en la posición #2.',
        ejemplo_et: 'Kui tööpäev lõpeb, läheme me koos kolleegidega kohvikusse.',
        ejemplo_es: 'Cuando la jornada termina (Bloque 1), vamos nosotros (Posición 2: läheme me) con los colegas a la cafetería.'
      }
    ],
    regimen_clave: [
      { termino: '[Tiempo] + [Verbo] + [Sujeto]', significado: 'inversión temporal V2 obligatoria', ejemplo: 'Homme alustame me uut projekti.' },
      { termino: '[Lugar] + [Verbo] + [Sujeto]', significado: 'inversión locativa V2 obligatoria', ejemplo: 'Eestis räägivad inimesed head inglise keelt.' },
      { termino: '[Objeto enfático] + [Verbo] + [Sujeto]', significado: 'inversión de foco temático V2', ejemplo: 'Seda raamatut loen ma suure huviga.' },
      { termino: 'Kui [subordinada], [VERBO] + [Sujeto]', significado: 'V2 tras oración subordinada previa', ejemplo: 'Kui sa jõuad, helista mulle kohe.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Täna ma lähen kinosse / Eile me olime väsinud (estilo calco).',
        correcto: 'Täna lähen ma kinosse / Eile olime me väsinud (orden nativo V2).',
        explicacion: 'En redacción y exámenes HARNO, recuerda colocar el verbo en el puesto #2 inmediatamente después del adverbio de tiempo o lugar.'
      }
    ],
    dialogo: {
      contexto: 'Dos compañeros planificando la semana laboral en Tallin',
      lineas: [
        { hablante: 'Priit', et: 'Kuidas su nädal plaanitud on? Millal sa kontorisse tuled?', es: '¿Cómo tienes planeada tu semana? ¿Cuándo vienes a la oficina?' },
        { hablante: 'Anu', et: 'Esmaspäeval töötan ma kodus, aga teisipäeval ja kolmapäeval olen ma kontoris.', es: 'El lunes trabajo yo en casa (Esmaspäeval töötan ma...), pero el martes y miércoles estoy en la oficina (olen ma...).' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Empiezas la oración con el adverbio "Homme" (Mañana) y quieres decir "Mañana voy al trabajo". ¿Cuál es el orden estonio V2 nativo?',
        opciones: ['Homme lähen ma tööle.', 'Homme ma lähen tööle.', 'Homme tööle ma lähen.'],
        correcta: 0,
        explicacion: 'El verbo conjugado debe ir en la 2.ª posición ("lähen") seguido del sujeto ("ma"): "Homme lähen ma tööle".'
      },
      {
        nivel: 'A2',
        pregunta: 'Empiezas con el lugar "Tartus" (En Tartu): "En Tartu vive mi hermano". ¿Cuál es la estructura V2 correcta?',
        opciones: ['Tartus elab mu vend.', 'Tartus mu vend elab.', 'Mu vend Tartus elab.'],
        correcta: 0,
        explicacion: 'Posición 1: Tartus → Posición 2: elab (verbo) → Posición 3: mu vend (sujeto).'
      },
      {
        nivel: 'B1',
        pregunta: 'Completa tras la subordinada con "Kui": "Kui rong saabub (Posición 1), _____ (Posición 2 y 3) kohe bussi peale."',
        opciones: ['läheme me', 'me läheme', 'meie lähevad'],
        correcta: 0,
        explicacion: 'La oración subordinada ocupa la 1.ª posición; por tanto, la principal debe comenzar con el verbo en 2.ª posición ("läheme") seguido del sujeto ("me").'
      }
    ],
    ejercicios_escritos: [
      {
        instruccion: 'Escribe el verbo "minema" en presente (ma lähen) en su posición V2 correcta ("Hoy voy yo al trabajo"):',
        oracion: 'Täna _____ ma bussiga tööle.',
        respuesta: 'lähen',
        alternativas: [],
        pista: '1ª persona singular presente de minema: lähen.',
        explicacion: 'El verbo "lähen" debe ocupar el puesto #2 tras "Täna".'
      },
      {
        instruccion: 'Escribe el verbo "olema" en pasado simple (ma olin) en su posición V2 ("Ayer estuve yo en casa"):',
        oracion: 'Eile _____ ma terve päeva kodus.',
        respuesta: 'olin',
        alternativas: [],
        pista: '1ª persona pasado simple de olema: olin.',
        explicacion: '"Eile olin ma..." sitúa el verbo en posición #2.'
      },
      {
        instruccion: 'Escribe el pronombre "me" (nosotros) en su puesto #3 tras el verbo invertido ("Mañana viajamos nosotros a Tartu"):',
        oracion: 'Homme sõidame _____ kiirrongiga Tartusse.',
        respuesta: 'me',
        alternativas: ['meie'],
        pista: 'Pronombre de 1ª persona plural corto: me.',
        explicacion: 'Tras "Homme sõidame" el sujeto ocupa la 3.ª posición.'
      },
      {
        instruccion: 'Pon el verbo "elama" en presente 3ª singular (elab) en orden V2 ("En Tallin vive mi amigo"):',
        oracion: 'Tallinnas _____ minu hea sõber.',
        respuesta: 'elab',
        alternativas: [],
        pista: 'Tercera persona singular de elama: elab.',
        explicacion: '"Tallinnas elab..." ubica el verbo en segunda posición tras el locativo.'
      },
      {
        instruccion: 'Ordena los elementos para decir "El año pasado vivíamos nosotros en Tartu" (Eelmisel aastal ...):',
        oracion: 'Eelmisel aastal _____ me Tartus.',
        respuesta: 'elasime',
        alternativas: [],
        pista: 'Pasado 1ª plural de elama: elasime.',
        explicacion: '"Eelmisel aastal elasime me..." respeta la regla V2.'
      },
      {
        instruccion: 'Completa tras la condición "Kui koosolek lõpeb" con el verbo "jooma" en 1ª plural (joome):',
        oracion: 'Kui koosolek lõpeb, _____ me koos kohvi.',
        respuesta: 'joome',
        alternativas: [],
        pista: 'Presente 1ª plural de jooma: joome.',
        explicacion: 'Al cerrar la subordinada previa, la oración principal arranca con el verbo conjugado: "joome me".'
      }
    ]
  },

  'omadussonad-vordlemine': {
    anatomia: {
      formula: 'Comparativo: [Raíz Genitivo] + -M (+ kui)   |   Superlativo: KÕIGE + -M (o forma corta -IM)   |   Regla 10+4 de Concordancia',
      explicacion: 'Los adjetivos estonios tienen dos particularidades fundamentales: 1) Los grados de comparación se construyen sobre la raíz del caso Genitivo singular añadiendo "-m" para el comparativo ("suur" → Gen: suure → "suurem kui" = más grande que) y anteponiendo "kõige" para el superlativo ("kõige suurem" o el sintético "suurim"); 2) En los primeros 10 casos el adjetivo concuerda en caso y número con el sustantivo, pero en los últimos 4 casos (-ni, -na, -ta, -ga) el adjetivo se queda en Genitivo.',
      desglose: [
        { base: 'Positivo (Forma base)', raiz_gen: 'suur (grande) / kiire (rápido)', sufijo: 'ilus (bello) / hea (bueno)', resultado: 'Formas del diccionario' },
        { base: 'Comparativo (Raíz Gen. + -m)', raiz_gen: 'suure- + m = suurem (kui)', sufijo: 'kiire- + m = kiirem', resultado: 'hea → parem (irregular esencial)' },
        { base: 'Superlativo (kõige -m / -im)', raiz_gen: 'kõige suurem (el más grande)', sufijo: 'kõige parem / parim (el mejor)', resultado: 'kõige kiirem / kiireim' },
        { base: 'Regla 10+4 de Concordancia', raiz_gen: 'Casos 1–10: suures majas (-s + -s)', sufijo: 'Casos 11–14: suure majaga (Gen. + -ga)', resultado: 'El adjetivo no repite -ga/-ta/-na/-ni' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Los 4 Adjetivos Comparativos Irregulares Indispensables',
        explicacion: 'En el habla real y exámenes oficiales, estos 4 adjetivos no añaden "-m" de forma mecánica: 1) hea (bueno) → parem (mejor) → kõige parem / parim; 2) halb (malo) → halvem (peor); 3) väike (pequeño) → väiksem (más pequeño); 4) palju (mucho) → rohkem / enam (más).',
        ejemplo_et: 'See lahendus on palju parem kui eelmine ja võtab vähem aega.',
        ejemplo_es: 'Esta solución es mucho mejor (parem) que la anterior y toma menos tiempo.'
      },
      {
        titulo: '2. La Regla 10+4 de Concordancia de Casos',
        explicacion: 'En los casos 1 al 10, el adjetivo se declina exactamente igual que el sustantivo: "ilus tüdruk" → "ilusa tüdruku" → "ilusas majas" → "ilusal päeval". Pero en los últimos 4 casos (11. Rajav -ni, 12. Olev -na, 13. Ilmaütlev -ta, 14. Kaasaütlev -ga), el adjetivo permanece siempre en caso Genitivo: "ilusa tüdrukuga" (¡nunca ~~ilusaga tüdrukuga~~), "uue autota" (¡nunca ~~uueta autota~~).',
        ejemplo_et: 'Ma rääkisin oma hea sõbraga (Comitativo) ja jalutasin uue majani (Terminativo).',
        ejemplo_es: 'Hablé con mi buen amigo (hea en Genitivo + sõbraga en Comitativo).'
      }
    ],
    regimen_clave: [
      { termino: '[Adjetivo en Genitivo] + -m kui...', significado: 'más ... que ... (comparación estándar)', ejemplo: 'Tallinn on suurem kui Tartu.' },
      { termino: '[Sustantivo en Partitivo] + [Comparativo]', significado: 'comparación sintética sin "kui"', ejemplo: 'Ta on minust vanem (Él es mayor que yo).' },
      { termino: 'kõige + [Comparativo]  /  -im', significado: 'el más ... / superlativo absoluto', ejemplo: 'See on Eesti kõige ilusam (ilusaim) linn.' },
      { termino: 'Adjetivo en Genitivo + Sustantivo con -ni / -na / -ta / -ga', significado: 'regla 10+4 de concordancia', ejemplo: 'suure huviga / uue autota / vana sõbrana' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Heaga sõbraga / Uueta autota / Suurem nagu.',
        correcto: 'Hea sõbraga (Gen. + -ga) / Uue autota (Gen. + -ta) / Suurem kui (Comparativo + kui).',
        explicacion: 'En los casos con sufijos -ga, -ta, -na y -ni, el adjetivo NO repite el sufijo; se queda en Genitivo. Y para comparar se usa "kui" ("más grande que"), nunca "nagu" ("como").'
      }
    ],
    dialogo: {
      contexto: 'Eligiendo un ordenador portátil en una tienda de electrónica de Tallin',
      lineas: [
        { hablante: 'Müüja', et: 'See mudel on uuem ja kiirem kui too teine, aga see on ka natuke kallim.', es: 'Este modelo es más nuevo (uuem) y más rápido (kiirem) que aquel otro, pero también es un poco más caro (kallim).' },
        { hablante: 'Ostja', et: 'Kas see on poe kõige parem arvuti? Ma vajan kiiret protsessorit suure mahuga tööks.', es: '¿Es este el mejor ordenador de la tienda (kõige parem)? Necesito un procesador rápido para trabajar con gran volumen (suure mahuga).' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'El adjetivo "suur" (grande) tiene como Genitivo "suure". ¿Cómo se dice "más grande que Tartu"?',
        opciones: ['suurem kui Tartu', 'suurim kui Tartu', 'kõige suurem Tartu'],
        correcta: 0,
        explicacion: 'El comparativo se forma con la raíz de Genitivo + "-m" seguido de "kui": "suurem kui".'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cuál es el comparativo irregular de "hea" (bueno) para decir "Este café es mejor"?',
        opciones: ['parem', 'heam', 'kõige hea'],
        correcta: 0,
        explicacion: '"Hea" es irregular: su comparativo es "parem" ("See kohv on parem").'
      },
      {
        nivel: 'B1',
        pregunta: 'Quieres decir "con mi nuevo amigo" en caso Comitativo (-ga). ¿Cómo concuerda el adjetivo "uus" (Gen: uue)?',
        opciones: ['uue sõbraga', 'uuega sõbraga', 'uues sõbraga'],
        correcta: 0,
        explicacion: 'Por la Regla 10+4, en los casos 11–14 (-ni, -na, -ta, -ga) el adjetivo se queda en caso Genitivo: "uue sõbraga".'
      }
    ],
    ejercicios_escritos: [
      {
        instruccion: 'Escribe el comparativo de "kiire" (rápido) para decir "Este tren es más rápido":',
        oracion: 'See kiirrong on palju _____ kui buss.',
        respuesta: 'kiirem',
        alternativas: [],
        pista: 'Raíz kiire + terminación de comparativo -m.',
        explicacion: '"Kiirem" es el comparativo de kiire.'
      },
      {
        instruccion: 'Escribe el comparativo irregular de "hea" (bueno) para decir "Mejor que antes":',
        oracion: 'Uus versioon töötab palju _____ kui vana.',
        respuesta: 'parem',
        alternativas: [],
        pista: 'Comparativo irregular de hea: parem.',
        explicacion: '"Parem" significa mejor.'
      },
      {
        instruccion: 'Escribe la palabra estonia para "que" en comparaciones ("más grande QUE..."):',
        oracion: 'Tallinn on suurem _____ Tartu.',
        respuesta: 'kui',
        alternativas: [],
        pista: 'Palabra de 3 letras que introduce el segundo término de la comparación: kui.',
        explicacion: '"Kui" se traduce como "que" en comparaciones de superioridad o inferioridad.'
      },
      {
        instruccion: 'Escribe la palabra con la que se forma el superlativo compuesto ("el más rápido": ... kiirem):',
        oracion: 'See on linna _____ kiirem internet.',
        respuesta: 'kõige',
        alternativas: ['Kõige'],
        pista: 'kõige + comparativo forma el superlativo.',
        explicacion: '"Kõige" forma el grado superlativo absoluto.'
      },
      {
        instruccion: 'Pon el adjetivo "hea" (Genitivo: hea) en la concordancia con el Comitativo "sõbraga" ("con un buen amigo"):',
        oracion: 'Ma rääkisin eile oma _____ sõbraga.',
        respuesta: 'hea',
        alternativas: [],
        pista: 'En caso -ga el adjetivo se queda en Genitivo: hea.',
        explicacion: 'Por la regla 10+4, el adjetivo permanece en Genitivo: "hea sõbraga".'
      },
      {
        instruccion: 'Pon el adjetivo "uus" (Genitivo: uue) en concordancia con "autota" (sin coche):',
        oracion: 'Me ei saa hakkama _____ autota.',
        respuesta: 'uue',
        alternativas: [],
        pista: 'En caso abesivo (-ta) el adjetivo va en Genitivo: uue.',
        explicacion: '"Uue autota" mantiene el adjetivo en caso Genitivo.'
      }
    ]
  },

  'verbiraam-lause-lopp': {
    anatomia: {
      formula: 'Marco Verbal (Verbiraam): [1. Sujeto / Tiempo]  →  [2. VERBO AUXILIAR / MODAL]  →  [3. Complementos de Tiempo/Lugar/Objeto]  →  [4. CIERRE: -MA / -DA / -NUD / -TUD / PARTÍCULA]',
      explicacion: 'El estonio organiza las oraciones complejas con una arquitectura de tenaza o marco verbal (Verbiraam): la primera parte del verbo (el auxiliar "olen/olin", el modal "tahan/pean/saan" o el verbo de movimiento "lähen") se coloca en la 2.ª posición oracional, mientras que la segunda mitad verbal (el infinitivo en -ma/-da, el participio en -nud/-tud o la partícula separable como "ära / läbi / valmis") se desplaza al FINAL de la oración cerrando la idea.',
      desglose: [
        { base: '1. Verbo Modal + Infinitivo -DA', raiz_gen: 'Posición 2: tahan (deseo)', sufijo: 'Centro: täna sõpradega kinosse', resultado: 'Final: minna (Ma tahan täna kinosse minna)' },
        { base: '2. Tiempos Compuestos (Täisminevik)', raiz_gen: 'Posición 2: olen (auxiliar)', sufijo: 'Centro: selle raske raamatu juba', resultado: 'Final: läbi lugenud (Olen raamatu läbi lugenud)' },
        { base: '3. Verbos de Movimiento + -MA', raiz_gen: 'Posición 2: lähen (voy)', sufijo: 'Centro: õhtul perega restorani', resultado: 'Final: sööma (Lähen restorani sööma)' },
        { base: '4. Verbos con Partícula Separable', raiz_gen: 'Posición 2: tegin (hice)', sufijo: 'Centro: kõik oma ülesanded eile', resultado: 'Final: ära / valmis (Tegin ülesanded valmis)' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. Cómo Evitar el Amontonamiento de Verbos (El Error del Español)',
        explicacion: 'En español decimos de forma natural: "Quiero ir a comer al restaurante esta noche" (poniendo los 3 verbos juntos: quiero + ir + a comer). En estonio esto suena muy forzado (*"Ma tahan minna sööma restorani"*); el estonio distribuye la carga colocando los complementos en el centro y los verbos infinitivos como ancla al final.',
        ejemplo_et: 'Ma tahan täna õhtul perega uude restorani sööma minna.',
        ejemplo_es: 'Quiero ir a cenar al nuevo restaurante esta noche con la familia (tahan en puesto #2 ... sööma minna al final).'
      },
      {
        titulo: '2. La Pinza del Participio en Pasado Compuesto (-nud / -tud)',
        explicacion: 'En el Pretérito Perfecto (Täisminevik) y Pluscuamperfecto (Enneminevik), el auxiliar "on / oli" va en segunda posición, pero el participio en "-nud" se envía al cierre de la cláusula tras el objeto directo.',
        ejemplo_et: 'Me oleme selle suure ja keerulise projekti juba edukalt lõpetanud.',
        ejemplo_es: 'Ya hemos finalizado con éxito este proyecto grande y complejo (oleme en 2.º puesto ... lõpetanud al final).'
      }
    ],
    regimen_clave: [
      { termino: 'tahan / pean / saan ... [infinitivo al final]', significado: 'marco modal estonio', ejemplo: 'Ma pean täna õhtul kindlasti raporti valmis kirjutama.' },
      { termino: 'olen / oli ... [participio al final]', significado: 'marco temporal compuesto estonio', ejemplo: 'Kas sa oled seda uut filmi juba näinud?' },
      { termino: 'lähen / tuleme ... [-ma infinitivo al final]', significado: 'marco de desplazamiento y actividad', ejemplo: 'Lähme Telliskivisse lõunat sööma!' },
      { termino: 'Verbo conjugado ... [partícula al final]', significado: 'marco con partícula separable', ejemplo: 'Lülita palun enne lahkumist arvuti välja.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma tahan minna täna poodi / Olen lõpetanud juba selle töö.',
        correcto: 'Ma tahan täna poodi minna / Olen selle töö juba lõpetanud.',
        explicacion: 'No pegues los dos verbos al principio: deja que el lugar, el tiempo y el objeto ocupen el centro de la oración y cierra con el infinitivo o participio.'
      }
    ],
    dialogo: {
      contexto: 'Terminando la jornada laboral en una oficina de Tallin',
      lineas: [
        { hablante: 'Jaan', et: 'Kas sa oled oma tänased ülesanded juba ära lõpetanud?', es: '¿Ya has terminado por completo tus tareas de hoy (oled ... ära lõpetanud)?' },
        { hablante: 'Mari', et: 'Jah, ma sain koodi valmis ja tahan nüüd rahulikult koju puhkama minna!', es: '¡Sí, dejé el código listo y ahora quiero irme tranquilamente a casa a descansar (tahan ... koju puhkama minna)!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: 'Quieres decir "Quiero ir al cine esta tarde" (kinosse = al cine; minna = ir). ¿Cuál es la posición natural del infinitivo "minna"?',
        opciones: ['Ma tahan täna õhtul kinosse minna.', 'Ma tahan minna täna õhtul kinosse.', 'Ma minna tahan kinosse täna õhtul.'],
        correcta: 0,
        explicacion: 'En el marco verbal estonio, el infinitivo ("minna") cierra la oración al final tras el tiempo y el lugar.'
      },
      {
        nivel: 'A2',
        pregunta: '¿Cuál es el orden más natural y elegante en estonio para "Hemos comprado un coche nuevo"?',
        opciones: ['Me oleme uue auto ostnud.', 'Me oleme ostnud uue auto.', 'Me ostnud oleme uue auto.'],
        correcta: 0,
        explicacion: 'El auxiliar "oleme" va en 2.ª posición y el participio "ostnud" cierra la frase tras el objeto total "uue auto".'
      },
      {
        nivel: 'B1',
        pregunta: 'Dices que debes apagar el ordenador antes de salir. ¿Dónde se coloca la partícula separable "välja"?',
        opciones: [
          'Ma pean arvuti enne lahkumist välja lülitama (Al final junto al infinitivo).',
          'Ma pean välja lülitama arvuti enne lahkumist.',
          'Ma välja pean lülitama arvuti.'
        ],
        correcta: 0,
        explicacion: 'Tanto la partícula "välja" como el infinitivo "lülitama" cierran el marco verbal al final de la oración principal.'
      }
    ],
    ejercicios_escritos: [
      {
        instruccion: 'Coloca el infinitivo "minna" (ir) al final del marco verbal ("Quiero ir al centro"):',
        oracion: 'Ma tahan täna pärastlõunal linna _____.',
        respuesta: 'minna',
        alternativas: [],
        pista: 'Infinitivo en -da de minema que cierra la oración: minna.',
        explicacion: '"Minna" cierra el marco verbal al final.'
      },
      {
        instruccion: 'Coloca el participio "lõpetanud" (terminado) al final ("Ya hemos finalizado este proyecto"):',
        oracion: 'Me oleme selle suure projekti juba edukalt _____.',
        respuesta: 'lõpetanud',
        alternativas: [],
        pista: 'Participio en -nud de lõpetama: lõpetanud.',
        explicacion: '"Lõpetanud" cierra la pinza abierta por "oleme".'
      },
      {
        instruccion: 'Coloca el infinitivo "ostma" al final tras el verbo de movimiento "lähen" ("Voy a la tienda a comprar pan"):',
        oracion: 'Ma lähen poodi värsket leiba _____.',
        respuesta: 'ostma',
        alternativas: [],
        pista: 'Infinitivo en -ma tras minema: ostma.',
        explicacion: '"Ostma" cierra la cláusula de movimiento.'
      },
      {
        instruccion: 'Completa con la partícula separable "ära" al final de la acción terminada ("Terminé el informe"):',
        oracion: 'Ma tegin selle olulise raporti eile _____.',
        respuesta: 'ära',
        alternativas: [],
        pista: 'Partícula de completitud: ära.',
        explicacion: '"Tegin ... ära" enmarca el objeto en el centro y cierra con "ära".'
      },
      {
        instruccion: 'Completa con la partícula "valmis" al final ("El programador dejó el código listo"):',
        oracion: 'Arendaja kirjutas uue funktsiooni koodi täna _____.',
        respuesta: 'valmis',
        alternativas: [],
        pista: 'Partícula de resultado: valmis.',
        explicacion: '"Kirjutas ... valmis" significa dejó escrito y listo.'
      },
      {
        instruccion: 'Coloca el infinitivo "teha" al final de la oración modal con "tahan" ("Quiero preparar la cena"):',
        oracion: 'Ma tahan täna õhtul perele maitsvat toitu _____.',
        respuesta: 'teha',
        alternativas: [],
        pista: 'Infinitivo en -da de tegema: teha.',
        explicacion: '"Teha" cierra la oración tras los complementos de objeto y destinatario.'
      }
    ]
  },

  'sidesonad-korvallaused-koma': {
    anatomia: {
      formula: 'Regla de Oro de la Coma:  SIEMPRE con coma: [ , et ]  •  [ , sest / , kuna ]  •  [ , aga ]  •  [ , vaid ]  •  [ , kui ]  •  [ , kuigi ]   |   SIN coma: [ ja / ning / või / ega ]',
      explicacion: 'En la puntuación estonia (evaluada con estricto rigor en los exámenes oficiales HARNO A2, B1, B2 y C1), la coma NO es una pausa para respirar; es un límite sintáctico obligatorio. Toda oración subordinada iniciada por "et" (que), "sest" (porque), "kui" (cuando/si), "kuigi" (aunque), y las adversativas "aga" (pero) y "vaid" (sino), DEBE llevar una coma inmediatamente delante.',
      desglose: [
        { base: 'Conector ET (que subordinante)', raiz_gen: 'Ma tean, et sa oled siin.', sufijo: 'COMA OBLIGATORIA DELANTE', resultado: 'Sé que estás aquí (con coma)' },
        { base: 'Conector SEST / KUNA (porque/ya que)', raiz_gen: 'Jäin koju, sest olin haige.', sufijo: 'COMA OBLIGATORIA DELANTE', resultado: 'Causal subordinada siempre separada' },
        { base: 'Diferencia AGA (pero) vs VAID (sino)', raiz_gen: 'aga = pero (contraste normal)', sufijo: 'vaid = sino (SÓLO tras negación)', resultado: 'See ei ole tee, vaid kohv.' },
        { base: 'Conectores Libres SIN Coma', raiz_gen: 'ja (y) / ning (y además)', sufijo: 'või (o) / ega (ni)', resultado: 'Sin coma entre elementos simples' }
      ]
    },
    usos_detallados: [
      {
        titulo: '1. El Gran Error de Hispanohablantes: Olvidar la Coma antes de "ET"',
        explicacion: 'En español jamás ponemos coma antes de "que" (*"Sé que vendrás"*). En estonio escribir *"Ma tean et sa tuled"* es una falta ortográfica grave. La norma estonia exige sin excepciones una coma antes de "et": "Ma tean, et sa tuled".',
        ejemplo_et: 'Ma arvan, et see on tõsi, ja ma loodan, et kõik läheb hästi.',
        ejemplo_es: 'Pienso [coma] que es verdad, y espero [coma] que todo salga bien.'
      },
      {
        titulo: '2. "AGA" (Pero) vs. "VAID" (Sino): La Diferencia tras Negación',
        explicacion: 'Si contrastas dos ideas afirmativas o introduces una limitación, usas ", aga" (pero). Pero si la primera parte es una negación tajante ("no es X...") y la segunda es el reemplazo real ("...sino Y"), el estonio prohíbe usar "aga" y exige obligatoriamente ", vaid": "See pole viga, vaid uus funktsioon" (No es un error, sino una nueva función).',
        ejemplo_et: 'See auto ei ole sinine, vaid must. Ta tahtis tulla, aga ei jõudnud.',
        ejemplo_es: 'Este coche no es azul, SINO negro (vaid). Él quería venir, PERO no alcanzó (aga).'
      }
    ],
    regimen_clave: [
      { termino: ', et', significado: 'que (introduce oraciones completivas y de objetivo)', ejemplo: 'Õpetaja ütles, et homme on eksam.' },
      { termino: ', sest  /  , kuna', significado: 'porque / ya que (causales)', ejemplo: 'Me kiirustasime, sest rong oli saabumas.' },
      { termino: ', aga', significado: 'pero (adversativa general)', ejemplo: 'Töö on raske, aga tulemus on hea.' },
      { termino: 'ei / mitte ... , vaid', significado: 'no ... sino ... (adversativa exclusiva tras negación)', ejemplo: 'Me ei lähe jalgsi, vaid sõidame bussiga.' },
      { termino: ', kui  /  , kuigi', significado: 'cuando o si  /  aunque', ejemplo: 'Helista mulle, kui oled kohal, kuigi kell on palju.' }
    ],
    errores_contraste: [
      {
        incorrecto: 'Ma tean et... / See ei ole tee, aga kohv.',
        correcto: 'Ma tean, et... (Coma obligatoria) / See ei ole tee, vaid kohv (vaid tras negación).',
        explicacion: 'Dos reglas que definen tu nota en HARNO: nunca olvides la coma antes de "et", y usa siempre "vaid" cuando rectifiques una negación previa ("no X, sino Y").'
      }
    ],
    dialogo: {
      contexto: 'Revisando un texto formal antes de enviarlo a un cliente estonio',
      lineas: [
        { hablante: 'Mihkel', et: 'Vaata palun seda lauset: kas siia käib "aga" või "vaid"?', es: 'Mira esta frase, por favor: ¿aquí va "aga" o "vaid"?' },
        { hablante: 'Kadri', et: 'Kuna ees on eitus "see ei ole", siis käib kindlasti koma ja "vaid": "See ei ole projektijuhi otsus, vaid kogu tiimi kokkulepe". Ja ära unusta koma enne "et"!', es: 'Como delante hay una negación "see ei ole", va sin duda coma y "vaid": "No es decisión del jefe, sino acuerdo de todo el equipo". ¡Y no olvides la coma antes de "et"!' }
      ]
    },
    laboratorio: [
      {
        nivel: 'A1',
        pregunta: '¿Cuál de las siguientes frases estonias tiene la puntuación formal correcta con el conector "et" (que)?',
        opciones: ['Ma arvan, et see on õige.', 'Ma arvan et see on õige.', 'Ma arvan et, see on õige.'],
        correcta: 0,
        explicacion: 'En estonio es obligatorio colocar una coma inmediatamente antes de la conjunción "et": "Ma arvan, et...".'
      },
      {
        nivel: 'A2',
        pregunta: 'Tienes una negación: "See ei ole minu telefon, _____ sinu oma" (No es mi teléfono, SINO el tuyo). ¿Qué conector se debe usar?',
        opciones: ['vaid', 'aga', 'ja'],
        correcta: 0,
        explicacion: 'Tras una cláusula negativa que se rectifica ("no X..."), el estonio exige estrictamente ", vaid" (sino).'
      },
      {
        nivel: 'B1',
        pregunta: '¿Cuál de los siguientes conectores NO lleva coma cuando une dos palabras o cláusulas simples?',
        opciones: ['ja (y)', ', et (que)', ', sest (porque)'],
        correcta: 0,
        explicacion: 'Las conjunciones coordinantes simples como "ja" (y), "ning" y "või" (o) no llevan coma intermedia.'
      }
    ],
    ejercicios_escritos: [
      {
        instruccion: 'Escribe el conector subordinante estonio para "que" (recuerda que en el texto se escribe con coma antes: , ...):',
        oracion: 'Ma tean, _____ eesti keel on väga ilus keel.',
        respuesta: 'et',
        alternativas: [],
        pista: 'Palabra de 2 letras que significa "que".',
        explicacion: '"Et" introduce oraciones subordinadas sustantivas y de finalidad.'
      },
      {
        instruccion: 'Escribe el conector causal estonio para "porque" ("Me quedé en casa porque estaba enfermo"):',
        oracion: 'Ma jäin eile koju, _____ ma olin haige.',
        respuesta: 'sest',
        alternativas: ['kuna'],
        pista: 'Conector de 4 letras que responde a la pregunta Miks?: sest.',
        explicacion: '"Sest" introduce la causa o razón de una acción.'
      },
      {
        instruccion: 'Escribe el conector que significa "sino" tras la negación "See ei ole vesi, ... kohv":',
        oracion: 'See ei ole vesi, _____ kuum must kohv.',
        respuesta: 'vaid',
        alternativas: [],
        pista: 'Conector adversativo exclusivo tras negación: vaid.',
        explicacion: '"Vaid" se usa exclusivamente tras negación para indicar "sino".'
      },
      {
        instruccion: 'Escribe el conector adversativo general que significa "pero" ("El trabajo es difícil, PERO interesante"):',
        oracion: 'Töö on keeruline, _____ väga huvitav.',
        respuesta: 'aga',
        alternativas: [],
        pista: 'Conector de 3 letras que significa "pero": aga.',
        explicacion: '"Aga" expresa contraste general ("pero").'
      },
      {
        instruccion: 'Escribe el conector que significa "cuando / si" con verbo ("Llámame cuando llegues"):',
        oracion: 'Palun helista mulle, _____ sa kohale jõuad.',
        respuesta: 'kui',
        alternativas: [],
        pista: 'Conector temporal/condicional de 3 letras: kui.',
        explicacion: '"Kui" introduce oraciones de tiempo ("cuando") o condición ("si").'
      },
      {
        instruccion: 'Escribe el conector concesivo que significa "aunque / a pesar de que" ("Salimos a caminar aunque llovía"):',
        oracion: 'Läksime vanalinna jalutama, _____ sadas vihma.',
        respuesta: 'kuigi',
        alternativas: [],
        pista: 'Conector de 5 letras que expresa concesión: kuigi.',
        explicacion: '"Kuigi" significa "aunque / a pesar de que".'
      }
    ]
  }
};





