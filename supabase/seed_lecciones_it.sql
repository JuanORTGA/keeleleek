-- NOTA CRÍTICA DE IDEMPOTENCIA: Este seed usa ON CONFLICT (id) DO NOTHING.
-- Si una lección ya fue editada o publicada por el administrador, este script NO la sobrescribirá jamás.
-- Los cambios editoriales se gestionan exclusivamente desde el Panel de Administración.

-- ============================================================================
-- KEELELEEK: SEED DE 25 LECCIONES DE ESTONIO PARA IT & STARTUPS
-- Diseñado para profesionales tecnológicos en el ecosistema báltico
-- Todas las lecciones se crean como BORRADORES (publicada = false).
-- Compatibilidad total con AdminLessonEditor y el modelo relacional de Supabase.
-- ============================================================================

-- 1. ASEGURAR EXISTENCIA DEL MÓDULO IT TECH
INSERT INTO public.modulos (id, nombre, descripcion, nivel, orden, icono, color, activo)
VALUES (
  'ee000000-0000-0000-0000-000000000013',
  'IT Tech: Estonio para Startups & Software',
  'Estonio inmersivo y técnico para desarrolladores, DevOps, QA y diseñadores que trabajan en el ecosistema tecnológico de Estonia (Bolt, Wise, Skype, Pipedrive).',
  'B1',
  13,
  'Terminal',
  '#0EA5E9',
  TRUE
)
ON CONFLICT (id) DO NOTHING;

