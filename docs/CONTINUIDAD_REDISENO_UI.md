# Documento de Continuidad — Rediseño Visual Nórdico y Limpieza de Elementos IA (Keeleleek)

> **Última actualización:** 1 de diciembre de 2026  
> **Propósito:** Permitir retomar exactamente donde quedó la sesión desde otra PC sin perder contexto, reglas, decisiones de diseño ni inventario técnico.

---

## 1. Cómo retomar el trabajo en la otra PC (Prompt listo para pegar)

En la otra PC, después de hacer `git pull origin main`, abre tu agente de IA y pega exactamente este mensaje:

```text
Lee primero AGENTS.md y luego docs/CONTINUIDAD_REDISENO_UI.md completos antes de proponer o editar nada.
Quiero continuar exactamente donde lo dejamos con la limpieza visual de Keeleleek: eliminar elementos con estética genérica de IA (iconos Sparkles, pastillas rounded-full flotantes, fonditos borrosos sobre fotos, círculos decorativos y restos de Pinterest) y sustituirlos por el diseño propio "Minimalismo Nórdico Corporativo Keeleleek" respetando al 100% la paleta oficial (#0072CE, #002848 / #111111, #FFFFFF) sin tocar tailwind.config.*, CSS globales ni modulesData.js.
Muéstrame la siguiente vista de la Ola 2 que toca intervenir y propón los cambios antes de aplicarlos.
```

---

## 2. Reglas Inviolables del Proyecto (`AGENTS.md`)

Antes de editar cualquier archivo, todo agente debe respetar sin excepción:

1. **Paleta nórdica oficial intacta:**
   - Azul Báltico: `#0072CE` (hover `#0058A3` / `#005bb0`, tinte suave `#EBF3F9` / `#F0F7FD`, borde suave `#D4E6F4`)
   - Carbón / Marino Nórdico: `#002848` y `#111111`
   - Blanco Nieve: `#FFFFFF` (superficies secundarias sobrias: `#F8FAFC` / `slate-50`, bordes finos `border-slate-200/90`)
2. **Archivos prohibidos de tocar:**
   - `tailwind.config.*`, `src/index.css`, `src/styles/index.css`, `src/App.css`, tokens globales de tema.
   - `src/data/modulesData.js` (los 13 módulos existentes son intocables).
   - No borrar lecciones, casos gramaticales, ejercicios, situaciones, cuadernos, minijuegos ni artículos del blog.
   - No tocar `supabase/supabase.sql` salvo petición explícita.
   - No instalar dependencias nuevas sin autorización explícita.
3. **Verificación obligatoria después de editar UI:**
   - Ejecutar `npm run build` y confirmar `exit code 0`.
   - Reportar archivos creados, modificados y confirmación explícita de que estilos globales y módulos quedaron intactos.

---

## 3. Resumen de lo ya Completado (Historial Consolidado)

### A. Bloques Pedagógico, Seguridad y Documentación (Cerrados en commits previos)
- **P0–P2.1 (Pedagogía):** `AGENTS.md`, `CURRICULUM.md` (matriz maestra 12 columnas, 13 módulos, 14 casos, 7 fases del partitivo, 4 destrezas HARNO) y `src/data/grammarGraph.json` (grafo DAG acíclico de 61 temas gramaticales).
- **P3a–P3b.3c (Seguridad RLS):** `supabase/supabase.sql` blindado (función `is_admin()`, trigger `prevent_rol_escalation` en `users`, `handle_new_user()` forzado a `'student'`, ~26 tablas endurecidas). *Nota operativa: pendiente de aplicar en Supabase Cloud cuando se reactive la base de datos remota (ver Sección 7).*
- **P3c (Documentación):** `README.md` actualizado y sincronizado con el código real.

### B. Limpieza Visual — Ola 1 (Completada en esta sesión)
Se inició la transformación para eliminar la estética de "plantilla de IA" y de "copia de Pinterest", creando una **identidad propia original de Keeleleek** inspirada en el diseño digital estonio (*Wise, Bolt, Veriff, e-Estonia*):

