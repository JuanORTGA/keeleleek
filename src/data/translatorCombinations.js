// Base de datos y motor lingüístico dinámico para el módulo "Explorar y Combinar / Uuri ja kombineeri"

export const translatorCombinationsDB = {
  // -------------------------------------------------------------
  // VOCALES Y LETRAS ESPECIALES ESTONIAS (Fonética & Vocabulario)
  // -------------------------------------------------------------
  'õ': {
    baseWordEt: 'õ (Vocal característica de Estonia)',
    baseWordEs: 'õ (Vocal gutural intermedia no redondeada)',
    isVowel: true,
    verbs: [
      { et: 'õppima', es: 'aprender / estudiar', en: 'to learn', icon: '📚' },
      { et: 'õpetama', es: 'enseñar / educar', en: 'to teach', icon: '👨‍🏫' },
      { et: 'õitsema', es: 'florecer', en: 'to bloom', icon: '🌸' },
      { et: 'õnnestuma', es: 'tener éxito / salir bien', en: 'to succeed', icon: '🎯' }
    ],
    nouns: [
      { et: 'õpilane', es: 'estudiante / alumno', en: 'student', icon: '🎒' },
      { et: 'õnn', es: 'felicidad / suerte', en: 'happiness / luck', icon: '🍀' },
      { et: 'õhtu', es: 'tarde / noche', en: 'evening', icon: '🌆' },
      { et: 'õhk', es: 'aire', en: 'air', icon: '💨' },
      { et: 'õlu', es: 'cerveza', en: 'beer', icon: '🍺' },
      { et: 'õun', es: 'manzana', en: 'apple', icon: '🍎' }
    ],
    references: [
      {
        es: 'La letra "Õ" es el símbolo fonético más único del idioma estonio.',
        et: 'Täht "Õ" on eesti keele kõige unikaalsem foneetiline sümbol.'
      },
      {
        es: 'Estudiamos estonio cada tarde con alegría.',
        et: 'Me õpime igal õhtul rõõmuga eesti keelt.'
      },
      {
        es: '¡Buenas noches y que tengas mucha suerte!',
        et: 'Tere õhtust ja palju õnne!'
      }
    ]
  },

  'ä': {
    baseWordEt: 'ä (Vocal abierta anterior)',
    baseWordEs: 'ä (Pronunciada como la "a" abierta inglesa en "cat")',
    isVowel: true,
    verbs: [
      { et: 'rääkima', es: 'hablar', en: 'to speak', icon: '🗣️' },
      { et: 'nägema', es: 'ver / mirar', en: 'to see', icon: '👁️' },
      { et: 'tänama', es: 'agradecer / dar gracias', en: 'to thank', icon: '🙏' },
      { et: 'jätkama', es: 'continuar', en: 'to continue', icon: '⏩' }
    ],
    nouns: [
      { et: 'päev', es: 'día', en: 'day', icon: '☀️' },
      { et: 'tänav', es: 'calle', en: 'street', icon: '🛣️' },
      { et: 'käsi', es: 'mano', en: 'hand', icon: '✋' },
      { et: 'järv', es: 'lago', en: 'lake', icon: '🌊' },
      { et: 'päike', es: 'sol', en: 'sun', icon: '🌞' }
    ],
    references: [
      {
        es: '¡Muchas gracias y que tengas un buen día!',
        et: 'Suur tänu ja ilusat päeva!'
      },
      {
        es: 'Hablo un poco de estonio en la calle.',
        et: 'Ma räägin tänaval natuke eesti keelt.'
      }
    ]
  },

  'ö': {
    baseWordEt: 'ö (Vocal media anterior redondeada)',
    baseWordEs: 'ö (Pronunciada con labios en "o" y diciendo "e", como en alemán o francés "eu")',
    isVowel: true,
    verbs: [
      { et: 'töötama', es: 'trabajar', en: 'to work', icon: '💼' },
      { et: 'sööma', es: 'comer', en: 'to eat', icon: '🍽️' },
      { et: 'mõtlema', es: 'pensar', en: 'to think', icon: '🧠' },
      { et: 'öelda', es: 'decir', en: 'to say', icon: '💬' }
    ],
    nouns: [
      { et: 'öö', es: 'noche', en: 'night', icon: '🌙' },
      { et: 'töö', es: 'trabajo / empleo', en: 'work', icon: '💻' },
      { et: 'söök', es: 'comida / alimento', en: 'food', icon: '🍲' },
      { et: 'köök', es: 'cocina', en: 'kitchen', icon: '🍳' },
      { et: 'hõbe', es: 'plata', en: 'silver', icon: '🥈' }
    ],
    references: [
      {
        es: '¡Buenas noches y que descanses bien!',
        et: 'Head ööd ja puhka hästi!'
      },
      {
        es: 'El trabajo en el sector IT es muy interesante.',
        et: 'Töö IT-sektoris on väga huvitav.'
      }
    ]
  },

  'ü': {
    baseWordEt: 'ü (Vocal cerrada anterior redondeada)',
    baseWordEs: 'ü (Pronunciada con labios en "u" y diciendo "i", como la "u" francesa)',
    isVowel: true,
    verbs: [
      { et: 'üürima', es: 'alquilar', en: 'to rent', icon: '🔑' },
      { et: 'ühendama', es: 'conectar / unir', en: 'to connect', icon: '🔌' },
      { et: 'ületama', es: 'cruzar / superar', en: 'to overcome', icon: '🧗' },
      { et: 'üllatama', es: 'sorprender', en: 'to surprise', icon: '🎁' }
    ],
    nouns: [
      { et: 'üks', es: 'uno / número 1', en: 'one', icon: '1️⃣' },
      { et: 'ülikool', es: 'universidad', en: 'university', icon: '🏛️' },
      { et: 'tüdruk', es: 'niña / chica', en: 'girl', icon: '👧' },
      { et: 'sügis', es: 'otoño', en: 'autumn', icon: '🍂' },
      { et: 'süda', es: 'corazón', en: 'heart', icon: '❤️' }
    ],
    references: [
      {
        es: 'Quiero alquilar un piso cerca de la universidad.',
        et: 'Ma tahan üürida korteri ülikooli lähedal.'
      },
      {
        es: 'El otoño en Tallin es muy hermoso.',
        et: 'Sügis Tallinnas on väga ilus.'
      }
    ]
  },

  'š': {
    baseWordEt: 'š (Consonante fricativa postalveolar)',
    baseWordEs: 'š (Pronunciada como "sh" en inglés "shoe")',
    isVowel: false,
    verbs: [
      { et: 'šokeerima', es: 'sorprender / impactar', en: 'to shock', icon: '⚡' }
    ],
    nouns: [
      { et: 'šokolaad', es: 'chocolate', en: 'chocolate', icon: '🍫' },
      { et: 'dušš', es: 'ducha', en: 'shower', icon: '🚿' },
      { et: 'šampoon', es: 'champú', en: 'shampoo', icon: '🧴' },
      { et: 'tšekk', es: 'recibo / factura', en: 'receipt', icon: '🧾' }
    ],
    references: [
      {
        es: 'Por favor, un chocolate caliente y el recibo.',
        et: 'Palun üks kuum šokolaad ja tšekk.'
      }
    ]
  },

  'ž': {
    baseWordEt: 'ž (Consonante fricativa sonora)',
    baseWordEs: 'ž (Pronunciada como la "j" francesa en "bonjour")',
    isVowel: false,
    verbs: [
      { et: 'žongleerima', es: 'hacer malabares', en: 'to juggle', icon: '🤹' }
    ],
    nouns: [
      { et: 'garaaž', es: 'garaje', en: 'garage', icon: '🚗' },
      { et: 'želee', es: 'gelatina', en: 'jelly', icon: '🍧' },
      { et: 'žanr', es: 'género artístico', en: 'genre', icon: '🎭' },
      { et: 'žest', es: 'gesto', en: 'gesture', icon: '👌' }
    ],
    references: [
      {
        es: 'El coche está aparcado en el garaje.',
        et: 'Auto on pargitud garaažis.'
      }
    ]
  },

  // -------------------------------------------------------------
  // PALABRAS ESENCIALES Y COMBINACIONES CLAVE DE ESTONIA
  // -------------------------------------------------------------
  kohv: {
    baseWordEt: 'kohv',
    baseWordEs: 'café',
    verbs: [
      { et: 'jooma', es: 'beber / tomar', en: 'to drink', icon: '📖' },
      { et: 'tellima', es: 'pedir / ordenar', en: 'to order', icon: '🛒' },
      { et: 'keetma', es: 'preparar / colar', en: 'to brew', icon: '☕' },
      { et: 'pakkuma', es: 'ofrecer', en: 'to offer', icon: '🤲' }
    ],
    nouns: [
      { et: 'must kohv', es: 'café solo / negro', en: 'black coffee', icon: '☕' },
      { et: 'piimaga kohv', es: 'café con leche', en: 'coffee with milk', icon: '🥛' },
      { et: 'kohvipaus', es: 'pausa para el café', en: 'coffee break', icon: '⏱️' },
      { et: 'kohviuba', es: 'grano de café', en: 'coffee bean', icon: '🫘' },
      { et: 'kohvikann', es: 'cafetera', en: 'coffee pot', icon: '🫖' },
      { et: 'kohvik', es: 'cafetería', en: 'café / coffee shop', icon: '🏪' }
    ],
    references: [
      {
        es: 'Me gusta tomar café solo por la mañana.',
        et: 'Mulle meeldib hommikul musta kohvi juua.'
      },
      {
        es: 'El café está muy caliente.',
        et: 'Kohv on väga kuum.'
      },
      {
        es: 'Por favor, un café solo y un pastel de canela.',
        et: 'Palun üks must kohv ja kaneelisai.'
      },
      {
        es: '¿Vamos a la cafetería juntos?',
        et: 'Kas lähme koos kohvikusse?'
      }
    ]
  },

  arvuti: {
    baseWordEt: 'arvuti',
    baseWordEs: 'ordenador / computadora',
    verbs: [
      { et: 'käivitama', es: 'encender / arrancar', en: 'to start', icon: '⚡' },
      { et: 'programmeerima', es: 'programar', en: 'to program', icon: '💻' },
      { et: 'ostma', es: 'comprar', en: 'to buy', icon: '🛍️' },
      { et: 'parandama', es: 'reparar / arreglar', en: 'to repair', icon: '🔧' }
    ],
    nouns: [
      { et: 'sülearvuti', es: 'portátil / laptop', en: 'laptop', icon: '💻' },
      { et: 'lauaarvuti', es: 'ordenador de mesa', en: 'desktop PC', icon: '🖥️' },
      { et: 'arvutimäng', es: 'videojuego', en: 'computer game', icon: '🎮' },
      { et: 'arvutivõrk', es: 'red informática', en: 'computer network', icon: '🌐' },
      { et: 'klaviatuur', es: 'teclado', en: 'keyboard', icon: '⌨️' }
    ],
    references: [
      {
        es: 'Tengo un ordenador nuevo para trabajar.',
        et: 'Mul on töötamiseks uus arvuti.'
      },
      {
        es: 'Este ordenador funciona muy rápido.',
        et: 'See arvuti töötab väga kiiresti.'
      },
      {
        es: '¿Puedo usar tu portátil?',
        et: 'Kas ma saan sinu sülearvutit kasutada?'
      }
    ]
  },

  too: {
    baseWordEt: 'töö',
    baseWordEs: 'trabajo / empleo',
    verbs: [
      { et: 'töötama', es: 'trabajar', en: 'to work', icon: '💼' },
      { et: 'kandideerima', es: 'postularse', en: 'to apply', icon: '📝' },
      { et: 'leidma', es: 'encontrar', en: 'to find', icon: '🔍' },
      { et: 'lõpetama', es: 'terminar / finalizar', en: 'to finish', icon: '🏁' }
    ],
    nouns: [
      { et: 'töökoht', es: 'puesto de trabajo', en: 'job / workplace', icon: '🏢' },
      { et: 'kaugtöö', es: 'teletrabajo', en: 'remote work', icon: '🏠' },
      { et: 'tööintervjuu', es: 'entrevista de trabajo', en: 'job interview', icon: '🤝' },
      { et: 'tööleping', es: 'contrato laboral', en: 'employment contract', icon: '📄' },
      { et: 'tööluba', es: 'permiso de trabajo', en: 'work permit', icon: '🆔' }
    ],
    references: [
      {
        es: 'Trabajo como desarrollador de software en Tallin.',
        et: 'Ma töötan Tallinnas tarkvaraarendajana.'
      },
      {
        es: 'Tengo una entrevista de trabajo mañana.',
        et: 'Mul on homme tööintervjuu.'
      },
      {
        es: 'El teletrabajo es muy común en Estonia.',
        et: 'Kaugtöö on Eestis väga levinud.'
      }
    ]
  },

  tarkvara: {
    baseWordEt: 'tarkvara',
    baseWordEs: 'software',
    verbs: [
      { et: 'arendama', es: 'desarrollar', en: 'to develop', icon: '⚙️' },
      { et: 'testima', es: 'probar / testear', en: 'to test', icon: '🧪' },
      { et: 'uuendama', es: 'actualizar', en: 'to update', icon: '🔄' },
      { et: 'paigaldama', es: 'instalar', en: 'to install', icon: '📥' }
    ],
    nouns: [
      { et: 'tarkvaraarendaja', es: 'desarrollador de software', en: 'software dev', icon: '👨‍💻' },
      { et: 'vabavara', es: 'software libre', en: 'open source software', icon: '🔓' },
      { et: 'rakendustarkvara', es: 'software de aplicación', en: 'application software', icon: '📱' },
      { et: 'idufirma', es: 'startup tecnológica', en: 'tech startup', icon: '🚀' }
    ],
    references: [
      {
        es: 'Desarrollamos nuevo software para startups.',
        et: 'Me arendame idufirmadele uut tarkvara.'
      },
      {
        es: 'Esta actualización de software es gratuita.',
        et: 'See tarkvarauuendus on tasuta.'
      }
    ]
  },

  kodu: {
    baseWordEt: 'kodu',
    baseWordEs: 'casa / hogar',
    verbs: [
      { et: 'elama', es: 'vivir', en: 'to live', icon: '🏡' },
      { et: 'üürima', es: 'alquilar', en: 'to rent', icon: '🔑' },
      { et: 'kolima', es: 'mudarse', en: 'to move', icon: '📦' },
      { et: 'koristama', es: 'limpiar / ordenar', en: 'to clean', icon: '🧹' }
    ],
    nouns: [
      { et: 'koduleht', es: 'página de inicio', en: 'homepage', icon: '🌐' },
      { et: 'koduüür', es: 'alquiler del hogar', en: 'home rent', icon: '💳' },
      { et: 'korter', es: 'apartamento / piso', en: 'apartment', icon: '🏬' },
      { et: 'koduloom', es: 'mascota', en: 'pet', icon: '🐕' }
    ],
    references: [
      {
        es: 'Vivo en un apartamento acogedor en el centro.',
        et: 'Ma elan kesklinnas hubases korteris.'
      },
      {
        es: 'Quiero alquilar un piso cerca de mi oficina.',
        et: 'Ma tahan üürida korteri oma kontori lähedal.'
      }
    ]
  },

  keel: {
    baseWordEt: 'keel',
    baseWordEs: 'idioma / lengua',
    verbs: [
      { et: 'õppima', es: 'aprender / estudiar', en: 'to learn', icon: '📚' },
      { et: 'rääkima', es: 'hablar', en: 'to speak', icon: '🗣️' },
      { et: 'mõistma', es: 'comprender', en: 'to understand', icon: '💡' },
      { et: 'harjutama', es: 'practicar', en: 'to practice', icon: '🎯' }
    ],
    nouns: [
      { et: 'eesti keel', es: 'idioma estonio', en: 'Estonian language', icon: '🇪🇪' },
      { et: 'hispaania keel', es: 'idioma español', en: 'Spanish language', icon: '🇪🇸' },
      { et: 'inglise keel', es: 'idioma inglés', en: 'English language', icon: '🇬🇧' },
      { et: 'keelekursus', es: 'curso de idioma', en: 'language course', icon: '🎓' },
      { et: 'keeleeksam', es: 'examen de idioma', en: 'language exam', icon: '📜' }
    ],
    references: [
      {
        es: 'Estoy aprendiendo estonio con Keeleleek todos los días.',
        et: 'Ma õpin iga päev Keeleleekiga eesti keelt.'
      },
      {
        es: 'Hablo un poco de estonio e inglés.',
        et: 'Ma räägin natuke eesti ja inglise keelt.'
      },
      {
        es: '¿Hablas español o inglés?',
        et: 'Kas sa räägid hispaania või inglise keelt?'
      }
    ]
  },

  tere: {
    baseWordEt: 'tere',
    baseWordEs: 'hola / saludos',
    verbs: [
      { et: 'tervitama', es: 'saludar', en: 'to greet', icon: '👋' },
      { et: 'tutvuma', es: 'conocerse', en: 'to get acquainted', icon: '🤝' },
      { et: 'külla tulema', es: 'venir de visita', en: 'to visit', icon: '🚪' }
    ],
    nouns: [
      { et: 'tere hommikust', es: 'buenos días', en: 'good morning', icon: '🌅' },
      { et: 'tere päevast', es: 'buenas tardes', en: 'good afternoon', icon: '☀️' },
      { et: 'tere õhtust', es: 'buenas noches', en: 'good evening', icon: '🌙' },
      { et: 'tervitus', es: 'saludo', en: 'greeting', icon: '💌' }
    ],
    references: [
      {
        es: '¡Hola! ¡Bienvenido a Estonia!',
        et: 'Tere! Tere tulemast Eestisse!'
      },
      {
        es: 'Hola, ¿cómo estás? ¿Todo bien?',
        et: 'Tere, kuidas läheb? Kas kõik on hästi?'
      }
    ]
  },

  aitah: {
    baseWordEt: 'aitäh',
    baseWordEs: 'gracias',
    verbs: [
      { et: 'tänama', es: 'agradecer', en: 'to thank', icon: '🙏' },
      { et: 'hindama', es: 'apreciar / valorar', en: 'to appreciate', icon: '💎' }
    ],
    nouns: [
      { et: 'suur aitäh', es: 'muchas gracias', en: 'many thanks', icon: '🌟' },
      { et: 'aitäh abi eest', es: 'gracias por la ayuda', en: 'thanks for the help', icon: '🤝' },
      { et: 'tänusõnad', es: 'palabras de agradecimiento', en: 'words of thanks', icon: '📜' }
    ],
    references: [
      {
        es: '¡Muchas gracias por toda tu ayuda!',
        et: 'Suur aitäh kogu sinu abi eest!'
      },
      {
        es: 'Gracias, todo ha salido perfecto.',
        et: 'Aitäh, kõik läks suurepäraselt.'
      }
    ]
  }
};

