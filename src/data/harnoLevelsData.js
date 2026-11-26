// Guía Oficial HARNO y niveles curriculares editables desde el panel admin
export const initialHarnoLevels = [
  {
    level: 'A1',
    estName: 'Algtase A1',
    title: 'Fundamentos y Supervivencia Cotidiana',
    purpose: 'Integración inicial, saludos, compras básicas, números, pronunciación y casos locales.',
    examInfo: 'Evaluación interna Keeleleek por módulo (comprensión, gramática base y vocabulario esencial).',
    skills: [
      'Presentarse, dar datos personales y describir su entorno inmediato.',
      'Dominar los 3 casos base (Nimetav, Omastav, Osastav) y casos interiores (-s, -st, -sse).',
      'Pedir en cafeterías, transporte público y comercios en Tallin o Tartu.'
    ]
  },
  {
    level: 'A2',
    estName: 'Eesti keele A2-taseme eksam',
    title: 'Residencia Temporal y Vida Diaria Autónoma',
    purpose: 'Requisito oficial para permisos de residencia temporal y adaptación laboral básica en Estonia.',
    examInfo: 'Examen Estatal HARNO (mínimo 60% global): Comprensión auditiva, lectura, redacción breve y expresión oral.',
    skills: [
      'Comunicar necesidades en servicios médicos, bancos, oficinas públicas y trabajo cotidiano.',
      'Manejar tiempos pasados (Lihtminevik / Täisminevik) y los 6 casos espaciales.',
      'Redactar mensajes cortos, correos sencillos y describir experiencias pasadas.'
    ]
  },
  {
    level: 'B1',
    estName: 'Eesti keele B1-taseme eksam',
    title: 'Ciudadanía Estonia y Residencia de Larga Duración',
    purpose: 'Nivel oficial exigido para solicitar la ciudadanía estonia y residencia permanente.',
    examInfo: 'Examen Estatal HARNO (4 partes: Kirjutamine, Kuulamine, Lugemine, Rääkimine).',
    skills: [
      'Desenvolverse con fluidez en el trabajo, estudios y trámites digitales de e-Estonia.',
      'Dominar los 14 casos gramaticales, objeto total vs parcial y verbos modales.',
      'Argumentar opiniones, redactar textos estructurados y participar en reuniones.'
    ]
  },
  {
    level: 'B2',
    estName: 'Eesti keele B2-taseme eksam',
    title: 'Fluidez Profesional y Gestión Corporativa',
    purpose: 'Desempeño profesional completo en empresas estonias, sector público y liderazgo de equipos.',
    examInfo: 'Examen Estatal HARNO para cargos directivos, especialistas y educación superior.',
    skills: [
      'Comprender textos complejos, informes técnicos y debates rápidos entre hablantes nativos.',
      'Dominar el estilo indirecto (Kaudne kõneviis), voz pasiva (Umbisikuline) y matices estilísticos.',
      'Negociar, presentar proyectos y redactar documentación formal sin errores.'
    ]
  },
  {
    level: 'C1',
    estName: 'Eesti keele C1-taseme eksam',
    title: 'Dominio Académico, Ejecutivo y Cultural Superior',
    purpose: 'Máximo nivel de certificación oficial en Estonia para docencia, dirección ejecutiva e investigación.',
    examInfo: 'Examen Estatal HARNO de alta exigencia léxica, retórica y académica.',
    skills: [
      'Comprender literatura estonia, textos jurídicos, periodismo de opinión y modismos regionales.',
      'Expresarse espontáneamente con precisión gramatical y riqueza estilística.',
      'Redactar ensayos críticos, informes ejecutivos y análisis técnicos complejos.'
    ]
  },
  {
    level: 'PROG',
    estName: 'IT ja Tehnoloogia Eesti Keel',
    title: 'Especialidad Estonio para Ingeniería de Software e IT',
    purpose: 'Comunicación técnica en startups de Tallin y Tartu (Wise, Bolt, Pipedrive, Cybernetica).',
    examInfo: 'Certificación técnica Keeleleek en jerga de desarrollo, arquitectura, QA y Agile.',
    skills: [
      'Participar en Daily Standups, Sprint Reviews y retrospectivas en estonio.',
      'Documentar Pull Requests, reportar incidencias de producción y arquitectura cloud.',
      'Dominar el vocabulario técnico oficial de ciberseguridad, bases de datos e IA.'
    ]
  }
];

const STORAGE_KEY = 'keeleleek_admin_harno_levels_v1';

export const getHarnoLevels = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.error('Error reading harno levels:', e);
  }
  return initialHarnoLevels;
};

export const saveHarnoLevels = (levels) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(levels));
    window.dispatchEvent(new Event('storage'));
  } catch (e) {
    console.error('Error saving harno levels:', e);
  }
};