1. **`src/pages/Dashboard.jsx`**
   - Se eliminaron las tarjetas estilo Pinterest (botones circulares `...`, menús flotantes redundantes, velos negros degradados encima de fotos y pastillas negras flotantes `rounded-full bg-black/60 backdrop-blur-md`).
   - Se implementaron las **Fichas Bálticas (`Keeleleek Kaardid`)**:
     - Encabezado estructurado con barra de acento vertical `#0072CE` + categoría en mayúsculas técnicas (`text-[#002848]`) + nivel MCER en celda geométrica (`rounded-sm bg-[#EBF3F9] text-[#0072CE] border border-[#D4E6F4]`).
     - Fotografía en visor superior limpio, nítido y sin filtros ni textos encima.
     - Tipografía de alto contraste (`text-[#111111] font-black`) con audio nativo `et-EE` y barra de acciones funcional inferior (Guardar SRS + Estudiar).
   - Tarjeta de Frase del Día renombrada de `Päeva Pin` a `Frase del Día / Päeva lause` con estilo limpio.

2. **`src/components/layout/Header.jsx`**
   - Navegación principal (`Inicio`, `Mi ruta`) y botones de acción convertidos de píldoras circulares a botones geométricos limpios (`rounded-lg`) con separador vertical.
   - Cajón lateral de estudio: se eliminaron las píldoras grises/negras tipo Pinterest y se reemplazaron por **pestañas técnicas con indicador inferior Azul Báltico (`border-b-2 border-[#0072CE]`)**: `Mazos` · `SRS` · `+ Nueva Ficha` · `Traductor`.
   - Buscador global transformado de píldora flotante a **buscador académico estructurado (`rounded-xl`)** con pestañas de filtro con línea inferior y accesos rápidos rectangulares (`rounded-md`).

3. **`src/components/admin/AdminLayout.jsx`**
   - Reemplazado el buscador en píldora gris estilo Pinterest (`bg-[#E9E9E9] rounded-full`), los botones redondeados y el emblema circular por controles arquitectónicos limpios (`rounded-lg` / `rounded-xl`).

4. **`src/data/appTranslations.js`**
   - Terminología actualizada en ES / EN / ET: *"Tableros / Boards / Tahvlid"* y *"Pin"* reemplazados por **"Mazos / Decks / Komplektid"**, **"Módulos"** y **"Fichas / SRS"**.

---

## 4. Sistema de Diseño Objetivo: "Minimalismo Nórdico Corporativo Keeleleek"

El objetivo es que toda la app tenga **identidad propia, contraste nítido y acabado profesional**, manteniendo el diseño y los colores actuales de la plataforma.

### ❌ Lo que debemos ERRADICAR progresivamente
| Elemento "IA / Informal" | Ejemplo en el código | Por qué se elimina |
| :--- | :--- | :--- |
| **Iconos cliché de IA** | `Sparkles` (`lucide-react`) usado como adorno en títulos, badges o menús | Da aspecto inmediato de app generada por IA. |
| **Pastillas flotantes oscuras/borrosas** | `rounded-full bg-black/60 backdrop-blur-md` sobre imágenes | Baja legibilidad, aspecto informal y ruidoso. |
| **Exceso de `rounded-full`** | Botones, filtros, tags y barras de búsqueda tipo píldora | Copia estética de redes sociales (Pinterest). |
| **Bordes ultra-curvados** | `rounded-[28px]`, `rounded-3xl` en tarjetas de estudio | Resta sobriedad y estructura arquitectónica. |
| **Círculos decorativos / "fonditos"** | Blobs, círculos difuminados de fondo, velos oscuros sobre fotos | Ruido visual sin valor pedagógico. |
| **Restos de Pinterest** | Nombres `Pin`, `Tablero`, botones `...` sin uso real, comentarios Pinterest | Rompe la identidad propia de academia estonia. |

