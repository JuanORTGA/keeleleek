-- ============================================================================
-- SEED: contenido_diario (FASE 9: Palabras del Día, Proverbios y Frases IT)
-- ============================================================================

INSERT INTO contenido_diario (tipo, estonio, espanol, fonetica, contexto, leccion_relacionada, nivel, orden, activo)
VALUES
  -- 1. PALABRAS DEL DÍA
  ('palabra_dia', 'tere', 'hola', '/ˈte.re/', 'Saludo universal en Estonia, formal e informal.', 'A1_01', 'A1', 1, true),
  ('palabra_dia', 'aitäh', 'gracias', '/ˈɑi.tæh/', 'Agradecimiento cotidiano fundamental.', 'A1_01', 'A1', 2, true),
  ('palabra_dia', 'palun', 'por favor / de nada', '/ˈpɑ.lun/', 'Expresión de cortesía multiuso.', 'A1_01', 'A1', 3, true),
  ('palabra_dia', 'nägemist', 'hasta la vista', '/ˈnæ.ɡe.mist/', 'Despedida estándar común en comercios.', 'A1_02', 'A1', 4, true),
  ('palabra_dia', 'kuidas läheb', '¿cómo te va?', '/ˈkui.dɑs ˈlæ.heb/', 'Pregunta cotidiana para iniciar una conversación.', 'A1_03', 'A1', 5, true),
  ('palabra_dia', 'kass', 'gato', '/kɑsː/', 'Sustantivo modelo para la gradación consonántica (kass -> kassi).', 'A1_04', 'A1', 6, true),
  ('palabra_dia', 'leib', 'pan negro de centeno', '/leip/', 'Símbolo cultural culinario estonio fundamental.', 'A1_05', 'A1', 7, true),

  -- 2. PROVERBIOS ESTONIOS
  ('proverbio', 'Tasa sõuad, kaugele jõuad.', 'Remas despacio, llegas lejos.', '/ˈtɑ.sɑ ˈsɤu.ɑd ˈkɑu.ɡe.le ˈjɤu.ɑd/', 'Proverbio tradicional estonio sobre la perseverancia y la paciencia.', 'Cultura A1', 'A1', 1, true),
  ('proverbio', 'Kus viga näed laita, seal tule ja aita.', 'Donde veas un defecto que criticar, ven y ayuda.', '/kus ˈvi.ɡɑ næed ˈlɑi.tɑ seal ˈtu.le jɑ ˈɑi.tɑ/', 'Principio cívico de la sociedad estonia sobre proactividad constructiva.', 'Cultura A2', 'A2', 2, true),
  ('proverbio', 'Harjutamine teeb meistriks.', 'La práctica hace al maestro.', '/ˈhɑr.ju.tɑ.mi.ne teeb ˈmeist.riks/', 'Frase motivacional clave para el aprendizaje del idioma estonio.', 'Cultura A1', 'A1', 3, true),
  ('proverbio', 'Tee tööd töö ajal, aja juttu jutu ajal.', 'Trabaja a la hora de trabajar, conversa a la hora de conversar.', '/tee tøød tøø ˈɑ.jɑl/', 'Enfoque nórdico de disciplina y respeto por el tiempo.', 'Cultura B1', 'B1', 4, true),

  -- 3. FRASES IT & TECH (STARTUPS DE TALLIN)
  ('frase_it', 'Kas sa said aru?', '¿Entendiste?', '/kɑs sɑ sɑid ˈɑ.ru/', 'Uso frecuente en daily standups y reuniones de desarrollo.', 'PROG_01', 'PROG', 1, true),
  ('frase_it', 'See viga on parandatud.', 'Este bug está solucionado.', '/see ˈvi.ɡɑ on ˈpɑ.rɑn.dɑ.tud/', 'Reporte de estado de incidencias en Jira o Slack.', 'PROG_02', 'PROG', 2, true),
  ('frase_it', 'Teeme koodiülevaatuse.', 'Hagamos code review.', '/ˈtee.me ˈkoo.di.y.le.vɑɑ.tu.se/', 'Colaboración entre desarrolladores en equipos de Tallin.', 'PROG_03', 'PROG', 3, true),
  ('frase_it', 'Paneme selle toodangusse.', 'Vamos a desplegarlo a producción.', '/ˈpɑ.ne.me ˈsel.le ˈtoo.dɑn.ɡus.se/', 'Momento de deploy en startups estonias.', 'PROG_04', 'PROG', 4, true)
ON CONFLICT DO NOTHING;