-- 2. INSERCIÓN DE LAS 25 LECCIONES IT COMO BORRADORES
INSERT INTO public.lecciones (
  id,
  modulo_id,
  titulo,
  subtitulo,
  nivel_mcer,
  duracion_min,
  orden,
  publicada,
  objetivos,
  contenido
)
VALUES
  (
    'd1000000-0000-0000-0000-000000000001',
    'ee000000-0000-0000-0000-000000000013',
    '¿Qué hiciste ayer? (Mida sa eile tegid?)',
    'IT_01',
    'B1',
    15,
    1,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Daily Stand-up & Metodologías Ágiles', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"¿Qué hiciste ayer? (Mida sa eile tegid?)\" del módulo de Estonio para IT.\n\nTema: Daily Stand-up & Metodologías Ágiles.\nReportando tickets cerrados y tareas completadas usando pretérito simple en el stand-up diario.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Daily Stand-up & Metodologías Ágiles\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Eile ma lõpetasin autentimise pileti ja parandasin kaks viga.\" (Ayer terminé el ticket de autenticación y corregí dos errores.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Eile ma lõpetasin autentimise pileti ja parandasin kaks viga.","espanol":"Ayer terminé el ticket de autenticación y corregí dos errores."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Liis (Scrum Master)","estonio":"Tere hommikust kõigile! Kas alustame püstijala-koosolekuga?","espanol":"¡Buenos días a todos! ¿Empezamos con el stand-up?","nota":"Püstijala-koosolek = reunión de pie"},{"personaje":"Kaspar (Dev)","estonio":"Jah! Eile ma töötasin andmebaasi migratsiooni kallal ja kood on valmis.","espanol":"¡Sí! Ayer estuve trabajando en la migración de la base de datos y el código está listo.","nota":"Töötasin millegi kallal = trabajar en algo"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000002',
    'ee000000-0000-0000-0000-000000000013',
    '¿Qué harás hoy? (Mida sa täna teed?)',
    'IT_02',
    'B1',
    15,
    2,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Daily Stand-up & Metodologías Ágiles', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"¿Qué harás hoy? (Mida sa täna teed?)\" del módulo de Estonio para IT.\n\nTema: Daily Stand-up & Metodologías Ágiles.\nPlanificación de tareas del sprint en curso utilizando presente con valor futuro.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Daily Stand-up & Metodologías Ágiles\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Täna ma alustan maksete API integreerimist ja kirjutan teste.\" (Hoy comenzaré la integración de la API de pagos y escribiré tests.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Täna ma alustan maksete API integreerimist ja kirjutan teste.","espanol":"Hoy comenzaré la integración de la API de pagos y escribiré tests."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Liis (Scrum Master)","estonio":"Mida sa täna plaanid teha, Marko?","espanol":"¿Qué planeas hacer hoy, Marko?","nota":"Plaanin teha = planeo hacer"},{"personaje":"Marko (Dev)","estonio":"Keskendun mikroteenuste ühendamisele ja teen esimese PR-i.","espanol":"Me enfocaré en conectar los microservicios y haré el primer PR.","nota":"Keskenduma + allatiiv = concentrarse en"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000003',
    'ee000000-0000-0000-0000-000000000013',
    'Bloqueos e Impedimentos (Takistused ja mured)',
    'IT_03',
    'B1',
    15,
    3,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Daily Stand-up & Metodologías Ágiles', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Bloqueos e Impedimentos (Takistused ja mured)\" del módulo de Estonio para IT.\n\nTema: Daily Stand-up & Metodologías Ágiles.\nCómo comunicar bloqueos técnicos, dependencias de otros equipos y solicitar ayuda.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Daily Stand-up & Metodologías Ágiles\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Mul on üks takistus: väline API ei vasta ja token aegub liiga kiiresti.\" (Tengo un bloqueo: la API externa no responde y el token expira demasiado rápido.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Mul on üks takistus: väline API ei vasta ja token aegub liiga kiiresti.","espanol":"Tengo un bloqueo: la API externa no responde y el token expira demasiado rápido."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Kaspar (Dev)","estonio":"Mul on takistus. Mul puuduvad õigused lavastuskeskkonnas (staging).","espanol":"Tengo un bloqueo. Me faltan permisos en el entorno de staging.","nota":"Takistus = impedimento / blocker"},{"personaje":"Liis (Scrum Master)","estonio":"Ma räägin DevOps meeskonnaga ja lahendame selle kohe.","espanol":"Hablaré con el equipo de DevOps y lo solucionamos de inmediato.","nota":"Kohe = de inmediato"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000004',
    'ee000000-0000-0000-0000-000000000013',
    'Pidiendo Code Review y Feedback',
    'IT_04',
    'B1',
    15,
    4,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Daily Stand-up & Metodologías Ágiles', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Pidiendo Code Review y Feedback\" del módulo de Estonio para IT.\n\nTema: Daily Stand-up & Metodologías Ágiles.\nFrases y modismos para solicitar revisión de código en Slack o GitHub.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Daily Stand-up & Metodologías Ágiles\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Palun vaadake minu tõmbamistaotlus üle, see on üsna lühike.\" (Por favor revisen mi Pull Request, es bastante corto.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Palun vaadake minu tõmbamistaotlus üle, see on üsna lühike.","espanol":"Por favor revisen mi Pull Request, es bastante corto."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Kaspar (Dev)","estonio":"Tere tiim, kas keegi saab minu PR-i üle vaadata?","espanol":"Hola equipo, ¿alguien puede revisar mi PR?","nota":"Üle vaatama = revisar / inspeccionar"},{"personaje":"Marko (Dev)","estonio":"Muidugi, vaatan selle pärast lõunat läbi.","espanol":"Por supuesto, lo revisaré después del almuerzo.","nota":"Pärast lõunat = después del almuerzo"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000005',
    'ee000000-0000-0000-0000-000000000013',
    'Sprint Retrospective: Feedback Honesto',
    'IT_05',
    'B1',
    15,
    5,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Daily Stand-up & Metodologías Ágiles', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Sprint Retrospective: Feedback Honesto\" del módulo de Estonio para IT.\n\nTema: Daily Stand-up & Metodologías Ágiles.\nVocabulario para retrospectivas: qué funcionó bien, qué mejorar y planes de acción.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Daily Stand-up & Metodologías Ágiles\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"See sprint läks sujuvalt, aga me vajame selgemaid nõudeid.\" (Este sprint fue fluido, pero necesitamos requerimientos más claros.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"See sprint läks sujuvalt, aga me vajame selgemaid nõudeid.","espanol":"Este sprint fue fluido, pero necesitamos requerimientos más claros."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Liis (Scrum Master)","estonio":"Mis läks selles sprindis hästi ja mida me saame parandada?","espanol":"¿Qué fue bien en este sprint y qué podemos mejorar?","nota":"Parandama = mejorar / corregir"},{"personaje":"Marko (Dev)","estonio":"Automaattestid säästsid palju aega, aga dokumentatsioon on vananenud.","espanol":"Los tests automáticos ahorraron mucho tiempo, pero la documentación está desactualizada.","nota":"Aega säästma = ahorrar tiempo"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000006',
    'ee000000-0000-0000-0000-000000000013',
    'Git en Estonio: Haru, Tõmba, Lükka ja Liida',
    'IT_06',
    'B1',
    15,
    6,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Git, PRs y Arquitectura de Software', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Git en Estonio: Haru, Tõmba, Lükka ja Liida\" del módulo de Estonio para IT.\n\nTema: Git, PRs y Arquitectura de Software.\nTerminología técnica estonia de control de versiones: ramas, push, pull, commit y merge.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Git, PRs y Arquitectura de Software\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Loo uus haru funktsiooni jaoks ja ära lükka otse peaharusse (main).\" (Crea una nueva rama para la feature y no hagas push directo a main.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Loo uus haru funktsiooni jaoks ja ära lükka otse peaharusse (main).","espanol":"Crea una nueva rama para la feature y no hagas push directo a main."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Marko (Dev)","estonio":"Kas sa oled juba oma haru peaharuga liitnud?","espanol":"¿Ya has mezclado (merged) tu rama con la principal?","nota":"Liitma = unir / mergear"},{"personaje":"Kaspar (Dev)","estonio":"Veel mitte, pean enne lahendama ühe liitmiskonflikti.","espanol":"Aún no, primero debo resolver un conflicto de merge.","nota":"Liitmiskonflikt = conflicto de merge"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000007',
    'ee000000-0000-0000-0000-000000000013',
    'Escribiendo la Descripción de un Pull Request',
    'IT_07',
    'B1',
    15,
    7,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Git, PRs y Arquitectura de Software', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Escribiendo la Descripción de un Pull Request\" del módulo de Estonio para IT.\n\nTema: Git, PRs y Arquitectura de Software.\nEstructuras escritas formales para resumir cambios, capturas y pasos de prueba en GitHub.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Git, PRs y Arquitectura de Software\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"See muudatus optimeerib päringuid ja vähendab laadimisaega 40%.\" (Este cambio optimiza las consultas y reduce el tiempo de carga un 40%.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"See muudatus optimeerib päringuid ja vähendab laadimisaega 40%.","espanol":"Este cambio optimiza las consultas y reduce el tiempo de carga un 40%."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Marko (Dev)","estonio":"Hea töö! Kirjuta kindlasti PR-i kirjeldusse testimise sammud.","espanol":"¡Buen trabajo! Asegúrate de escribir en la descripción del PR los pasos de prueba.","nota":"Testimise sammud = pasos de prueba"},{"personaje":"Kaspar (Dev)","estonio":"Lisasin juba ekraanitõmmised ja kirjelduse.","espanol":"Ya agregué capturas de pantalla y la descripción.","nota":"Ekraanitõmmis = captura de pantalla"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000008',
    'ee000000-0000-0000-0000-000000000013',
    'Code Review Constructivo: Comentarios y Nitpicks',
    'IT_08',
    'B1',
    15,
    8,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Git, PRs y Arquitectura de Software', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Code Review Constructivo: Comentarios y Nitpicks\" del módulo de Estonio para IT.\n\nTema: Git, PRs y Arquitectura de Software.\nCómo dar y recibir sugerencias técnicas con el tono cortés y directo nórdico.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Git, PRs y Arquitectura de Software\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Võib-olla oleks parem ekstraktida see funktsioon eraldi moodulisse?\" (¿Quizás sería mejor extraer esta función a un módulo separado?)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Võib-olla oleks parem ekstraktida see funktsioon eraldi moodulisse?","espanol":"¿Quizás sería mejor extraer esta función a un módulo separado?"},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Marko (Dev)","estonio":"Jätsin koodi ülevaatesse paar väikest märkust (nitpick).","espanol":"Dejé un par de observaciones menores en la revisión de código.","nota":"Märkus = comentario / observación"},{"personaje":"Kaspar (Dev)","estonio":"Aitäh tagasiside eest! Parandan need kohe ära.","espanol":"¡Gracias por el feedback! Las corrijo de inmediato.","nota":"Tagasiside = feedback"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000009',
    'ee000000-0000-0000-0000-000000000013',
    'Arquitectura Limpia y Principios SOLID',
    'IT_09',
    'B1',
    15,
    9,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Git, PRs y Arquitectura de Software', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Arquitectura Limpia y Principios SOLID\" del módulo de Estonio para IT.\n\nTema: Git, PRs y Arquitectura de Software.\nExplicación y debate de decisiones arquitectónicas en backend y microservicios.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Git, PRs y Arquitectura de Software\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Me peaksime eraldama äriloogika ja andmebaasi kihid.\" (Deberíamos separar las capas de lógica de negocio y de base de datos.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Me peaksime eraldama äriloogika ja andmebaasi kihid.","espanol":"Deberíamos separar las capas de lógica de negocio y de base de datos."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Marko (Dev)","estonio":"Kuidas me tagame, et see moodul on skaleeritav?","espanol":"¿Cómo aseguramos que este módulo sea escalable?","nota":"Skaleeritav = escalable"},{"personaje":"Kaspar (Dev)","estonio":"Kasutame sõltuvuste süstimist (dependency injection) ja liideseid.","espanol":"Usaremos inyección de dependencias e interfaces.","nota":"Sõltuvuste süstimine = inyección de dependencias"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000010',
    'ee000000-0000-0000-0000-000000000013',
    'Resolviendo Conflictos de Merge y Rebase',
    'IT_10',
    'B1',
    15,
    10,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Git, PRs y Arquitectura de Software', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Resolviendo Conflictos de Merge y Rebase\" del módulo de Estonio para IT.\n\nTema: Git, PRs y Arquitectura de Software.\nVocabulario para coordinar resolución de conflictos con compañeros de equipo.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Git, PRs y Arquitectura de Software\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Tee rebase peaharu vastu ja kontrolli, et testid ikka läbiksid.\" (Haz rebase contra main y comprueba que los tests sigan pasando.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Tee rebase peaharu vastu ja kontrolli, et testid ikka läbiksid.","espanol":"Haz rebase contra main y comprueba que los tests sigan pasando."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Kaspar (Dev)","estonio":"Minu haru on peaharust maha jäänud.","espanol":"Mi rama se ha quedado atrás respecto a main.","nota":"Maha jääma = quedarse atrás"},{"personaje":"Marko (Dev)","estonio":"Tõmba viimased muudatused ja lahendame konfliktid koos.","espanol":"Baja los últimos cambios y resolvemos los conflictos juntos.","nota":"Lahendame koos = resolvemos juntos"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000011',
    'ee000000-0000-0000-0000-000000000013',
    'Presentación Profesional: Pitch de 2 Minutos',
    'IT_11',
    'B1',
    15,
    11,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Entrevistas Técnicas en Tallinn y Carrera IT', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Presentación Profesional: Pitch de 2 Minutos\" del módulo de Estonio para IT.\n\nTema: Entrevistas Técnicas en Tallinn y Carrera IT.\nCómo resumir tu experiencia, años de trabajo y proyectos clave ante recruiters estonios.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Entrevistas Técnicas en Tallinn y Carrera IT\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Olen töötanud viis aastat täispinu tarkvaraarendajana.\" (He trabajado cinco años como desarrollador de software full-stack.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Olen töötanud viis aastat täispinu tarkvaraarendajana.","espanol":"He trabajado cinco años como desarrollador de software full-stack."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Kadi (Recruiter)","estonio":"Räägi palun paari sõnaga endast ja oma kogemusest.","espanol":"Cuéntame por favor en un par de palabras sobre ti y tu experiencia.","nota":"Kogemus = experiencia"},{"personaje":"Kandidaat","estonio":"Olen spetsialiseerunud Reacti ja Node.js tehnoloogiatele ning pilvelahendustele.","espanol":"Me he especializado en tecnologías React y Node.js así como en soluciones cloud.","nota":"Spetsialiseerunud = especializado"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000012',
    'ee000000-0000-0000-0000-000000000013',
    'Defendiendo tu Stack Tecnológico',
    'IT_12',
    'B1',
    15,
    12,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Entrevistas Técnicas en Tallinn y Carrera IT', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Defendiendo tu Stack Tecnológico\" del módulo de Estonio para IT.\n\nTema: Entrevistas Técnicas en Tallinn y Carrera IT.\nArgumentar por qué elegiste una tecnología sobre otra en proyectos anteriores.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Entrevistas Técnicas en Tallinn y Carrera IT\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Valisime PostgreSQL-i selle usaldusväärsuse ja JSONB toe tõttu.\" (Elegimos PostgreSQL debido a su fiabilidad y soporte para JSONB.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Valisime PostgreSQL-i selle usaldusväärsuse ja JSONB toe tõttu.","espanol":"Elegimos PostgreSQL debido a su fiabilidad y soporte para JSONB."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Intervjueerija","estonio":"Miks te otsustasite minna üle mikroteenustele?","espanol":"¿Por qué decidieron migrar a microservicios?","nota":"Üle minema = migrar / cambiarse a"},{"personaje":"Kandidaat","estonio":"Et parandada süsteemi hooldatavust ja võimaldada sõltumatuid tarneid.","espanol":"Para mejorar la mantenibilidad del sistema y permitir entregas independientes.","nota":"Hooldatavus = mantenibilidad"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000013',
    'ee000000-0000-0000-0000-000000000013',
    'Explicando Algoritmos en Pizarra (Whiteboard)',
    'IT_13',
    'B1',
    15,
    13,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Entrevistas Técnicas en Tallinn y Carrera IT', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Explicando Algoritmos en Pizarra (Whiteboard)\" del módulo de Estonio para IT.\n\nTema: Entrevistas Técnicas en Tallinn y Carrera IT.\nVocabulario para pensar en voz alta durante una prueba técnica de código en vivo.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Entrevistas Técnicas en Tallinn y Carrera IT\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Selle lahenduse ajaline keerukus on O(n) ja mälukasutus O(1).\" (La complejidad temporal de esta solución es O(n) y el uso de memoria O(1).)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Selle lahenduse ajaline keerukus on O(n) ja mälukasutus O(1).","espanol":"La complejidad temporal de esta solución es O(n) y el uso de memoria O(1)."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Intervjueerija","estonio":"Kuidas me saaksime seda tsüklit optimeerida?","espanol":"¿Cómo podríamos optimizar este bucle?","nota":"Tsükkel = bucle / loop"},{"personaje":"Kandidaat","estonio":"Võime kasutada paisktabelit (hash map), et vältida pesastatud tsükleid.","espanol":"Podemos usar una hash map para evitar bucles anidados.","nota":"Paisktabel = hash map"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000014',
    'ee000000-0000-0000-0000-000000000013',
    'Negociación Salarial y Beneficios en Estonia',
    'IT_14',
    'B1',
    15,
    14,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Entrevistas Técnicas en Tallinn y Carrera IT', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Negociación Salarial y Beneficios en Estonia\" del módulo de Estonio para IT.\n\nTema: Entrevistas Técnicas en Tallinn y Carrera IT.\nTérminos de contrato laboral estonio: salario bruto vs neto, opciones y trabajo remoto.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Entrevistas Técnicas en Tallinn y Carrera IT\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Minu palgaootus on 4500 eurot brutos kuus.\" (Mi expectativa salarial es de 4500 euros brutos al mes.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Minu palgaootus on 4500 eurot brutos kuus.","espanol":"Mi expectativa salarial es de 4500 euros brutos al mes."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Kadi (Recruiter)","estonio":"Milline on sinu palgaootus ja kas eelistad kaugtööd või kontorit?","espanol":"¿Cuál es tu expectativa salarial y prefieres trabajo remoto u oficina?","nota":"Kaugtöö = trabajo remoto"},{"personaje":"Kandidaat","estonio":"Eelistan hübriidmudelit ja minu ootus on vastavuses kohaliku turuga.","espanol":"Prefiero un modelo híbrido y mi expectativa está alineada con el mercado local.","nota":"Kohalik turg = mercado local"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000015',
    'ee000000-0000-0000-0000-000000000013',
    'Cultura Laboral Nórdica: Igualdad y Autonomía',
    'IT_15',
    'B1',
    15,
    15,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para Entrevistas Técnicas en Tallinn y Carrera IT', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Cultura Laboral Nórdica: Igualdad y Autonomía\" del módulo de Estonio para IT.\n\nTema: Entrevistas Técnicas en Tallinn y Carrera IT.\nComunicación en equipos con jerarquías horizontales, saunas de empresa y equilibrio vida-trabajo.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: Entrevistas Técnicas en Tallinn y Carrera IT\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Meie tiimis väärtustatakse avatust, autonoomiat ja usaldust.\" (En nuestro equipo se valora la apertura, la autonomía y la confianza.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Meie tiimis väärtustatakse avatust, autonoomiat ja usaldust.","espanol":"En nuestro equipo se valora la apertura, la autonomía y la confianza."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Liis (Scrum Master)","estonio":"Eestis on juhtimiskultuur horisontaalne, igaühe arvamus loeb.","espanol":"En Estonia la cultura directiva es horizontal, la opinión de cada uno cuenta.","nota":"Horisontaalne = horizontal"},{"personaje":"Kaspar (Dev)","estonio":"See teeb otsuste tegemise kiiremaks ja julgustab algatusvõimet.","espanol":"Eso hace que tomar decisiones sea más rápido y fomenta la proactividad.","nota":"Algatusvõime = iniciativa"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000016',
    'ee000000-0000-0000-0000-000000000013',
    '¡El Pipeline se Rompió! Diagnóstico de CI/CD',
    'IT_16',
    'B1',
    15,
    16,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para DevOps, CI/CD y la Nube', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"¡El Pipeline se Rompió! Diagnóstico de CI/CD\" del módulo de Estonio para IT.\n\nTema: DevOps, CI/CD y la Nube.\nCómo leer logs de fallos en GitHub Actions, GitLab CI y coordinar el arreglo.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: DevOps, CI/CD y la Nube\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Päästik ebaõnnestus, sest üks integratsioonitest kukkus läbi.\" (El pipeline falló porque un test de integración no pasó.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Päästik ebaõnnestus, sest üks integratsioonitest kukkus läbi.","espanol":"El pipeline falló porque un test de integración no pasó."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Kaspar (Dev)","estonio":"CI pipeline on punane! Mis juhtus?","espanol":"¡El pipeline de CI está rojo! ¿Qué pasó?","nota":"Punane = rojo (fallido)"},{"personaje":"Marko (Dev)","estonio":"Vaata logisid, sõltuvuse allalaadimine aegus võrguvea tõttu.","espanol":"Mira los logs, la descarga de dependencias expiró por un fallo de red.","nota":"Logi = log"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000017',
    'ee000000-0000-0000-0000-000000000013',
    'Despliegues Seguros a Producción (Tootmiskeskkond)',
    'IT_17',
    'B1',
    15,
    17,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para DevOps, CI/CD y la Nube', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Despliegues Seguros a Producción (Tootmiskeskkond)\" del módulo de Estonio para IT.\n\nTema: DevOps, CI/CD y la Nube.\nBuenas prácticas para deploys: Canary releases, rollback automático y viernes sin deploys.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: DevOps, CI/CD y la Nube\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Reedel me ei tee toodangusse uusi väljalaskeid ilma hea põhjuseta.\" (Los viernes no hacemos nuevos lanzamientos a producción sin una buena razón.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Reedel me ei tee toodangusse uusi väljalaskeid ilma hea põhjuseta.","espanol":"Los viernes no hacemos nuevos lanzamientos a producción sin una buena razón."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Liis (Scrum Master)","estonio":"Kas see väljalase on toodanguks valmis?","espanol":"¿Este release está listo para producción?","nota":"Toodang / tootmiskeskkond = producción"},{"personaje":"Marko (Dev)","estonio":"Jah, QA on selle heaks kiitnud ja tagasipööramise (rollback) plaan on paigas.","espanol":"Sí, QA lo ha aprobado y el plan de rollback está listo.","nota":"Tagasipööramine = rollback"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000018',
    'ee000000-0000-0000-0000-000000000013',
    'Monitoreo en Grafana y Métricas de Rendimiento',
    'IT_18',
    'B1',
    15,
    18,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para DevOps, CI/CD y la Nube', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Monitoreo en Grafana y Métricas de Rendimiento\" del módulo de Estonio para IT.\n\nTema: DevOps, CI/CD y la Nube.\nVocabulario para interpretar dashboards de Grafana, alertas de CPU y latencia P99.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: DevOps, CI/CD y la Nube\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Päringute latentsus kasvas pärast viimast uuendust kahekordseks.\" (La latencia de las consultas se duplicó tras la última actualización.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Päringute latentsus kasvas pärast viimast uuendust kahekordseks.","espanol":"La latencia de las consultas se duplicó tras la última actualización."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"DevOps Insenör","estonio":"Grafana näitab mäluleket ühes serveris.","espanol":"Grafana muestra una fuga de memoria en un servidor.","nota":"Mäluleke = fuga de memoria"},{"personaje":"Kaspar (Dev)","estonio":"Taaskäivitame teenuse ja uurime tuumfaili (core dump).","espanol":"Reiniciemos el servicio e investiguemos el volcado.","nota":"Taaskäivitama = reiniciar"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000019',
    'ee000000-0000-0000-0000-000000000013',
    'Kubernetes y Contenedores: Pods, Servidori ja Klastrid',
    'IT_19',
    'B1',
    15,
    19,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para DevOps, CI/CD y la Nube', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Kubernetes y Contenedores: Pods, Servidori ja Klastrid\" del módulo de Estonio para IT.\n\nTema: DevOps, CI/CD y la Nube.\nTérminos de orquestación de contenedores y microservicios en infraestructura estoniana.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: DevOps, CI/CD y la Nube\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Kubernetes skaalib automaatselt podide arvu vastavalt koormusele.\" (Kubernetes escala automáticamente el número de pods según la carga.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Kubernetes skaalib automaatselt podide arvu vastavalt koormusele.","espanol":"Kubernetes escala automáticamente el número de pods según la carga."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"DevOps Insenör","estonio":"Klaster vajab turvapaiga (security patch) rakendamist.","espanol":"El clúster necesita que se le aplique un parche de seguridad.","nota":"Klaster = clúster"},{"personaje":"Marko (Dev)","estonio":"Teeme seda hooldusakna ajal öösel.","espanol":"Hagámoslo durante la ventana de mantenimiento por la noche.","nota":"Hooldusaken = ventana de mantenimiento"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000020',
    'ee000000-0000-0000-0000-000000000013',
    'Gestión de Incidentes Críticos y Post-Mortem',
    'IT_20',
    'B1',
    15,
    20,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para DevOps, CI/CD y la Nube', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Gestión de Incidentes Críticos y Post-Mortem\" del módulo de Estonio para IT.\n\nTema: DevOps, CI/CD y la Nube.\nCómo documentar incidentes sin culpables (blameless post-mortem) y prevenir recurrencias.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: DevOps, CI/CD y la Nube\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Intsidendi peapõhjus oli valesti konfigureeritud tulemüür.\" (La causa raíz del incidente fue un firewall mal configurado.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Intsidendi peapõhjus oli valesti konfigureeritud tulemüür.","espanol":"La causa raíz del incidente fue un firewall mal configurado."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Liis (Scrum Master)","estonio":"Kirjutame intsidendi analüüsi (post-mortem) ilma kedagi süüdistamata.","espanol":"Escribamos el análisis de incidente sin culpar a nadie.","nota":"Süüdistamata = sin culpar"},{"personaje":"Kaspar (Dev)","estonio":"Lisasime kaks uut hoiatust, et see ei korduks.","espanol":"Añadimos dos nuevas alertas para que esto no vuelva a ocurrir.","nota":"Hoiatus = alerta"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000021',
    'ee000000-0000-0000-0000-000000000013',
    'Reportando un Bug en Jira: Pasos Reproducibles',
    'IT_21',
    'B1',
    15,
    21,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para QA, Pruebas Automatizadas y Reporte de Bugs', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Reportando un Bug en Jira: Pasos Reproducibles\" del módulo de Estonio para IT.\n\nTema: QA, Pruebas Automatizadas y Reporte de Bugs.\nRedacción precisa de tickets de incidencias: comportamiento esperado vs observado.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: QA, Pruebas Automatizadas y Reporte de Bugs\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Oodatud tulemus oli edukas sisselogimine, aga süsteem viskas vea 500.\" (El resultado esperado era un inicio de sesión exitoso, pero el sistema arrojó error 500.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Oodatud tulemus oli edukas sisselogimine, aga süsteem viskas vea 500.","espanol":"El resultado esperado era un inicio de sesión exitoso, pero el sistema arrojó error 500."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Elena (QA)","estonio":"Leidsin uue vea maksevoos. Kirjutan pileti Jira-sse.","espanol":"Encontré un nuevo bug en el flujo de pagos. Escribiré el ticket en Jira.","nota":"Viga = bug / error"},{"personaje":"Kaspar (Dev)","estonio":"Lisa palun sammud vea taastekitamiseks ja logifail.","espanol":"Agrega por favor los pasos para reproducir el bug y el log.","nota":"Taastekitama = reproducir"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000022',
    'ee000000-0000-0000-0000-000000000013',
    'Pruebas Unitarias y de Integración con Vitest / Jest',
    'IT_22',
    'B1',
    15,
    22,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para QA, Pruebas Automatizadas y Reporte de Bugs', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Pruebas Unitarias y de Integración con Vitest / Jest\" del módulo de Estonio para IT.\n\nTema: QA, Pruebas Automatizadas y Reporte de Bugs.\nEstructuras de tests (describe, it, expect, mock) explicadas en estonio técnico.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: QA, Pruebas Automatizadas y Reporte de Bugs\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"See ühiktest kontrollib, kas sisendparameetrid on korrektsed.\" (Este test unitario comprueba si los parámetros de entrada son correctos.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"See ühiktest kontrollib, kas sisendparameetrid on korrektsed.","espanol":"Este test unitario comprueba si los parámetros de entrada son correctos."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Elena (QA)","estonio":"Kas sa oled selle servajuhtumi (edge case) jaoks testi kirjutanud?","espanol":"¿Has escrito un test para este caso borde?","nota":"Servajuhtum = caso borde"},{"personaje":"Kaspar (Dev)","estonio":"Jah, mockisin välise teenuse ja test on roheline.","espanol":"Sí, mockeé el servicio externo y el test está verde.","nota":"Mockima = mockear"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000023',
    'ee000000-0000-0000-0000-000000000013',
    'Casos Borde, Excepciones y Validación de Datos',
    'IT_23',
    'B1',
    15,
    23,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para QA, Pruebas Automatizadas y Reporte de Bugs', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Casos Borde, Excepciones y Validación de Datos\" del módulo de Estonio para IT.\n\nTema: QA, Pruebas Automatizadas y Reporte de Bugs.\nManejo de nulos, desbordamientos de datos y caracteres especiales (incluyendo õ, ä, ö, ü).","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: QA, Pruebas Automatizadas y Reporte de Bugs\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Andmebaas peab toetama täpitähti ilma kodeeringu vigadeta.\" (La base de datos debe soportar letras con diéresis sin errores de codificación.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Andmebaas peab toetama täpitähti ilma kodeeringu vigadeta.","espanol":"La base de datos debe soportar letras con diéresis sin errores de codificación."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Elena (QA)","estonio":"Kas kasutaja saab sisestada tühja stringi?","espanol":"¿Puede el usuario ingresar un string vacío?","nota":"Tühi string = string vacío"},{"personaje":"Marko (Dev)","estonio":"Ei, validaator viskab korrektse veateate.","espanol":"No, el validador arroja un mensaje de error correcto.","nota":"Veateade = mensaje de error"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000024',
    'ee000000-0000-0000-0000-000000000013',
    'QA Sign-off: Aprobando o Bloqueando un Release',
    'IT_24',
    'B1',
    15,
    24,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para QA, Pruebas Automatizadas y Reporte de Bugs', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"QA Sign-off: Aprobando o Bloqueando un Release\" del módulo de Estonio para IT.\n\nTema: QA, Pruebas Automatizadas y Reporte de Bugs.\nProtocolo formal para autorizar que una versión pase a los usuarios finales.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: QA, Pruebas Automatizadas y Reporte de Bugs\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Kõik regressioonitestid on läbitud, annan väljalaskele rohelise tule.\" (Todos los tests de regresión pasaron, doy luz verde al release.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Kõik regressioonitestid on läbitud, annan väljalaskele rohelise tule.","espanol":"Todos los tests de regresión pasaron, doy luz verde al release."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Liis (Scrum Master)","estonio":"Kas meil on QA heakskiit homseks väljalaskeks?","espanol":"¿Tenemos la aprobación de QA para el lanzamiento de mañana?","nota":"Heakskiit = aprobación / sign-off"},{"personaje":"Elena (QA)","estonio":"Jah, kriitilisi vigu ei leitud, kood on stabiilne.","espanol":"Sí, no se encontraron bugs críticos, el código es estable.","nota":"Stabiilne = estable"}],"imagenes":[],"ejercicios":[]}'::jsonb
  ),
  (
    'd1000000-0000-0000-0000-000000000025',
    'ee000000-0000-0000-0000-000000000013',
    'Métricas de Calidad de Código y Cobertura (Coverage)',
    'IT_25',
    'B1',
    15,
    25,
    FALSE,
    ARRAY['Dominar el vocabulario estonio para QA, Pruebas Automatizadas y Reporte de Bugs', 'Comunicar avances, bloqueos y soluciones en contextos de desarrollo ágil', 'Aplicar expresiones profesionales usadas en startups como Bolt, Wise y Skype']::TEXT[],
    '{"teoria":{"introduccion":"Bienvenido a la lección \"Métricas de Calidad de Código y Cobertura (Coverage)\" del módulo de Estonio para IT.\n\nTema: QA, Pruebas Automatizadas y Reporte de Bugs.\nDebates sobre calidad en SonarQube, deuda técnica (tehniline võlg) y refactorización.","reglas":"Puntos clave de lenguaje técnico y fórmulas recomendadas:\n- Contexto: QA, Pruebas Automatizadas y Reporte de Bugs\n- Modelo de comunicación: Claro, directo y colaborativo (estilo nórdico)\n- Frase central: \"Testide kaetus on nüüd 85% ja tehniline võlg on vähenenud.\" (La cobertura de tests es ahora del 85% y la deuda técnica se ha reducido.)","cultura":"En las empresas de tecnología en Tallinn y Tartu, las reuniones suelen ser muy puntuales y orientadas a resultados concretos. Usar términos precisos en estonio genera una enorme empatía con los equipos locales."},"ejemplos":[{"estonio":"Testide kaetus on nüüd 85% ja tehniline võlg on vähenenud.","espanol":"La cobertura de tests es ahora del 85% y la deuda técnica se ha reducido."},{"estonio":"Kas me saame selle püsivalt lahendada?","espanol":"¿Podemos resolver esto de manera definitiva?"}],"dialogo":[{"personaje":"Marko (Dev)","estonio":"Peaksime planeerima ühe sprindi tehnilise võla vähendamiseks.","espanol":"Deberíamos planificar un sprint para reducir deuda técnica.","nota":"Tehniline võlg = deuda técnica"},{"personaje":"Liis (Scrum Master)","estonio":"Nõus! Panen selle tooteomanikuga arutamiseks järgmisesse koosolekusse.","espanol":"¡De acuerdo! Lo pondré en la siguiente reunión para discutirlo con el Product Owner.","nota":"Nõus = de acuerdo"}],"imagenes":[],"ejercicios":[]}'::jsonb
  )
ON CONFLICT (id) DO NOTHING;
