# FASE 9.2: Aclaraciones y Correcciones Definitivas
**Keeleleek — Arquitectura de Software EdTech & UX**  
*Fecha: Noviembre 2026 | Arquitecto Senior EdTech & UX*

---

## 🎯 Veredicto y Compromiso de Arquitectura

El análisis recibido es **100% certero, impecable y de una rigurosidad lingüística indispensable**:
1. **La gradación consonántica (*astmevaheldus*) y las raíces irregulares del estonio** impiden cualquier generación algorítmica ingenua de casos. Intentar añadir terminaciones (`-sse`, `-s`, etc.) a lemas arbitrarios produciría aberraciones inexistentes como `vesisse` (cuando lo correcto es `vette`), `kottisse` (cuando es `kotisse`) o `tubasse` (cuando es `tuppa`). Enseñar formas falsas a un estudiante destruye la credibilidad pedagógica de la app.
2. **La coherencia con la Fase 6** exige que Keeleleek sea **Supabase-first**. Si Supabase falla, la app debe mostrar un estado de error nórdico digno y claro, nunca degradar silenciosamente a un modo demo o fallback de datos estáticos en runtime.

A continuación se detallan las 4 correcciones adoptadas formalmente:

---

## 1. Corrección: `dailyLearningData.js` es SOLO Seed (Cero Fallback Offline)

- **Regla de oro**: La aplicación opera bajo el principio **Supabase-First**.
- **Función única de `dailyLearningData.js`**: Servir como *seed* inicial para insertar en la tabla `contenido_diario` de Supabase mediante script o migración inicial.
- **En tiempo de ejecución (Runtime)**:
  - El Dashboard consulta exclusivamente la tabla `contenido_diario` a través de `useDailyContentQuery()`.
  - Si la llamada a Supabase falla o no hay conexión de red, el Dashboard **NO cae en datos estáticos de un archivo JS**.
  - En su lugar, renderiza una tarjeta de estado limpia y nórdica:
    > *"No se pudo cargar el contenido diario. Revisa tu conexión a internet o intenta de nuevo más tarde."* (con botón de reintentar consulta de React Query).

---

## 2. Corrección: Integridad Lingüística en `FlashcardDetail` (Cero Generación Automática)

Keeleleek cuenta con **726 casos gramaticales sembrados** en la tabla relacional `casos_palabras` para las palabras nucleares del idioma. 

El flujo de `FlashcardDetail` será estrictamente **Database-First**:

1. `FlashcardDetail` recibe `palabra_id` (o la palabra base) y ejecuta `useWordCasesQuery(palabra_id)`.
2. **Evaluación de resultados reales**:
   - **Caso A (14 casos completos)**: Renderiza la tabla completa con los 14 casos declinados verificados, formas singulares, plurales y oraciones de ejemplo reales.
   - **Caso B (1 a 13 casos parciales)**: Renderiza las filas verificadas existentes acompañadas de un badge informativo: `Completando casos oficiales (X/14)`.
   - **Caso C (0 casos)**: Renderiza un contenedor sobrio con icono `BookOpen`:
     > *"Los casos gramaticales de esta palabra se están verificando con el corpus estatal. Repasa su significado y audio mientras tanto."*
3. **Prohibición absoluta**: Bajo ninguna circunstancia el frontend generará declinaciones sintéticas por sufijación mecánica. Si se requiere ampliar la cobertura de palabras, se añadirá un seed curricular revisado por humanos (`seed_casos_faltantes.sql`).

---

## 3. Corrección: Idempotencia Absoluta en la Migración de Pines

El script de migración (`migrateLocalPinsToSRS`) cuenta con doble garantía de idempotencia:

1. **Guardia de bandera local**:
   ```javascript
   if (localStorage.getItem('keeleleek_pins_migrated') === 'true') {
     return { alreadyMigrated: true };
   }
   ```
2. **Guardia a nivel de Base de Datos**:
   - La inserción a `vocabulario_guardado` utiliza `.upsert(..., { onConflict: 'user_id,palabra' })` (verificado en `src/services/storageService.js:182`).
   - Si la palabra ya existía en la cuenta del usuario, `onConflict` evita cualquier duplicidad de registros y preserva los valores SRS existentes.
3. **Marcado atómico**:
   - Al terminar de procesar los pines reales (descartando los 3 mock por defecto), se ejecuta:
     ```javascript
     localStorage.setItem('keeleleek_pins_migrated', 'true');
     localStorage.removeItem('keeleleek_pinterest_saved_pins');
     ```

---

## 4. Corrección: Esquema SQL Definitivo de `contenido_diario`

El bloque que se añadirá a `supabase/supabase.sql` incluye las restricciones y el índice compuesto exacto:

```sql
-- ============================================================================
-- TABLA: contenido_diario (FASE 9: Gestión Pedagógica Diaria)
-- ============================================================================
CREATE TABLE IF NOT EXISTS contenido_diario (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo                VARCHAR(30) NOT NULL 
                      CHECK (tipo IN ('palabra_dia', 'proverbio', 'frase_it')),
  estonio             TEXT NOT NULL,
  espanol             TEXT NOT NULL,
  fonetica            TEXT,
  contexto            TEXT,
  leccion_relacionada TEXT,
  audio_url           TEXT,
  nivel               VARCHAR(10) DEFAULT 'A1',
  orden               INTEGER NOT NULL DEFAULT 0,
  activo              BOOLEAN NOT NULL DEFAULT true,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

-- Índice optimizado para la consulta del Dashboard: tipo + activo + orden
CREATE INDEX IF NOT EXISTS idx_contenido_diario_lookup 
  ON contenido_diario(tipo, activo, orden);

-- Seguridad RLS
ALTER TABLE contenido_diario ENABLE ROW LEVEL SECURITY;

-- 1. Lectura pública de contenido activo para cualquier usuario
DROP POLICY IF EXISTS "Lectura publica de contenido diario activo" ON contenido_diario;
CREATE POLICY "Lectura publica de contenido diario activo"
  ON contenido_diario FOR SELECT
  USING (activo = true);

-- 2. Modificación exclusiva para administradores autenticados
DROP POLICY IF EXISTS "Gestion total de contenido diario para admin" ON contenido_diario;
CREATE POLICY "Gestion total de contenido diario para admin"
  ON contenido_diario FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'admin'
    )
  );
```

---

## 📋 Resumen de Validación

| Criterio | Estado | Detalle |
| :--- | :---: | :--- |
| **Fallback en runtime** | **ELIMINADO** | Dashboard consulta 100% Supabase. Si falla, muestra error nórdico. |
| **Generación de 14 casos** | **PROHIBIDA** | Solo casos reales de `casos_palabras`. Cero alucinación lingüística. |
| **Idempotencia de migración** | **GARANTIZADA** | Flag `keeleleek_pins_migrated` + `ON CONFLICT (user_id, palabra)`. |
| **Esquema `contenido_diario`** | **VALIDADO** | Check de tipo, campo orden, índice compuesto `(tipo, activo, orden)` y RLS admin. |

Con estas correcciones firmes en su lugar, la arquitectura es sólida como roca.
