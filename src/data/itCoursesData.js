// Catálogo canónico de Cursos y Módulos de "Estonio para IT & Software"
// Inspirado en la arquitectura visual editorial de "Courses / Expert-Led Courses"
// Con espacio para imágenes de cabecera, niveles, lecciones completas, diálogos de equipo y herramientas

export const IT_COURSES_CATALOGO = [
  {
    id: 'it-daily-scrum',
    slug: 'daily-scrum-sprints',
    titulo: 'Daily Stand-up & Gestión de Sprints',
    titulo_estonio: 'Igapäevane püstijala-koosolek ja sprint',
    subtitulo: 'Skype, Wise, Bolt, Pipedrive agile workflows',
    descripcion: 'Domina las 3 preguntas clave del stand-up en estonio, reporta bloqueos técnicos (takistused), solicita code review y comunica avances sin vacilaciones.',
    categoria: 'Metodologías Ágiles',
    nivel: 'Intermedio',
    nivelBadge: 'Intermediate',
    rating: 4.8,
    reviewsCount: '342 reviews',
    duracion: '4 lecciones • 18 frases clave',
    bg: '#1E293B',
    accentColor: '#0EA5E9',
    personajes: [
      { id: 'kaspar', nombre: 'Kaspar', rol: 'Noorem-arendaja (Junior Dev)', avatar: '👨🏻‍💻' },
      { id: 'liis', nombre: 'Liis', rol: 'Scrum Master / Tiimijuht', avatar: '👩🏼‍💼' },
      { id: 'marko', nombre: 'Marko', rol: 'Vanem-arendaja (Senior Dev)', avatar: '🧑🏽‍💻' }
    ],
    lecciones: [
      {
        id: 'scrum-l1',
        titulo: '1. ¿Qué hiciste ayer? (Mida sa eile tegid?)',
        descripcion: 'Estructuras de pretérito simple para reportar tickets cerrados y tareas completadas.',
        puntosClave: ['Eile ma lõpetasin...', 'Töötasin pileti kallal...', 'Kood sai valmis...']
      },
      {
        id: 'scrum-l2',
        titulo: '2. ¿Qué harás hoy? (Mida sa täna teed?)',
        descripcion: 'Uso del presente con valor de futuro para planificar el sprint en curso.',
        puntosClave: ['Täna ma alustan...', 'Keskendun andmebaasi optimeerimisele', 'Loen dokumentatsiooni']
      },
      {
        id: 'scrum-l3',
        titulo: '3. Bloqueos e Impedimentos (Takistused ja mured)',
        descripcion: 'Cómo pedir ayuda asertiva en estonio sin frenar el flujo del equipo.',
        puntosClave: ['Mul on üks takistus: ...', 'Ootan ligipääsu serverile', 'Kas keegi saab aidata?']
      },
      {
        id: 'scrum-l4',
        titulo: '4. Code Review y Pull Requests (Koodiülevaatus)',
        descripcion: 'Vocabulario y expresiones cordiales en GitHub / GitLab / Bitbucket.',
        puntosClave: ['Tegin pull requesti', 'Kas keegi saab heaks kiita (approve)?', 'Parandasin märkused']
      }
    ],
    dialogo: [
      {
        id: 1,
        etapa: 'Apertura del Stand-up',
        personajeId: 'liis',
        estonio: 'Tere hommikust tiim! Alustame oma igapäevase püstijala-koosolekuga. Kaspar, kuidas sul läheb?',
        espanol: '¡Buenos días equipo! Comencemos con nuestra reunión diaria de stand-up. Kaspar, ¿cómo te va?',
        audioPista: 'Saludo común en startups: Tere hommikust tiim!'
      },
      {
        id: 2,
        etapa: 'Reporte de ayer',
        personajeId: 'kaspar',
        estonio: 'Tere! Eile ma lõpetasin kasutaja autentimise funktsionaalsuse ja lisasin ühiktestid.',
        espanol: '¡Hola! Ayer terminé la funcionalidad de autenticación de usuario y agregué tests unitarios.',
        audioPista: 'Ayer terminé: Eile ma lõpetasin'
      },
      {
        id: 3,
        etapa: 'Plan de hoy',
        personajeId: 'kaspar',
        estonio: 'Täna ma töötan andmebaasi päringute optimeerimisega ja loon uue API otspunkti.',
        espanol: 'Hoy trabajaré en la optimización de consultas de base de datos y crearé un nuevo endpoint de API.',
        audioPista: 'Hoy trabajaré con: Täna ma töötan ...-ga'
      },
      {
        id: 4,
        etapa: 'Mención de bloqueo',
        personajeId: 'kaspar',
        estonio: 'Mul on üks takistus: ma ootan endiselt kolleegilt tootmiskeskkonna API võtmeid.',
        espanol: 'Tengo un impedimento: todavía estoy esperando las claves de API del entorno de producción de un colega.',
        audioPista: 'Tengo un impedimento: Mul on üks takistus'
      },
      {
        id: 5,
        etapa: 'Respuesta del Senior',
        personajeId: 'marko',
        estonio: 'Pole probleemi, Kaspar! Saadan sulle vajalikud võtmed kohe pärast koosolekut Slackis.',
        espanol: '¡Sin problema, Kaspar! Te envío las claves necesarias por Slack justo después de la reunión.',
        audioPista: 'Sin problema: Pole probleemi'
      },
      {
        id: 6,
        etapa: 'Solicitud de Review',
        personajeId: 'kaspar',
        estonio: 'Suur aitäh, Marko! Ja kas sa saaksid pärast vaadata ka minu pull requesti GitHubis?',
        espanol: '¡Muchas gracias, Marko! ¿Y podrías después revisar también mi pull request en GitHub?',
        audioPista: '¿Podrías revisar?: Kas sa saaksid vaadata?'
      },
      {
        id: 7,
        etapa: 'Cierre',
        personajeId: 'liis',
        estonio: 'Suurepärane koostöö! Jätkame sprindiga ja teeme hea päeva.',
        espanol: '¡Excelente colaboración! Continuemos con el sprint y que tengan un buen día.',
        audioPista: 'Excelente colaboración: Suurepärane koostöö!'
      }
    ],
    vocabulario: [
      { estonio: 'lähtekood', espanol: 'código fuente', cat: 'Desarrollo' },
      { estonio: 'koodiülevaatus', espanol: 'revisión de código (code review)', cat: 'Desarrollo' },
      { estonio: 'ühiktest', espanol: 'prueba unitaria (unit test)', cat: 'Testing' },
      { estonio: 'otspunkt (endpoint)', espanol: 'punto final de API', cat: 'Arquitectura' },
      { estonio: 'takistus (blocker)', espanol: 'impedimento / bloqueo', cat: 'Gestión' },
      { estonio: 'pilet (ticket)', espanol: 'tarea en Jira / Linear / GitHub', cat: 'Gestión' },
      { estonio: 'sprint', espanol: 'ciclo de sprint de 2 semanas', cat: 'Gestión' },
      { estonio: 'haru (branch)', espanol: 'rama de Git', cat: 'Git' },
      { estonio: 'liitmine (merge)', espanol: 'fusión de ramas', cat: 'Git' },
      { estonio: 'heaks kiitma (approve)', espanol: 'aprobar pull request', cat: 'Git' }
    ]
  },
  {
    id: 'it-architecture-code',
    slug: 'software-architecture-code',
    titulo: 'Arquitectura de Software y Código Limpio',
    titulo_estonio: 'Tarkvaraarhitektuur ja puhas kood',
    subtitulo: 'Microservicios, APIs REST, Docker y Clean Code',
    descripcion: 'Aprende a debatir decisiones de diseño técnico, refactorización, escalabilidad y patrones de software con ingenieros estonios.',
    categoria: 'Desarrollo Backend',
    nivel: 'Avanzado',
    nivelBadge: 'Advanced',
    rating: 4.9,
    reviewsCount: '512 reviews',
    duracion: '4 lecciones • 16 términos técnicos',
    bg: '#0F172A',
    accentColor: '#10B981',
    personajes: [
      { id: 'kaspar', nombre: 'Kaspar', rol: 'Tarkvara-arhitekt', avatar: '👨🏻‍💻' },
      { id: 'artur', nombre: 'Artur', rol: 'Süsteemiinsener (DevOps)', avatar: '🧑🏼‍🔧' }
    ],
    lecciones: [
      {
        id: 'arch-l1',
        titulo: '1. Modularidad y Microservicios (Mikroteenused)',
        descripcion: 'Desacoplamiento de componentes y contratos de interfaz en estonio.',
        puntosClave: ['Mikroteenuste arhitektuur', 'Sõltuvuste süstimine (DI)', 'Andmete terviklikkus']
      },
      {
        id: 'arch-l2',
        titulo: '2. Refactorización y Deuda Técnica (Tehniline võlg)',
        descripcion: 'Cómo argumentar tiempo para limpiar código y reducir complejidad ciclomática.',
        puntosClave: ['Vähendame tehnilist võlga', 'Koodi refaktoreerimine', 'Loetavus ja puhtus']
      },
      {
        id: 'arch-l3',
        titulo: '3. Bases de Datos y Caching (Andmebaasid ja vahemälu)',
        descripcion: 'Consultas SQL, Redis y tiempos de latencia en milisegundos.',
        puntosClave: ['Päringute optimeerimine', 'Vahemälu (Redis / Cache)', 'Indeksite loomine']
      },
      {
        id: 'arch-l4',
        titulo: '4. Resiliencia y Fallos (Tõrketaluvus)',
        descripcion: 'Estrategias de retry, circuit breaker y monitoreo de salud del sistema.',
        puntosClave: ['Süsteemi tõrketaluvus', 'Koormuse jaotamine', 'Logide analüüs']
      }
    ],
    dialogo: [
      {
        id: 1,
        etapa: 'Discusión de Arquitectura',
        personajeId: 'artur',
        estonio: 'Kaspar, praegune monoliitne teenus ei pea reedeõhtusele koormusele vastu.',
        espanol: 'Kaspar, el servicio monolítico actual no resiste la carga del viernes por la noche.',
        audioPista: 'No resiste la carga: ei pea koormusele vastu'
      },
      {
        id: 2,
        etapa: 'Propuesta de Refactor',
        personajeId: 'kaspar',
        estonio: 'Olen nõus. Me peaksime eraldama makseteenuse eraldi mikroteenuseks ja lisama Redis vahemälu.',
        espanol: 'Estoy de acuerdo. Deberíamos separar el servicio de pagos en un microservicio aparte y agregar caché de Redis.',
        audioPista: 'Estoy de acuerdo: Olen nõus'
      },
      {
        id: 3,
        etapa: 'Latencia y Rendimiento',
        personajeId: 'artur',
        estonio: 'See vähendaks andmebaasi päringute aega alla kahesaja millisekundi.',
        espanol: 'Eso reduciría el tiempo de consultas de base de datos a menos de 200 milisegundos.',
        audioPista: 'Tiempo de consultas: päringute aega'
      },
      {
        id: 4,
        etapa: 'Conclusión y Merge',
        personajeId: 'kaspar',
        estonio: 'Täpselt nii. Valmistan ette arhitektuurikavandi ja esitlen seda tiimile reedel.',
        espanol: 'Exactamente así. Prepararé el diseño arquitectónico y lo presentaré al equipo el viernes.',
        audioPista: 'Exactamente así: Täpselt nii'
      }
    ],
    vocabulario: [
      { estonio: 'mikroteenus', espanol: 'microservicio', cat: 'Arquitectura' },
      { estonio: 'vahemälu (cache)', espanol: 'memoria caché', cat: 'Infraestructura' },
      { estonio: 'tehniline võlg', espanol: 'deuda técnica', cat: 'Mantenimiento' },
      { estonio: 'tõrketaluvus', espanol: 'tolerancia a fallos / resiliencia', cat: 'Arquitectura' },
      { estonio: 'koormustestimine', espanol: 'prueba de carga / estrés', cat: 'Testing' },
      { estonio: 'skaleeritavus', espanol: 'escalabilidad de infraestructura', cat: 'Sistemas' },
      { estonio: 'andmebaas', espanol: 'base de datos relacional / NoSQL', cat: 'Datos' },
      { estonio: 'päring (query)', espanol: 'consulta o petición a base de datos', cat: 'Datos' }
    ]
  },
  {
    id: 'it-devops-cloud',
    slug: 'devops-ci-cd-cloud',
    titulo: 'DevOps, CI/CD y Kubernetes en la Nube',
    titulo_estonio: 'DevOps, pilvetehnoloogiad ja juurutamine',
    subtitulo: 'AWS, GCP, Terraform, Docker & GitHub Actions',
    descripcion: 'Comunícate fluidamente durante despliegues a producción, incidentes de infraestructura (katkestused) y monitoreo de pipelines.',
    categoria: 'Infraestructura & Cloud',
    nivel: 'Avanzado',
    nivelBadge: 'Advanced',
    rating: 4.9,
    reviewsCount: '278 reviews',
    duracion: '4 lecciones • 15 términos Cloud',
    bg: '#182234',
    accentColor: '#38BDF8',
    personajes: [
      { id: 'kaspar', nombre: 'Kaspar', rol: 'DevOps Insener', avatar: '👨🏻‍💻' },
      { id: 'priit', nombre: 'Priit', rol: 'Pilvearhitekt (Cloud Architect)', avatar: '🧑🏼‍💻' }
    ],
    lecciones: [
      {
        id: 'devops-l1',
        titulo: '1. Despliegue en Producción (Tootmiskeskkonda juurutamine)',
        descripcion: 'Verbos y estados para pipelines de release sin tiempo de inactividad.',
        puntosClave: ['Juurutamine (Deploy)', 'Tootmiskeskkond (Production)', 'Null-seisakuaeg']
      },
      {
        id: 'devops-l2',
        titulo: '2. Incidentes y Rollback (Katkestus ja tagasipööramine)',
        descripcion: 'Protocolo de alerta rápida en caso de caída o error 500 masivo.',
        puntosClave: ['Süsteemi katkestus (Outage)', 'Teeme tagasipööramise (Rollback)', 'Vigade logid']
      },
      {
        id: 'devops-l3',
        titulo: '3. Contenedores e Infraestructura (Konteinerid ja klaster)',
        descripcion: 'Pod-id, klaster, turvalisus y balanceadores de carga.',
        puntosClave: ['Kubernetes klaster', 'Konteineri taaskäivitus', 'Koormuse jaotaja']
      },
      {
        id: 'devops-l4',
        titulo: '4. Automatización con Terraform (Taristu koodina)',
        descripcion: 'Declarar infraestructura en estonio técnico: taristu koodina (IaC).',
        puntosClave: ['Taristu koodina (IaC)', 'Pilveressursside loomine', 'Konfiguratsiooni uuendus']
      }
    ],
    dialogo: [
      {
        id: 1,
        etapa: 'Alerta de Pipeline',
        personajeId: 'priit',
        estonio: 'Kaspar, automaatne juurutamise konveier kukkus läbi testimisetapis.',
        espanol: 'Kaspar, el pipeline automático de despliegue falló en la etapa de tests.',
        audioPista: 'Falló en la etapa de: kukkus läbi ...-etapis'
      },
      {
        id: 2,
        etapa: 'Diagnóstico de Logs',
        personajeId: 'kaspar',
        estonio: 'Vaatan logisid kohe. Näib, et Dockeri konteineril sai mälu otsa.',
        espanol: 'Reviso los logs enseguida. Parece que el contenedor Docker se quedó sin memoria.',
        audioPista: 'Se quedó sin memoria: sai mälu otsa'
      },
      {
        id: 3,
        etapa: 'Solución y Rerun',
        personajeId: 'kaspar',
        estonio: 'Tõstsin mälu limiiti kahe gigabaidini ja käivitasin konveieri uuesti.',
        espanol: 'Subí el límite de memoria a 2 gigabytes y volví a ejecutar el pipeline.',
        audioPista: 'Volví a ejecutar: käivitasin uuesti'
      },
      {
        id: 4,
        etapa: 'Deploy Exitoso',
        personajeId: 'priit',
        estonio: 'Suurepärane! Kõik testid läbisid edukalt ja uus versioon on toodangus.',
        espanol: '¡Excelente! Todos los tests pasaron exitosamente y la nueva versión está en producción.',
        audioPista: 'Está en producción: on toodangus'
      }
    ],
    vocabulario: [
      { estonio: 'juurutamine (deployment)', espanol: 'despliegue en servidores', cat: 'DevOps' },
      { estonio: 'tootmiskeskkond', espanol: 'entorno de producción', cat: 'Entornos' },
      { estonio: 'katkestus (outage)', espanol: 'caída del sistema / indisponibilidad', cat: 'Monitoreo' },
      { estonio: 'tagasipööramine (rollback)', espanol: 'reversión a versión previa estable', cat: 'DevOps' },
      { estonio: 'konveier (pipeline)', espanol: 'línea de CI/CD automatizada', cat: 'DevOps' },
      { estonio: 'turvanõrkus', espanol: 'vulnerabilidad de ciberseguridad', cat: 'Seguridad' },
      { estonio: 'pilvetehnoloogia', espanol: 'tecnología y computación en la nube', cat: 'Cloud' },
      { estonio: 'klaster', espanol: 'grupo de servidores o clúster K8s', cat: 'Infraestructura' }
    ]
  },
  {
    id: 'it-entrevista-laboral',
    slug: 'job-interview-tech-career',
    titulo: 'Entrevista Técnica y Carrera IT en Estonia',
    titulo_estonio: 'Tehniline tööintervjuu ja karjäär Eestis',
    subtitulo: 'Work in Estonia, salarios, beneficios y contrato IT',
    descripcion: 'Prepárate para defender tu experiencia laboral, expectativas salariales (bruto/neto), días de vacaciones y visa tecnológica en Tallin o Tartu.',
    categoria: 'Carrera & Empleo',
    nivel: 'Principiante',
    nivelBadge: 'Beginner',
    rating: 4.7,
    reviewsCount: '890 reviews',
    duracion: '4 lecciones • 20 preguntas y respuestas',
    bg: '#1F2937',
    accentColor: '#F59E0B',
    personajes: [
      { id: 'kaspar', nombre: 'Kaspar', rol: 'Kandidaat (Candidato)', avatar: '👨🏻‍💻' },
      { id: 'triin', nombre: 'Triin', rol: 'Talendijuht (HR / Recruiter)', avatar: '👩🏼‍💼' }
    ],
    lecciones: [
      {
        id: 'job-l1',
        titulo: '1. Presentación de Perfil Profesional (Enda tutvustamine)',
        descripcion: 'Cómo sintetizar años de experiencia, stack tecnológico y logros.',
        puntosClave: ['Olen tarkvaraarendaja...', 'Mul on viis aastat kogemust', 'Minu tugevus on...']
      },
      {
        id: 'job-l2',
        titulo: '2. Negociación Salarial (Palgasoov: Bruto vs Neto)',
        descripcion: 'El sistema fiscal estonio: cálculo de palgasoov en euros mensuales.',
        puntosClave: ['Minu palgasoov on...', 'Brutopalk vs netopalk', 'Tulumaksuvaba miinimum']
      },
      {
        id: 'job-l3',
        titulo: '3. Beneficios y Flexibilidad (Töötingimused ja hüved)',
        descripcion: 'Trabajo remoto (kodukontor), días de salud y presupuesto de formación.',
        puntosClave: ['Kaugtöö ja kodukontor', 'Koolituseelarve', 'Spordikompensatsioon']
      },
      {
        id: 'job-l4',
        titulo: '4. Oferta y Contrato de Trabajo (Tööpakkumine ja leping)',
        descripcion: 'Firma de contrato laboral (tööleping) con ID-kaart estonio.',
        puntosClave: ['Allkirjastame lepingu', 'Katseaeg neli kuud', 'Töölepingu tingimused']
      }
    ],
    dialogo: [
      {
        id: 1,
        etapa: 'Pregunta de Apertura',
        personajeId: 'triin',
        estonio: 'Tere, Kaspar! Rõõm kohtuda. Räägi lühidalt oma töökogemusest programmeerijana.',
        espanol: '¡Hola, Kaspar! Mucho gusto. Cuéntanos brevemente sobre tu experiencia laboral como programador.',
        audioPista: 'Mucho gusto: Rõõm kohtuda'
      },
      {
        id: 2,
        etapa: 'Presentación de Stack',
        personajeId: 'kaspar',
        estonio: 'Tere! Mul on neli aastat kogemust täispinu arendajana, peamiselt Reacti ja Node.js-iga.',
        espanol: '¡Hola! Tengo 4 años de experiencia como desarrollador full-stack, principalmente con React y Node.js.',
        audioPista: 'Tengo 4 años de experiencia: Mul on neli aastat kogemust'
      },
      {
        id: 3,
        etapa: 'Expectativa Salarial',
        personajeId: 'triin',
        estonio: 'Väga huvitav. Milline on sinu palgasoov sellele ametikohale kandideerides?',
        espanol: 'Muy interesante. ¿Cuál es tu expectativa salarial al postular a este cargo?',
        audioPista: '¿Cuál es tu expectativa salarial?: Milline on sinu palgasoov?'
      },
      {
        id: 4,
        etapa: 'Respuesta Salarial',
        personajeId: 'kaspar',
        estonio: 'Minu ootus on kolm tuhat viissada eurot brutopalgana kuus pluss sporditoetus.',
        espanol: 'Mi expectativa son 3.500 euros brutos al mes más compensación deportiva.',
        audioPista: 'Bruto al mes: brutopalgana kuus'
      },
      {
        id: 5,
        etapa: 'Cierre y Oferta',
        personajeId: 'triin',
        estonio: 'See sobib meie eelarvega täielikult. Teeme sulle ametliku pakkumise juba reedeks!',
        espanol: '¡Eso se ajusta totalmente a nuestro presupuesto! ¡Te haremos una oferta formal para el viernes!',
        audioPista: 'Se ajusta a nuestro presupuesto: See sobib meie eelarvega'
      }
    ],
    vocabulario: [
      { estonio: 'tööpakkumine (offer)', espanol: 'oferta de trabajo oficial', cat: 'Carrera' },
      { estonio: 'brutopalk', espanol: 'salario bruto mensual', cat: 'Finanzas' },
      { estonio: 'netopalk', espanol: 'salario neto depositado en cuenta', cat: 'Finanzas' },
      { estonio: 'katseaeg', espanol: 'período de prueba (hasta 4 meses)', cat: 'Contratos' },
      { estonio: 'kodukontor', espanol: 'trabajo remoto / home office', cat: 'Condiciones' },
      { estonio: 'tööleping', espanol: 'contrato de trabajo laboral', cat: 'Contratos' },
      { estonio: 'puhkus', espanol: 'vacaciones anuales (mínimo 28 días)', cat: 'Beneficios' },
      { estonio: 'kandidaat', espanol: 'candidato o postulante', cat: 'Carrera' }
    ]
  },
  {
    id: 'it-qa-testing',
    slug: 'qa-automated-testing-bugs',
    titulo: 'QA, Pruebas Automatizadas y Reporte de Bugs',
    titulo_estonio: 'Kvaliteedikontroll ja vigade raporteerimine',
    subtitulo: 'Playwright, Cypress, Jest, QA Manual y Regression',
    descripcion: 'Aprende a reportar errores críticos con pasos exactos para reproducir (taasesitamise sammud), severidad y pruebas de regresión.',
    categoria: 'Calidad & Testing',
    nivel: 'Intermedio',
    nivelBadge: 'Intermediate',
    rating: 4.8,
    reviewsCount: '215 reviews',
    duracion: '4 lecciones • 14 términos de testing',
    bg: '#172554',
    accentColor: '#60A5FA',
    personajes: [
      { id: 'kaspar', nombre: 'Kaspar', rol: 'Arendaja (Developer)', avatar: '👨🏻‍💻' },
      { id: 'kertu', nombre: 'Kertu', rol: 'Testija (QA Engineer)', avatar: '👩🏼‍🔬' }
    ],
    lecciones: [
      {
        id: 'qa-l1',
        titulo: '1. Reportar un Bug Crítico (Kriitilise vea raporteerimine)',
        descripcion: 'Estructura clara de un ticket de Jira: esperado vs real.',
        puntosClave: ['Leidsin kriitilise vea', 'Eeldatav tulemus (Expected)', 'Tegelik tulemus (Actual)']
      },
      {
        id: 'qa-l2',
        titulo: '2. Pasos para Reproducir (Taasesitamise sammud)',
        descripcion: 'Escribir instrucciones secuenciales sin ambigüedades.',
        puntosClave: ['Taasesitamise sammud', '1. Ava leht...', '2. Klõpsa nupule...']
      },
      {
        id: 'qa-l3',
        titulo: '3. Pruebas de Regresión (Regressioonitestid)',
        descripcion: 'Verificar que la nueva funcionalidad no rompió el sistema existente.',
        puntosClave: ['Regressioonitestimine', 'Automaattestid läbisid', 'Käsitsi testimine']
      },
      {
        id: 'qa-l4',
        titulo: '4. Cierre y Validación (Vea sulgemine ja kinnitus)',
        descripcion: 'Aprobación formal para pasar el ticket a estado "Done".',
        puntosClave: ['Viga on parandatud', 'Kinnitatud lavastuskeskkonnas', 'Võib sulgeda']
      }
    ],
    dialogo: [
      {
        id: 1,
        etapa: 'Reporte de Bug',
        personajeId: 'kertu',
        estonio: 'Kaspar, leidsin registreerimislehel kriitilise vea: nupp ei reageeri Safari brauseris.',
        espanol: 'Kaspar, encontré un error crítico en la página de registro: el botón no responde en Safari.',
        audioPista: 'Encontré un error crítico: leidsin kriitilise vea'
      },
      {
        id: 2,
        etapa: 'Pasos para reproducir',
        personajeId: 'kaspar',
        estonio: 'Aitäh märkamast! Kas sa lisasid piletisse ka taasesitamise sammud ja ekraanipildi?',
        espanol: '¡Gracias por notarlo! ¿Agregaste al ticket los pasos para reproducir y la captura de pantalla?',
        audioPista: 'Pasos para reproducir: taasesitamise sammud'
      },
      {
        id: 3,
        etapa: 'Verificación del fix',
        personajeId: 'kaspar',
        estonio: 'Tegin veaparanduse ja laadisin selle lavastuskeskkonda (staging). Kas saad üle testida?',
        espanol: 'Hice la corrección de error y la subí a staging. ¿Puedes verificarla?',
        audioPista: 'Corrección de error: veaparanduse'
      },
      {
        id: 4,
        etapa: 'Aprobación final',
        personajeId: 'kertu',
        estonio: 'Testisin just ära. Nüüd töötab suurepäraselt kõigis brauserites. Sulgen pileti!',
        espanol: 'Acabo de probarlo. Ahora funciona excelentemente en todos los navegadores. ¡Cierro el ticket!',
        audioPista: 'Cierro el ticket: Sulgen pileti'
      }
    ],
    vocabulario: [
      { estonio: 'veaparandus (bug fix)', espanol: 'solución o corrección de error', cat: 'Testing' },
      { estonio: 'taasesitama', espanol: 'reproducir un fallo / bug', cat: 'Testing' },
      { estonio: 'lavastuskeskkond (staging)', espanol: 'entorno de pruebas previo a producción', cat: 'Entornos' },
      { estonio: 'ekraanipilt', espanol: 'captura de pantalla (screenshot)', cat: 'Herramientas' },
      { estonio: 'automaattest', espanol: 'prueba automatizada con script', cat: 'Testing' },
      { estonio: 'läbilaskevõime', espanol: 'rendimiento y tasa de transferencia', cat: 'Métricas' },
      { estonio: 'kriitiline viga', espanol: 'error de severidad bloqueante', cat: 'Prioridades' },
      { estonio: 'käsitsi testimine', espanol: 'pruebas manuales exploratorias', cat: 'Testing' }
    ]
  },
  {
    id: 'it-uiux-product',
    slug: 'ui-ux-product-design-estonian',
    titulo: 'Diseño de Producto, Figma y Experiencia de Usuario',
    titulo_estonio: 'Tootedisain, kasutajakogemus ja Figma',
    subtitulo: 'Wireframes, Design Systems, Accesibilidad y Usabilidad',
    descripcion: 'Aprende a coordinar especificaciones con Product Managers y diseñadores UX/UI en estonio fluido durante sesiones de refinamiento.',
    categoria: 'Diseño & Producto',
    nivel: 'Principiante',
    nivelBadge: 'Beginner',
    rating: 4.7,
    reviewsCount: '190 reviews',
    duracion: '4 lecciones • 15 conceptos de diseño',
    bg: '#1C1917',
    accentColor: '#F97316',
    personajes: [
      { id: 'kaspar', nombre: 'Kaspar', rol: 'Kasutajaliidese arendaja (Frontend)', avatar: '👨🏻‍💻' },
      { id: 'laura', nombre: 'Laura', rol: 'Tootedisainer (Product Designer)', avatar: '👩🏻‍🎨' }
    ],
    lecciones: [
      {
        id: 'ui-l1',
        titulo: '1. Sistema de Diseño y Tokens (Disainisüsteem)',
        descripcion: 'Componentes reutilizables, espaciado, colores y tipografía.',
        puntosClave: ['Disainisüsteem (Design System)', 'Kirjatüüp (Typography)', 'Vahekaugus (Spacing)']
      },
      {
        id: 'ui-l2',
        titulo: '2. Accesibilidad Web (Juurdepääsetavus)',
        descripcion: 'Contraste, lectores de pantalla y directrices WCAG en estonio.',
        puntosClave: ['Juurdepääsetavus (A11y)', 'Värvikontrast', 'Klaviatuuriga navigeerimine']
      },
      {
        id: 'ui-l3',
        titulo: '3. Responsive Design para Móviles (Kohanduv disain)',
        descripcion: 'Breakpoints, menú hamburguesa y comportamientos touch.',
        puntosClave: ['Kohanduv disain (Responsive)', 'Mobiilivaade', 'Ekraani suurus']
      },
      {
        id: 'ui-l4',
        titulo: '4. Pruebas con Usuarios (Kasutajatestimine)',
        descripcion: 'Recoger feedback cualitativo y métricas de retención de producto.',
        puntosClave: ['Kasutajate tagasiside', 'Prototüübi testimine', 'Kasutatavus (Usability)']
      }
    ],
    dialogo: [
      {
        id: 1,
        etapa: 'Revisión en Figma',
        personajeId: 'laura',
        estonio: 'Kaspar, uuendasin Figmas mobiilse menüü prototüüpi ja lisasin uued ikoonid.',
        espanol: 'Kaspar, actualicé en Figma el prototipo del menú móvil y agregué nuevos iconos.',
        audioPista: 'Actualicé el prototipo: uuendasin prototüüpi'
      },
      {
        id: 2,
        etapa: 'Feedback de Frontend',
        personajeId: 'kaspar',
        estonio: 'Väga kena! Kas me saaksime kontrollida teksti kontrasti tumedas režiimis?',
        espanol: '¡Muy bonito! ¿Podríamos comprobar el contraste del texto en modo oscuro?',
        audioPista: 'Modo oscuro: tumedas režiimis'
      },
      {
        id: 3,
        etapa: 'Ajuste de Accesibilidad',
        personajeId: 'laura',
        estonio: 'Hea tähelepanek. Tegin teksti veidi heledamaks, et tagada hea loetavus.',
        espanol: 'Buena observación. Aclaré un poco el texto para asegurar una buena legibilidad.',
        audioPista: 'Buena observación: Hea tähelepanek'
      },
      {
        id: 4,
        etapa: 'Implementación',
        personajeId: 'kaspar',
        estonio: 'Suurepärane. Alustan komponentide ehitamist Tailwindiga täna pärastlõunal.',
        espanol: 'Excelente. Comenzaré la construcción de los componentes con Tailwind hoy por la tarde.',
        audioPista: 'Comenzaré hoy por la tarde: Alustan täna pärastlõunal'
      }
    ],
    vocabulario: [
      { estonio: 'kasutajakogemus (UX)', espanol: 'experiencia de usuario', cat: 'Diseño' },
      { estonio: 'kasutajaliides (UI)', espanol: 'interfaz gráfica de usuario', cat: 'Diseño' },
      { estonio: 'prototüüp', espanol: 'prototipo interactivo navegable', cat: 'Prototipado' },
      { estonio: 'juurdepääsetavus (A11y)', espanol: 'accesibilidad web universal', cat: 'Estándares' },
      { estonio: 'tume režiim', espanol: 'modo oscuro de la interfaz', cat: 'Estilo' },
      { estonio: 'kohanduv disain', espanol: 'diseño web adaptable (responsive)', cat: 'Frontend' },
      { estonio: 'loetavus', espanol: 'legibilidad tipográfica y contraste', cat: 'Diseño' },
      { estonio: 'tagasiside', espanol: 'retroalimentación o feedback de usuario', cat: 'Producto' }
    ]
  }
];
