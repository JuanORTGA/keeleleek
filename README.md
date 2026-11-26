# Keeleleek - Llama del Idioma Estonio (Eesti Keele Leek)

Plataforma web integral, interactiva y de estética nórdica para el aprendizaje profundo del **idioma estonio (*eesti keel*)**, diseñada especialmente para hispanohablantes, profesionales del sector tecnológico e ingenieros que buscan trabajar en el ecosistema digital de Estonia o preparar su certificación oficial estatal **Tasemeeksam (HARNO A1–C1)**.

---

## 📑 Tabla de Contenidos

1. [Visión General y Filosofía de Diseño](#1-visión-general-y-filosofía-de-diseño)
2. [Stack Tecnológico y Arquitectura de Software](#2-stack-tecnológico-y-arquitectura-de-software)
3. [Diagramas de Arquitectura y Flujos del Sistema (Mermaid)](#3-diagramas-de-arquitectura-y-flujos-del-sistema-mermaid)
   - 3.1 Arquitectura de Componentes y Vistas
   - 3.2 Diagrama Entidad-Relación de la Base de Datos (ER)
   - 3.3 Diagrama de Ciclo de Vida del Estudiante y Desbloqueo de Unidades
   - 3.4 Diagrama de Flujo Supabase-First (Cero Modo Demo)
   - 3.5 Diagrama de Secuencia de Sincronización Admin ↔ Base de Datos ↔ Usuario
4. [Inventario de Datos Estáticos y Fixtures Iniciales (`src/data`)](#4-inventario-de-datos-estáticos-y-fixtures-iniciales-srcdata)
5. [Módulos del Panel de Usuario (Portal del Estudiante)](#5-módulos-del-panel-de-usuario-portal-del-estudiante)
6. [Módulos del Panel de Administrador (`/admin`)](#6-módulos-del-panel-de-administrador-admin)
7. [Mapeo de Sincronización: Admin ↔ Supabase ↔ UI Usuario](#7-mapeo-de-sincronización-admin--supabase--ui-usuario)
8. [Instalación, Configuración y Despliegue](#8-instalación-configuración-y-despliegue)
9. [Roadmap y Análisis de Brechas (Próximos Pasos)](#9-roadmap-y-análisis-de-brechas-próximos-pasos)

---

## 1. Visión General y Filosofía de Diseño

### 🎯 Propósito del Proyecto
Estonia es el epicentro europeo de las startups y la administración pública digital (*e-Estonia*). Sin embargo, el idioma estonio (familia fino-úgrica) presenta retos lingüísticos únicos para hablantes de lenguas romances:
- **14 casos gramaticales** por sustantivo (en lugar de preposiciones).
- **Gradación consonántica (*astmevaheldus*)** y duración vocálica de 3 grados.
- **Ausencia de artículos** y ausencia de tiempo futuro gramatical.

Keeleleek aborda esta complejidad combinando:
1. **Ruta Curricular Guiada**: Desde fonética básica y saludos (A1) hasta debates sociolaborales (C1) y un módulo exclusivo de **Estonio Técnico para Startups y Programación**.
2. **Sistema de Repetición Espaciada (SRS SM-2)**: Mazos de vocabulario activo y tarjetas de aprendizaje conectadas directamente a Supabase (`vocabulario_guardado`).
3. **Morfología y Fonética Activa**: Inspección en vivo de los 14 casos gramaticales oficiales desde la base de datos y síntesis de voz nativa (`et-EE`).
4. **Arquitectura 100% In-App**: Páginas de estudio completas, responsivas y ergonómicas.
5. **Estética Nórdica Pura**: Paleta sobria basada en los colores de la bandera estonia (Azul Báltico `#0072CE`, Carbón Nórdico `#002848` / `#111111`, y Blanco Nieve `#FFFFFF`). Cero ruido visual ni elementos superficiales de redes sociales.

---

## 2. Stack Tecnológico y Arquitectura de Software

### Frontend
- **Framework**: [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/) (Compilación ultrarrápida en ESM).
- **Enrutamiento**: `react-router-dom` v6 con rutas dinámicas (`/dashboard`, `/ruta`, `/leccion/:id`, `/examen/:id`, `/admin/*`).
- **Diseño y Estilos**: [Tailwind CSS v4](https://tailwindcss.com/) con componentes utilitarios a medida.
- **Iconografía**: [Lucide React](https://lucide.dev/) (Iconos limpios, minimalistas y consistentes).
- **Animaciones e Interactividad**: [Framer Motion](https://www.framer.com/motion/) para transiciones de estado suaves.
- **Síntesis Fonética**: `Web Speech API` nativa configurada con el motor fonético de Estonia (`lang: 'et-EE'`, velocidad calibrada `rate: 0.85`).

### Gestión de Estado (Zustand Stores & React Query)
La aplicación descentraliza el estado en almacenes reactivos y caché de consultas de datos reales:
- `useLessonStore`: Módulos curriculares, lecciones activas, temas y exámenes cargados de Supabase.
- `useProgressStore`: Progreso del estudiante, lecciones completadas, exámenes aprobados, racha (`racha_dias`) y experiencia (`puntos_totales`).
- `useUIStore`: Almacén de interfaz de usuario, toasts globales e indicadores de navegación.
- `useCuadernoStore`: Estado de ejercicios prácticos, respuestas del cuaderno digital y validación gramatical.
- `useBlogStore`: Artículos editoriales culturales, traducciones y categorías.
- `useLanguageStore`: Preferencias idiomáticas del sistema (Español / Estonio / Inglés).
- `React Query`: Manejo de queries SRS (`useDueVocabularyQuery`, `useSaveVocabularyMutation`, `useReviewWordSRSMutation`), casos de palabras (`useWordCasesQuery`) y contenido diario (`useDailyContentQuery`).

### Backend y Base de Datos (Supabase Cloud)
- **Motor**: PostgreSQL 15 alojado en Supabase.
- **Autenticación**: Supabase Auth (JWT, Row Level Security habilitado).
- **Persistencia Híbrida Dual**: Los datos de negocio del estudiante (progreso curricular, palabras guardadas, repetición espaciada SRS SM-2) residen exclusivamente en PostgreSQL. Sin fallbacks a mockups locales o variables demo en runtime.

---

## 3. Diagramas de Arquitectura y Flujos del Sistema (Mermaid)

### 3.1 Arquitectura de Componentes y Vistas

```mermaid
flowchart TD
    APP["App.jsx (Router & Layout Global)"] --> NAV["Sidebar / Navbar de Navegación"]
    APP --> MAIN_CONTENT["Contenedor Principal de Vistas"]

    subgraph USER_VIEWS["Vistas del Usuario"]
        MAIN_CONTENT --> V_DASH["DashboardView (/dashboard)"]
        MAIN_CONTENT --> V_RUTA["RutaView (/ruta)"]
        MAIN_CONTENT --> V_VOCAB["VocabularioView (/vocabulario)"]
        MAIN_CONTENT --> V_GRAM["GramaticaView (/gramatica)"]
        MAIN_CONTENT --> V_SITU["SituacionesView (/situaciones)"]
        MAIN_CONTENT --> V_GAMES["MinigamesView (/practica)"]
        MAIN_CONTENT --> V_CUAD["CuadernoView (/cuaderno)"]
        MAIN_CONTENT --> V_BLOG["BlogView (/blog)"]
        MAIN_CONTENT --> V_PROF["ProfileView (/profile)"]
        MAIN_CONTENT --> V_LESSON["LessonView (/leccion/:id)"]
        MAIN_CONTENT --> V_EXAM["ExamView (/examen/:id)"]
    end

    subgraph ADMIN_VIEWS["Vistas de Administración (/admin)"]
        MAIN_CONTENT --> ADM_LAYOUT["AdminLayout (/admin)"]
        ADM_LAYOUT --> ADM_MOD["AdminModulos (CRUD + HARNO)"]
        ADM_LAYOUT --> ADM_LESS["AdminLessonsList & Editor"]
        ADM_LAYOUT --> ADM_EXAM["AdminExamenes"]
        ADM_LAYOUT --> ADM_VOCAB["AdminVocabulary"]
        ADM_LAYOUT --> ADM_GRAM["AdminGramatica"]
        ADM_LAYOUT --> ADM_SITU["AdminSituaciones"]
        ADM_LAYOUT --> ADM_CUAD["AdminCuadernos"]
        ADM_LAYOUT --> ADM_PINS["AdminDashboardPins"]
        ADM_LAYOUT --> ADM_GAMES["AdminMinigames"]
        ADM_LAYOUT --> ADM_BLOG["AdminBlog"]
        ADM_LAYOUT --> ADM_TECH["AdminItEstonio"]
    end

    subgraph STORES["Capa de Estado Global (Zustand)"]
        V_RUTA --> S_LESS["useLessonStore"]
        V_RUTA --> S_PROG["useProgressStore"]
        V_DASH --> S_PINS["useSavedPinsStore"]
        V_CUAD --> S_CUAD["useCuadernoStore"]
        ADM_LAYOUT --> S_LESS
    end
```

---

### 3.2 Diagrama Entidad-Relación de la Base de Datos (ER)

```mermaid
erDiagram
    users ||--o{ progreso_usuario : "completa"
    users ||--o{ progreso_modulo : "aprueba"
    users ||--o{ vocabulario_guardado : "guarda"
    users ||--o| configuracion_usuario : "tiene"
    users ||--o{ progreso_cuaderno_usuario : "resuelve"

    modulos ||--|{ lecciones : "contiene"
    modulos ||--o| examenes : "evalua_con"
    lecciones ||--o{ progreso_usuario : "registra"
    modulos ||--o{ progreso_modulo : "registra"

    palabras ||--|{ casos_palabras : "declina_en"
    palabras ||--o{ fonetica : "pronuncia_con"
    palabras ||--o{ vocabulario_guardado : "almacena"

    dialogos ||--|{ lineas_dialogo : "contiene"
    cuadernos_gramatica ||--|{ secciones_cuaderno : "agrupa"
    secciones_cuaderno ||--|{ items_ejercicios_cuaderno : "posee"

    users {
        uuid id PK
        string email
        string nombre_usuario
        string nivel_actual
        int racha_dias
        int puntos_totales
        timestamp created_at
    }

    modulos {
        uuid id PK
        string nivel
        string nombre
        text descripcion
        int orden
        string color
        string imagen_url
        boolean activo
    }

    lecciones {
        uuid id PK
        uuid modulo_id FK
        string titulo
        string subtitulo
        text descripcion
        int orden
        int duracion_minutos
        jsonb contenido
        int puntos_xp
    }

    progreso_usuario {
        uuid id PK
        uuid user_id FK
        string leccion_id
        boolean completada
        int puntuacion
        int intentos
        timestamp ultimo_acceso
    }

    progreso_modulo {
        uuid id PK
        uuid user_id FK
        string modulo_id
        boolean aprobado
        int puntuacion_examen
        timestamp fecha_intento
    }

    palabras {
        uuid id PK
        string palabra_estonio
        string traduccion_espanol
        string categoria_gramatical
        string nivel_mcer
    }

    casos_palabras {
        uuid id PK
        uuid palabra_id FK
        string caso_nombre
        string forma_singular
        string forma_plural
    }

    examenes {
        uuid id PK
        uuid modulo_id FK
        string titulo
        int puntaje_aprobacion
        jsonb preguntas
    }
```

---

### 3.3 Diagrama de Ciclo de Vida del Estudiante y Desbloqueo de Unidades

```mermaid
stateDiagram-v2
    [*] --> UnidadBloqueada : Unidad N (Requiere aprobar Unidad N-1)
    
    UnidadBloqueada --> UnidadDesbloqueada : Examen N-1 Aprobado (>=75%)
    
    state UnidadDesbloqueada {
        [*] --> EnProgreso : Estudiante abre Unidad
        EnProgreso --> LeccionCompletada : Completa lección interactiva
        LeccionCompletada --> EnProgreso : Quedan lecciones pendientes
        LeccionCompletada --> LeccionesCompletas : Todas las lecciones realizadas (100%)
    }

    LeccionesCompletas --> PresentandoExamen : Clic en "Presentar Examen Oficial"
    
    state PresentandoExamen {
        [*] --> Evaluando
        Evaluando --> Reprobar : Puntaje < 75%
        Evaluando --> Aprobar : Puntaje >= 75%
    }

    Reprobar --> LeccionesCompletas : Feedback pedagógico y repaso
    Aprobar --> UnidadAprobada : Registro en progreso_modulo

    UnidadAprobada --> [*] : Desbloquea Unidad N+1 + Suma XP y Racha 🔥
```

---

### 3.4 Diagrama de Flujo Supabase-First (Cero Modo Demo)

```mermaid
flowchart TD
    INIT([Inicio de Carga de la App]) --> CHECK_ENV{¿Existen VITE_SUPABASE_URL y ANON_KEY?}

    CHECK_ENV -- "No" --> SHOW_CONFIG_ERR["Mostrar Pantalla de Configuración Requerida"]
    SHOW_CONFIG_ERR --> BLOCK([Detener Renderizado: Instrucciones de .env])

    CHECK_ENV -- "Sí" --> INIT_AUTH["Inicializar AuthContext con Supabase Session"]
    INIT_AUTH --> CHECK_AUTH{¿Usuario Autenticado?}

    CHECK_AUTH -- "No" --> REDIRECT_LOGIN["Redirigir a /login o /register"]
    CHECK_AUTH -- "Sí" --> FETCH_DATA["React Query solicita datos a PostgreSQL"]
    
    FETCH_DATA --> CHECK_SUCCESS{¿Query exitoso?}
    CHECK_SUCCESS -- "Sí" --> RENDER_APP["Renderizar App con datos reales de la BD"]
    CHECK_SUCCESS -- "No / Error de Red" --> SHOW_ERROR_BOUNDARY["Mostrar Estado de Error y Botón Reintentar"]
```

---

### 3.5 Diagrama de Secuencia de Sincronización Admin ↔ Base de Datos ↔ Usuario

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrador
    participant AdminUI as Panel Admin (/admin/modulos)
    participant Supabase as Supabase PostgreSQL
    participant LessonStore as Zustand (useLessonStore)
    participant UserUI as Vista Estudiante (/ruta)
    actor Student as Estudiante

    Note over Admin,AdminUI: 1. Publicación de Contenido
    Admin->>AdminUI: Modifica Título, Orden o añade Lección
    AdminUI->>Supabase: UPDATE / INSERT INTO modulos/lecciones
    Supabase-->>AdminUI: 200 OK (Registro guardado)
    AdminUI-->>Admin: Notificación Toast de confirmación

    Note over AdminUI,LessonStore: 2. Notificación al Almacén
    AdminUI->>LessonStore: useLessonStore.getState().fetchModules()
    LessonStore->>Supabase: SELECT * FROM modulos ORDER BY orden ASC
    Supabase-->>LessonStore: Retorna lista ordenada de módulos y lecciones
    
    Note over LessonStore,UserUI: 3. Re-renderizado Reactivo
    LessonStore-->>UserUI: Dispara re-render en suscriptores
    UserUI-->>Student: El camino sinuoso, los 5 nodos y el widget lateral actualizan sus datos en vivo

    Note over Student,Supabase: 4. Interacción del Alumno
    Student->>UserUI: Completa lección o examen oficial
    UserUI->>Supabase: UPSERT en progreso_usuario / progreso_modulo
    Supabase-->>UserUI: Progreso actualizado
    UserUI-->>Student: Anillo circular avanza y se otorga insignia de logro
```

---

## 4. Inventario de Datos Estáticos y Fixtures Iniciales (`src/data`)

Cuando la plataforma opera sin conexión o en modo demo, se hidrata con los siguientes archivos de datos estructurados:

| Archivo | Tamaño | Contenido y Función |
|---|---|---|
| `modulesData.js` | 49.8 KB | **24 módulos curriculares** desde A1 hasta C1 y especialidad IT, con títulos en estonio/español, lecciones, duraciones estimadas, colores temáticos e imágenes de fondo. |
| `grammarData.js` | 57.7 KB | **Matriz completa de gramática**: Reglas fonéticas, sufijos, explicaciones pedagógicas de los 14 casos, alternancia de grado (*astmevaheldus*), verbos `-ma` vs `-da`. |
| `situacionesData.js` | 74.5 KB | **Guiones situacionales interactivos en Tallin**: Diálogos completos en aeropuerto, restaurantes, oficinas gubernamentales de residencia y empresas de tecnología. |
| `workbookData.js` | 33.7 KB | **Bancos de ejercicios del cuaderno *Töövihik***: Oraciones para rellenar, corrección sintáctica y ejercicios de declinación. |
| `minigamesData.js` | 32.4 KB | **Desafíos interactivos de minijuegos Drops**: Baterías de preguntas de vocabulario rápido, emparejamiento y contrarreloj. |
| `itCoursesData.js` | 28.6 KB | **Currículo de Estonio para Tecnología**: 24 lecciones especializadas en programación, desarrollo web, arquitectura cloud, git, entrevistas de trabajo y startups. |
| `harnoLevelsData.js` | 4.5 KB | **Estándares oficiales de certificación estatal HARNO**: Requisitos de horas lectivas, competencias comunicativas, formato del examen y baremo de evaluación (A1, A2, B1, B2, C1). Con persistencia automática en `localStorage`. |
| `dashboardPinsData.js` | 9.1 KB | **Pines iniciales del Dashboard Pinterest**: Tarjetas editoriales con portadas bálticas, proverbios, fonética y vocabulario clave. |
| `morphology.js` | 3.0 KB | Motor de análisis morfológico para identificar terminaciones y raíces de palabras estonias. |
| `dictionary.js` | 3.1 KB | Glosario léxico con fonética IPA y traducciones equivalentes. |
| `proverbs.js` | 1.4 KB | Colección de proverbios y sabiduría popular estonia (*vanasõnad*). |
| `wordsOfTheDay.js` | 6.0 KB | Banco de palabras del día con oraciones de contexto. |
| `appTranslations.js` | 26.0 KB | Textos de la interfaz traducidos para internacionalización (i18n). |

---

## 5. Módulos del Panel de Usuario (Portal del Estudiante)

### 5.1 Panel de Aprendizaje Diario (`/dashboard`)
- **Sesión de Repaso SRS (SM-2)**: Bloque principal dinámico que detecta palabras pendientes según `proximo_repaso <= NOW()`, permitiendo repasar inmediatamente con botones de retroalimentación pedagógica.
- **Métricas Reales del Estudiante**: Racha de días (`Flame`), Experiencia acumulada (XP) y Meta Diaria con barra de avance porcentual.
- **Continuación Inmediata**: Acceso directo con un clic a la última lección en curso del alumno.
- **Palabras del Día con `FlashcardDetail`**: Cuadrícula de vocabulario diario gestionado desde la tabla `contenido_diario`. Al seleccionar una palabra, se abre el modal completo con pronunciación nativa, transcripción fonética y consulta directa a la base de datos de los 14 casos gramaticales oficiales.
- **Píldora Cultural y Tecnológica**: Proverbios tradicionales estonios y expresiones idiomáticas de startups y programación.

### 5.2 Mi Ruta de Aprendizaje (`/ruta`)
- **Cabecera Nórdica**: Brújula directriz y 4 filtros desplegables sincronizados:
  1. *Nivel*: A1, A2, B1, B2, C1, Especialidad IT.
  2. *Ruta*: Principal, Guía HARNO, Especialidad IT.
  3. *Tipo*: Todos, Vocabulario, Gramática, Situaciones.
  4. *Estado*: Todos, En progreso, Completados.
- **Mapa de Camino Sinuoso (8 columnas)**:
  - Traza vectorial SVG curva que une los nodos de etapa:
    - `Verde ✓`: Unidad completada.
    - `Azul Glowing ⦿`: Unidad activa en progreso con pulso continuo.
    - `Gris 🔒`: Unidad bloqueada (requiere aprobar la anterior).
  - Líneas guía punteadas que conectan cada nodo a su tarjeta de unidad curricular.
  - Barra inferior de avance general en porcentaje real.
- **Widget Lateral "Unidad Actual" (4 columnas sticky)**:
  - Selector de bookmark para fijar la unidad en el perfil.
  - Indicador circular radial SVG (`XX% completado · X / Y lecciones`).
  - Métricas en vivo del perfil: Racha actual (🔥 días) y Experiencia (⭐ XP).
  - Próximo logro dinámico.
  - Botón primario `Continuar >` (abre directamente la lección pendiente) y secundario `Ver lección 📖` (abre el plan de estudio in-app).
- **Franja de Logros Recientes**:
  - Reconocimientos inmediatos por primera lección, racha de 7 días, vocabulario dominado y primer diálogo.
- **Planificador de Meta Diaria**:
  - Modal expandible que permite al alumno ajustar su ritmo (15, 30, 45, 60 min/día) y calcula las semanas estimadas para certificar su nivel objetivo (ej. B1 Ciudadanía o IT Tech).
- **Modos de Vista Curricular**:
  - *Tarjetas Curriculares*: Portadas y tarjetas de aprendizaje con paletas armónicas nórdicas.
  - *Temario Syllabus*: Lista secuencial detallada con lecciones individuales.
  - *Certificación Oficial HARNO*: Guía del examen estatal de Estonia (*Tasemeeksam*), estructura de pruebas y baremo de evaluación.

### 5.3 Vocabulario y los 14 Casos del Estonio (`/vocabulario`)
- **Inspector y Declinador Morfológico de 14 Casos**:
  - Muestra la declinación exacta de cualquier sustantivo en los 14 casos estonios: *Nimetav, Omastav, Osastav, Sisseütlev, Seesütlev, Seestütlev, Alaleütlev, Alalütlev, Alaltütlev, Saav, Rajav, Olev, Ilmaütlev, Kaasaütlev*.
  - Desglose de preguntas clave que responde cada caso (*Kellega? Millega? Kuhu? Kus? Kust?*).
- **Pronunciación y Fonética**:
  - Botón de audio nativo por palabra o frase (`et-EE`).
  - Transcripción fonética adaptada y transcripción IPA.
- **Categorías Temáticas y Búsqueda Rápida**:
  - Búsqueda en tiempo real por término en estonio o traducción en español.
  - Guardado con 1 clic en el glosario personal del estudiante.

### 5.4 Laboratorio de Gramática (`/gramatica`)
- **Reglas Morfológicas Esenciales**:
  - Alternancia de grado consonántico (*tugev aste / nõrk aste*).
  - Verbos con infinitivo dual: `-ma` (propósito/movimiento) vs. `-da` (habilidad/objeto).
  - La negación invariable (*ei ole, ei tea, ei taha*).
- **Ejemplos Interactivos y Declinador Rápido**:
  - Comparativa de los cambios de raíz de sustantivos comunes y tecnológicos.

### 5.5 Diálogos y Situaciones en Tallin (`/situaciones`)
- Escenarios reales ambientados en Estonia:
  - En el aeropuerto Lennart Meri de Tallin.
  - Trámites de residencia y registro de población (*Rahvastikuregister*).
  - Ordenar café y comida en Telliskivi Loomelinnak.
  - Daily standup y code review en una startup tech estonia.
- Diálogos guiados paso a paso con audio estonio, texto bilingüe y notas culturales.

### 5.6 Cuaderno Digital de Práctica - *Töövihik* (`/cuaderno`)
- Ejercicios gramaticales de completar espacios, conjugar oraciones y corregir sintaxis.
- Barra de inserción instantánea de caracteres estonios especiales: `õ`, `ä`, `ö`, `ü`, `š`, `ž`.
- Validación instantánea de respuestas con feedback explicativo.
- Función de exportación / impresión a PDF limpio para estudio sin pantallas.

### 5.7 Minijuegos Drops (`/practica`)
- Ejercitadores rápidos tipo flashcards y elección múltiple contra reloj.
- Refuerzo mnemotécnico de vocabulario de alta frecuencia.

### 5.8 Blog Cultural y Técnico (`/blog`)
- Artículos profundos sobre la vida en Tallin y Tartu, historia de la bandera azul-negro-blanca (*sinimustvalge*), guía de la *e-Residency*, impuestos y cultura de trabajo en startups estonias.

### 5.9 Perfil del Usuario (`/profile`)
- Resumen de actividad: Racha de días consecutivos, XP total acumulado y nivel alcanzado.
- Glosario de **Vocabulario Guardado**: Todas las palabras marcadas durante las lecciones para repaso focalizado.

---

## 6. Módulos del Panel de Administrador (`/admin`)

| Módulo Admin | Archivo Fuente | Función y Capacidades |
|---|---|---|
| **Gestor de Módulos & HARNO** | [`AdminModulos.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminModulos.jsx) | Crear, editar y reordenar módulos/unidades. Modificar título, descripción, nivel (`A1`–`PROG`), fotos de portada, paleta de color y estado activo. En su pestaña *Niveles HARNO*, permite editar las horas recomendadas, competencias y estructura del examen oficial. |
| **Lista de Lecciones** | [`AdminLessonsList.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminLessonsList.jsx) | Vista general de lecciones agrupadas por módulo con buscador, filtro de nivel y selector de orden secuencial. |
| **Editor de Lección** | [`AdminLessonEditor.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminLessonEditor.jsx) | Editor curricular completo: Redacción de contenido teórico, bloques explicativos, transcripción fonética, palabras clave y ejercicios asociados. |
| **Banco de Ejercicios** | [`AdminEjercicios.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminEjercicios.jsx) | Creación y ajuste de reactivos interactivos: completar espacios, emparejar términos y selección múltiple. |
| **Gestor de Exámenes** | [`AdminExamenes.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminExamenes.jsx) | Configuración de evaluaciones finales por módulo. Definición de umbral de aprobación ($\ge 75\%$), banco de preguntas y retroalimentación pedagógica. |
| **Gestor de Vocabulario** | [`AdminVocabulary.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminVocabulary.jsx) | Base de datos léxica: alta de palabras, sufijos de los 14 casos gramaticales, fonética IPA y audios. |
| **Gestor de Gramática** | [`AdminGramatica.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminGramatica.jsx) | Reglas gramaticales, alternancias de grado y matrices de declinación por nivel. |
| **Gestor de Situaciones** | [`AdminSituaciones.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminSituaciones.jsx) | Creación de guiones conversacionales, interlocutores y audios de situaciones en Estonia. |
| **Gestor de Minijuegos** | [`AdminMinigames.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminMinigames.jsx) | Ajuste de dinámicas lúdicas, bancos de palabras rápidas y tiempos límite. |
| **Gestor de Cuadernos** | [`AdminCuadernos.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminCuadernos.jsx) | Creación y estructuración de cuadernos de ejercicios (*töövihik*) organizados por nivel y temática. |
| **Contenido Diario Pedagógico** | [`AdminDailyContent.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminDailyContent.jsx) | Gestión integral en tiempo real de palabras del día, proverbios estonios y frases IT del Dashboard. |
| **CMS de Blog** | [`AdminBlog.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminBlog.jsx) | Creación, edición, categorización y publicación de artículos editoriales bilingües. |
| **Estonio IT & Tech** | [`AdminItEstonio.jsx`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/src/pages/admin/AdminItEstonio.jsx) | Curaduría de lecciones especializadas para ingenieros (Git, bases de datos, despliegues, salarios y trabajo remoto en estonio). |

---

## 7. Mapeo de Sincronización: Admin ↔ Supabase ↔ UI Usuario

| Formulario en Admin | Tabla & Columna Supabase | Disparador de Almacén | Componente Impactado en Usuario |
|---|---|---|---|
| **Nombre del Módulo** (`AdminModulos`) | `modulos.nombre` | `useLessonStore.fetchModules()` | Título en tarjeta de unidad y en widget "Unidad actual". |
| **Descripción del Módulo** (`AdminModulos`) | `modulos.descripcion` | `useLessonStore.fetchModules()` | Subtítulo descriptivo en tarjeta y widget. |
| **Nivel MCER** (`AdminModulos`) | `modulos.nivel` (`A1`–`PROG`) | `useLessonStore.fetchModules()` | Filtro de nivel en `/ruta` y pill de dificultad. |
| **Orden Secuencial** (`AdminModulos`) | `modulos.orden` | `useLessonStore.fetchModules()` | Posición (1 a 5) en el camino sinuoso SVG de la ruta. |
| **Color y Foto** (`AdminModulos`) | `modulos.color`, `imagen_url` | `useLessonStore.fetchModules()` | Portada de la tarjeta y visor curricular. |
| **Activo / Inactivo** (`AdminModulos`) | `modulos.activo` (`boolean`) | `useLessonStore.fetchModules()` | Visibilidad de la unidad para los estudiantes. |
| **Crear/Editar Lección** (`AdminLessonEditor`) | `lecciones.titulo`, `contenido` | `useLessonStore.fetchModules()` | Contador `X / Y lecciones` y porcentaje radial del widget. |
| **Examen Oficial** (`AdminExamenes`) | `examenes.preguntas`, `puntaje` | `useExamStore.fetchExam()` | Examen oficial del módulo; aprobación ($\ge 75\%$) desbloquea el siguiente nodo. |
| **Estándares HARNO** (`AdminModulos`) | `localStorage / niveles_mcer` | `saveHarnoLevels()` | Guía Oficial HARNO de exámenes en `/ruta`. |
| **Contenido Diario** (`AdminDailyContent`) | `contenido_diario` | `useDailyContentQuery` | Palabras del día, proverbios y frases IT en `/dashboard`. |

---

## 8. Instalación, Configuración y Despliegue

```bash
# 1. Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>
cd keeleleek

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo en Vite
npm run dev
```

La aplicación abrirá por defecto en `http://localhost:3000`.

### Configuración con Supabase (Producción)
1. Crea un proyecto en [Supabase](https://supabase.com/).
2. Copia `.env.example` como `.env`:
   ```env
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_ANON_KEY=tu-clave-anon-publica
   ```
3. En el **SQL Editor** de Supabase, ejecuta el script [`supabase/supabase.sql`](file:///c:/Users/EDGAR%20R%20BLANCO%20A/OneDrive/Escritorio/keeleleek/supabase/supabase.sql).
4. Ejecuta `npm run build` para compilar la versión optimizada de producción (`dist/`).

---

## 9. Roadmap y Análisis de Brechas (Próximos Pasos)

### ✅ 100% Implementado y Operativo
- [x] Arquitectura 100% in-app (cero modales emergentes restrictivos).
- [x] Dashboard pedagógico con sesión de repaso SRS (SM-2), racha, XP, palabras del día y FlashcardDetail con los 14 casos.
- [x] "Mi Ruta de Aprendizaje" interactiva: camino sinuoso SVG, 5 nodos de etapa, tarjetas de unidades conectadas con guías verticales y barra de avance global.
- [x] Widget lateral sticky "Unidad actual" con indicador circular radial SVG, racha 🔥, XP ⭐, próximo logro y botones de acción rápida.
- [x] Filtros múltiples sincronizados: Nivel (`A1`–`PROG`), Ruta (`Principal`, `HARNO`, `IT`), Tipo y Estado.
- [x] Ribbon de Logros recientes con 4 hitos pedagógicos.
- [x] Diccionario y Declinador morfológico de los 14 Casos del Estonio con audio nativo `et-EE`.
- [x] Cuaderno digital *Töövihik* con inserción de caracteres estonios (`õ`, `ä`, `ö`, `ü`, `š`, `ž`) y exportación a PDF.
- [x] Panel de Administrador completo con 12 módulos de control CRUD en tiempo real.
- [x] Persistencia híbrida dual (Supabase en la nube con contingencia local automática *Offline First*).

### 🚀 Oportunidades de Mejora y Próximos Desarrollos Recomendados
1. **Reconocimiento de Voz del Estudiante (Speech-to-Text)**:
   - Integrar la API de reconocimiento de voz (`webkitSpeechRecognition`) para comparar la pronunciación del alumno contra la fonética nativa estonia y calificar precisión fonética.
2. **Generador de Certificados Oficiales en PDF**:
   - Al aprobar los exámenes de todos los módulos de un nivel (ej. A1 o B1), habilitar la descarga de un diploma de aprovechamiento digital en PDF con código QR verificable estilo *e-Estonia*.
3. **Modo Progresivo Offline (PWA)**:
   - Registrar un *Service Worker* con estrategia de caché *stale-while-revalidate* para permitir estudiar las lecciones y audios en el metro o sin conexión a internet.
4. **Espaciado Repetitivo Algorítmico (SRS)**:
   - Incorporar el algoritmo SuperMemo (SM-2) en la sección de vocabulario guardado para programar repasos en intervalos óptimos (1 día, 3 días, 7 días, 30 días).
5. **Simulador Completo de Examen Estatal HARNO con Límite de Tiempo**:
   - Añadir una modalidad de simulación de 120 minutos que replique con exactitud las secciones de redacción y comprensión auditiva cronometradas del *Riiklik Tasemeeksam*.