### ✅ Con qué lo SUSTITUIMOS (Estándar Keeleleek)
| Componente | Patrón Keeleleek (Tailwind) |
| :--- | :--- |
| **Tarjetas / Contenedores** | `rounded-xl` o `rounded-2xl`, `bg-white border border-slate-200/90 hover:border-[#0072CE]/40` |
| **Encabezado de Sección / Ficha** | Acento vertical `w-1.5 h-3.5 bg-[#0072CE] rounded-xs` + título `text-[11px] font-bold uppercase tracking-wider text-[#002848]` |
| **Badges de Nivel / Categoría** | `px-2 py-0.5 rounded-sm bg-[#EBF3F9] text-[#0072CE] border border-[#D4E6F4] text-[10px] font-mono font-bold` |
| **Pestañas y Filtros** | Barra con `border-b border-slate-200` y pestaña activa `border-b-2 border-[#0072CE] text-[#0072CE]` (o botones `rounded-lg` limpios) |
| **Botones Primarios** | `rounded-lg bg-[#0072CE] hover:bg-[#0058A3] text-white font-bold` |
| **Botones Secundarios** | `rounded-lg bg-white hover:bg-[#F0F7FD] border border-slate-200 text-[#002848] hover:text-[#0072CE]` |
| **Botones Oscuros / Contraste** | `rounded-lg bg-[#002848] hover:bg-[#111111] text-white font-bold` |
| **Sustitutos de `Sparkles`** | Iconos funcionales según contexto: `BookOpen`, `Compass`, `Layers`, `CalendarDays`, `GraduationCap`, `Award`, `Terminal`, `Bookmark`, `CheckCircle2`, `ArrowUpRight` |
| **Fotografías** | En visor rectangular propio (`overflow-hidden`), nítidas, **sin** textos ni botones flotantes encima (salvo cuando sea estrictamente un banner editorial con alto contraste AA/AAA controlado). |

---

## 5. Inventario Real de Pendientes (Auditoría del Repositorio)

Estos números fueron medidos directamente sobre `src/` al cierre de la Ola 1 para priorizar las siguientes sesiones de limpieza:

### Ola 2 — Vistas Principales del Estudiante (Prioridad Alta)
| Orden | Archivo | `Sparkles` | `rounded-full` | `rounded-3xl`/`28px` | `backdrop-blur` | Menciones Pinterest | Foco principal de mejora |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **1** | `src/pages/LandingPage.jsx` | 2 | 66 | 21 | 8 | 0 | Primera impresión de la app: quitar pastillas flotantes, `Sparkles`, blobs/fondos borrosos y dar acabado editorial nórdico de alto impacto. |
| **2** | `src/pages/RutaView.jsx` | 0 | 57 | 11 | 8 | 0 | Limpiar filtros, chips, badges de nivel y tarjetas de unidad (respetando la lógica de los 13 módulos y el mapa de progreso). |
| **3** | `src/pages/VocabularioView.jsx` | 5 | 30 | 13 | 0 | 0 | Quitar los 5 `Sparkles`, estandarizar filtros/tabs con línea inferior `#0072CE` y tarjetas léxicas geométricas. |
| **4** | `src/pages/PracticaView.jsx` | 1 | 41 | 2 | 10 | 0 | Limpiar badges en píldora y `backdrop-blur` en la vista de minijuegos y práctica. |
| **5** | `src/pages/Dashboard.jsx` | 2 | 14 | 4 | 5 | 5 | Pulido final: quitar los 2 `Sparkles` restantes, alinear la barra de filtros de categoría y el hero superior al mismo lenguaje geométrico de las Fichas Bálticas. |
| **6** | `src/components/layout/Header.jsx` | 2 | 12 | 1 | 0 | 31 | Pulido residual: eliminar los 2 `Sparkles`, revisar menú de idioma/perfil/notificaciones (quitar `rounded-full` sobrantes) y renombrar variables internas `pinterestPanelTab` si conviene. |

