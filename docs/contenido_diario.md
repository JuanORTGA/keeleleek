# Sistema de Contenido Diario Pedagógico (`contenido_diario`)

## 1. Propósito y Filosofía
El sistema de **Contenido Diario** sustituye el antiguo feed mock de Pinterest por un motor pedagógico real, dinámico y controlado por el administrador. Provee al estudiante tres pilares de aprendizaje diario al ingresar al Dashboard:
1. **Palabras del Día (`palabra_dia`)**: Términos clave con fonética, traducción y enlace directo a sus 14 casos gramaticales oficiales en `casos_palabras`.
2. **Proverbios Estonios (`proverbio`)**: Píldoras de sabiduría cultural tradicional estonia con traducción explicativa.
3. **Frases IT & Trabajo (`frase_it`)**: Frases idiomáticas auténticas del ecosistema tecnológico y laboral de Tallin.

---

## 2. Esquema de Base de Datos (PostgreSQL en Supabase)

```sql
CREATE TABLE IF NOT EXISTS public.contenido_diario (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo TEXT NOT NULL CHECK (tipo IN ('palabra_dia', 'proverbio', 'frase_it')),
  texto_estonio TEXT NOT NULL,
  traduccion_espanol TEXT NOT NULL,
  pronunciacion_guia TEXT,
  categoria TEXT DEFAULT 'General',
  nivel TEXT DEFAULT 'A1' CHECK (nivel IN ('A1', 'A2', 'B1', 'B2', 'C1', 'PROG')),
  contexto_cultural TEXT,
  palabra_id UUID REFERENCES public.palabras(id) ON DELETE SET NULL,
  orden INTEGER DEFAULT 0,
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contenido_diario_lookup 
  ON public.contenido_diario(tipo, activo, orden);
```

### Seguridad por Filas (RLS)
- **Lectura Pública**: Cualquier usuario autenticado o anónimo puede leer registros activos (`activo = true`).
- **Escritura Administrativa**: Solo administradores verificados (`es_admin = true`) pueden insertar, actualizar o eliminar registros.

---

## 3. Arquitectura Frontend

### Hooks de React Query (`src/queries/useDailyContentQueries.js`)
- `useDailyContentQuery()`: Obtiene el contenido activo ordenado para los estudiantes con 5 minutos de tiempo de stale.
- `useAllDailyContentAdminQuery()`: Obtiene la lista completa de contenidos para el panel de administración.
- `useCreateDailyContentMutation()`: Inserción de nuevos elementos diarios.
- `useUpdateDailyContentMutation()`: Edición y toggle activo/inactivo.
- `useDeleteDailyContentMutation()`: Eliminación de contenidos obsoletos.

### Gestión Administrativa (`src/pages/admin/AdminDailyContent.jsx`)
Ubicado en la ruta `/admin/contenido-diario`:
- Pestañas filtradas por tipo: *Todas*, *Palabras del Día*, *Proverbios*, *Frases IT*.
- Modal de alta y edición con validación de tipo, nivel, estonio, español, fonética y contexto cultural.
- Acciones en vivo: cambio de estado activo/inactivo con un clic, edición y eliminación protegida.

### Visualización en el Portal del Alumno (`src/pages/Dashboard.jsx`)
- Lee directamente desde Supabase vía `useDailyContentQuery`.
- Si Supabase no responde o hay un problema de conexión, muestra un estado elegante de error/reintento nórdico. No recurre a datos demo en memoria (cero modo demo).
- Al pulsar una **Palabra del Día**, se abre el componente pedagógico `FlashcardDetail.jsx`.

