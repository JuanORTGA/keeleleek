# Estructura Canónica de Contenido de Lecciones (Keeleleek)

Esta especificación técnica define el formato oficial del campo `contenido` (JSONB) en la tabla `public.lecciones` de Supabase y su compatibilidad bidireccional con el **Panel de Administración (`AdminLessonEditor.jsx`)** y el **Motor de Aprendizaje del Estudiante (`lessonService.js` / `LessonView.jsx`)**.

---

## 1. Esquema Relacional en Supabase (`public.lecciones`)

Cada lección registrada en PostgreSQL cuenta con los siguientes campos canónicos:

| Campo | Tipo | Restricción / Default | Propósito |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Identificador universal único de la lección. |
| `modulo_id` | `UUID` | `REFERENCES modulos(id) ON DELETE CASCADE` | Llave foránea al módulo temático padre. |
| `titulo` | `TEXT` | `NOT NULL` | Título pedagógico interactivo de la lección. |
| `subtitulo` | `TEXT` | Opcional (ej. `"Lección 1"`, `"IT_01"`) | Identificador nemotécnico o correlativo. |
| `nivel_mcer` | `TEXT` | `'A1'`, `'A2'`, `'B1'`, `'B2'`, `'C1'`, `'PROG'` | Nivel del Marco Común Europeo. |
| `duracion_min` | `INTEGER` | `NOT NULL DEFAULT 15` | Tiempo estimado de estudio en minutos. |
| `orden` | `INTEGER` | `NOT NULL DEFAULT 1` | Posición secuencial de la lección en su módulo. |
| `publicada` | `BOOLEAN` | `NOT NULL DEFAULT FALSE` | **Filtro de publicación**. Solo `TRUE` es visible para estudiantes. |
| `objetivos` | `TEXT[]` | `DEFAULT '{}'` | Array de metas concretas de aprendizaje. |
| `contenido` | `JSONB` | `NOT NULL DEFAULT '{}'` | Documento estructurado con teoría, diálogos, ejemplos y multimedia. |

---

## 2. Esquema JSONB Canónico del Campo `contenido`

El campo `contenido` almacena un objeto JSON estandarizado:

```json
{
  "teoria": {
    "introduccion": "Texto introductorio en Markdown que presenta el concepto...",
    "reglas": "Reglas gramaticales, patrones morfológicos y notas fonéticas...",
    "cultura": "Contexto cultural de Estonia o buenas prácticas en empresas bálticas..."
  },
  "ejemplos": [
    {
      "estonio": "Tere hommikust!",
      "espanol": "¡Buenos días!"
    },
    {
      "estonio": "Ma räägin natuke eesti keelt.",
      "espanol": "Hablo un poco de estonio."
    }
  ],
  "dialogo": [
    {
      "personaje": "Kass",
      "estonio": "Tere! Mis su nimi on?",
      "espanol": "¡Hola! ¿Cómo te llamas?",
      "nota": "Pregunta informal básica"
    },
    {
      "personaje": "Rebane",
      "estonio": "Minu nimi on Rebane. Kuidas sul läheb?",
      "espanol": "Mi nombre es Zorro. ¿Cómo te va?",
      "nota": "Uso de la construcción käänded"
    }
  ],
  "imagenes": [
    {
      "url": "https://images.unsplash.com/photo-1517840901100-8179e982acb7?q=80&w=1200",
      "alt": "Casco antiguo de Tallinn (Vanalinn)"
    }
  ],
  "ejercicios": [
    {
      "tipo": "opcion_multiple",
      "pregunta": "¿Cuál es la forma correcta para decir 'hola'?",
      "opciones": ["Tere", "Head aega", "Palun", "Aitäh"],
      "respuestaCorrecta": "Tere",
      "explicacion": "'Tere' es el saludo universal en estonio tanto de día como de tarde."
    }
  ]
}
```

---

## 3. Sintaxis Rápida de Parseo en el Admin (`AdminLessonEditor.jsx`)

Para facilitar la redacción y carga masiva por parte de los administradores o herramientas de generación, el editor incluye un **parser de texto plano por etiquetas**. 

El administrador puede pegar texto estructurado con las siguientes etiquetas canónicas y presionar **"Parsear Texto a Secciones"**:

```markdown
==INTRODUCCION==
Aquí se redacta la introducción pedagógica de la lección en Markdown estándar.
Explica de forma amigable qué aprenderá el estudiante en esta sesión.

==REGLAS_GRAMATICALES==
- Regla 1: Las 14 declinaciones estonias se basan en las 3 formas principales (Nominativo, Genitivo, Partitivo).
- Regla 2: El verbo principal siempre ocupa la segunda posición lógica en oraciones neutras.

==CULTURA==
En Estonia, el silencio en una conversación no es incómodo: refleja respeto y reflexión antes de responder.

==DIALOGO==
Mart: Tere! Kas sa oled valmis? || ¡Hola! ¿Estás listo? || Pregunta directa informal
Laura: Jah, alustame kohe! || ¡Sí, empecemos de inmediato! || Kohe = inmediatamente

==IMAGENES==
https://images.unsplash.com/photo-example.jpg || Paisaje de Lahemaa

==EJEMPLOS==
Ma õpin eesti keelt. || Estudio idioma estonio.
See raamat on laual. || Este libro está sobre la mesa.
```

### Reglas de Parseo del Editor:
1. **`==INTRODUCCION==`**, **`==REGLAS_GRAMATICALES==`**, **`==CULTURA==`**: Captura todo el texto hasta la siguiente etiqueta y lo asigna a `contenido.teoria`.
2. **`==DIALOGO==`**: Cada línea debe tener el formato `Personaje: Frase en estonio || Frase en español || Nota opcional`.
3. **`==IMAGENES==`**: Cada línea debe tener el formato `URL || Descripción alternativa`.
4. **`==EJEMPLOS==`**: Cada línea debe tener el formato `Frase en estonio || Traducción al español`.

---

## 4. Normalización en Runtime (`lessonService.normalizeLesson`)

Cuando el estudiante abre una lección en `/leccion/:id`, el servicio `normalizeLesson()` procesa el JSONB y lo adapta de forma transparente a la interfaz interactiva:

1. **Teoría consolidada**: Une `introduccion`, `reglas` y `cultura` en bloques legibles de Markdown con títulos temáticos y citas (`>`).
2. **Diálogos con Audio TTS**: Cada elemento del diálogo alimenta el reproductor de pronunciación con síntesis de voz en estonio (`et-EE`).
3. **Vocabulario interactivo**: Los ejemplos permiten al estudiante hacer clic en cada palabra para ver su traducción y agregarla a su glosario personal con un solo clic.

---

## 5. Ciclo de Vida: Borrador vs. Publicación

1. **Estado Inicial (Seed)**: Todas las lecciones importadas mediante `seed_lecciones_generales.sql` y `seed_lecciones_it.sql` se insertan con `publicada = FALSE`.
2. **Visibilidad en el Panel de Administración (`/admin/lecciones`)**:
   - Los administradores ven la lista completa de las 100 lecciones generales y 25 lecciones IT con un badge amarillo de **"Borrador"**.
   - Pueden abrir el editor, afinar el texto, agregar ejercicios y audios.
3. **Publicación**:
   - Al marcar el toggle de **"Publicada"** y guardar, el campo `publicada` cambia a `TRUE`.
4. **Visibilidad en la Ruta del Estudiante (`/ruta`)**:
   - La consulta de estudiantes solo recupera lecciones con `publicada = TRUE`.
   - Las lecciones en borrador permanecen 100% invisibles para los estudiantes, garantizando que nunca se filtre contenido incompleto a producción.

