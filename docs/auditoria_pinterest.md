# Auditoría de Elementos Pinterest y Plan de Sustitución Pedagógica
**Fase 9: Keeleleek EdTech Architecture & UX Alignment**  
*Fecha: Noviembre 2026 | Arquitecto de Software Senior EdTech & UX*

---

## 1. Resumen Ejecutivo y Diagnóstico Arquitectónico

Keeleleek fue concebida con una sólida infraestructura lingüística para el aprendizaje del estonio (SRS con algoritmo SuperMemo/SM-2, 14 casos gramaticales, fonética nativa, módulos MCER A1–C1 y especialidad IT). Sin embargo, arrastraba una metáfora visual heredada ("Pinterest": pines, tableros, moodboard feeds) que generaba una profunda disonancia cognitiva en el estudiante y deuda técnica en el código.

### Hallazgos Clave:
1. **Doble Sistema Desconectado de Guardado**:
   - `useSavedPinsStore.js` guardaba tarjetas como "pines" en `localStorage`, totalmente al margen de Supabase.
   - `vocabulario_guardado` (Supabase) gestiona el motor real de Repetición Espaciada (SRS) con campos matemáticos (`intervalo_dias`, `proximo_repaso`, `nivel_srs`, `facilidad_srs`).
   - **Solución**: Unificar en un único flujo de persistencia pedagógica alimentado por el SRS.
2. **Ausencia de Tablas Pinterest en Base de Datos**:
   - La auditoría en `supabase/supabase.sql` confirma que **no existen tablas `pins`, `tableros` ni `dashboard_pins` en PostgreSQL**. Todo el concepto Pinterest era una capa cosmética frontend en `localStorage`.
3. **Alerta Crítica de Falsos Positivos Lingüísticos**:
   - La forma verbal estonia **`õpin`** (*"yo aprendo / estudio"*, conjugación de *õppima*) contiene la subcadena `pin` (`Ma õpin eesti keelt`).
   - Las palabras técnicas de UI como `dashboard`, `keyboard`, `onboarding` contienen `board`.
   - **Regla estricta**: No ejecutar reemplazos ciegos por expresiones regulares que comprometan el contenido curricular en estonio.

---

## 2. Inventario Completo y Clasificación

A continuación se detalla el análisis de cada archivo detectado en la auditoría:

| Archivo | Qué hace actualmente | Clasificación | Plan de Acción / Sustituto Pedagógico |
| :--- | :--- | :---: | :--- |
| `src/stores/useSavedPinsStore.js` | Store de Zustand que guarda arrays de pines en `localStorage`. | **SUSTITUIR / ELIMINAR** | Eliminar y canalizar el guardado hacia `vocabulario_guardado` (SRS) mediante `useSavedVocabularyQuery` y mutación SRS. |
| `src/data/dashboardPinsData.js` | 18 objetos mock de "pines" con imágenes y tags de tableros. | **SUSTITUIR** | Reemplazar por `src/data/dailyLearningData.js` (palabras del día con fonética, proverbios estonios y frases IT). |
| `src/pages/admin/AdminDashboardPins.jsx` | Interfaz CRUD en `localStorage` para crear y editar pines. | **SUSTITUIR** | Reemplazar por `src/pages/admin/AdminDailyContent.jsx` (gestión de palabras del día, proverbios y frases clave). |
| `src/components/ui/PinterestPinCard.jsx` | Renderiza tarjetas estilo Pinterest, modales de detalle de pin y cuadrículas. | **SUSTITUIR** | Reemplazar por `src/components/FlashcardDetail.jsx` (palabra, IPA, traducción, tabla de 14 casos, audio nativo y botón SRS). |
| `src/pages/Dashboard.jsx` | Feed tipo mosaico Pinterest con filtros de imágenes. | **SUSTITUIR** | Rediseñar como **Panel de Aprendizaje Diario**: (1) Sesión de hoy SRS, (2) Continúa donde lo dejaste, (3) Palabras del día, (4) Acceso a Casos/Situaciones/Minijuegos/IT. |
| `src/App.jsx` | Importa `AdminDashboardPins` y define la ruta `/admin/pins`. | **SUSTITUIR** | Quitar `/admin/pins` y registrar `/admin/contenido-diario`. |
| `src/components/admin/AdminLayout.jsx` | Enlace en sidebar admin: "Admin Dashboard Pins". | **SUSTITUIR** | Cambiar enlace a `/admin/contenido-diario` con etiqueta "Contenido Diario". |
| `src/components/layout/Header.jsx` | Muestra contador de pines guardados con icono pin. | **SUSTITUIR** | Mostrar contador de palabras guardadas en SRS o racha activa con icono `BookmarkPlus` / `Flame`. |
| `src/components/layout/Sidebar.jsx` | Drawer de tableros guardados y botón "Mis Tableros". | **SUSTITUIR** | Reorientar hacia "Mazos de Repaso" / Vocabulario SRS. |
| `src/pages/RutaView.jsx` | Botón flotante y drawer con textos "Tarjetas Pinterest" y `isPinSaved`. | **SUSTITUIR** | Cambiar a "Tarjetas Curriculares" / "Añadir a mi vocabulario". |
| `src/pages/VocabularioView.jsx` | Botón "Guardar pin en tablero" y referencias a boards. | **SUSTITUIR** | Cambiar a botón "Añadir al SRS" (`vocabulario_guardado`). |
| `src/pages/GramaticaView.jsx` | Acciones de "Guardar pin" en reglas y tarjetas de casos. | **SUSTITUIR** | Cambiar a "Añadir caso / regla a mi mazo de estudio". |
| `src/pages/CasoDetalleView.jsx` | Acciones de guardado en tablero para declinaciones. | **SUSTITUIR** | Guardar terminación/ejemplo en el mazo de gramática SRS. |
| `src/pages/SituacionesView.jsx` | Guardado de diálogos en tablero de frases. | **SUSTITUIR** | "Guardar frase en mi mazo de diálogo". |
| `src/pages/ItEstonioView.jsx` | Guardado de vocabulario tech en tableros. | **SUSTITUIR** | "Guardar término IT en el SRS". |
| `src/pages/CuadernoView.jsx` | Referencias a tablero en el sidebar de cuaderno. | **SUSTITUIR** | "Guardar ejercicio en cuaderno de repaso". |
| `src/pages/TraductorView.jsx` | Botón de pin en resultados morfológicos. | **SUSTITUIR** | "Guardar palabra traducida al SRS". |
| `src/components/blog/BlogGrid.jsx` | Layout de artículos etiquetados con clases tipo pin. | **REPURPOSAR** | Mantener grid editorial limpio para artículos culturales sin terminología de pin social. |
| `README.md` | Menciones históricas a "Pinterest Board", "Pines", "Tableros". | **SUSTITUIR** | Reescribir secciones hacia "Panel de Aprendizaje Diario", "Mazos SRS" y "Flashcards". |
| `supabase/supabase.sql` | Esquema relacional de base de datos. | **MANTENER** | No contiene tablas de pines; mantener `vocabulario_guardado` intacto y documentar DROP preventivo de limpieza. |
| `src/data/grammarData.js` | Contiene conjugación verbal `õpin` (de *õppima*). | **MANTENER** | Contenido lingüístico legítimo en estonio. **NO TOCAR.** |
| `src/data/minigamesData.js` | Contiene oraciones curriculares con `õpin`. | **MANTENER** | Contenido lingüístico legítimo en estonio. **NO TOCAR.** |
| `src/data/translatorCombinations.js` | Contiene oraciones con `õpin`. | **MANTENER** | Contenido lingüístico legítimo en estonio. **NO TOCAR.** |
| `src/components/exercises/ListeningQuizGame.jsx` | Preguntas de audio con `Ma õpin eesti keelt`. | **MANTENER** | Contenido lingüístico legítimo en estonio. **NO TOCAR.** |
| `supabase/seed_lecciones_generales.sql` | Cientos de lecciones con `Ma õpin eesti keelt`. | **MANTENER** | Semilla curricular estatal. **NO TOCAR.** |

---

## 3. Matriz de Sustitución Definitiva

```
┌─────────────────────────────────┐          ┌──────────────────────────────────┐
│   ANTIGUO (Metáfora Pinterest)  │   ───►   │   NUEVO (Funcionalidad EdTech)   │
├─────────────────────────────────┤          ├──────────────────────────────────┤
│ useSavedPinsStore (localStorage)│   ───►   │ vocabulario_guardado (Supabase)  │
│ dashboardPinsData.js            │   ───►   │ dailyLearningData.js             │
│ AdminDashboardPins.jsx          │   ───►   │ AdminDailyContent.jsx            │
│ PinterestPinCard / PinDetail    │   ───►   │ FlashcardDetail (IPA + 14 Casos) │
│ Feed Mosaico Pinterest          │   ───►   │ Panel de Aprendizaje Diario      │
│ Tableros / Boards               │   ───►   │ Mazos SRS (Por Nivel / Tema)     │
│ Botón "Guardar en tablero"      │   ───►   │ Botón "Añadir al SRS"            │
│ Rutas /pins, /tableros          │   ───►   │ /vocabulario, /repaso, /mazos    │
└─────────────────────────────────┘          └──────────────────────────────────┘
```

---

## 4. Riesgos Mitigados y Recomendaciones Técnicas

1. **Integridad de Datos del Usuario**:
   - Para no perder ningún dato que un usuario pudiera tener en `localStorage` bajo `keeleleek_saved_pins`, crearemos un script de migración transparente que, al iniciar sesión, transfiera automáticamente esos términos a `vocabulario_guardado` en Supabase con fecha de repaso `NOW()`.
2. **Cero Impacto en el Motor SRS**:
   - `useDueVocabularyQuery` y `useReviewWordSRSMutation` se mantendrán intactos como el núcleo computacional de repetición espaciada.
3. **Compatibilidad Visual**:
   - Todo el diseño mantendrá la identidad nórdica estonia: `#0072CE` (azul estonio), `#002848` (marino báltico), `#FFFFFF` (blanco nieve), `#F8FAFC` (gris pizarra nórdico) con iconografía precisa de Lucide (`strokeWidth={1.5}`).