### Ola 3 — Vistas Secundarias y Componentes Compartidos (Prioridad Media)
| Orden | Archivo | `Sparkles` | `rounded-full` | `rounded-3xl`/`28px` | `backdrop-blur` | Foco principal de mejora |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **7** | `src/pages/CuadernoView.jsx` | 3 | 14 | 9 | 2 | Quitar 3 `Sparkles`, pulir tarjetas del cuaderno *Töövihik* con estética editorial sobria. |
| **8** | `src/pages/SituacionesView.jsx` | 2 | 17 | 2 | 1 | Quitar 2 `Sparkles` y pastillas flotantes sobre portadas de diálogos. |
| **9** | `src/pages/GramaticaView.jsx` & `CasoDetalleView.jsx` | 0 | 27 | 12 | 9 | Quitar `backdrop-blur` y pastillas en la academia de los 14 casos. |
| **10** | `src/pages/TraductorView.jsx` & `ItEstonioView.jsx` | 1 | 37 | 15 | 2 | Dar acabado técnico/corporativo (estilo herramienta profesional de traducción e ingeniería). |
| **11** | `src/components/lesson/LessonViewer.jsx` | 0 | 13 | 11 | 2 | Homogeneizar radios y badges dentro del visor de lecciones. |
| **12** | `src/components/ui/PinterestPinCard.jsx` & `LearningCard.jsx` | 0 | 14 | 2 | 2 | Verificar dónde se importan aún; alinear su diseño a Ficha Báltica y limpiar referencias a Pinterest. |
| **13** | `src/components/layout/Sidebar.jsx` & `src/pages/Profile.jsx` | — | — | — | — | Revisar botones circulares, avatar/badges y coherencia con el nuevo Header. |

### Ola 4 — Panel de Administración (`/admin`) (Prioridad Baja / Consolidación)
- `src/components/admin/AdminLayout.jsx`: sustituir el icono `Sparkles` de "Contenido Diario" por `CalendarDays` (o similar) y revisar los últimos 3 `rounded-full`.
- Limpiar progresivamente pastillas, `Sparkles` y `backdrop-blur` en: `AdminDashboard.jsx`, `AdminModulos.jsx`, `AdminGramatica.jsx`, `AdminDailyContent.jsx`, `AdminMinigames.jsx`, `AdminVocabulary.jsx`, `AdminBlog.jsx`, `AdminCuadernos.jsx`, `AdminSituaciones.jsx`, `AdminExamenes.jsx`, `AdminLessonsList.jsx`, `AdminLessonEditor.jsx`, `AdminItEstonio.jsx`, `AdminEjercicios.jsx`.

---

## 6. Metodología Recomendada por Sesión

Para avanzar rápido y sin romper nada en la otra PC:
1. Trabajar **1 o 2 vistas por turno** (por ejemplo: primero `LandingPage.jsx`, luego `RutaView.jsx`, luego `VocabularioView.jsx`).
2. Antes de editar cada vista, pedirle al agente una breve propuesta de los elementos específicos que va a reemplazar en esa vista.
3. Tras cada bloque editado, correr `npm run build` y probar visualmente con `npm run dev`.
4. Hacer **commits pequeños y atómicos** por vista o por ola (`style(ui): limpiar LandingPage y aplicar diseño nórdico corporativo`).

---

## 7. Recordatorio Operativo (Base de Datos Supabase Cloud)

Este bloque es independiente del rediseño UI y sigue pendiente hasta que se reactive la base de datos en Supabase:
1. Hacer backup completo (`pg_dump` o export desde dashboard).
2. Ejecutar auditoría previa de administradores:
   ```sql
   SELECT id, email, rol, created_at FROM public.users WHERE rol IN ('admin','teacher') ORDER BY created_at;
   ```
3. Aplicar `supabase/supabase.sql` por secciones en el SQL Editor (no todo de golpe).
4. Validar los 9 escenarios de seguridad en runtime.
5. Ejecutar auditoría posterior de administradores.
