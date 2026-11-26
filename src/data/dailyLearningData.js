/**
 * FIXTURE DE SEMILLA INICIAL: dailyLearningData.js
 * 
 * PROPÓSITO ARQUITECTÓNICO (FASE 9):
 * Este archivo contiene los datos de semilla oficiales para poblar la tabla
 * `contenido_diario` en Supabase (o inicializarla en scripts de administración).
 * 
 * REGLA SUPABASE-FIRST:
 * En tiempo de ejecución (runtime), la aplicación consulta exclusivamente la
 * base de datos Supabase a través de `useDailyContentQuery()`.
 * Este archivo NO actúa como fallback offline en el cliente.
 */

export const INITIAL_DAILY_LEARNING_CONTENT = {
  palabrasDelDia: [
    {
      tipo: 'palabra_dia',
      estonio: 'tere',
      espanol: 'hola',
      fonetica: '/ˈte.re/',
      contexto: 'Saludo universal en Estonia, formal e informal.',
      nivel: 'A1',
      orden: 1,
      activo: true
    },
    {
      tipo: 'palabra_dia',
      estonio: 'aitäh',
      espanol: 'gracias',
      fonetica: '/ˈɑi.tæh/',
      contexto: 'Agradecimiento cotidiano fundamental.',
      nivel: 'A1',
      orden: 2,
      activo: true
    },
    {
      tipo: 'palabra_dia',
      estonio: 'palun',
      espanol: 'por favor / de nada',
      fonetica: '/ˈpɑ.lun/',
      contexto: 'Expresión de cortesía multiuso.',
      nivel: 'A1',
      orden: 3,
      activo: true
    },
    {
      tipo: 'palabra_dia',
      estonio: 'nägemist',
      espanol: 'hasta la vista',
      fonetica: '/ˈnæ.ɡe.mist/',
      contexto: 'Despedida estándar común en comercios.',
      nivel: 'A1',
      orden: 4,
      activo: true
    },
    {
      tipo: 'palabra_dia',
      estonio: 'kuidas läheb',
      espanol: '¿cómo te va?',
      fonetica: '/ˈkui.dɑs ˈlæ.heb/',
      contexto: 'Pregunta cotidiana para iniciar conversación.',
      nivel: 'A1',
      orden: 5,
      activo: true
    },
    {
      tipo: 'palabra_dia',
      estonio: 'kass',
      espanol: 'gato',
      fonetica: '/kɑsː/',
      contexto: 'Sustantivo modelo para gradación consonántica (kass -> kassi).',
      nivel: 'A1',
      orden: 6,
      activo: true
    },
    {
      tipo: 'palabra_dia',
      estonio: 'leib',
      espanol: 'pan negro de centeno',
      fonetica: '/leip/',
      contexto: 'Símbolo cultural culinario estonio fundamental.',
      nivel: 'A1',
      orden: 7,
      activo: true
    }
  ],
  proverbiosEstonios: [
    {
      tipo: 'proverbio',
      estonio: 'Tasa sõuad, kaugele jõuad.',
      espanol: 'Remas despacio, llegas lejos.',
      fonetica: '/ˈtɑ.sɑ ˈsɤu.ɑd ˈkɑu.ɡe.le ˈjɤu.ɑd/',
      contexto: 'Proverbio tradicional estonio sobre la perseverancia y constancia.',
      nivel: 'A1',
      orden: 1,
      activo: true
    },
    {
      tipo: 'proverbio',
      estonio: 'Kus viga näed laita, seal tule ja aita.',
      espanol: 'Donde veas un defecto que criticar, ven y ayuda.',
      fonetica: '/kus ˈvi.ɡɑ næed ˈlɑi.tɑ seal ˈtu.le jɑ ˈɑi.tɑ/',
      contexto: 'Principio cívico de la sociedad estonia sobre proactividad constructiva.',
      nivel: 'A2',
      orden: 2,
      activo: true
    },
    {
      tipo: 'proverbio',
      estonio: 'Harjutamine teeb meistriks.',
      espanol: 'La práctica hace al maestro.',
      fonetica: '/ˈhɑr.ju.tɑ.mi.ne teeb ˈmeist.riks/',
      contexto: 'Frase motivacional clave para el aprendizaje del idioma estonio.',
      nivel: 'A1',
      orden: 3,
      activo: true
    }
  ],
  frasesIT: [
    {
      tipo: 'frase_it',
      estonio: 'Kas sa said aru?',
      espanol: '¿Entendiste?',
      fonetica: '/kɑs sɑ sɑid ˈɑ.ru/',
      contexto: 'Uso frecuente en daily standups y reuniones de desarrollo.',
      nivel: 'PROG',
      orden: 1,
      activo: true
    },
    {
      tipo: 'frase_it',
      estonio: 'See viga on parandatud.',
      espanol: 'Este bug está solucionado.',
      fonetica: '/see ˈvi.ɡɑ on ˈpɑ.rɑn.dɑ.tud/',
      contexto: 'Reporte de estado de incidencias en Jira o Slack.',
      nivel: 'PROG',
      orden: 2,
      activo: true
    },
    {
      tipo: 'frase_it',
      estonio: 'Teeme koodiülevaatuse.',
      espanol: 'Hagamos code review.',
      fonetica: '/ˈtee.me ˈkoo.di.y.le.vɑɑ.tu.se/',
      contexto: 'Colaboración entre desarrolladores en startups de Tallin.',
      nivel: 'PROG',
      orden: 3,
      activo: true
    }
  ]
};

