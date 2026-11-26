# PROMPT MAESTRO Y MAPA DE EJECUCIÓN POR FASES - KEELELEEK

Este documento contiene el **Prompt Maestro definitivo**, la **Plantilla de Ejecución por Fase** y el **Mapa de Tareas Detallado** para que el agente de desarrollo ejecute la evolución completa de la plataforma Keeleleek de forma segura, modular y sin saturarse.

---

## PARTE 1: PROMPT MAESTRO (DIRECTIVAS GENERALES)

```markdown
Actúa como Arquitecto de Software Senior, Desarrollador Fullstack (React + Supabase/PostgreSQL), Diseñador UI/UX especializado en plataformas educativas y Líder de Aseguramiento de Calidad (QA).

Vamos a evolucionar y consolidar la plataforma de aprendizaje de estonio **Keeleleek** (https://keeleleek.com).

### 1. CONTEXTO Y RESPETO POR EL CÓDIGO EXISTENTE
Keeleleek cuenta con componentes avanzados y funcionales que NO DEBEN ROMPERSE NI REESCRIBIRSE DESDE CERO:
- **Landing Page principal**: Con su diseño tecnológico y editorial inspirado en la estética de Estonia y Work in Estonia (fondos limpios, azul de acción, estética moderna). **REGLA ESTRICTA: NO TOCAR NI MODIFICAR LA LANDING PAGE. SE MANTIENE INTACTA.**
- **Sistema de Autenticación y Cuentas**: Login y Registro de usuarios y administradores. **REGLA ESTRICTA: NO TOCAR NI MODIFICAR LOS LOGINS. SE MANTIENEN INTACTOS.**
- **Traductor Global Multilingüe**: Español ↔ Estonio con soporte auxiliar de inglés, combinador morfológico y frases relacionadas.
- **Blog Cultural e Informativo**: Artículos en Markdown, gestión multilingüe y visualización.
- **Panel de Administración Base**: Herramientas existentes en `/admin`.
- **Especialización para Talento IT**: Módulos orientados a profesionales de software.
- **Base de Datos Híbrida**: Supabase PostgreSQL (`supabase/supabase.sql`) con fallback automático offline a archivos locales JSON (`lessonService.js`, `examService.js`).

### 2. LOS DOS PILARES DE LA APLICACIÓN
La plataforma tiene una separación estricta entre dos paneles:

1. **PANEL DE USUARIO (ESTUDIANTE)**:
   - Debe dejar de ser una lista plana de módulos y convertirse en un **Centro Personal de Acción y Progreso**: "Mi ruta hacia Estonia".
   - Contiene: Misión de hoy, Continúa donde quedaste, Repaso espaciado antes de olvidar, Mapa de habilidades, Rutas por nivel (A1 a C1), Módulo de Gramática Pura, Cuaderno interactivo de ejercicios, Vocabulario auditivo (inspirado en Estonian Listening Speaking), Laboratorio de Frases, Práctica con Minijuegos, Situaciones de la Vida Real y Estonio IT.
   - El estudiante **SOLO consume, interactúa y registra progreso**; nunca edita contenido maestro.

2. **PANEL DE ADMINISTRACIÓN (CONTENT STUDIO)**:
   - Es el centro de mando donde el PROPIETARIO/ADMINISTRADOR crea, edita, organiza, sube audios y publica TODO el contenido de la plataforma sin tener que tocar código ni redesplegar.
   - Gestiona: Lecciones, Gramática, los 14 Casos, Cuadernos de ejercicios, Banco de Exámenes, Vocabulario y Audios, Minijuegos, Situaciones reales, Módulos IT y Blogs.

### 3. REGLAS DE ORO PARA EL AGENTE
1. **TRABAJA ESTRICTAMENTE POR FASES**: Solo ejecuta la FASE que se te asigne en el mensaje actual. NUNCA construyas fases futuras por anticipado ni intentes hacer todo a la vez.
2. **VERIFICA ANTES DE TOCAR**: En cada fase, revisa primero los archivos existentes, modelos y servicios antes de proponer cambios.
3. **CERO PLACEHOLDERS / CERO HARDCODING**: El contenido educativo debe residir en la base de datos (Supabase) con esquema estructurado y editable desde el panel de administración.
4. **FALLBACK SEGURO**: Todo servicio de consulta a Supabase debe mantener soporte de tolerancia a fallos offline.
5. **CRITERIO DE FASE TERMINADA**: Una fase solo está lista cuando compila, pasa pruebas, tiene estados de carga/error/vacío en frontend y puede ser probada manualmente.
```

---

## PARTE 2: PLANTILLA PARA EJECUTAR CADA FASE

Copia y envía este formato exacto cada vez que ordenes una fase al agente:

```markdown
EJECUTA ÚNICAMENTE LA FASE [NÚMERO]: [NOMBRE DE LA FASE]

Instrucciones de ejecución obligatorias:
1. Inspecciona los archivos y tablas existentes relacionados con esta fase.
2. Explica brevemente qué vas a reutilizar y qué vas a crear o modificar.
3. Implementa el Backend / Base de Datos (Tablas en Supabase SQL, RLS, Índices, Servicios).
4. Implementa el Panel de Administración correspondiente (donde el administrador gestiona este contenido).
5. Implementa el Panel de Usuario correspondiente (donde el estudiante interactúa con la función).
6. Agrega validaciones, estados de carga (Skeleton/Spinner), estados vacíos y manejo de errores.
7. Verifica que la Landing Page, Login, Blog y Traductor sigan funcionando al 100%.
8. Entrega un reporte con:
   - Archivos modificados o creados.
   - Tablas o servicios actualizados.
   - Pasos exactos para probar manualmente la fase.
   - Confirmación de que el proyecto compila sin errores.
9. DETENTE Y ESPERA mi confirmación antes de pasar a la siguiente fase.
```

---

## PARTE 3: MAPA COMPLETO DE FASES DE IMPLEMENTACIÓN

### BLOQUE 1: Cimientos y Arquitectura de Datos
* **Fase 1: Diagnóstico y Auditoría de Código**: Inspección de rutas, componentes de `/admin`, servicios de datos y tablas de Supabase existentes.
* **Fase 2: Consolidación del Esquema de Datos**: Verificación y activación de tablas clave en `supabase.sql` (`modulos`, `lecciones`, `palabras`, `examenes`, `ejercicios_cuaderno`, `progreso_usuario`).
* **Fase 3: Rutas y Layout del Nuevo Panel de Usuario**: Navegación lateral limpia, responsive, cabecera con perfil de usuario, nivel actual, racha y puntos XP.
* **Fase 4: Dashboard Principal de Usuario (Inicio)**: Bloque "Tu misión de hoy", "Continúa donde quedaste", "Palabras por repasar" y selector de tiempo (5, 10, 15, 30 min).
* **Fase 5: Estructura de "Mi Ruta de Aprendizaje"**: Recorrido visual tipo mapa secuencial desde Fundamentos A1 hasta C1 y Ruta Especializada IT.

### BLOQUE 2: Academia de Gramática Pura y Casos
* **Fase 6: Estructura de Gramática en Admin y Base de Datos**: Modelo para crear reglas gramaticales, ejemplos, fonética y tablas de declinación.
* **Fase 7: Los 14 Casos del Estonio - Vista y Selector**: Módulo interactivo de los 14 casos (Nominativo, Genitivo, Partitivo, Illativo, Inesivo, Elativo, Alativo, Adesivo, Ablativo, Translativo, Terminativo, Esivo, Abesivo, Comitativo).
* **Fase 8: Explicación y Reglas de Casos Locales**: Familias de casos interiores (-sse, -s, -st) y exteriores (-le, -l, -lt) con gráficos didácticos.
* **Fase 9: Sistema Verbal y Tiempos**: Infinitivos en -ma y -da, presente, pasado, negación con *ei* / *pole*, modo impersonal y condicional.
* **Fase 10: Pronombres y Posesivos**: Pronombres personales, formas cortas vs largas (*ma/mina*), posesivos con genitivo y el uso reflexivo de *oma*.
* **Fase 11: Objeto Total vs Objeto Parcial**: Reglas interactivas para saber cuándo usar nominativo, genitivo o partitivo en el objeto según la acción.

### BLOQUE 3: Cuaderno de Gramática (Grammar Workbook)
* **Fase 12: Modelo de Datos del Cuaderno**: Tablas y esquemas para hojas de trabajo, secciones, ejercicios escritos y soluciones.
* **Fase 13: Gestor de Cuadernos en el Panel de Administrador**: Creación de cuadernos por tema/nivel, agregar ejercicios, respuestas aceptadas, pistas y explicaciones.
* **Fase 14: Vista de Cuaderno Digital para el Estudiante**: Interfaz para rellenar espacios, declinar palabras, corregir oraciones y traducir frases.
* **Fase 15: Autocorrección Inteligente y Pistas**: Validación en tiempo real de terminaciones, comparación con respuestas aceptadas y feedback pedagógico.
* **Fase 16: Modo Imprimible / Descargable**: Vista limpia de impresión y generación en PDF de las hojas de trabajo del cuaderno con clave de respuestas separada.