// MOTOR DINÁMICO DE BÚSQUEDA Y GENERACIÓN EN TIEMPO REAL
export const findCombinationsForQuery = (query, translatedText = '', sourceLang = 'es', targetLang = 'et') => {
  if (!query && !translatedText) return null;

  const rawInput = (query || '').trim();
  const rawTrans = (translatedText || '').trim();
  const cleanQuery = rawInput.toLowerCase().replace(/[^a-zA-Z0-9õäöüÕÄÖÜšžŠŽ]/g, '');
  const cleanTrans = rawTrans.toLowerCase().replace(/[^a-zA-Z0-9õäöüÕÄÖÜšžŠŽ]/g, '');

  // 1. Detección directa de vocales especiales estonias
  if (cleanQuery.length === 1 && translatorCombinationsDB[cleanQuery]) {
    return translatorCombinationsDB[cleanQuery];
  }
  if (cleanTrans.length === 1 && translatorCombinationsDB[cleanTrans]) {
    return translatorCombinationsDB[cleanTrans];
  }

  // 2. Coincidencia directa en el diccionario estático
  if (translatorCombinationsDB[cleanQuery]) {
    return translatorCombinationsDB[cleanQuery];
  }
  if (translatorCombinationsDB[cleanTrans]) {
    return translatorCombinationsDB[cleanTrans];
  }

  // 3. Coincidencias temáticas por palabras clave
  const checkAliases = (text) => {
    if (!text) return null;
    const lower = text.toLowerCase();
    if (lower.includes('cafe') || lower.includes('café') || lower.includes('kohv') || lower.includes('kohvi') || lower.includes('coffee')) return translatorCombinationsDB.kohv;
    if (lower.includes('arvuti') || lower.includes('computadora') || lower.includes('ordenador') || lower.includes('laptop') || lower.includes('pc') || lower.includes('computer')) return translatorCombinationsDB.arvuti;
    if (lower.includes('too') || lower.includes('töö') || lower.includes('trabajo') || lower.includes('empleo') || lower.includes('job') || lower.includes('work')) return translatorCombinationsDB.too;
    if (lower.includes('tarkvara') || lower.includes('software') || lower.includes('programa') || lower.includes('developer')) return translatorCombinationsDB.tarkvara;
    if (lower.includes('kodu') || lower.includes('casa') || lower.includes('hogar') || lower.includes('home') || lower.includes('korter') || lower.includes('apartment')) return translatorCombinationsDB.kodu;
    if (lower.includes('keel') || lower.includes('idioma') || lower.includes('lengua') || lower.includes('language') || lower.includes('eesti')) return translatorCombinationsDB.keel;
    if (lower.includes('tere') || lower.includes('hola') || lower.includes('hello') || lower.includes('saludos') || lower.includes('hi')) return translatorCombinationsDB.tere;
    if (lower.includes('aitäh') || lower.includes('tänan') || lower.includes('gracias') || lower.includes('thanks')) return translatorCombinationsDB.aitah;
    return null;
  };

  const aliasMatch = checkAliases(rawInput) || checkAliases(rawTrans);
  if (aliasMatch) return aliasMatch;

  // 4. GENERADOR LINGÜÍSTICO UNIVERSAL PARA CUALQUIER TEXTO / FRASE LIBRE
  // Determina cuál es la parte en estonio y cuál en español
  const estonianTerm = sourceLang === 'et' ? rawInput : (targetLang === 'et' ? rawTrans : rawInput);
  const spanishTerm = sourceLang === 'es' ? rawInput : (targetLang === 'es' ? rawTrans : rawTrans || rawInput);

  const displayEt = estonianTerm || rawInput;
  const displayEs = spanishTerm || rawTrans || rawInput;

  // Si es una frase completa o texto largo
  const isSentence = rawInput.includes(' ') || rawInput.length > 20;

  if (isSentence) {
    return {
      baseWordEt: displayEt,
      baseWordEs: displayEs,
      isPhrase: true,
      verbs: [
        { et: `kasutama seda väljendit`, es: `usar esta expresión`, en: 'use this expression', icon: '🗣️' },
        { et: `meelde jätma`, es: `memorizar / recordar`, en: 'to remember', icon: '🧠' },
        { et: `harjutama hääldust`, es: `practicar la pronunciación`, en: 'practice pronunciation', icon: '🎯' }
      ],
      nouns: [
        { et: `igapäevane suhtlus`, es: `comunicación cotidiana`, en: 'everyday communication', icon: '💬' },
        { et: `oluline lause`, es: `frase importante`, en: 'important sentence', icon: '⭐' },
        { et: `eesti kõnekeel`, es: `estonio conversacional`, en: 'conversational Estonian', icon: '🇪🇪' }
      ],
      references: [
        {
          es: displayEs,
          et: displayEt
        },
        {
          es: `¿Cómo responder adecuadamente a "${displayEs}"?`,
          et: `Kuidas sellele lausele eesti keeles vastata?`
        }
      ]
    };
  }

  // Si es una palabra libre cualquiera
  return {
    baseWordEt: displayEt,
    baseWordEs: displayEs,
    isDynamic: true,
    verbs: [
      { et: `kasutama (${displayEt})`, es: `usar / aplicar (${displayEs})`, en: `to use (${displayEt})`, icon: '⚡' },
      { et: `õppima (${displayEt})`, es: `aprender (${displayEs})`, en: `to learn (${displayEt})`, icon: '📖' },
      { et: `mõistma (${displayEt})`, es: `comprender (${displayEs})`, en: `to understand (${displayEt})`, icon: '💡' },
      { et: `otsima (${displayEt})`, es: `buscar (${displayEs})`, en: `to look for (${displayEt})`, icon: '🔍' }
    ],
    nouns: [
      { et: `uus ${displayEt}`, es: `nuevo/a ${displayEs}`, en: `new ${displayEt}`, icon: '✨' },
      { et: `hea ${displayEt}`, es: `buen/a ${displayEs}`, en: `good ${displayEt}`, icon: '👍' },
      { et: `oluline ${displayEt}`, es: `${displayEs} importante`, en: `important ${displayEt}`, icon: '⭐' },
      { et: `minu ${displayEt}`, es: `mi ${displayEs}`, en: `my ${displayEt}`, icon: '🏷️' }
    ],
    references: [
      {
        es: `¿Cómo se usa "${displayEs}" en una conversación real?`,
        et: `Kuidas kasutada sõna "${displayEt}" igapäevases vestluses?`
      },
      {
        es: `Quiero practicar y aprender a escribir "${displayEs}".`,
        et: `Ma tahan harjutada ja õppida sõna "${displayEt}".`
      },
      {
        es: `Esta palabra "${displayEs}" es muy útil en Estonia.`,
        et: `See sõna "${displayEt}" on Eestis väga kasulik.`
      }
    ]
  };
};
