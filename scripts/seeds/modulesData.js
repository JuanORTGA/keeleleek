// ============================================================================
// KEELELEEK CURRICULAR CATALOG — 13 MÓDULOS CANÓNICOS & 100 LECCIONES
// Estructura pedagógica reestructurada para máxima interactividad y claridad
// ============================================================================

export const courseModules = [
  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 1: A1: Primeros Pasos
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-01-a1-primeros-pasos",
    nombre: "A1: ¡Tere! Primeros Pasos",
    nivel: "A1",
    orden: 1,
    color: "#0072CE",
    bgImage: "https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=1200&auto=format&fit=crop",
    descripcion: "Descifra los misterios del alfabeto nórdico, la famosa vocal Õ, los pronombres para presentarte y el verbo todoterreno OLEMA (ser/estar).",
    lessons: [
      {
        id: "L001",
        id_leccion: "L001",
        title: "El Alfabeto Mágico y la Famosa Letra Õ",
        subtitulo: "Lección 1",
        descripcion: "Las 9 vocales estonias, sonidos únicos y la diferencia vital de longitud vocálica.",
        orden: 1,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L002",
        id_leccion: "L002",
        title: "La Melodía del Báltico: Ritmo y Acento",
        subtitulo: "Lección 2",
        descripcion: "Pronunciación de consonantes, el valor de la 'j' y la regla del acento en la primera sílaba.",
        orden: 2,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L003",
        id_leccion: "L003",
        title: "Letras Viajeras y Reglas de Mayúsculas",
        subtitulo: "Lección 3",
        descripcion: "Letras extranjeras de préstamos (Š, Ž) y por qué los meses y nacionalidades van en minúscula.",
        orden: 3,
        duracion_minutos: 15,
        puntos_xp: 40
      },
      {
        id: "L008",
        id_leccion: "L008",
        title: "¿Quién es Quién? Pronombres Personales en Acción",
        subtitulo: "Lección 8",
        descripcion: "Mina/Ma (yo), Sina/Sa (tú), Tema/Ta (él/ella) y sus formas cortas coloquiales.",
        orden: 4,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L009",
        id_leccion: "L009",
        title: "El Camaleón del Idioma: Verbo OLEMA (Ser o Estar)",
        subtitulo: "Lección 9",
        descripcion: "El verbo más importante y su conjugación presente. ¡En estonio ser y estar son lo mismo!",
        orden: 5,
        duracion_minutos: 25,
        puntos_xp: 60
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 2: A1: La Oración Básica
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-02-a1-oracion-basica",
    nombre: "A1: La Oración Básica",
    nivel: "A1",
    orden: 2,
    color: "#262D35",
    bgImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop",
    descripcion: "Arma tus primeras ideas completas: estructura SVO, flexibilidad de énfasis, formulación de preguntas y la maravilla de no tener géneros ni artículos.",
    lessons: [
      {
        id: "L004",
        id_leccion: "L004",
        title: "El Esqueleto de la Frase: Sujeto, Verbo y Acción",
        subtitulo: "Lección 4",
        descripcion: "El orden neutro SVO (Sujeto - Verbo - Objeto) con ejemplos cotidianos como 'Ma söön õuna'.",
        orden: 1,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L005",
        id_leccion: "L005",
        title: "El Arte de la Flexibilidad: Énfasis a tu Manera",
        subtitulo: "Lección 5",
        descripcion: "Cómo alterar el orden a OVS para destacar el objeto y la regla del verbo en segunda posición.",
        orden: 2,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L006",
        id_leccion: "L006",
        title: "¡Sin Artículos! Menos Cosas por Memorizar",
        subtitulo: "Lección 6",
        descripcion: "Por qué 'raamat' significa a la vez un libro, el libro o libro según el contexto.",
        orden: 3,
        duracion_minutos: 15,
        puntos_xp: 40
      },
      {
        id: "L007",
        id_leccion: "L007",
        title: "Paz Mental: Un Idioma Libre de Géneros",
        subtitulo: "Lección 7",
        descripcion: "La gran ventaja del estonio: no existe masculino ni femenino gramatical en las cosas.",
        orden: 4,
        duracion_minutos: 15,
        puntos_xp: 40
      },
      {
        id: "L010",
        id_leccion: "L010",
        title: "El Detective Curioso: Preguntas Básicas y Respuestas",
        subtitulo: "Lección 10",
        descripcion: "Cómo formular preguntas invirtiendo sujeto/verbo y usando Kes? (¿quién?), Mis? (¿qué?).",
        orden: 5,
        duracion_minutos: 25,
        puntos_xp: 60
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 3: A1: El Trío Base
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-03-a1-trio-base",
    nombre: "A1: El Trío de Oro (Nom, Gen, Part)",
    nivel: "A1",
    orden: 3,
    color: "#3B71CA",
    bgImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
    descripcion: "La llave maestra de toda la lengua estonia: dominando el Nominativo, Genitivo y Partitivo podrás derivar los 14 casos sin esfuerzo.",
    lessons: [
      {
        id: "L011",
        id_leccion: "L011",
        title: "El Gran Mapa de los 14 Casos: Visión Panorámica",
        subtitulo: "Lección 11",
        descripcion: "Qué son los casos, por qué sustituyen a las preposiciones y cómo se dividen lógicamente.",
        orden: 1,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L012",
        id_leccion: "L012",
        title: "El Caso del Diccionario: Nominativo (¿Quién o Qué?)",
        subtitulo: "Lección 12",
        descripcion: "Nimetav kääne: la forma base de las palabras, sujeto de la oración.",
        orden: 2,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L013",
        id_leccion: "L013",
        title: "¿De Quién es Esto? Genitivo y Posesión",
        subtitulo: "Lección 13",
        descripcion: "Omastav kääne: responde a kelle? (¿de quién?) y funciona como la preposición 'de'.",
        orden: 3,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L014",
        id_leccion: "L014",
        title: "La Famosa Porción: Partitivo para Medir el Mundo",
        subtitulo: "Lección 14",
        descripcion: "Osastav kääne: cantidades indefinidas, números y el objeto parcial de las acciones.",
        orden: 4,
        duracion_minutos: 30,
        puntos_xp: 70
      },
      {
        id: "L015",
        id_leccion: "L015",
        title: "El Triángulo Mágico: La Fórmula para Declinarlas Todas",
        subtitulo: "Lección 15",
        descripcion: "Aprende a memorizar las 3 formas clave (Nom - Gen - Part) para deducir cualquier caso.",
        orden: 5,
        duracion_minutos: 30,
        puntos_xp: 75
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 4: A1: Ubicación y Posesión
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-04-a1-ubicacion-posesion",
    nombre: "A1: Ubicación y Posesión",
    nivel: "A1",
    orden: 4,
    color: "#0F172A",
    bgImage: "https://images.unsplash.com/photo-1511497584788-87676104235f?q=80&w=1200&auto=format&fit=crop",
    descripcion: "¿Dentro o encima? Domina los 6 casos de ubicación espacial, la fórmula de tener ('Mul on...') y cómo formar los plurales.",
    lessons: [
      {
        id: "L017",
        id_leccion: "L017",
        title: "En la Caja, de la Caja y Hacia la Caja: Locativos Internos",
        subtitulo: "Lección 17",
        descripcion: "Seesütlev (-s), Seestütlev (-st) y Sisseütlev (-sse): moverse dentro de espacios cerrados.",
        orden: 1,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L018",
        id_leccion: "L018",
        title: "Sobre la Mesa, de la Mesa y a la Mesa: Locativos Externos",
        subtitulo: "Lección 18",
        descripcion: "Alalütlev (-l), Alaltütlev (-lt) y Alaleütlev (-le): superficies y la estructura 'Mul on' (Yo tengo).",
        orden: 2,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L019",
        id_leccion: "L019",
        title: "El Duelo Espacial: ¿Dentro o Sobre la Superficie?",
        subtitulo: "Lección 19",
        descripcion: "Comparativa práctica: 'kass on laual' (gato en la mesa) vs 'kass on kastis' (gato en la caja).",
        orden: 3,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L021",
        id_leccion: "L021",
        title: "Multiplicando Palabras: Plurales en Nominativo y Genitivo",
        subtitulo: "Lección 21",
        descripcion: "Formación del plural regular con la terminación -d y raíz genitiva.",
        orden: 4,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L023",
        id_leccion: "L023",
        title: "Ubicaciones Colectivas: Plurales en los Casos Locativos",
        subtitulo: "Lección 23",
        descripcion: "Estar en varios lugares a la vez: -des, -dest, -desse.",
        orden: 5,
        duracion_minutos: 25,
        puntos_xp: 60
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 5: A1: Verbos en Presente
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-05-a1-verbos-presente",
    nombre: "A1: Verbos en Presente (-ma / -da)",
    nivel: "A1",
    orden: 5,
    color: "#C5D3E8",
    bgImage: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=1200&auto=format&fit=crop",
    descripcion: "Pasa a la acción: conjuga tus hábitos en presente y descubre la genial diferencia entre ir a hacer algo (-ma) y querer hacerlo (-da).",
    lessons: [
      {
        id: "L016",
        id_leccion: "L016",
        title: "El Objeto en la Mira: Cuándo Usar Genitivo vs. Partitivo",
        subtitulo: "Lección 16",
        descripcion: "Acción terminada vs incompleta: cómo el caso del objeto define el significado del verbo.",
        orden: 1,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L033",
        id_leccion: "L033",
        title: "Los Motores del Idioma: Cómo Funcionan los Verbos",
        subtitulo: "Lección 33",
        descripcion: "Personas gramaticales y terminaciones estándar de presente: -n, -d, -b, -me, -te, -vad.",
        orden: 2,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L034",
        id_leccion: "L034",
        title: "El Aquí y Ahora: Conjugación en Presente (Olevik)",
        subtitulo: "Lección 34",
        descripcion: "Práctica de oraciones en tiempo presente para hablar de tu rutina y trabajo.",
        orden: 3,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L035",
        id_leccion: "L035",
        title: "La Gran Batalla: El Doble Infinitivo (-MA vs. -DA)",
        subtitulo: "Lección 35",
        descripcion: "La marca distintiva del estonio: cuándo usar -ma (movimiento/propósito) y -da (deseo/capacidad).",
        orden: 4,
        duracion_minutos: 30,
        puntos_xp: 75
      },
      {
        id: "L036",
        id_leccion: "L036",
        title: "Ruta -MA: Verbos con Infinitivo en -ma (Rääkima, Minema)",
        subtitulo: "Lección 36",
        descripcion: "Verbos de movimiento y actividades con ejemplos claros.",
        orden: 5,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L037",
        id_leccion: "L037",
        title: "Ruta -DA: Verbos con Infinitivo en -da (Tegema, Süüa)",
        subtitulo: "Lección 37",
        descripcion: "Verbos modales 'tahan magada' (quiero dormir) y construcciones con adjetivos.",
        orden: 6,
        duracion_minutos: 25,
        puntos_xp: 60
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 6: A2: El Mundo del Pasado
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-06-a2-mundo-pasado",
    nombre: "A2: El Mundo del Pasado",
    nivel: "A2",
    orden: 6,
    color: "#E07A5F",
    bgImage: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200&auto=format&fit=crop",
    descripcion: "Cuenta anécdotas, experiencias y viajes: domina el pasado simple (lihtminevik), el compuesto (-nud) y cómo hablar del futuro sin tiempo futuro.",
    lessons: [
      {
        id: "L038",
        id_leccion: "L038",
        title: "Lo que Pasó, Pasó: Pretérito Simple en Acción (Lihtminevik)",
        subtitulo: "Lección 38",
        descripcion: "Terminación -sin, -sid, -s, -sime, -site, -sid para contar historias pasadas.",
        orden: 1,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L039",
        id_leccion: "L039",
        title: "Experiencias de Vida: Pasado Compuesto con -NUD (Täisminevik)",
        subtitulo: "Lección 39",
        descripcion: "Equivalente al pretérito perfecto: verbo 'olema' + participio -nud (Ma olen olnud).",
        orden: 2,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L040",
        id_leccion: "L040",
        title: "Un Pasado antes del Pasado: El Pluscuamperfecto (Enneminevik)",
        subtitulo: "Lección 40",
        descripcion: "Hablar de eventos anteriores a otro evento pasado (Ma olin teinud).",
        orden: 3,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L041",
        id_leccion: "L041",
        title: "Viajeros del Tiempo: Cómo Expresar el Futuro sin Tiempo Futuro",
        subtitulo: "Lección 41",
        descripcion: "El estonio no tiene tiempo futuro específico: usa presente + objeto o el verbo 'saama'.",
        orden: 4,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L042",
        id_leccion: "L042",
        title: "Gimnasia Vocálica: Verbos con Cambio de Raíz (Sööma / Sõin)",
        subtitulo: "Lección 42",
        descripcion: "Comprende la alternancia vocálica que transforma verbos frecuentes en el pasado.",
        orden: 5,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L043",
        id_leccion: "L043",
        title: "Los Tres Rebeldes: Verbos Irregulares que Debes Conocer",
        subtitulo: "Lección 43",
        descripcion: "Minema (ir), tooma (traer), nägema (ver) y sus formas especiales.",
        orden: 6,
        duracion_minutos: 25,
        puntos_xp: 65
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 7: A2: Describiendo el Mundo
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-07-a2-describiendo-mundo",
    nombre: "A2: Describiendo el Mundo",
    nivel: "A2",
    orden: 7,
    color: "#A3B899",
    bgImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    descripcion: "Pinta con palabras: concuerda adjetivos con sustantivos, usa comparativos, superlativos y domina la gradación consonántica (astmevaheldus).",
    lessons: [
      {
        id: "L025",
        id_leccion: "L025",
        title: "Adjetivos en Armonía: Cómo Acompañan al Nombre",
        subtitulo: "Lección 25",
        descripcion: "Concordancia estricta de caso y número entre adjetivo y sustantivo (ilus maja -> ilusas majas).",
        orden: 1,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L026",
        id_leccion: "L026",
        title: "El Baile de las Consonantes: Gradación Fuerte y Débil (Astmevaheldus)",
        subtitulo: "Lección 26",
        descripcion: "El fenómeno fonético estonio: k/p/t que cambian o desaparecen al declinar.",
        orden: 2,
        duracion_minutos: 30,
        puntos_xp: 75
      },
      {
        id: "L047",
        id_leccion: "L047",
        title: "Poniendo Cualidades: Adjetivos Calificativos",
        subtitulo: "Lección 47",
        descripcion: "Vocabulario de adjetivos de personalidad, aspecto, temperatura y textura.",
        orden: 3,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L048",
        id_leccion: "L048",
        title: "Más Alto, Más Rápido: Comparativos con el Sufijo -M",
        subtitulo: "Lección 48",
        descripcion: "Formación de comparativos sobre la raíz genitiva (suur -> suurem).",
        orden: 4,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L049",
        id_leccion: "L049",
        title: "El Número Uno: El Superlativo Absoluto con Kõige",
        subtitulo: "Lección 49",
        descripcion: "Kõige ilusam (el más bonito), kõige kiirem (el más rápido).",
        orden: 5,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L050",
        id_leccion: "L050",
        title: "Señalando con Precisión: Pronombres Demostrativos (See, Need)",
        subtitulo: "Lección 50",
        descripcion: "Cómo decir 'este', 'ese', 'aquel' y sus plurales en las oraciones.",
        orden: 6,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L051",
        id_leccion: "L051",
        title: "Lo Mío es Mío: Pronombres Posesivos en Cualquier Caso",
        subtitulo: "Lección 51",
        descripcion: "Minu oma, sinu oma y su declinación para expresar propiedad enfática.",
        orden: 7,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L052",
        id_leccion: "L052",
        title: "Preguntas a Fondo: Kes y Mis Declinados en Todos los Casos",
        subtitulo: "Lección 52",
        descripcion: "¿A quién? (Kellele?), ¿De qué? (Millest?), ¿Con quién? (Kellega?).",
        orden: 8,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L053",
        id_leccion: "L053",
        title: "Conectores Inteligentes: Pronombres y Adverbios Relativos",
        subtitulo: "Lección 53",
        descripcion: "Unir ideas con kes (quien), mis (que, cual), kus (donde).",
        orden: 9,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L054",
        id_leccion: "L054",
        title: "Alguien, Algo y Nadie: Pronombres Indefinidos",
        subtitulo: "Lección 54",
        descripcion: "Keegi (alguien), miski (algo), mitte keegi (nadie), mitte miski (nada).",
        orden: 10,
        duracion_minutos: 20,
        puntos_xp: 50
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 8: A2: Los 14 Casos Completos
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-08-a2-casos-completos",
    nombre: "A2: Los 14 Casos al Completo",
    nivel: "A2",
    orden: 8,
    color: "#D9E3D8",
    bgImage: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200&auto=format&fit=crop",
    descripcion: "El tablero de ajedrez completo: casos semánticos de compañía (-ga), ausencia (-ta), destino (-ks), límite (-ni) y estado (-na).",
    lessons: [
      {
        id: "L020",
        id_leccion: "L020",
        title: "Compañía, Transformación y Límites: -ks, -ni, -na, -ta, -ga",
        subtitulo: "Lección 20",
        descripcion: "Los 5 casos funcionales: Translatiiv, Terminatiiv, Essiiv, Abessiiv y Komitatiiv.",
        orden: 1,
        duracion_minutos: 30,
        puntos_xp: 75
      },
      {
        id: "L022",
        id_leccion: "L022",
        title: "El Gran Desafío: El Plural en Caso Partitivo (Mitmuse Osastav)",
        subtitulo: "Lección 22",
        descripcion: "Terminaciones -sid, -eid, -i en plural partitivo y cuándo usar cada una.",
        orden: 2,
        duracion_minutos: 30,
        puntos_xp: 75
      },
      {
        id: "L024",
        id_leccion: "L024",
        title: "El Tablero Completo: Plurales de los Casos Funcionales",
        subtitulo: "Lección 24",
        descripcion: "Con los amigos (sõpradega), sin problemas (probleemideta), hasta las casas (majadeni).",
        orden: 3,
        duracion_minutos: 25,
        puntos_xp: 65
      },
      {
        id: "L055",
        id_leccion: "L055",
        title: "Dónde y Cómo: Adverbios de Modo y Ubicación",
        subtitulo: "Lección 55",
        descripcion: "Hästi (bien), kiiresti (rápido), siin (aquí), seal (allí), kodus (en casa).",
        orden: 4,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L056",
        id_leccion: "L056",
        title: "El Tic-Tac del Reloj: Adverbios de Tiempo y Frecuencia",
        subtitulo: "Lección 56",
        descripcion: "Täna (hoy), homme (mañana), eile (ayer), alati (siempre), vahel (a veces).",
        orden: 5,
        duracion_minutos: 20,
        puntos_xp: 50
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 9: B1: Modos Verbales
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-09-b1-modos-verbales",
    nombre: "B1: Modos Verbales y Pasiva",
    nivel: "B1",
    orden: 9,
    color: "#F6BD60",
    bgImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop",
    descripcion: "Elegancia y matices de un hablante avanzado: da órdenes corteses con el imperativo, formula hipótesis con el condicional (-ks) y usa la voz pasiva.",
    lessons: [
      {
        id: "L059",
        id_leccion: "L059",
        title: "Dando Instrucciones: El Modo Imperativo (Käskiv kõneviis)",
        subtitulo: "Lección 59",
        descripcion: "Cómo pedir favores, dar órdenes y consejos de forma educada en estonio.",
        orden: 1,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L060",
        id_leccion: "L060",
        title: "Soñando con Hipótesis: El Modo Condicional con -KS (Tingiv kõneviis)",
        subtitulo: "Lección 60",
        descripcion: "Equivalente al condicional español: 'Ma teeksin' (yo haría), 'Kui mul oleks aega' (si tuviera tiempo).",
        orden: 2,
        duracion_minutos: 30,
        puntos_xp: 75
      },
      {
        id: "L061",
        id_leccion: "L061",
        title: "Posibilidades en el Aire: El Modo Potencial (-ne)",
        subtitulo: "Lección 61",
        descripcion: "Expresar duda o probabilidad: 'Ta teadnev' (quizás él sabe).",
        orden: 3,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L062",
        id_leccion: "L062",
        title: "Dicen por Ahí: El Curioso Modo Citativo (Kaudne kõneviis)",
        subtitulo: "Lección 62",
        descripcion: "Transmitir información dicha por terceros sin comprometer tu afirmación.",
        orden: 4,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L063",
        id_leccion: "L063",
        title: "El Famoso 'Se Dice': La Voz Pasiva Impersonal (-takse / -dakse)",
        subtitulo: "Lección 63",
        descripcion: "Umbisikuline tegumood: 'Eestis räägitakse eesti keelt' (En Estonia se habla estonio).",
        orden: 5,
        duracion_minutos: 30,
        puntos_xp: 75
      },
      {
        id: "L064",
        id_leccion: "L064",
        title: "Acciones en Progreso: Participio Activo Presente (-v)",
        subtitulo: "Lección 64",
        descripcion: "Formar adjetivos verbales: 'töötav inimene' (persona que trabaja).",
        orden: 6,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L065",
        id_leccion: "L065",
        title: "Cosas Hechas: Participio Pasivo Pasado (-tud / -dud)",
        subtitulo: "Lección 65",
        descripcion: "Palabras indispensables: 'tehtud' (hecho), 'lõpetatud' (terminado).",
        orden: 7,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L066",
        id_leccion: "L066",
        title: "La Naturaleza Habla: Verbos Impersonales (Sajab vihma)",
        subtitulo: "Lección 66",
        descripcion: "Fenómenos meteorológicos y sensaciones físicas que se expresan en 3ª persona.",
        orden: 8,
        duracion_minutos: 15,
        puntos_xp: 40
      },
      {
        id: "L067",
        id_leccion: "L067",
        title: "El Secreto del 'EI': La Negación Invariable (Eitus)",
        subtitulo: "Lección 67",
        descripcion: "Cómo funciona la partícula 'ei' más la raíz pura del verbo en todos los tiempos.",
        orden: 9,
        duracion_minutos: 20,
        puntos_xp: 50
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 10: B1: Estructuras Complejas
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-10-b1-estructuras-complejas",
    nombre: "B1: Estructuras Complejas y Posposiciones",
    nivel: "B1",
    orden: 10,
    color: "#BEE1E6",
    bgImage: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
    descripcion: "Hablante fluido: conecta oraciones complejas con conjunciones coordinantes/subordinadas y domina las posposiciones estonias (peal, all, taga).",
    lessons: [
      {
        id: "L071",
        id_leccion: "L071",
        title: "Los Puentes del Lenguaje: Conjunciones Coordinantes (Ja, Aga, Või)",
        subtitulo: "Lección 71",
        descripcion: "Unir pensamientos de manera natural en conversaciones cotidianas.",
        orden: 1,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L072",
        id_leccion: "L072",
        title: "Pensamiento Complejo: Subordinadas con Sest, Et y Kui",
        subtitulo: "Lección 72",
        descripcion: "Explicar causas, condiciones y objetivos con sintaxis correcta.",
        orden: 2,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L073",
        id_leccion: "L073",
        title: "Retratando Personas y Cosas: Oraciones de Relativo Avanzadas",
        subtitulo: "Lección 73",
        descripcion: "Construcciones con 'inimene, kellega ma eile rääkisin' (la persona con quien hablé ayer).",
        orden: 3,
        duracion_minutos: 25,
        puntos_xp: 65
      },
      {
        id: "L074",
        id_leccion: "L074",
        title: "Pensando al Revés: Posposiciones en Vez de Preposiciones (Tagasõnad)",
        subtitulo: "Lección 74",
        descripcion: "Por qué el estonio pone las palabras después del nombre: maja taga (detrás de la casa), laua all (debajo de la mesa).",
        orden: 4,
        duracion_minutos: 30,
        puntos_xp: 75
      },
      {
        id: "L075",
        id_leccion: "L075",
        title: "Pequeños Gigantes: Prefijos Verbales que lo Cambian Todo",
        subtitulo: "Lección 75",
        descripcion: "Verbos compuestos: minema -> välja minema (salir), sisse minema (entrar), üle minema (cruzar).",
        orden: 5,
        duracion_minutos: 25,
        puntos_xp: 60
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 11: B1: Léxico Avanzado
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-11-b1-lexico-avanzado",
    nombre: "B1: Fábrica de Palabras y Números",
    nivel: "B1",
    orden: 11,
    color: "#262D35",
    bgImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop",
    descripcion: "Deduce el significado de palabras que nunca habías visto uniendo raíces, y domina las fechas, horas y declinaciones numéricas.",
    lessons: [
      {
        id: "L076",
        id_leccion: "L076",
        title: "Crea Tus Propias Palabras: Sufijos de Derivación (-ja, -us, -lik)",
        subtitulo: "Lección 76",
        descripcion: "De verbos a profesiones y adjetivos: õpetama -> õpetaja; ilus -> iludus.",
        orden: 1,
        duracion_minutos: 25,
        puntos_xp: 65
      },
      {
        id: "L077",
        id_leccion: "L077",
        title: "Lego Lingüístico: Palabras Compuestas Bálticas (Liitsõnad)",
        subtitulo: "Lección 77",
        descripcion: "Descifra palabras largas estonias separándolas en sus componentes base.",
        orden: 2,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L078",
        id_leccion: "L078",
        title: "¡Los Números También Declinan! Conteo y Operaciones",
        subtitulo: "Lección 78",
        descripcion: "Números cardinales y ordinales, y cómo cambian después de preposiciones.",
        orden: 3,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L079",
        id_leccion: "L079",
        title: "El Calendario y el Reloj: Diciendo Fechas y Horas Exactas",
        subtitulo: "Lección 79",
        descripcion: "Pedir citas, horarios de trenes y reuniones en estonio.",
        orden: 4,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L080",
        id_leccion: "L080",
        title: "Las Estaciones, Días y el Clima en el Báltico",
        subtitulo: "Lección 80",
        descripcion: "Vocabulario de invierno, noche blanca y expresiones estacionales.",
        orden: 5,
        duracion_minutos: 20,
        puntos_xp: 50
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 12: B1: Preparación HARNO
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-12-b1-preparacion-harno",
    nombre: "B1: Rumbo a la Certificación Oficial HARNO",
    nivel: "B1",
    orden: 12,
    color: "#0072CE",
    bgImage: "https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=1200&auto=format&fit=crop",
    descripcion: "Estrategias definitivas para aprobar el examen oficial estatal Tasemeeksam: resúmenes sintácticos, simulacros cronometrados, cultura y tu proyecto final.",
    lessons: [
      {
        id: "L085",
        id_leccion: "L085",
        title: "Cofre de Resumen A1: Lo Esencial para No Dudar",
        subtitulo: "Lección 85",
        descripcion: "Síntesis compacta de pronunciación, presentes y los 3 casos base.",
        orden: 1,
        duracion_minutos: 30,
        puntos_xp: 75
      },
      {
        id: "L086",
        id_leccion: "L086",
        title: "Cofre de Resumen A2: Consolidando los Casos y el Pasado",
        subtitulo: "Lección 86",
        descripcion: "Repaso estratégico de los 14 casos y tiempos verbales de pretérito.",
        orden: 2,
        duracion_minutos: 30,
        puntos_xp: 75
      },
      {
        id: "L087",
        id_leccion: "L087",
        title: "Cofre de Resumen B1: Fluidez y Precisión Profesional",
        subtitulo: "Lección 87",
        descripcion: "Estructuras complejas, condicionales y conectores formales.",
        orden: 3,
        duracion_minutos: 30,
        puntos_xp: 75
      },
      {
        id: "L091",
        id_leccion: "L091",
        title: "Estonia por Dentro: Cultura, Historia y Mentalidad",
        subtitulo: "Lección 91",
        descripcion: "Tradición del festival de canto (Laulupidu), sauna y mentalidad digital.",
        orden: 4,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L092",
        id_leccion: "L092",
        title: "El Antídoto: Errores Típicos de los Hispanohablantes",
        subtitulo: "Lección 92",
        descripcion: "Cómo evitar la interferencia del español en los casos y el orden de palabras.",
        orden: 5,
        duracion_minutos: 25,
        puntos_xp: 60
      },
      {
        id: "L093",
        id_leccion: "L093",
        title: "Estrategias Nórdicas: Técnicas de Memoria y Aprendizaje",
        subtitulo: "Lección 93",
        descripcion: "Hábitos comprobados para retener declinaciones de forma natural.",
        orden: 6,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L094",
        id_leccion: "L094",
        title: "Desembarco A1: Guía y Estructura del Examen Inicial",
        subtitulo: "Lección 94",
        descripcion: "Qué evalúan los examinadores oficiales de HARNO en el nivel inicial.",
        orden: 7,
        duracion_minutos: 25,
        puntos_xp: 65
      },
      {
        id: "L095",
        id_leccion: "L095",
        title: "Simulacro en Vivo: Examen Teórico-Práctico A1",
        subtitulo: "Lección 95",
        descripcion: "Evaluación cronometrada con ejercicios de selección y redacción corta.",
        orden: 8,
        duracion_minutos: 35,
        puntos_xp: 100
      },
      {
        id: "L096",
        id_leccion: "L096",
        title: "El Gran Salto: Guía y Estructura del Examen A2",
        subtitulo: "Lección 96",
        descripcion: "Requisitos de residencia y comprensión auditiva de nivel A2.",
        orden: 9,
        duracion_minutos: 25,
        puntos_xp: 65
      },
      {
        id: "L097",
        id_leccion: "L097",
        title: "Simulacro en Vivo: Examen Teórico-Práctico A2",
        subtitulo: "Lección 97",
        descripcion: "Evaluación integral de nivel A2 para medir tu preparación real.",
        orden: 10,
        duracion_minutos: 40,
        puntos_xp: 100
      },
      {
        id: "L098",
        id_leccion: "L098",
        title: "Inmersión Real: Recursos y Canales para Hablar con Nativos",
        subtitulo: "Lección 98",
        descripcion: "Plataformas, tandems de idiomas, radios estonias (ERR) y podcasts recomendados.",
        orden: 11,
        duracion_minutos: 20,
        puntos_xp: 50
      },
      {
        id: "L099",
        id_leccion: "L099",
        title: "Tu Carta de Presentación: Mi Proyecto Personal en Estonio",
        subtitulo: "Lección 99",
        descripcion: "Redacta y graba tu propia presentación profesional en estonio.",
        orden: 12,
        duracion_minutos: 35,
        puntos_xp: 90
      },
      {
        id: "L100",
        id_leccion: "L100",
        title: "Palju Õnne! Celebración y Tu Futuro en Estonia",
        subtitulo: "Lección 100",
        descripcion: "¡Felicitaciones! Has completado el currículo oficial. Próximos pasos hacia la ciudadanía.",
        orden: 13,
        duracion_minutos: 30,
        puntos_xp: 150
      }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MÓDULO 13: IT Tech: Estonio para Startups
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "mod-13-prog-it-tech-startups",
    nombre: "IT Tech: Estonio para Startups",
    nivel: "PROG",
    orden: 13,
    color: "#0EA5E9",
    bgImage: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
    descripcion: "Currículo transversal para ingenieros de software, product managers y fundadores: sprints, code review, arquitectura cloud, salarios y trabajo remoto en Tallin.",
    lessons: [
      {
        id: "IT_01",
        id_leccion: "IT_01",
        title: "Daily Stand-up & Sprints en Skype, Wise y Bolt",
        subtitulo: "Módulo IT • Lección 1",
        descripcion: "¿Qué hiciste ayer? ¿Qué harás hoy? Reportar bloqueos técnicos (takistused).",
        orden: 1,
        duracion_minutos: 25,
        puntos_xp: 65
      },
      {
        id: "IT_02",
        id_leccion: "IT_02",
        title: "Code Review y Pull Requests sin Fricción",
        subtitulo: "Módulo IT • Lección 2",
        descripcion: "Pedir y dar feedback en GitHub/GitLab con expresiones cordiales.",
        orden: 2,
        duracion_minutos: 25,
        puntos_xp: 65
      },
      {
        id: "IT_03",
        id_leccion: "IT_03",
        title: "Arquitectura en la Nube y Microservicios en Estonio",
        subtitulo: "Módulo IT • Lección 3",
        descripcion: "Terminología de despliegues, servidores, latencia y escalabilidad.",
        orden: 3,
        duracion_minutos: 25,
        puntos_xp: 65
      },
      {
        id: "IT_04",
        id_leccion: "IT_04",
        title: "Bases de Datos, SQL y Optimización de Rendimiento",
        subtitulo: "Módulo IT • Lección 4",
        descripcion: "Consultas, índices, consistencia y comunicación con DBAs.",
        orden: 4,
        duracion_minutos: 25,
        puntos_xp: 65
      },
      {
        id: "IT_05",
        id_leccion: "IT_05",
        title: "Frontend, UI/UX y Accesibilidad en Tallinn Tech",
        subtitulo: "Módulo IT • Lección 5",
        descripcion: "Hablar de componentes, diseño adaptativo y experiencia de usuario.",
        orden: 5,
        duracion_minutos: 25,
        puntos_xp: 65
      },
      {
        id: "IT_06",
        id_leccion: "IT_06",
        title: "Ciberseguridad y e-Residency: El Modelo e-Estonia",
        subtitulo: "Módulo IT • Lección 6",
        descripcion: "Firma digital (digiallkiri), autenticación y soberanía de datos.",
        orden: 6,
        duracion_minutos: 25,
        puntos_xp: 70
      },
      {
        id: "IT_07",
        id_leccion: "IT_07",
        title: "Entrevistas Técnicas y Negociación de Salario en IT",
        subtitulo: "Módulo IT • Lección 7",
        descripcion: "Preguntas habituales en entrevistas de trabajo en startups de Tallin y Tartu.",
        orden: 7,
        duracion_minutos: 30,
        puntos_xp: 80
      },
      {
        id: "IT_08",
        id_leccion: "IT_08",
        title: "Gestión de Incidentes Críticos y Post-Mortem sin Culpa",
        subtitulo: "Módulo IT • Lección 8",
        descripcion: "Comunicación clara en emergencias de producción y análisis post-incidente.",
        orden: 8,
        duracion_minutos: 30,
        puntos_xp: 80
      }
    ]
  }
];

// Mapeo canónico de las lecciones de repaso enviadas a cuadernos de gramática (Töövihik)
export const REPASO_A_CUADERNO_MAP = [
  { leccion_original: 27, cuaderno_slug: "repaso-casos-1", titulo: "Töövihik: Repaso de Casos I (Nom, Gen, Part)" },
  { leccion_original: 28, cuaderno_slug: "repaso-casos-2", titulo: "Töövihik: Repaso de Casos II (Locativos)" },
  { leccion_original: 29, cuaderno_slug: "repaso-casos-3", titulo: "Töövihik: Repaso de Casos III (Semánticos)" },
  { leccion_original: 30, cuaderno_slug: "practica-declinaciones", titulo: "Töövihik: Práctica Integral con Declinaciones" },
  { leccion_original: 31, cuaderno_slug: "textos-cortos", titulo: "Töövihik: Comprensión con Textos Cortos" },
  { leccion_original: 44, cuaderno_slug: "repaso-conjugaciones", titulo: "Töövihik: Repaso de Conjugaciones Verbales" },
  { leccion_original: 45, cuaderno_slug: "practica-verbos", titulo: "Töövihik: Práctica Integral de Verbos" },
  { leccion_original: 57, cuaderno_slug: "repaso-adjetivos", titulo: "Töövihik: Repaso de Adjetivos y Adverbios" },
  { leccion_original: 68, cuaderno_slug: "repaso-modos", titulo: "Töövihik: Repaso de Modos Verbales" },
  { leccion_original: 69, cuaderno_slug: "practica-pasiva", titulo: "Töövihik: Práctica de Voz Pasiva" },
  { leccion_original: 81, cuaderno_slug: "repaso-conjunciones", titulo: "Töövihik: Repaso de Conjunciones y Oraciones" },
  { leccion_original: 82, cuaderno_slug: "lectura-b1", titulo: "Töövihik: Práctica de Comprensión Lectora B1" },
  { leccion_original: 83, cuaderno_slug: "redaccion-b1", titulo: "Töövihik: Práctica de Expresión Escrita B1" },
  { leccion_original: 84, cuaderno_slug: "escucha-b1", titulo: "Töövihik: Práctica de Escucha y Pronunciación B1" },
  { leccion_original: 88, cuaderno_slug: "practica-general-b1", titulo: "Töövihik: Práctica General Integral B1" },
  { leccion_original: 89, cuaderno_slug: "analisis-texto-corto", titulo: "Töövihik: Análisis de Texto Corto" },
  { leccion_original: 90, cuaderno_slug: "analisis-texto-largo", titulo: "Töövihik: Análisis de Texto Largo" }
];