### BLOQUE 4: Academia de Vocabulario y Audio (Estilo Listening & Speaking)
* **Fase 17: Motor de Diccionario y Palabras**: Sistema de palabras temáticas con soporte de audio, traducción al español e inglés, pronunciación IPA y ejemplos.
* **Fase 18: Gestor de Vocabulario y Subida de Audio en Admin**: Formulario para cargar palabras masivamente o individualmente, subir archivos de audio o generar síntesis de voz estonia de alta calidad.
* **Fase 19: Categorías de Vocabulario Cotidiano**: Saludos, Números, Colores, Familia, Días de la semana, Meses, Horas, Comida, Ropa, Clima, Transporte y Ciudad.
* **Fase 20: Reproductor de Audio y Control de Velocidad**: Tarjeta interactiva de palabra con reproducción normal (1.0x), lenta (0.8x) y rápida (1.2x), con división silábica.
* **Fase 21: Vocabulario para la Vida Real en Estonia**: Alquiler de pisos, bancos, citas médicas, supermercado, tarjeta de transporte y trámites de residencia.
* **Fase 22: "Mi Diccionario Vivo"**: Lista personalizada donde el estudiante guarda palabras desde lecciones, traductor o blogs, con indicador de dominio.

### BLOQUE 5: Especialización de Estonio para Talento IT
* **Fase 23: Currículum Técnico IT**: Módulos de Frontend, Backend, Bases de Datos, Servidores, APIs, Pruebas y Despliegue.
* **Fase 24: Comunicación Profesional en Empresas Estonias**: Frases para Daily Stand-up, Planificación de Sprint, Code Review, Tickets de Jira y solicitud de ayuda.
* **Fase 25: Simulaciones de Situaciones Técnicas e Incidentes**: Simulador interactivo: "Servidor caído", "Error en producción", "Entrevista técnica de trabajo".

### BLOQUE 6: Práctica, Tarjetas y Repaso Inteligente
* **Fase 26: Sistema de Tarjetas Inteligentes (Flashcards)**: Modo Clásico (Estonio → Español), Modo Inverso (Español → Estonio), Modo Audio y Modo Imagen.
* **Fase 27: Algoritmo de Repetición Espaciada (SRS)**: Clasificación de tarjetas en "La sé", "Necesito practicar" y "Difícil" para programar repasos automáticos.
* **Fase 28: Laboratorio de Frases**: Analizador morfológico que descompone una frase en Sujeto + Verbo + Objeto + Caso gramatical con ejercicios derivados.

### BLOQUE 7: Centro de Minijuegos Didácticos
* **Fase 29: Motor Central de Minijuegos en Admin**: Constructor común para definir tipos de juegos, límites de tiempo, puntuaciones y preguntas.
* **Fase 30: Minijuego "Sõnapaarid" (Memoria de Pares)**: Emparejar palabra estonia con significado o imagen antes de que acabe el tiempo.
* **Fase 31: Minijuego "Lauseehitaja" (Constructor de Frases)**: Arrastrar y ordenar bloques de palabras para formar oraciones correctas respetando la sintaxis.
* **Fase 32: Minijuego "Kuula ja vali" (Escucha y Elige)**: Ejercicios de discriminación auditiva entre vocales largas/cortas y consonantes dobles.
* **Fase 33: Minijuego "Kiirtõlge" (Carrera de Traducción)**: Reto de 60 segundos traduciendo palabras esenciales del estonio al español.
* **Fase 34: Minijuego "Supermarketi Missioon"**: Simulación lúdica de compras en Estonia usando diálogos y vocabulario contextual.

### BLOQUE 8: Evaluaciones, Exámenes y Desbloqueo
* **Fase 35: Gestor de Exámenes en el Administrador**: Crear exámenes finales por módulo con tiempo límite, nota de pase (ej. 80%) y banco de preguntas aleatorias.
* **Fase 36: Motor de Examen Interactivo de Usuario**: Interfaz de evaluación sin bucles de recarga, con temporizador, barra de progreso y envío final seguro.
* **Fase 37: Lógica de Aprobación, Reintentos y Desbloqueo**: Desbloqueo de lecciones siguientes al aprobar y generación de recomendaciones de recuperación en caso de fallo.

### BLOQUE 9: Integración de Traductor y Blogs al Ecosistema
* **Fase 38: Conexión Traductor → Aprendizaje**: Botón "Guardar en mi vocabulario", "Crear tarjeta" y "Ver caso gramatical" en el traductor principal.
* **Fase 39: Conexión Blogs → Actividades Didácticas**: Integrar mini-quizzes de comprensión y glosario interactivo al final de cada artículo del blog cultural.

### BLOQUE 10: Progreso, Gamificación, Analítica y Pulido
* **Fase 40: Radar de Competencias y Métricas del Alumno**: Gráficas de avance en Lectura, Escritura, Escucha, Gramática y Vocabulario.
* **Fase 41: Gamificación y Logros**: Sistema de insignias ("Primeros 100 vocablos", "7 días de racha", "Maestro del Inesivo") y puntos XP.
* **Fase 42: Analítica Educativa para el Administrador**: Métricas en el Admin de preguntas más falladas, lecciones con mayor abandono y términos más buscados.
* **Fase 43: Auditoría Final de Rendimiento, Responsive y Accesibilidad**: Pruebas completas en dispositivos móviles, tablets y optimización de carga de audios.
